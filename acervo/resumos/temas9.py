# Lote 4 — Medicina do Trabalho, Medicina Baseada em Evidências e Medicina Laboratorial
T = []
MT = 'Medicina do Trabalho'; MBE = 'Medicina Baseada em Evidências'; LAB = 'Medicina Laboratorial'

T.append(dict(
t='Acidente de trabalho, CAT e saúde do trabalhador no SUS', m=MT, d='Conceito legal de acidente de trabalho, CAT, benefícios, estabilidade, RENAST/CEREST e notificação no SINAN.',
cobre=[(MT, 'Acidente de trabalho e CAT'), (MT, 'Saúde do trabalhador no SUS')],
fig=('fluxo', 'Acidente de trabalho: o que fazer', [
  ('Atender · registrar a relação com o trabalho no prontuário (anamnese ocupacional)', 'sky'),
  [('CAT (Previdência): empresa emite\naté o 1º dia útil (imediato se óbito);\nna omissão, o próprio trabalhador,\nsindicato, médico ou autoridade', 'sun'), ('SINAN (SUS): notificar\nacidente de trabalho (grave/fatal e\noutros agravos relacionados)', 'pink')],
  ('Afastamento > 15 dias: benefício por incapacidade acidentário (INSS, a partir do 16º dia)', 'mint'),
  ('Retorno: estabilidade de 12 meses após cessar o benefício acidentário (Lei 8.213/1991, art. 118)', 'lilac')], 'Lei 8.213/1991; Portaria de Consolidação MS nº 5/2017 (PNSTT/RENAST)'),
corpo='''## Conceito (Lei nº 8.213/1991, art. 19 a 21)
- **Acidente de trabalho típico:** ocorre pelo exercício do trabalho a serviço da empresa, provocando lesão corporal ou perturbação funcional que cause morte, perda ou redução da capacidade para o trabalho.
- **Equiparados:**
  - **doença profissional** (inerente à atividade — ex.: silicose em jateamento de areia);
  - **doença do trabalho** (adquirida pelas condições em que o trabalho é realizado — ex.: LER/DORT, PAIR);
  - acidente no local e horário de trabalho por agressão, ato de terceiros etc.;
  - **acidente de trajeto** (o tema teve mudanças legislativas; confira a regra vigente para fins previdenciários).
- **Nexo técnico epidemiológico previdenciário (NTEP):** presunção de nexo quando há associação estatística entre a CID e a atividade econômica (CNAE) da empresa.

{FIG}

## CAT — Comunicação de Acidente de Trabalho
- **Quem emite:** a empresa, até o **1º dia útil** seguinte ao acidente (de **imediato** em caso de morte).
- **Na omissão da empresa:** o próprio acidentado, dependentes, sindicato, **médico que o assistiu** ou qualquer autoridade pública podem emitir (sem prazo).
- **O médico** preenche o **atestado médico** da CAT (diagnóstico, CID, afastamento).
- **Finalidade:** previdenciária e estatística; **não depende** do afastamento.

## Direitos
- **Afastamento até 15 dias:** pago pelo empregador.
- **A partir do 16º dia:** **benefício por incapacidade temporária acidentário** (antigo auxílio-doença acidentário, espécie B91) pelo INSS.
- **Estabilidade:** **12 meses** após a cessação do benefício acidentário (art. 118 da Lei 8.213/1991).
- **FGTS:** depósitos mantidos durante o afastamento acidentário.

## Saúde do Trabalhador no SUS
- **Política Nacional de Saúde do Trabalhador e da Trabalhadora (PNSTT, 2012).**
- **RENAST:** Rede Nacional de Atenção Integral à Saúde do Trabalhador; **CEREST** (Centros de Referência em Saúde do Trabalhador) dão suporte técnico e fazem vigilância.
- **Todo trabalhador**, formal ou informal, é alvo das ações do SUS.
- **Notificação no SINAN:** acidente de trabalho (inclusive com material biológico), LER/DORT, PAIR, pneumoconioses, dermatoses ocupacionais, câncer relacionado ao trabalho, transtornos mentais relacionados ao trabalho, intoxicação exógena.

## ⚠️ Pegadinhas
- **CAT ≠ notificação no SINAN:** são sistemas diferentes (Previdência × SUS). Um não substitui o outro.
- **Trabalhador informal** não tem CAT nem benefício acidentário (se não contribuinte), mas é notificado no SINAN.
- **O médico pode emitir a CAT** se a empresa se recusar.

## 🎯 Como cai na prova
Empresa se recusa a emitir CAT para trabalhador com LER/DORT. Resposta: **o médico assistente (ou o próprio trabalhador, sindicato) pode emitir a CAT**; notificar no SINAN.

## 📚 Referências
- Brasil. Lei nº 8.213, de 24 de julho de 1991 (arts. 19 a 23 e 118).
- Brasil. Ministério da Saúde. Portaria de Consolidação nº 2/2017 (PNSTT) e nº 3/2017 (RENAST), e Portaria GM/MS nº 1.999/2023 (lista de doenças relacionadas ao trabalho).
- Mendes R (org.). Patologia do Trabalho. 3ª ed. Atheneu, 2013.''',
flash=[('Lei que define acidente de trabalho', 'Lei 8.213/1991'), ('Prazo da CAT', 'Até o 1º dia útil; imediato se óbito'), ('Quem pode emitir a CAT se a empresa não emitir', 'Trabalhador, dependentes, sindicato, médico, autoridade pública'),
 ('Doença profissional', 'Inerente à atividade (ex.: silicose)'), ('Doença do trabalho', 'Adquirida pelas condições do trabalho (ex.: LER/DORT)'), ('A partir de quando o INSS paga', '16º dia de afastamento'),
 ('Estabilidade após acidente de trabalho', '12 meses após cessar o benefício acidentário'), ('Centro de referência em saúde do trabalhador', 'CEREST'), ('Rede de saúde do trabalhador no SUS', 'RENAST'), ('NTEP', 'Presunção de nexo pela associação CID × CNAE'),
 ('CAT substitui o SINAN?', 'Não; são sistemas diferentes')],
quest='''1. Trabalhador com tendinite do ombro relacionada à atividade. A empresa se recusa a emitir a CAT. Qual é a orientação correta?
a) Sem CAT da empresa, não há como caracterizar o acidente
*b) O próprio trabalhador, o sindicato ou o médico assistente podem emitir a CAT
c) Só o juiz pode emitir
d) Basta o atestado comum
e) A CAT só é necessária se houver óbito
> Na omissão da empresa, outros legitimados podem emitir a CAT.

2. Após acidente de trabalho com afastamento de 60 dias e benefício acidentário, o trabalhador tem garantia de emprego por:
a) 30 dias
b) 6 meses
*c) 12 meses após a cessação do benefício
d) 24 meses
e) Não há estabilidade
> Art. 118 da Lei 8.213/1991.

3. Qual serviço do SUS dá suporte técnico e faz vigilância em saúde do trabalhador na região?
a) CAPS
*b) CEREST
c) SAMU
d) CTA
e) SVO
> O CEREST integra a RENAST.'''))

