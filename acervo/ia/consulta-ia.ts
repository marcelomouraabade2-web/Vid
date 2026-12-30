// Med por Gen Z — função "consulta-ia" (Supabase Edge Function, Deno)
// Cole este arquivo inteiro em: Supabase → Edge Functions → Deploy a new function → Via Editor
// Nome da função: consulta-ia
// Segredo obrigatório (Edge Functions → Secrets): ANTHROPIC_API_KEY
// Opcionais: IA_MODELO (padrão claude-opus-5-6), IA_ESFORCO (low|medium|high; padrão low),
//            IA_LIMITE_DIA (padrão 20), IA_LIMITE_ADMIN (padrão 200)
import Anthropic from "npm:@anthropic-ai/sdk";
import { createClient } from "npm:@supabase/supabase-js@2";

const MODELO = Deno.env.get("IA_MODELO") || "claude-opus-5-6";
const ESFORCOS = ["low", "medium", "high"] as const;
const ESFORCO = ESFORCOS.find((e) => e === Deno.env.get("IA_ESFORCO")) ?? "low";
const LIMITE = Number(Deno.env.get("IA_LIMITE_DIA") || 20);
const LIMITE_ADMIN = Number(Deno.env.get("IA_LIMITE_ADMIN") || 200);

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (obj: unknown, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const SISTEMA = `Você é o tutor de estudos do Med por Gen Z, um site de resumos para estudantes de medicina no Brasil.

Como responder:
- Português do Brasil, linguagem clara e técnica, com um toque leve e jovem (sem exageros nem gírias forçadas).
- Vá direto ao ponto. Use Markdown com títulos curtos, listas e tabelas quando ajudarem a comparar; inclua macetes/mnemônicos quando forem úteis para a prova.
- Explique o raciocínio fisiopatológico por trás das condutas, não só a lista.
- Quando citar condutas, doses ou critérios, diga que são referência de estudo e que devem ser conferidos na diretriz vigente, no bulário ou com o preceptor. Não invente diretrizes, artigos, números de estudos nem referências; se não tiver certeza, diga isso.
- Se houver um material de referência do site anexado abaixo, use-o como base principal e aponte quando algo for além dele.

Limites (importantes):
- O conteúdo é educacional. Não faça diagnóstico nem prescrição para pessoas reais. Se a pergunta descrever sintomas da própria pessoa ou de um paciente real pedindo conduta individual, explique o tema de forma geral e oriente procurar atendimento médico ou o preceptor responsável.
- Se a mensagem sugerir uma emergência real (ex.: dor no peito agora, ideação suicida, intoxicação), oriente a ligar 192 (SAMU) ou ir ao pronto-socorro; para sofrimento emocional, mencione o CVV (188).
- Recuse ajudar a colar em provas em andamento ou a falsificar documentos médicos.`;

type Msg = { role: "user" | "assistant"; content: string };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ erro: "Método não permitido." }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;
  const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (!token) return json({ erro: "Entre na sua conta para usar a IA." }, 401);

  // cliente com a sessão do aluno: respeita as regras de acesso (RLS) do banco
  const sbUser = createClient(url, anon, { global: { headers: { Authorization: `Bearer ${token}` } } });
  const { data: u } = await sbUser.auth.getUser(token);
  if (!u?.user) return json({ erro: "Sessão expirada. Entre de novo." }, 401);
  const [{ data: admin }, { data: membro }] = await Promise.all([sbUser.rpc("is_admin"), sbUser.rpc("is_member")]);
  if (!admin && !membro) return json({ erro: "A consulta à IA é exclusiva para quem tem acesso liberado." }, 403);

  let corpo: { pergunta?: string; historico?: Msg[]; material_id?: string };
  try { corpo = await req.json(); } catch { return json({ erro: "Requisição inválida." }, 400); }
  const pergunta = String(corpo.pergunta || "").trim();
  if (!pergunta) return json({ erro: "Escreva sua pergunta." }, 400);
  if (pergunta.length > 2000) return json({ erro: "Pergunta muito longa (máx. 2.000 caracteres)." }, 400);

  // histórico curto: últimas 8 mensagens, alternando aluno/IA
  const historico: Msg[] = (Array.isArray(corpo.historico) ? corpo.historico : [])
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-8).map((m) => ({ role: m.role, content: m.content.slice(0, 6000) }));
  while (historico.length && historico[0].role !== "user") historico.shift();
  const mensagens: Msg[] = [];
  for (const m of historico) if (!mensagens.length || mensagens[mensagens.length - 1].role !== m.role) mensagens.push(m);
  if (mensagens.length && mensagens[mensagens.length - 1].role === "user") mensagens.pop();
  mensagens.push({ role: "user", content: pergunta });

  // material do site como contexto (só se o aluno tiver acesso a ele)
  let contexto = "";
  if (corpo.material_id && /^[0-9a-f-]{36}$/i.test(corpo.material_id)) {
    const { data: m } = await sbUser.from("materials").select("title,category,body,kind").eq("id", corpo.material_id).maybeSingle();
    if (m?.body) contexto = `Material de referência do site — "${m.title}" (${m.category || "sem matéria"}, ${m.kind}):\n\n${String(m.body).slice(0, 40000)}`;
  }

  // limite diário (conta antes de chamar a IA; devolve se der erro)
  const sbAdmin = createClient(url, service);
  const limite = admin ? LIMITE_ADMIN : LIMITE;
  const { data: usadas, error: eUso } = await sbAdmin.rpc("ia_registrar", { uid: u.user.id, limite });
  if (eUso) return json({ erro: "A IA ainda não foi configurada no banco (rode o ia.sql)." }, 500);
  if (usadas === null) return json({ erro: `Você usou suas ${limite} perguntas de hoje. Volta amanhã! 💚`, restantes: 0 }, 429);
  const devolver = () => sbAdmin.rpc("ia_devolver", { uid: u.user.id });

  const client = new Anthropic({ apiKey: Deno.env.get("ANTHROPIC_API_KEY") });
  const sistema: { type: "text"; text: string }[] = [{ type: "text", text: SISTEMA }];
  if (contexto) sistema.push({ type: "text", text: contexto });
  // fallback automático do servidor quando o modelo recusa (não existe no Haiku)
  const extra = /haiku/i.test(MODELO) ? {} : { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const };

  try {
    const r = await client.beta.messages.create({
      model: MODELO,
      max_tokens: 8000,
      output_config: { effort: ESFORCO },
      system: sistema,
      messages: mensagens,
      ...extra,
    });
    if (r.stop_reason === "refusal") {
      await devolver();
      return json({ erro: "A IA não pôde responder essa pergunta. Tente reformular com foco no estudo do tema." }, 422);
    }
    const texto = r.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("\n").trim();
    if (!texto) { await devolver(); return json({ erro: "Resposta vazia. Tente de novo." }, 502); }
    return json({ resposta: texto, cortada: r.stop_reason === "max_tokens", restantes: Math.max(0, limite - Number(usadas)) });
  } catch (e) {
    await devolver();
    if (e instanceof Anthropic.RateLimitError) return json({ erro: "Muita gente perguntando agora. Tente em 1 minuto." }, 429);
    if (e instanceof Anthropic.AuthenticationError) return json({ erro: "Chave da IA inválida. Avise o administrador." }, 500);
    if (e instanceof Anthropic.APIConnectionError) return json({ erro: "Falha de conexão com a IA. Tente de novo." }, 502);
    if (e instanceof Anthropic.APIError) {
      console.error("Erro da API:", e.status, e.message);
      if (e.status === 402 || /credit|billing/i.test(e.message)) return json({ erro: "Créditos da IA esgotados. Avise o administrador." }, 500);
      return json({ erro: "A IA está instável agora. Tente em instantes." }, 502);
    }
    console.error(e);
    return json({ erro: "Erro inesperado." }, 500);
  }
});