T.append(dict(
t='Doenças ocupacionais: LER/DORT, PAIR e pneumoconioses', m=MT, d='Principais doenças relacionadas ao trabalho, diagnóstico, nexo causal e prevenção.',
cobre=[(MT, 'Doenças ocupacionais (LER/DORT, pneumoconioses)')],
fig=('quadro', 'Doenças ocupacionais mais cobradas', [
  ('LER/DORT', 'sky', ['Movimentos repetitivos, posturas, pressão de tempo', 'Tendinites, túnel do carpo, epicondilites', 'Ergonomia, pausas, afastamento, reabilitação']),
  ('PAIR', 'sun', ['Ruído > 85 dB(A) por 8 h', 'Neurossensorial, bilateral, simétrica, irreversível', 'Entalhe em 3, 4 e 6 kHz (poupa 8 kHz)']),
  ('Silicose', 'gray', ['Sílica: mineração, jateamento, cerâmica', 'Nódulos nos lobos superiores; calcificação em "casca de ovo" hilar', 'Risco de tuberculose']),
  ('Asbestose', 'pink', ['Amianto', 'Fibrose de bases; placas pleurais', 'Mesotelioma e câncer de pulmão'])], 'Ministério da Saúde. Doenças Relacionadas ao Trabalho; Mendes R, Patologia do Trabalho'),
corpo='''## Nexo causal
- **Anamnese ocupacional** é a chave: ocupação atual e anteriores, tarefas, exposições, tempo, equipamentos de proteção, colegas afetados.
- **Classificação de Schilling:**
  - **I:** o trabalho é **causa necessária** (doenças profissionais — ex.: silicose, intoxicação por chumbo);
  - **II:** o trabalho é **fator contributivo** (ex.: doença coronariana, varizes);
  - **III:** o trabalho é **desencadeador ou agravante** de doença latente (ex.: asma, dermatite).
- **Lista de Doenças Relacionadas ao Trabalho (LDRT):** atualizada pela Portaria GM/MS nº 1.999/2023 (inclui transtornos mentais e covid-19 ocupacional, entre outras). Confira.

{FIG}

## LER/DORT
- **Fatores:** repetitividade, força, posturas inadequadas, ritmo imposto, ausência de pausas, fatores psicossociais.
- **Exemplos:** síndrome do túnel do carpo, tenossinovite de De Quervain, epicondilite lateral, tendinopatia do manguito rotador.
- **Conduta:** tratamento clínico, afastamento da exposição, **CAT** e **notificação (SINAN)**, reabilitação e intervenção no posto de trabalho.

## PAIR — Perda auditiva induzida por ruído
- **Características:** neurossensorial, quase sempre **bilateral e simétrica**, **irreversível**, não progride após cessar a exposição.
- **Audiometria:** "**entalhe**" (gota acústica) em **3, 4 e/ou 6 kHz**, com recuperação em 8 kHz.
- **Prevenção:** reduzir ruído na fonte, proteção coletiva e individual (protetores auriculares), **Programa de Conservação Auditiva**, audiometrias periódicas (NR-7).

## Pneumoconioses
- **Silicose:**
  - exposição à **sílica livre** (mineração, pedreiras, jateamento de areia, cerâmica, vidro);
  - nódulos em **lobos superiores**, linfonodos hilares com **calcificação em "casca de ovo"**;
  - **maior risco de tuberculose** (rastrear e tratar infecção latente);
  - não tem tratamento específico; afastar da exposição.
- **Asbestose:**
  - **amianto**; fibrose em **bases**, **placas pleurais** (marcador de exposição);
  - **mesotelioma** (longa latência) e câncer de pulmão (sinergismo com tabaco).
- **Classificação radiológica:** padrão **OIT** para pneumoconioses.

## ⚠️ Pegadinhas
- **PAIR poupa 8 kHz;** presbiacusia piora progressivamente nas frequências altas, inclusive 8 kHz.
- **Placa pleural** indica exposição ao amianto, não doença maligna por si.
- **Silicose + tuberculose** é associação clássica.

## 🎯 Como cai na prova
Metalúrgico com audiometria mostrando queda bilateral em 4 kHz e recuperação em 8 kHz. Diagnóstico: **PAIR**. Conduta: afastar do ruído/proteção, **notificação e CAT**.

## 📚 Referências
- Brasil. Ministério da Saúde. Doenças relacionadas ao trabalho: manual de procedimentos para os serviços de saúde, 2001; Portaria GM/MS nº 1.999/2023 (LDRT).
- Mendes R (org.). Patologia do Trabalho. 3ª ed. Atheneu, 2013.
- Brasil. Ministério do Trabalho. Norma Regulamentadora NR-7 (PCMSO).''',
flash=[('Schilling I', 'Trabalho como causa necessária'), ('Schilling II', 'Trabalho como fator contributivo'), ('Schilling III', 'Trabalho como desencadeador ou agravante'),
 ('Audiometria típica da PAIR', 'Entalhe em 3, 4 ou 6 kHz com recuperação em 8 kHz'), ('PAIR é reversível?', 'Não'), ('Lobos acometidos na silicose', 'Superiores'),
 ('Calcificação em casca de ovo', 'Linfonodos hilares na silicose'), ('Infecção associada à silicose', 'Tuberculose'), ('Marcador de exposição ao amianto', 'Placas pleurais'), ('Neoplasia típica do amianto', 'Mesotelioma'),
 ('Exemplos de LER/DORT', 'Túnel do carpo, De Quervain, epicondilite, manguito rotador')],
quest='''1. Operário de metalúrgica, exposto a ruído há 15 anos, tem audiometria com perda neurossensorial bilateral e simétrica em 4 kHz e recuperação em 8 kHz. Qual é o diagnóstico?
*a) Perda auditiva induzida por ruído
b) Presbiacusia
c) Otosclerose
d) Doença de Ménière
e) Otite média crônica
> O entalhe em 4 kHz com recuperação em 8 kHz é característico da PAIR.

2. Trabalhador de jateamento de areia com nódulos nos lobos superiores e linfonodos hilares calcificados em casca de ovo. Qual complicação deve ser rastreada?
a) Mesotelioma
*b) Tuberculose
c) Asma ocupacional
d) Sarcoidose
e) Pneumotórax
> Silicose aumenta muito o risco de tuberculose.

3. Segundo Schilling, a asma que piora no ambiente de trabalho em paciente já asmático é classificada como:
a) Grupo I
b) Grupo II
*c) Grupo III
d) Doença profissional
e) Sem relação com o trabalho
> Trabalho como desencadeador ou agravante de doença preexistente.'''))

T.append(dict(
t='Exposição ocupacional a material biológico', m=MT, d='Cuidados imediatos, avaliação do risco, PEP ao HIV, condutas para hepatites B e C e notificação.',
cobre=[(MT, 'Exposição a material biológico')],
fig=('fluxo', 'Acidente com material biológico', [
  ('Lavar com água e sabão (pele) ou soro/água (mucosa) · NÃO espremer nem usar cáusticos', 'sky'),
  ('Avaliar o tipo de exposição e o material · testar a fonte (teste rápido HIV, HBsAg, anti-HCV)\ne o acidentado', 'white'),
  [('HIV: PEP em até 72 h (ideal 2 h)\nTDF + 3TC + DTG por 28 dias\n(suspender se fonte negativa)', 'red'), ('Hepatite B: conforme vacinação\ne anti-HBs: vacina ± imunoglobulina', 'sun'), ('Hepatite C: sem profilaxia;\nacompanhar e tratar se infecção', 'lilac')],
  ('CAT + notificação no SINAN · seguimento sorológico (ex.: 30 e 90 dias)', 'lime')], 'Ministério da Saúde. PCDT PEP (versão vigente)'),
corpo='''## Risco de transmissão (percutâneo, fonte positiva — valores clássicos)
- **Hepatite B:** até **6 a 30%** (maior se HBeAg positivo) — o maior risco.
- **Hepatite C:** cerca de **1,8%**.
- **HIV:** cerca de **0,3%** (percutâneo) e 0,09% (mucosa).
- **Maior risco:** agulha oca com sangue visível, lesão profunda, agulha que estava em vaso, fonte com carga viral alta.

{FIG}

## Conduta imediata
- **Pele:** lavar com **água e sabão**; **mucosas:** água ou soro fisiológico em abundância.
- **Não** espremer, não usar álcool, éter, hipoclorito ou cáusticos.
- **Avaliar** a exposição: percutânea, mucosa, pele não íntegra (risco) × pele íntegra (sem risco).
- **Material com risco:** sangue, fluidos com sangue, sêmen, secreção vaginal, líquidos serosos, líquor, líquido amniótico, sinovial.
- **Sem risco (se sem sangue):** urina, fezes, saliva, suor, lágrima, vômito.

## HIV
- **Teste rápido da fonte** (se possível) e do acidentado.
- **PEP:** indicada se exposição de risco com fonte positiva ou desconhecida; iniciar idealmente nas **primeiras 2 h**, no máximo **72 h**.
- **Esquema preferencial:** **tenofovir (TDF) + lamivudina (3TC) + dolutegravir (DTG)** por **28 dias**.
- **Fonte testada negativa:** não indica ou suspende PEP (exceto janela imunológica suspeita).

## Hepatite B
- **Vacinado com anti-HBs ≥ 10 mUI/mL:** nada a fazer.
- **Não vacinado** e fonte HBsAg+ ou desconhecida de alto risco: **vacina + imunoglobulina (IGHAHB)**, idealmente em até 48 h (até 7 dias).
- **Vacinado sem resposta conhecida:** testar anti-HBs e agir conforme o resultado.

## Hepatite C
- **Não há profilaxia.** Acompanhar (HCV-RNA/anti-HCV) e **tratar precocemente** se houver infecção (antivirais de ação direta).

## Administrativo
- **CAT** (trabalhador formal) e **notificação compulsória** no SINAN.
- **Seguimento** sorológico e clínico; orientar uso de preservativo e evitar doação de sangue durante o seguimento.

## ⚠️ Pegadinhas
- **Hepatite B é a infecção de maior risco** no acidente perfurocortante.
- **Não reencapar agulhas** é a medida preventiva mais lembrada.
- **PEP após 72 h** não é indicada.

## 🎯 Como cai na prova
Residente se fura com agulha de paciente com HIV; residente vacinado para hepatite B com anti-HBs positivo documentado. Conduta: **lavar, PEP com TDF + 3TC + DTG por 28 dias, CAT e notificação**; nada para hepatite B.

## 📚 Referências
- Brasil. Ministério da Saúde. Protocolo Clínico e Diretrizes Terapêuticas para Profilaxia Pós-Exposição (PEP) de Risco à Infecção pelo HIV, IST e Hepatites Virais (versão vigente).
- Brasil. Ministério da Saúde. Exposição a materiais biológicos (Saúde do Trabalhador — Protocolos de Complexidade Diferenciada), 2006.''',
flash=[('Infecção de maior risco no acidente perfurocortante', 'Hepatite B'), ('Risco de HIV em acidente percutâneo', 'Cerca de 0,3%'), ('Cuidado imediato com a pele', 'Lavar com água e sabão, sem espremer'),
 ('Prazo ideal para PEP HIV', 'Até 2 h (máximo 72 h)'), ('Esquema de PEP HIV', 'TDF + 3TC + DTG por 28 dias'), ('Vacinado com anti-HBs ≥ 10', 'Nenhuma conduta para hepatite B'),
 ('Não vacinado exposto a fonte HBsAg+', 'Vacina + imunoglobulina'), ('Profilaxia para hepatite C', 'Não existe; seguir e tratar precocemente'), ('Fluidos sem risco se sem sangue', 'Urina, fezes, saliva, suor, lágrima, vômito'), ('Documentos após o acidente', 'CAT e notificação no SINAN')],
quest='''1. Enfermeira se fura com agulha oca usada em paciente com HIV em carga viral detectável. Há 1 hora do acidente. Qual é a conduta para o HIV?
*a) Lavar o local e iniciar PEP com TDF + 3TC + DTG por 28 dias
b) Aguardar a sorologia da profissional em 30 dias
c) PEP só após 72 h
d) Apenas lavar com álcool
e) Zidovudina isolada por 7 dias
> Exposição de alto risco com fonte positiva: PEP imediata.

2. Estudante não vacinado para hepatite B sofre acidente com sangue de fonte HBsAg positiva. Qual é a conduta?
a) Nada, risco baixo
*b) Vacina contra hepatite B e imunoglobulina anti-hepatite B
c) Apenas antiviral para HBV
d) Apenas a vacina em 6 meses
e) Interferon
> Não vacinado exposto a fonte positiva recebe vacina e imunoglobulina.

3. Qual infecção NÃO tem profilaxia pós-exposição disponível?
a) HIV
b) Hepatite B
*c) Hepatite C
d) Tétano
e) Sífilis
> Para hepatite C, faz-se seguimento e tratamento precoce se houver infecção.'''))

T.append(dict(
t='Tipos de estudo e níveis de evidência', m=MBE, d='Desenhos observacionais e experimentais, vantagens e limitações, pirâmide de evidência e sistema GRADE.',
cobre=[(MBE, 'Tipos de estudo'), (MBE, 'Níveis de evidência')],
fig=('quadro', 'Desenhos de estudo', [
  ('Descritivos', 'gray', ['Relato e série de casos', 'Ecológico (dados de grupos)', 'Gera hipóteses']),
  ('Observacionais analíticos', 'sky', ['Transversal: prevalência (exposição e desfecho no mesmo momento)', 'Caso-controle: parte do desfecho → OR; doenças raras', 'Coorte: parte da exposição → incidência, RR']),
  ('Experimental', 'mint', ['Ensaio clínico randomizado', 'Investigador aloca a intervenção', 'Melhor para causalidade de tratamento']),
  ('Síntese', 'sun', ['Revisão sistemática', 'Metanálise (combina estatisticamente)', 'Topo da pirâmide'])], 'Fletcher, Epidemiologia Clínica; GRADE Working Group'),
corpo='''## Estudos observacionais
- **Transversal (seccional, prevalência):** exposição e desfecho medidos **ao mesmo tempo**; mede **prevalência**; não estabelece temporalidade. Medida: razão de prevalências.
- **Caso-controle:** parte de **doentes (casos)** e **não doentes (controles)** e busca a exposição **no passado**; bom para **doenças raras** e de longa latência; mede **odds ratio**; sujeito a **viés de memória** e de seleção dos controles.
- **Coorte:** parte da **exposição** e acompanha até o desfecho; mede **incidência** e **risco relativo**; bom para **exposições raras** e múltiplos desfechos; caro e demorado (prospectiva) ou depende de registros (retrospectiva/histórica).
- **Ecológico:** unidade é o grupo (país, cidade); sujeito à **falácia ecológica**.

## Estudos experimentais
- **Ensaio clínico randomizado (ECR):** o pesquisador **aloca** a intervenção por sorteio; controla confundidores conhecidos e **desconhecidos**.
- **Elementos de qualidade:** randomização, **sigilo da alocação**, **cegamento**, análise por **intenção de tratar**, seguimento completo.
- **Fases de ensaios de medicamentos:**
  - **I:** segurança e farmacocinética em poucos voluntários (geralmente saudáveis);
  - **II:** eficácia preliminar e dose em pequeno grupo de doentes;
  - **III:** eficácia comparativa em grande grupo (registro);
  - **IV:** pós-comercialização (farmacovigilância).

{FIG}

## Níveis de evidência
- **Pirâmide clássica (do mais alto):** revisão sistemática/metanálise de ECR → ECR → coorte → caso-controle → série de casos → opinião de especialista.
- **GRADE (qualidade/certeza da evidência):** alta, moderada, baixa, muito baixa.
  - ECR começa como **alta** e pode **rebaixar** por risco de viés, inconsistência, evidência indireta, imprecisão e viés de publicação.
  - Observacional começa como **baixa** e pode **subir** (grande magnitude de efeito, gradiente dose-resposta, confundimento que reduziria o efeito).
- **Força da recomendação (GRADE):** **forte** ou **condicional (fraca)** — considera evidência, benefícios e danos, valores e custos.

## ⚠️ Pegadinhas
- **Caso-controle não calcula incidência nem RR** diretamente (usa OR).
- **Coorte retrospectiva** continua sendo coorte (parte da exposição).
- **Transversal** não prova causalidade (não há temporalidade).

## 🎯 Como cai na prova
"Pesquisadores selecionaram 200 pacientes com câncer de pâncreas e 400 sem, e investigaram exposição prévia a solventes." Desenho: **caso-controle**; medida: **OR**.

## 📚 Referências
- Fletcher RH, Fletcher SW, Fletcher GS. Epidemiologia Clínica: Elementos Essenciais. 5ª ed. Artmed, 2014.
- Guyatt GH et al. GRADE: an emerging consensus on rating quality of evidence and strength of recommendations. BMJ, 2008.
- Brasil. Ministério da Saúde. Diretrizes metodológicas: Sistema GRADE, 2014.''',
flash=[('Estudo que mede prevalência', 'Transversal'), ('Estudo que parte do desfecho', 'Caso-controle'), ('Estudo que parte da exposição', 'Coorte'),
 ('Medida do caso-controle', 'Odds ratio'), ('Medida da coorte', 'Risco relativo (incidência)'), ('Melhor desenho para doença rara', 'Caso-controle'),
 ('Melhor desenho para exposição rara', 'Coorte'), ('Principal vantagem do ECR', 'Randomização controla confundidores conhecidos e desconhecidos'), ('Fase IV de ensaio clínico', 'Pós-comercialização (farmacovigilância)'), ('Falácia ecológica', 'Inferir para o indivíduo o que foi visto no grupo'),
 ('GRADE: nível inicial do observacional', 'Baixo'), ('Força de recomendação no GRADE', 'Forte ou condicional')],
quest='''1. Pesquisadores acompanharam 5.000 trabalhadores expostos e não expostos a benzeno por 20 anos e compararam a incidência de leucemia. Qual é o desenho do estudo?
a) Caso-controle
*b) Coorte
c) Transversal
d) Ecológico
e) Ensaio clínico
> Parte da exposição e acompanha até o desfecho: coorte.

2. Para investigar fatores associados a uma doença muito rara, o desenho mais eficiente é:
a) Coorte prospectiva
*b) Caso-controle
c) Ensaio clínico randomizado
d) Transversal
e) Série de casos
> O caso-controle parte dos doentes e é eficiente para doenças raras.

3. No sistema GRADE, a certeza de evidência de um ensaio clínico randomizado pode ser rebaixada por:
a) Grande magnitude de efeito
b) Gradiente dose-resposta
*c) Risco de viés, inconsistência, evidência indireta, imprecisão ou viés de publicação
d) Tamanho amostral grande
e) Cegamento duplo
> Esses são os 5 domínios que rebaixam a certeza no GRADE.'''))

T.append(dict(
t='Medidas de associação e de efeito: RR, OR, RRA e NNT', m=MBE, d='Como calcular e interpretar risco relativo, odds ratio, redução absoluta e relativa do risco, NNT, NNH e intervalo de confiança.',
cobre=[(MBE, 'Medidas de associação (RR, OR, NNT)')],
fig=('quadro', 'Fórmulas essenciais', [
  ('Risco', 'sky', ['Risco = casos ÷ total do grupo', 'RR = risco nos expostos ÷ risco nos não expostos', 'RR = 1: sem associação']),
  ('Odds', 'sun', ['Odds = eventos ÷ não eventos', 'OR = (a × d) ÷ (b × c)', 'OR ≈ RR quando a doença é rara']),
  ('Tratamento', 'mint', ['RRA = risco controle − risco tratado', 'RRR = RRA ÷ risco controle', 'NNT = 1 ÷ RRA']),
  ('Significância', 'pink', ['IC 95% do RR/OR contém 1: não significativo', 'IC da diferença contém 0: não significativo', 'p < 0,05 (convencional)'])], 'Fletcher, Epidemiologia Clínica; Medronho, Epidemiologia'),
corpo='''## Tabela 2 × 2 (exposição × desfecho)
| | Doente | Não doente |
|---|---|---|
| **Exposto** | a | b |
| **Não exposto** | c | d |

- **Risco nos expostos** = a ÷ (a + b); **nos não expostos** = c ÷ (c + d).
- **RR** = [a ÷ (a + b)] ÷ [c ÷ (c + d)].
- **OR** = (a × d) ÷ (b × c).

{FIG}

## Interpretação
- **RR ou OR = 1:** sem associação.
- **> 1:** fator de risco. **< 1:** fator de proteção.
- **Risco atribuível (diferença de riscos)** = risco expostos − risco não expostos.

## Exemplo de tratamento
- **ECR:** mortalidade de **10%** no grupo controle e **6%** no grupo tratado.
- **RR** = 0,06 ÷ 0,10 = **0,6** (o tratado tem 60% do risco do controle).
- **RRR** = 1 − 0,6 = **40%**.
- **RRA** = 10% − 6% = **4%** (0,04).
- **NNT** = 1 ÷ 0,04 = **25** → é preciso tratar 25 pacientes para evitar 1 morte.
- **NNH** (número necessário para causar dano) = 1 ÷ aumento absoluto do risco de efeito adverso.

## Por que o absoluto importa
- **A mesma RRR de 40%** pode significar NNT de 25 (risco basal 10%) ou NNT de 2.500 (risco basal 0,1%).
- **Propagandas e manchetes** costumam usar a **redução relativa**, que parece maior.

## Intervalo de confiança e p
- **IC 95%:** faixa de valores compatíveis com os dados; **se o IC do RR/OR incluir 1**, o resultado **não é estatisticamente significativo**.
- **Valor de p:** probabilidade de observar resultado igual ou mais extremo se a hipótese nula fosse verdadeira; p < 0,05 é o limite convencional. **Não mede** a magnitude nem a importância clínica.
- **Erro tipo I (α):** falso-positivo (concluir efeito que não existe). **Erro tipo II (β):** falso-negativo. **Poder** = 1 − β.

## ⚠️ Pegadinhas
- **OR superestima o RR** quando o desfecho é comum.
- **Significância estatística ≠ relevância clínica.**
- **NNT sempre é arredondado para cima** (não se trata fração de paciente).

## 🎯 Como cai na prova
Medicamento reduz AVC de 4% para 3%. RRA = 1%; **NNT = 100**; RRR = 25%.

## 📚 Referências
- Fletcher RH, Fletcher SW, Fletcher GS. Epidemiologia Clínica: Elementos Essenciais. 5ª ed. Artmed, 2014.
- Medronho RA et al. Epidemiologia. 2ª ed. Atheneu, 2009.
- Straus SE et al. Evidence-Based Medicine: How to Practice and Teach EBM. 5ª ed. Elsevier, 2018.''',
flash=[('Fórmula do RR', 'Risco nos expostos ÷ risco nos não expostos'), ('Fórmula do OR', '(a × d) ÷ (b × c)'), ('Quando OR ≈ RR', 'Doença rara'),
 ('Fórmula do NNT', '1 ÷ redução absoluta do risco'), ('RRA', 'Risco controle − risco tratado'), ('RRR', 'RRA ÷ risco do controle (ou 1 − RR)'),
 ('IC 95% do RR contém 1', 'Não significativo'), ('Erro tipo I', 'Falso-positivo (α)'), ('Erro tipo II', 'Falso-negativo (β)'), ('Poder do estudo', '1 − β'),
 ('RR = 0,7', 'Redução de 30% no risco (proteção)')],
quest='''1. Em um ensaio clínico, a mortalidade foi de 20% no grupo placebo e 15% no grupo tratado. Qual é o NNT?
a) 5
b) 10
*c) 20
d) 25
e) 33
> RRA = 20% − 15% = 5% = 0,05; NNT = 1 ÷ 0,05 = 20.

2. Um estudo relata RR = 0,80 (IC 95%: 0,62 a 1,05) para eventos cardiovasculares. Qual é a interpretação?
a) Redução significativa de 20% do risco
*b) Resultado não estatisticamente significativo, pois o IC inclui 1
c) Aumento de 80% do risco
d) NNT de 80
e) O tratamento é prejudicial
> Se o IC do RR inclui 1, não há significância estatística.

3. Em um caso-controle, 40 de 100 casos e 20 de 100 controles eram tabagistas. Qual é o OR?
a) 2,0
*b) 2,67
c) 1,5
d) 0,5
e) 4,0
> OR = (40 × 80) ÷ (60 × 20) = 3.200 ÷ 1.200 ≈ 2,67.'''))

T.append(dict(
t='Vieses, confundimento e leitura crítica de artigos', m=MBE, d='Principais vieses (seleção, informação, confusão), validade interna e externa e roteiro de leitura crítica de um ECR.',
cobre=[(MBE, 'Vieses'), (MBE, 'Leitura crítica de artigos')],
fig=('quadro', 'Erros em pesquisa', [
  ('Viés de seleção', 'pink', ['Grupos diferem na origem', 'Ex.: voluntários, perdas de seguimento, Berkson (hospitalar)', 'Controle: randomização, seguimento completo']),
  ('Viés de informação', 'sun', ['Erro na medida de exposição/desfecho', 'Ex.: memória (caso-controle), aferição, observador', 'Controle: cegamento, instrumentos padronizados']),
  ('Confundimento', 'lilac', ['3ª variável ligada à exposição e ao desfecho', 'Ex.: café-câncer de pulmão (tabagismo)', 'Controle: randomização, pareamento, estratificação, ajuste']),
  ('Erro aleatório', 'sky', ['Acaso', 'Reduz com amostra maior', 'Avaliado por IC e p'])], 'Fletcher; Sackett; CONSORT 2025'),
corpo='''## Validade
- **Validade interna:** o resultado é verdadeiro **para a população estudada** (ausência de vieses).
- **Validade externa (generalização):** o resultado se aplica **a outros pacientes** (ex.: ao seu paciente).
- **Erro sistemático (viés)** não diminui com amostra maior; **erro aleatório** diminui.

{FIG}

## Outros vieses importantes
- **Viés de publicação:** estudos "positivos" são mais publicados (avaliar com funnel plot na metanálise).
- **Viés de tempo de antecipação e de duração:** em estudos de rastreamento.
- **Viés do trabalhador sadio:** trabalhadores são mais saudáveis que a população geral.
- **Efeito Hawthorne:** participantes mudam o comportamento por saberem que estão sendo observados.
- **Causalidade reversa:** o desfecho causa a "exposição" (comum em transversais).

## Critérios de causalidade de Bradford Hill (resumo)
- **Força da associação**, **consistência**, especificidade, **temporalidade** (o único obrigatório), gradiente biológico (dose-resposta), plausibilidade, coerência, evidência experimental e analogia.

## Roteiro de leitura crítica de um ECR
1. **A pergunta é clara (PICO)?** População, Intervenção, Comparação, Outcome (desfecho).
2. **A alocação foi aleatória e sigilosa?**
3. **Os grupos eram semelhantes no início** (tabela 1)?
4. **Houve cegamento** (paciente, equipe, avaliador)?
5. **O seguimento foi completo?** Perdas < 20% e balanceadas.
6. **Análise por intenção de tratar?** (todos analisados no grupo para o qual foram randomizados; preserva a randomização).
7. **Desfechos clinicamente relevantes?** Desfechos duros (morte, IAM) × substitutos (colesterol, HbA1c).
8. **Resultados:** magnitude (RRA, NNT) e precisão (IC).
9. **Aplicabilidade:** meus pacientes são parecidos? Benefícios superam danos e custos?
- **Checklists:** CONSORT (ECR), STROBE (observacionais), PRISMA (revisões sistemáticas), STARD (diagnóstico).

## ⚠️ Pegadinhas
- **Confundidor não é viés de seleção:** é uma variável associada à exposição e ao desfecho, fora da cadeia causal.
- **Análise por protocolo** superestima o efeito em ensaios de superioridade.
- **Desfecho substituto** bom nem sempre se traduz em benefício real.

## 🎯 Como cai na prova
"Estudo observou associação entre consumo de café e câncer de pulmão, que desapareceu após ajuste para tabagismo." Fenômeno: **confundimento** (tabagismo).

## 📚 Referências
- Fletcher RH, Fletcher SW, Fletcher GS. Epidemiologia Clínica: Elementos Essenciais. 5ª ed. Artmed, 2014.
- Hill AB. The environment and disease: association or causation? Proc R Soc Med, 1965.
- Hopewell S et al. CONSORT 2025 statement. BMJ, 2025; Page MJ et al. PRISMA 2020 statement. BMJ, 2021.''',
flash=[('Viés que não diminui com amostra maior', 'Erro sistemático (viés)'), ('Viés típico do caso-controle', 'Viés de memória'), ('Confundidor', 'Variável associada à exposição e ao desfecho, fora da cadeia causal'),
 ('Como a randomização ajuda', 'Distribui confundidores conhecidos e desconhecidos'), ('Análise por intenção de tratar', 'Cada paciente analisado no grupo em que foi randomizado'), ('Único critério obrigatório de Bradford Hill', 'Temporalidade'),
 ('Efeito Hawthorne', 'Mudança de comportamento por ser observado'), ('Checklist de ECR', 'CONSORT'), ('Checklist de revisão sistemática', 'PRISMA'), ('Validade externa', 'Capacidade de generalizar o resultado'),
 ('PICO', 'População, Intervenção, Comparação, Desfecho')],
quest='''1. Estudo mostrou associação entre portar isqueiro e câncer de pulmão, que desapareceu após ajuste para tabagismo. Esse fenômeno é chamado de:
a) Viés de memória
*b) Confundimento
c) Viés de publicação
d) Erro aleatório
e) Causalidade reversa
> O tabagismo se associa ao isqueiro e ao câncer: é o confundidor.

2. Em um ECR, a análise incluiu cada paciente no grupo para o qual foi sorteado, independentemente de ter tomado o medicamento. Essa análise é chamada de:
*a) Intenção de tratar
b) Por protocolo
c) Análise de subgrupo
d) Análise interina
e) Análise de sensibilidade
> A intenção de tratar preserva os benefícios da randomização.

3. Dos critérios de Bradford Hill, qual é indispensável para inferir causalidade?
a) Força da associação
b) Especificidade
*c) Temporalidade
d) Analogia
e) Plausibilidade biológica
> A causa precisa preceder o efeito.'''))

T.append(dict(
t='Hemograma: interpretação', m=LAB, d='Série vermelha, índices hematimétricos, série branca (desvio à esquerda, linfocitose, eosinofilia) e plaquetas.',
cobre=[(LAB, 'Hemograma')],
fig=('quadro', 'Hemograma: leitura rápida', [
  ('Série vermelha', 'red', ['Hb, Ht, hemácias', 'VCM: micro < 80, macro > 100 fL', 'HCM, RDW (anisocitose ↑ na ferropenia)', 'Reticulócitos: produção medular']),
  ('Série branca', 'sky', ['Neutrofilia: bacteriana, corticoide, estresse', 'Desvio à esquerda: bastões ↑', 'Linfocitose: viroses, coqueluche, LLC', 'Eosinofilia: parasitoses, alergia, drogas']),
  ('Plaquetas', 'sun', ['Normal 150 a 450 mil', 'Trombocitopenia: PTI, dengue, sepse, hiperesplenismo', 'Pseudotrombocitopenia por EDTA', 'Trombocitose reativa: ferropenia, inflamação'])], 'Failace, Hemograma; Hoffbrand, Hematologia'),
corpo='''## Série vermelha
- **Anemia (OMS):** Hb < 13 g/dL (homem), < 12 g/dL (mulher não gestante), < 11 g/dL (gestante).
- **VCM:** classifica em microcítica (< 80 fL), normocítica e macrocítica (> 100 fL) — ver resumo de anemias.
- **RDW:** variação do tamanho das hemácias; **alto na ferropenia**, normal no traço talassêmico.
- **Índice de Mentzer** (VCM ÷ hemácias em milhões): **< 13** sugere talassemia; **> 13**, ferropenia.
- **Reticulócitos:** avaliam a resposta medular — **altos** na hemólise e no sangramento agudo; **baixos** na falta de produção (ferropenia, deficiência de B12, aplasia).
- **Policitemia:** Ht elevado; primária (policitemia vera — JAK2) ou secundária (hipoxemia, tabagismo, tumores produtores de EPO).

{FIG}

## Série branca
- **Leucocitose com neutrofilia:** infecção bacteriana, inflamação, **corticoide** (demarginação), estresse, tabagismo.
- **Desvio à esquerda:** aumento de formas jovens (bastões, metamielócitos) — infecção bacteriana.
- **Reação leucemoide:** leucocitose > 50.000 reacional (diferenciar de LMC: fosfatase alcalina leucocitária alta na reação, baixa na LMC; BCR-ABL).
- **Neutropenia:** < 1.500; grave < 500 (risco de infecção — neutropenia febril).
- **Linfocitose:** viroses (mononucleose com linfócitos atípicos), coqueluche, tuberculose, LLC.
- **Linfopenia:** HIV, corticoide, sepse, covid-19.
- **Eosinofilia:** parasitoses com ciclo pulmonar/tecidual (estrongiloidíase, ancilostomíase, toxocaríase), alergias, **reação a drogas (DRESS)**, insuficiência adrenal, neoplasias.
- **Blastos no sangue periférico:** suspeitar de **leucemia aguda** — encaminhamento urgente.

## Plaquetas
- **Trombocitopenia:** < 150.000. Sangramento espontâneo é raro acima de 20 a 30 mil.
- **Causas:** PTI, dengue, sepse/CIVD, hiperesplenismo (cirrose), drogas (heparina — TIH), PTT, aplasia, leucemia.
- **Pseudotrombocitopenia:** agregação pelo EDTA — repetir com citrato e olhar o esfregaço.
- **Trombocitose:** reativa (ferropenia, inflamação, pós-esplenectomia) ou primária (trombocitemia essencial).

## ⚠️ Pegadinhas
- **Leucocitose após corticoide** não é infecção necessariamente.
- **Pancitopenia:** pense em aplasia, infiltração medular, deficiência de B12/folato, hiperesplenismo, HIV.
- **Sempre peça o esfregaço** diante de alterações inesperadas (esquizócitos na microangiopatia, blastos, linfócitos atípicos).

## 🎯 Como cai na prova
Hb 9, VCM 68, RDW 18, ferritina 8. Diagnóstico: **anemia ferropriva** (microcítica, RDW alto).

## 📚 Referências
- Failace R. Hemograma: manual de interpretação. 6ª ed. Artmed, 2015.
- Hoffbrand AV, Moss PAH. Fundamentos em Hematologia de Hoffbrand. 7ª ed. Artmed, 2018.
- World Health Organization. Haemoglobin concentrations for the diagnosis of anaemia, 2011 (e guideline 2024).''',
flash=[('Anemia no homem (OMS)', 'Hb < 13 g/dL'), ('Anemia na mulher não gestante', 'Hb < 12 g/dL'), ('VCM de microcitose', '< 80 fL'),
 ('RDW alto com microcitose', 'Ferropenia'), ('Índice de Mentzer < 13', 'Sugere talassemia'), ('Reticulócitos altos', 'Hemólise ou sangramento agudo'),
 ('Desvio à esquerda', 'Aumento de bastões e formas jovens (bacteriana)'), ('Neutropenia grave', '< 500/mm³'), ('Linfócitos atípicos', 'Mononucleose (e outras viroses)'), ('Eosinofilia: causas', 'Parasitoses teciduais, alergia, drogas (DRESS)'),
 ('Pseudotrombocitopenia', 'Agregação por EDTA; repetir com citrato'), ('Blastos no sangue periférico', 'Suspeita de leucemia aguda')],
quest='''1. Mulher com Hb 9,5 g/dL, VCM 70 fL, RDW 19% e ferritina 6 ng/mL. Qual é o diagnóstico?
*a) Anemia ferropriva
b) Traço talassêmico
c) Anemia de doença crônica
d) Anemia megaloblástica
e) Anemia hemolítica
> Microcitose com RDW alto e ferritina baixa: ferropenia.

2. Paciente em uso de prednisona 60 mg/dia, afebril, sem foco infeccioso, com leucócitos de 14.000 e neutrofilia sem desvio. Qual é a explicação mais provável?
a) Sepse oculta
*b) Efeito do corticoide (demarginação de neutrófilos)
c) Leucemia mieloide crônica
d) Reação leucemoide
e) Erro laboratorial
> Corticoides causam neutrofilia por demarginação.

3. Exame mostra plaquetas de 40.000 em paciente assintomático, sem sangramento, com esfregaço mostrando agregados plaquetários. Qual é a conduta?
a) Transfusão de plaquetas
b) Corticoide para PTI
*c) Repetir a contagem em tubo com citrato (pseudotrombocitopenia por EDTA)
d) Biópsia de medula
e) Esplenectomia
> Agregados no esfregaço sugerem pseudotrombocitopenia.'''))

T.append(dict(
t='Gasometria arterial e distúrbios ácido-base', m='Nefrologia', d='Interpretação em passos: pH, distúrbio primário, compensação esperada, ânion gap, delta/delta e causas.',
cobre=[('Nefrologia', 'Distúrbios ácido-base'), (LAB, 'Gasometria arterial')],
fig=('fluxo', 'Gasometria em 5 passos', [
  ('1. pH: < 7,35 acidemia · > 7,45 alcalemia', 'sky'),
  ('2. Distúrbio primário: HCO₃ (metabólico) ou PaCO₂ (respiratório)?', 'white'),
  ('3. Compensação esperada: acidose metabólica → PaCO₂ = 1,5 × HCO₃ + 8 ± 2 (Winter)', 'sun'),
  ('4. Acidose metabólica: ânion gap = Na − (Cl + HCO₃) · normal ≈ 12 (corrigir pela albumina)', 'pink'),
  ('5. AG alto: delta/delta = (AG − 12) ÷ (24 − HCO₃) · < 1 acidose hiperclorêmica associada;\n> 2 alcalose metabólica associada', 'lilac')], 'Berend K et al., NEJM 2014; Kraut & Madias'),
corpo='''## Valores de referência
- **pH** 7,35 a 7,45 · **PaCO₂** 35 a 45 mmHg · **HCO₃** 22 a 26 mEq/L · **PaO₂** 80 a 100 mmHg (ar ambiente, adulto jovem).

{FIG}

## Compensações esperadas
| Distúrbio primário | Compensação |
|---|---|
| **Acidose metabólica** | PaCO₂ = 1,5 × HCO₃ + 8 ± 2 (fórmula de Winter) |
| **Alcalose metabólica** | PaCO₂ ↑ ≈ 0,7 × ΔHCO₃ |
| **Acidose respiratória aguda** | HCO₃ ↑ 1 para cada 10 de PaCO₂ |
| **Acidose respiratória crônica** | HCO₃ ↑ 3,5 a 4 para cada 10 de PaCO₂ |
| **Alcalose respiratória aguda** | HCO₃ ↓ 2 para cada 10 de PaCO₂ |
| **Alcalose respiratória crônica** | HCO₃ ↓ 4 a 5 para cada 10 de PaCO₂ |

- **Compensação fora do esperado** indica **distúrbio misto**.
- **A compensação nunca normaliza totalmente o pH** (exceto alcalose respiratória crônica, às vezes).

## Acidose metabólica
- **Ânion gap (AG) = Na − (Cl + HCO₃);** normal cerca de 8 a 12.
- **Correção pela albumina:** AG corrigido = AG + 2,5 × (4 − albumina).
- **AG aumentado (normoclorêmica) — mnemônico MUDPILES/GOLDMARK:**
  - **cetoacidose** (diabética, alcoólica, jejum);
  - **acidose lática** (choque, sepse, metformina);
  - **uremia** (DRC avançada);
  - **intoxicações:** metanol, etilenoglicol, salicilato, paracetamol (5-oxoprolina).
- **AG normal (hiperclorêmica):**
  - **diarreia** (perda de HCO₃);
  - **acidose tubular renal**;
  - **soro fisiológico em grande volume**;
  - ureterossigmoidostomia, acetazolamida.
- **Gap osmolar aumentado** (> 10): metanol, etilenoglicol.

## Alcalose metabólica
- **Cloreto-responsiva** (Cl urinário < 20): **vômitos**, sonda nasogástrica, diuréticos (após efeito), pós-hipercapnia → trata com **soro fisiológico e KCl**.
- **Cloreto-resistente** (Cl urinário > 20): hiperaldosteronismo, Cushing, Bartter/Gitelman, diuréticos em uso.

## Distúrbios respiratórios
- **Acidose respiratória:** hipoventilação (DPOC, sedação, doença neuromuscular, obesidade-hipoventilação).
- **Alcalose respiratória:** hiperventilação (ansiedade, dor, sepse inicial, TEP, gestação, cirrose, **intoxicação por salicilato** — que também causa acidose metabólica).

## ⚠️ Pegadinhas
- **Albumina baixa mascara AG alto.**
- **Salicilato:** alcalose respiratória + acidose metabólica com AG alto.
- **Vômitos:** alcalose metabólica hipoclorêmica e hipocalêmica.

## 🎯 Como cai na prova
pH 7,20, PaCO₂ 25, HCO₃ 10, Na 140, Cl 100. AG = 30 (alto); Winter: 1,5 × 10 + 8 = 23 ± 2 → PaCO₂ 25 adequada. Delta/delta = (30 − 12) ÷ (24 − 10) ≈ 1,3 → **acidose metabólica pura com AG alto** (ex.: cetoacidose).

## 📚 Referências
- Berend K, de Vries APJ, Gans ROB. Physiological Approach to Assessment of Acid–Base Disturbances. N Engl J Med, 2014.
- Kraut JA, Madias NE. Metabolic acidosis: pathophysiology, diagnosis and management. Nat Rev Nephrol, 2010.''',
flash=[('Fórmula de Winter', 'PaCO₂ esperada = 1,5 × HCO₃ + 8 ± 2'), ('Ânion gap', 'Na − (Cl + HCO₃); normal ≈ 12'), ('Correção do AG pela albumina', 'AG + 2,5 × (4 − albumina)'),
 ('Causas de acidose com AG alto', 'Cetoacidose, lática, uremia, metanol, etilenoglicol, salicilato'), ('Causas de acidose com AG normal', 'Diarreia, acidose tubular renal, SF em excesso'), ('Delta/delta < 1', 'Acidose hiperclorêmica associada'),
 ('Delta/delta > 2', 'Alcalose metabólica associada'), ('Alcalose dos vômitos', 'Metabólica, hipoclorêmica, hipocalêmica; responde a SF'), ('Salicilato na gasometria', 'Alcalose respiratória + acidose metabólica com AG alto'), ('Compensação da acidose respiratória crônica', 'HCO₃ ↑ 3,5 a 4 por 10 de PaCO₂'),
 ('Gap osmolar alto', 'Metanol ou etilenoglicol')],
quest='''1. Paciente com pH 7,25, PaCO₂ 30 mmHg, HCO₃ 13 mEq/L, Na 138, Cl 110. Qual é o diagnóstico?
*a) Acidose metabólica com ânion gap normal, compensada
b) Acidose metabólica com ânion gap alto
c) Acidose respiratória aguda
d) Alcalose metabólica
e) Distúrbio misto com acidose respiratória
> AG = 138 − (110 + 13) = 15 (normal ou limítrofe); Winter: 1,5 × 13 + 8 = 27,5 ± 2; PaCO₂ 30 é compatível (limite). Causa típica: diarreia.

2. Paciente com vômitos incoercíveis há 4 dias apresenta pH 7,52, HCO₃ 38, K 2,9 e cloro urinário de 10 mEq/L. Qual é o tratamento?
a) Bicarbonato de sódio
*b) Soro fisiológico e reposição de potássio
c) Espironolactona
d) Acetazolamida como primeira linha
e) Restrição hídrica
> Alcalose metabólica cloreto-responsiva: SF e KCl.

3. Qual intoxicação causa alcalose respiratória e acidose metabólica com ânion gap alto simultaneamente?
a) Benzodiazepínico
b) Opioide
*c) Salicilato
d) Organofosforado
e) Lítio
> O salicilato estimula o centro respiratório e causa acidose metabólica.'''))

T.append(dict(
t='Cálcio, magnésio e fósforo', m='Endocrinologia e Metabologia', d='Hipercalcemia (hiperparatireoidismo e neoplasia), hipocalcemia, hipomagnesemia e hipofosfatemia: diagnóstico e tratamento de urgência.',
cobre=[('Endocrinologia e Metabologia', 'Hiperparatireoidismo e cálcio'), (LAB, 'Eletrólitos'), ('Medicina Intensiva', 'Distúrbios eletrolíticos graves')],
fig=('quadro', 'Distúrbios do cálcio', [
  ('Hipercalcemia: causas', 'sun', ['PTH alto: hiperparatireoidismo primário (ambulatorial)', 'PTH baixo: neoplasia (PTHrP, metástases), vitamina D, granulomatoses', '> 90% dos casos: hiperparatireoidismo ou câncer']),
  ('Hipercalcemia grave', 'red', ['SF 0,9% vigoroso', 'Calcitonina (efeito rápido, curto)', 'Bisfosfonato IV (zoledronato) ou denosumabe', 'Diálise se refratária']),
  ('Hipocalcemia', 'sky', ['Chvostek, Trousseau, tetania, QT longo', 'Pós-tireoidectomia, hipomagnesemia, pancreatite', 'Gluconato de cálcio IV se sintomática'])], 'Endocrine Society; KDIGO; Walker & Shoback NEJM 2016'),
corpo='''## Cálcio
- **Corrigir pela albumina:** Ca corrigido = Ca medido + 0,8 × (4 − albumina). O **cálcio iônico** é o padrão.
- **Hipercalcemia — sintomas:** "**pedras, ossos, gemidos abdominais e queixas psíquicas**" — litíase, dor óssea, constipação, náuseas, poliúria, confusão; **QT curto**.

{FIG}

## Hiperparatireoidismo primário
- **Causa mais comum de hipercalcemia ambulatorial;** adenoma único em ~85%.
- **Laboratório:** Ca alto com **PTH alto ou inapropriadamente normal**, fósforo baixo, calciúria normal/alta.
- **Diferencial:** hipercalcemia hipocalciúrica familiar (calciúria muito baixa).
- **Localização:** cintilografia com sestamibi e ultrassom (para planejar a cirurgia, não para diagnosticar).
- **Indicações de paratireoidectomia (assintomático, resumo):** Ca > 1 mg/dL acima do limite, osteoporose ou fratura vertebral, TFG < 60, litíase ou calciúria alta, idade < 50 anos.

## Hipercalcemia da malignidade
- **Causa mais comum em internados.** Mecanismos: **PTHrP** (carcinoma epidermoide, mama, rim), metástases osteolíticas, mieloma, calcitriol (linfomas).
- **PTH suprimido.** Prognóstico reservado.

## Tratamento da hipercalcemia grave (> 14 mg/dL ou sintomática)
1. **Soro fisiológico** vigoroso (o paciente está desidratado pela poliúria).
2. **Calcitonina** (efeito em horas, taquifilaxia em 48 h).
3. **Bisfosfonato IV** (zoledronato; efeito em 2 a 4 dias) ou **denosumabe** (se DRC).
4. **Corticoide:** se mediada por vitamina D (linfoma, granulomatoses).
5. **Furosemida:** só após hidratação, se hipervolemia.
6. **Hemodiálise:** casos refratários ou com insuficiência renal.

## Hipocalcemia
- **Sinais:** parestesias periorais, **Chvostek** (contração facial à percussão do nervo facial), **Trousseau** (espasmo carpal com manguito), tetania, convulsões, **QT longo**.
- **Causas:** **hipoparatireoidismo pós-tireoidectomia**, hipomagnesemia, deficiência de vitamina D, DRC, pancreatite, transfusão maciça (citrato), síndrome da fome óssea.
- **Tratamento:** sintomática → **gluconato de cálcio 10% IV** (1 a 2 ampolas em 10 a 20 min, depois infusão); corrigir magnésio; reposição oral e calcitriol conforme a causa.

## Magnésio e fósforo
- **Hipomagnesemia:** diuréticos, etilismo, **inibidores da bomba de prótons**, diarreia. Causa **hipocalemia e hipocalcemia refratárias**. Grave ou com arritmia (torsades): **sulfato de magnésio IV**.
- **Hipofosfatemia:** **síndrome de realimentação**, tratamento da CAD, etilismo. Grave (< 1 mg/dL): fraqueza muscular, insuficiência respiratória, rabdomiólise, hemólise → reposição IV.
- **Hiperfosfatemia:** DRC, lise tumoral, rabdomiólise.

## ⚠️ Pegadinhas
- **Hipocalemia que não corrige:** dose o **magnésio**.
- **Albumina baixa** dá falsa hipocalcemia: use o corrigido ou o iônico.
- **Furosemida antes de hidratar** na hipercalcemia piora a desidratação.

## 🎯 Como cai na prova
Tabagista com carcinoma epidermoide de pulmão, confuso, Ca 15,2, PTH suprimido. Diagnóstico: **hipercalcemia humoral (PTHrP)**. Conduta: **SF vigoroso, calcitonina e zoledronato**.

## 📚 Referências
- Walker MD, Silverberg SJ. Primary hyperparathyroidism. Nat Rev Endocrinol, 2018; Bilezikian JP et al. Evaluation and Management of Primary Hyperparathyroidism: Fifth International Workshop. J Bone Miner Res, 2022.
- Walker MD, Shane E. Hypercalcemia: A Review. JAMA, 2022.
- Fong J, Khan A. Hypocalcemia: updates in diagnosis and management. Can Fam Physician, 2012.''',
flash=[('Correção do cálcio pela albumina', 'Ca + 0,8 × (4 − albumina)'), ('Causa mais comum de hipercalcemia ambulatorial', 'Hiperparatireoidismo primário'), ('Causa mais comum de hipercalcemia em internados', 'Neoplasia'),
 ('Hiperparatireoidismo primário: laboratório', 'Ca alto, PTH alto/inapropriado, fósforo baixo'), ('Mediador da hipercalcemia humoral', 'PTHrP'), ('1º passo na hipercalcemia grave', 'Soro fisiológico vigoroso'),
 ('Droga de efeito mais rápido na hipercalcemia', 'Calcitonina'), ('Sinais de hipocalcemia', 'Chvostek, Trousseau, tetania, QT longo'), ('Tratamento da hipocalcemia sintomática', 'Gluconato de cálcio 10% IV'), ('Hipocalemia refratária: investigar', 'Hipomagnesemia'),
 ('Hipofosfatemia grave: contexto clássico', 'Síndrome de realimentação'), ('Hipercalcemia no ECG', 'QT curto')],
quest='''1. Mulher de 58 anos assintomática com Ca 11,2 mg/dL, PTH elevado, fósforo baixo e osteoporose na densitometria. Qual é o diagnóstico e a conduta?
*a) Hiperparatireoidismo primário; paratireoidectomia
b) Hipercalcemia da malignidade; zoledronato
c) Hipercalcemia hipocalciúrica familiar; observação
d) Intoxicação por vitamina D; corticoide
e) Hiperparatireoidismo secundário; calcitriol
> Osteoporose é indicação de cirurgia no hiperparatireoidismo primário.

2. Paciente com câncer de pulmão, confuso e desidratado, com Ca 15 mg/dL e PTH suprimido. Qual é a primeira medida?
a) Furosemida em dose alta
*b) Hidratação vigorosa com soro fisiológico
c) Gluconato de cálcio
d) Paratireoidectomia
e) Restrição hídrica
> Hidratar primeiro; depois calcitonina e bisfosfonato.

3. Após tireoidectomia total, paciente tem parestesias periorais e espasmo carpal com o manguito. Qual é a conduta?
a) Observação
*b) Gluconato de cálcio IV e dosar magnésio
c) Levotiroxina em dose alta
d) Bisfosfonato
e) Furosemida
> Hipocalcemia sintomática por hipoparatireoidismo pós-operatório.'''))

T.append(dict(
t='Exames de função renal, hepática e urina tipo 1', m=LAB, d='Creatinina e TFG, ureia, enzimas hepáticas (padrão hepatocelular × colestático), função de síntese, EAS e sedimento urinário.',
cobre=[(LAB, 'Função renal e hepática'), (LAB, 'Urina tipo 1')],
fig=('quadro', 'Leitura dos exames', [
  ('Função renal', 'sky', ['Creatinina → TFG (CKD-EPI 2021)', 'Ureia/creatinina > 40: pré-renal ou HDA', 'Cistatina C: menos influenciada pela massa muscular', 'Albuminúria: lesão renal precoce']),
  ('Fígado', 'sun', ['Lesão hepatocelular: ALT/AST', 'Colestase: fosfatase alcalina e GGT', 'Síntese: albumina e TAP/INR', 'Bilirrubinas: direta × indireta']),
  ('Urina tipo 1', 'mint', ['Nitrito + leucócitos: ITU', 'Hemácias dismórficas e cilindros hemáticos: glomerular', 'Cilindros granulosos (barro): NTA', 'Proteína em fita: detecta albumina'])], 'KDIGO 2024; ACG 2017 (testes hepáticos)'),
corpo='''## Função renal
- **Creatinina:** depende da massa muscular; eleva-se só após perda significativa da TFG.
- **TFG estimada:** **CKD-EPI 2021** (sem coeficiente de raça) é a recomendada; Cockcroft-Gault ainda aparece para ajuste de drogas.
- **Cistatina C:** útil em extremos de massa muscular (amputados, sarcopênicos, fisiculturistas).
- **Ureia:** sobe com desidratação, **hemorragia digestiva alta**, catabolismo e corticoide; relação ureia/creatinina alta sugere causa **pré-renal**.
- **Albuminúria (relação albumina/creatinina na urina):** A1 < 30, A2 30 a 300, A3 > 300 mg/g.
- **Fração de excreção de sódio (FENa):** < 1% pré-renal; > 2% necrose tubular aguda (não válida com diurético — usar FE de ureia < 35%).

{FIG}

## Fígado
- **Padrão hepatocelular:** ALT/AST muito elevadas (hepatites virais, drogas, isquemia).
  - **AST/ALT > 2:** sugere **hepatopatia alcoólica**.
  - **> 1.000 UI/L:** hepatite viral aguda, **isquêmica** ("fígado de choque"), **drogas (paracetamol)**, autoimune.
- **Padrão colestático:** **fosfatase alcalina e GGT** elevadas (obstrução biliar, colangite biliar primária, colangite esclerosante, infiltração).
  - FA alta com **GGT normal** sugere origem **óssea**.
- **Fator R** = (ALT/LSN) ÷ (FA/LSN): > 5 hepatocelular; < 2 colestático; 2 a 5 misto.
- **Função de síntese:** **albumina** (meia-vida longa) e **TAP/INR** (marcador precoce, fatores de coagulação).
- **Bilirrubina indireta alta:** hemólise, Gilbert; **direta alta:** doença hepatocelular ou colestase (ver resumo de icterícia).

## Urina tipo 1 (EAS)
- **Densidade:** concentração urinária.
- **Nitrito positivo:** bactérias gram-negativas que reduzem nitrato (E. coli); **leucocitúria** e esterase leucocitária sugerem ITU.
- **Leucocitúria estéril:** tuberculose renal, nefrite intersticial, ITU tratada, clamídia.
- **Hematúria:**
  - **dismórfica e cilindros hemáticos:** **glomerular** (nefrítica);
  - **isomórfica:** urológica (litíase, tumor — investigar em > 35 a 40 anos e tabagistas).
- **Cilindros:**
  - hialinos: normais/desidratação;
  - **hemáticos:** glomerulonefrite;
  - **leucocitários:** pielonefrite, nefrite intersticial;
  - **granulosos ("barro marrom")** e de células epiteliais: **necrose tubular aguda**;
  - **graxos:** síndrome nefrótica.
- **Fita de proteína:** detecta sobretudo **albumina**; cadeias leves (mieloma) podem não ser detectadas.

## ⚠️ Pegadinhas
- **Creatinina normal não garante TFG normal** (idoso, mulher magra).
- **INR alargado** pode ser deficiência de vitamina K (colestase): testar resposta à vitamina K parenteral.
- **Urina vermelha sem hemácias:** mioglobinúria ou hemoglobinúria (fita positiva para sangue sem hemácias no sedimento).

## 🎯 Como cai na prova
AST 280, ALT 120, GGT 600 em homem com consumo diário de álcool. Padrão: **hepatopatia alcoólica** (AST/ALT > 2, GGT alta).

## 📚 Referências
- KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int, 2024.
- Kwo PY, Cohen SM, Lim JK. ACG Clinical Guideline: Evaluation of Abnormal Liver Chemistries. Am J Gastroenterol, 2017.
- Inker LA et al. New Creatinine- and Cystatin C–Based Equations to Estimate GFR without Race. N Engl J Med, 2021.''',
flash=[('Equação de TFG recomendada', 'CKD-EPI 2021'), ('Quando usar cistatina C', 'Extremos de massa muscular'), ('FENa < 1%', 'Pré-renal'),
 ('FE de ureia com uso de diurético', '< 35% sugere pré-renal'), ('AST/ALT > 2', 'Hepatopatia alcoólica'), ('Transaminases > 1.000', 'Hepatite viral aguda, isquêmica, drogas, autoimune'),
 ('FA alta com GGT normal', 'Origem óssea'), ('Marcador precoce de função de síntese hepática', 'TAP/INR'), ('Cilindros hemáticos', 'Glomerulonefrite'), ('Cilindros granulosos marrons', 'Necrose tubular aguda'),
 ('Fita positiva para sangue sem hemácias', 'Mioglobinúria ou hemoglobinúria'), ('Leucocitúria estéril', 'Tuberculose renal, nefrite intersticial, clamídia')],
quest='''1. Paciente com ALT 2.800 UI/L e AST 3.200 UI/L após episódio de choque hipovolêmico grave. Qual é a causa mais provável?
a) Hepatite alcoólica
*b) Hepatite isquêmica (fígado de choque)
c) Colangite biliar primária
d) Esteatose hepática
e) Síndrome de Gilbert
> Elevação maciça e rápida após hipoperfusão sugere hepatite isquêmica.

2. Urina tipo 1 com hematúria dismórfica e cilindros hemáticos indica:
a) Litíase renal
b) Câncer de bexiga
*c) Doença glomerular
d) Infecção urinária baixa
e) Necrose tubular aguda
> Dismorfismo e cilindros hemáticos apontam origem glomerular.

3. Paciente em uso de furosemida com LRA. Qual índice ajuda melhor a diferenciar pré-renal de NTA?
a) FENa
*b) Fração de excreção de ureia
c) Densidade urinária
d) Ureia sérica isolada
e) Potássio urinário
> O diurético aumenta a FENa; a FE de ureia < 35% sugere pré-renal.'''))

T.append(dict(
t='Líquor e marcadores de necrose miocárdica', m=LAB, d='Interpretação do líquor (bacteriana, viral, tuberculosa, fúngica, HSA) e uso da troponina de alta sensibilidade.',
cobre=[(LAB, 'Líquor'), (LAB, 'Marcadores de necrose miocárdica')],
fig=('quadro', 'Padrões do líquor', [
  ('Bacteriana', 'red', ['Turvo; pressão alta', 'Neutrófilos; centenas a milhares', 'Proteína ↑↑; glicose ↓↓ (< 40%)']),
  ('Viral', 'sky', ['Límpido', 'Linfócitos (< 500)', 'Proteína normal/↑ leve; glicose normal']),
  ('Tuberculosa / fúngica', 'sun', ['Linfócitos; proteína ↑↑', 'Glicose ↓ (consumo)', 'ADA ↑ (TB); tinta da China/antígeno (criptococo)']),
  ('Hemorragia subaracnóidea', 'lilac', ['Xantocromia (após ~12 h)', 'Hemácias que não clareiam nos tubos', 'Diferenciar de punção traumática'])], 'Harrison; IDSA; ESC 2020/2023 (troponina)'),
corpo='''## Líquor — como interpretar
- **Pressão de abertura:** normal até ~20 cmH₂O (decúbito lateral); alta na meningite bacteriana e **criptocócica**.
- **Celularidade:** normal ≤ 5 células/mm³ (adulto), predominância linfomononuclear.
- **Glicose:** normal ≈ 2/3 da glicemia; **baixa** (< 40% da sérica) em bacteriana, tuberculosa, fúngica e carcinomatosa.
- **Proteína:** normal 15 a 45 mg/dL; muito alta em bacteriana, tuberculosa e no bloqueio.
- **Exames específicos:** Gram e cultura, **látex/antígenos**, **PCR** (herpes, enterovírus, meningococo, pneumococo), **ADA** (tuberculose), tinta da China e antígeno criptocócico, VDRL no líquor (neurossífilis), citologia oncótica.

{FIG}

## Antes da punção
- **TC de crânio antes da punção** se: imunossupressão, história de lesão do SNC, **convulsão recente**, papiledema, rebaixamento, **déficit focal**.
- **Não atrase o antibiótico** na suspeita de meningite bacteriana: colha hemoculturas e inicie (com dexametasona, se indicada) antes da TC.
- **Contraindicações:** hipertensão intracraniana com efeito de massa, infecção no local, coagulopatia importante/plaquetas muito baixas.

## Troponina
- **Troponina de alta sensibilidade (hs-cTn):** marcador de escolha de **lesão miocárdica**; CK-MB praticamente abandonada no diagnóstico de IAM.
- **Infarto:** elevação e/ou queda da troponina com pelo menos 1 valor acima do **percentil 99** + evidência de isquemia (sintomas, ECG, imagem) — **4ª Definição Universal de IAM**.
- **Protocolos rápidos (ESC):** 0/1 h ou 0/2 h — valores muito baixos e delta pequeno permitem "descartar"; valores altos ou delta grande "confirmam".
- **Elevação sem IAM tipo 1 (lesão miocárdica):** miocardite, IC, TEP, sepse, DRC, taquiarritmias, contusão, AVC, exercício extremo.
- **IAM tipo 2:** desequilíbrio oferta/demanda (anemia, hipotensão, taquiarritmia) sem rotura de placa.

## ⚠️ Pegadinhas
- **Líquor com linfócitos e glicose baixa:** pense em **tuberculose** ou **fungo** (e listeria, que pode ter padrão variado).
- **Punção traumática:** hemácias diminuem do 1º ao 3º tubo e não há xantocromia.
- **Troponina elevada na DRC** nem sempre é IAM: valorize a **curva (delta)**.

## 🎯 Como cai na prova
Líquor com 80 células (90% linfócitos), proteína 250 mg/dL, glicose 30% da sérica e ADA alta em paciente com febre há 3 semanas. Diagnóstico: **meningite tuberculosa**.

## 📚 Referências
- Tunkel AR et al. Practice Guidelines for the Management of Bacterial Meningitis (IDSA). Clin Infect Dis, 2004; van de Beek D et al. ESCMID guideline: diagnosis and treatment of acute bacterial meningitis. Clin Microbiol Infect, 2016.
- Thygesen K et al. Fourth Universal Definition of Myocardial Infarction (2018). Circulation, 2018.
- Byrne RA et al. 2023 ESC Guidelines for the management of acute coronary syndromes. Eur Heart J, 2023.''',
flash=[('Líquor da meningite bacteriana', 'Neutrófilos, proteína alta, glicose muito baixa'), ('Líquor da meningite viral', 'Linfócitos, glicose normal, proteína normal/leve ↑'), ('Líquor da meningite tuberculosa', 'Linfócitos, proteína muito alta, glicose baixa, ADA alta'),
 ('Exame para criptococo no líquor', 'Tinta da China / antígeno criptocócico'), ('Xantocromia', 'Hemorragia subaracnóidea (após ~12 h)'), ('Quando fazer TC antes da punção', 'Imunossupressão, convulsão, papiledema, rebaixamento, déficit focal'),
 ('Antibiótico na suspeita de meningite espera a TC?', 'Não'), ('Marcador de escolha no IAM', 'Troponina de alta sensibilidade'), ('Critério de IAM', 'Troponina > percentil 99 com curva + isquemia'), ('IAM tipo 2', 'Desequilíbrio oferta/demanda sem rotura de placa'),
 ('Punção traumática', 'Hemácias diminuem do 1º ao 3º tubo; sem xantocromia')],
quest='''1. Adulto com febre, cefaleia e rigidez de nuca há 12 horas. Líquor turvo, 2.500 células (90% neutrófilos), proteína 280 mg/dL, glicose 15 mg/dL (glicemia 110). Qual é o diagnóstico?
*a) Meningite bacteriana
b) Meningite viral
c) Meningite tuberculosa
d) Hemorragia subaracnóidea
e) Neurocriptococose
> Neutrofilia, proteína alta e glicose muito baixa são típicos de bacteriana.

2. Paciente com cefaleia súbita intensa há 14 horas, TC normal. O líquor mostra hemácias em número semelhante nos 3 tubos e xantocromia. Qual é o diagnóstico?
a) Punção traumática
*b) Hemorragia subaracnóidea
c) Meningite viral
d) Enxaqueca
e) Hipertensão intracraniana idiopática
> Xantocromia e hemácias que não clareiam indicam HSA.

3. Paciente com choque séptico e troponina de alta sensibilidade elevada, sem dor torácica e com ECG sem isquemia. Como classificar?
a) IAM tipo 1
*b) Lesão miocárdica (ou IAM tipo 2 se houver evidência de isquemia por desequilíbrio)
c) Falso-positivo laboratorial sempre
d) Indicação de cateterismo imediato
e) Angina instável
> Troponina alta sem evidência de aterotrombose caracteriza lesão miocárdica; tipo 2 se houver isquemia por desequilíbrio.'''))
