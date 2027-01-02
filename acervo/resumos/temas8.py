# Lote 3 — Medicina de Família e Comunidade, Medicina Legal e Deontologia
T = []
MFC = 'Medicina de Família e Comunidade'; ML = 'Medicina Legal e Deontologia'

T.append(dict(
t='Princípios do SUS e atributos da APS', m=MFC, d='Princípios doutrinários e organizativos do SUS, atributos de Starfield e organização da Atenção Primária.',
cobre=[(MFC, 'Princípios do SUS e da APS')],
fig=('quadro', 'SUS e Atenção Primária', [
  ('Princípios doutrinários', 'lime', ['Universalidade', 'Integralidade', 'Equidade']),
  ('Princípios organizativos', 'sky', ['Descentralização (comando único em cada esfera)', 'Regionalização e hierarquização', 'Participação da comunidade (conselhos e conferências)']),
  ('Atributos essenciais (Starfield)', 'sun', ['Acesso de primeiro contato', 'Longitudinalidade', 'Integralidade', 'Coordenação do cuidado']),
  ('Atributos derivados', 'pink', ['Orientação familiar', 'Orientação comunitária', 'Competência cultural'])], 'CF/1988 art. 196-200; Lei 8.080/1990; Lei 8.142/1990; Starfield 2002; PNAB 2017'),
corpo='''## Base legal
- **Constituição Federal de 1988, art. 196:** a saúde é **direito de todos e dever do Estado**.
- **Lei nº 8.080/1990 (Lei Orgânica da Saúde):** organização e funcionamento do SUS, princípios e diretrizes.
- **Lei nº 8.142/1990:** **participação da comunidade** (conselhos e conferências de saúde) e transferências intergovernamentais (fundo a fundo).
- **Decreto nº 7.508/2011:** regiões de saúde, portas de entrada, RENASES, RENAME, Contrato Organizativo da Ação Pública (COAP).
- **PNAB (Portaria nº 2.436/2017):** Política Nacional de Atenção Básica; Estratégia Saúde da Família como prioritária.

{FIG}

## Princípios
- **Universalidade:** acesso a todos, sem contribuição prévia.
- **Integralidade:** ações de promoção, prevenção, tratamento e reabilitação; ver a pessoa como um todo; articulação entre níveis.
- **Equidade:** tratar desigualmente os desiguais — mais recursos para quem mais precisa (não confundir com igualdade).
- **Descentralização** com direção única em cada esfera; **municipalização**.
- **Regionalização e hierarquização:** rede organizada por complexidade crescente em regiões.
- **Participação social:** conselhos (permanentes, deliberativos, paritários — 50% usuários) e conferências (a cada 4 anos).

## Atenção Primária à Saúde (APS)
- **Porta de entrada preferencial** e **ordenadora** da rede; resolve cerca de 80 a 85% dos problemas.
- **Equipe de Saúde da Família:** médico, enfermeiro, técnico/auxiliar de enfermagem e agentes comunitários de saúde; equipe de saúde bucal pode compor.
- **Território adscrito:** a PNAB 2017 recomenda população de 2.000 a 3.500 pessoas por equipe (ajustada por vulnerabilidade).
- **Atributos de Barbara Starfield:**
  - **acesso de primeiro contato:** a APS é o primeiro recurso procurado;
  - **longitudinalidade:** vínculo e acompanhamento ao longo do tempo (não é continuidade de um episódio);
  - **integralidade:** oferta ampla de serviços e reconhecimento das necessidades;
  - **coordenação:** integra cuidados de diferentes pontos da rede (referência e contrarreferência);
  - derivados: **orientação familiar, comunitária e competência cultural**.
- **Financiamento da APS:** mudou nos últimos anos (Previne Brasil, depois novo modelo de cofinanciamento); confira a normativa vigente.

## ⚠️ Pegadinhas
- **Equidade ≠ igualdade.**
- **Longitudinalidade ≠ continuidade:** longitudinalidade é a relação ao longo do tempo, mesmo entre problemas diferentes.
- **Lei 8.142** trata de participação social e financiamento; **Lei 8.080** trata da organização geral.
- **Saúde suplementar** (planos) é regulada pela ANS, fora do SUS; a iniciativa privada participa do SUS de forma **complementar**.

## 🎯 Como cai na prova
"Paciente acompanhado pela mesma equipe há 10 anos, por diferentes problemas." Qual atributo? **Longitudinalidade.**

## 📚 Referências
- Brasil. Constituição Federal de 1988, arts. 196 a 200; Lei nº 8.080/1990; Lei nº 8.142/1990; Decreto nº 7.508/2011.
- Brasil. Ministério da Saúde. Portaria nº 2.436/2017 (PNAB).
- Starfield B. Atenção primária: equilíbrio entre necessidades de saúde, serviços e tecnologia. UNESCO/Ministério da Saúde, 2002.
- Gusso G, Lopes JMC, Dias LC. Tratado de Medicina de Família e Comunidade. 2ª ed. Artmed, 2019.''',
flash=[('Princípios doutrinários do SUS', 'Universalidade, integralidade, equidade'), ('Lei que organiza o SUS', 'Lei 8.080/1990'), ('Lei da participação social no SUS', 'Lei 8.142/1990'),
 ('Proporção de usuários nos conselhos de saúde', '50% (paritário)'), ('Periodicidade das conferências de saúde', 'A cada 4 anos'), ('Equidade significa', 'Tratar desigualmente os desiguais'),
 ('Atributos essenciais da APS (Starfield)', 'Primeiro contato, longitudinalidade, integralidade, coordenação'), ('Atributos derivados da APS', 'Orientação familiar, comunitária, competência cultural'), ('Longitudinalidade', 'Vínculo e acompanhamento ao longo do tempo'), ('População recomendada por equipe (PNAB 2017)', '2.000 a 3.500 pessoas'),
 ('Papel da iniciativa privada no SUS', 'Complementar')],
quest='''1. A destinação de mais recursos a uma população ribeirinha com piores indicadores de saúde é exemplo de qual princípio do SUS?
a) Universalidade
*b) Equidade
c) Hierarquização
d) Descentralização
e) Integralidade
> Equidade é tratar desigualmente os desiguais, conforme a necessidade.

2. Uma médica de família acompanha a mesma família há 8 anos, atendendo pré-natal, hipertensão e puericultura. Qual atributo da APS está em destaque?
a) Acesso de primeiro contato
*b) Longitudinalidade
c) Competência cultural
d) Coordenação
e) Orientação comunitária
> Longitudinalidade é a relação contínua ao longo do tempo, independentemente do problema.

3. Qual lei dispõe sobre a participação da comunidade na gestão do SUS?
a) Lei 8.080/1990
*b) Lei 8.142/1990
c) Lei 9.434/1997
d) Lei 12.845/2013
e) Decreto 7.508/2011
> A Lei 8.142/1990 criou os conselhos e as conferências de saúde.'''))

T.append(dict(
t='Ferramentas da Medicina de Família: MCCP, genograma, ecomapa e visita domiciliar', m=MFC, d='Método clínico centrado na pessoa, abordagem familiar (genograma, ecomapa, ciclo de vida, APGAR, FIRO, PRACTICE) e visita domiciliar.',
cobre=[(MFC, 'Método clínico centrado na pessoa'), (MFC, 'Abordagem familiar (genograma, ecomapa)'), (MFC, 'Visita domiciliar')],
fig=('quadro', 'Ferramentas da MFC', [
  ('Método clínico centrado na pessoa', 'sky', ['1. Explorar a saúde, a doença e a experiência da doença (SIFE)', '2. Entender a pessoa como um todo', '3. Elaborar um plano conjunto', '4. Intensificar a relação médico-pessoa']),
  ('Genograma', 'sun', ['Árvore familiar de pelo menos 3 gerações', 'Doenças, relações, eventos', 'Padrões que se repetem']),
  ('Ecomapa', 'mint', ['A família e suas conexões com o meio', 'Escola, trabalho, igreja, serviços de saúde', 'Vínculos fortes, frágeis ou conflituosos']),
  ('Outras', 'lilac', ['Ciclo de vida familiar', 'APGAR familiar (funcionalidade)', 'FIRO e PRACTICE'])], 'Stewart M et al. MCCP, 3ª ed.; Tratado de MFC (SBMFC)'),
corpo='''## Método clínico centrado na pessoa (MCCP)
- **Proposto por Moira Stewart e colaboradores** (escola canadense de MFC).
- **Componentes (4 na versão atual):**
  1. **Explorar a saúde, a doença e a experiência da doença** — a experiência do paciente pelo **SIFE**: **S**entimentos, **I**deias, **F**unções (impacto no dia a dia) e **E**xpectativas;
  2. **Entender a pessoa como um todo** (história de vida, família, contexto);
  3. **Elaborar um plano conjunto** de manejo (problemas, metas, papéis);
  4. **Intensificar a relação** entre a pessoa e o médico.
- **Benefícios:** maior adesão, satisfação, menos exames desnecessários e melhores desfechos.

{FIG}

## Abordagem familiar
- **Genograma:** representa a família em **pelo menos 3 gerações**, com símbolos padronizados (quadrado = homem; círculo = mulher; X = falecido), doenças, relações e eventos.
- **Ecomapa:** mostra as **conexões da família com a comunidade** e recursos externos, com linhas que indicam vínculos fortes, frágeis ou estressantes.
- **Ciclo de vida familiar:** fases (casal, filhos pequenos, adolescentes, saída dos filhos, velhice) e crises esperadas de transição; crises **não esperadas** (morte precoce, doença grave, desemprego).
- **APGAR familiar:** questionário de percepção da funcionalidade (Adaptação, Participação, Crescimento — *Growth*, Afeição, Resolução).
- **FIRO:** inclusão, controle e intimidade nas relações familiares.
- **PRACTICE:** roteiro de entrevista familiar (Problema, Papéis, Afeto, Comunicação, Tempo no ciclo de vida, Doenças, Enfrentamento — *Coping*, Ecologia).

## Visita domiciliar
- **Indicações:** pessoas restritas ao domicílio (acamados, pós-alta, cuidados paliativos), avaliação do contexto, busca ativa, situações de risco.
- **Planejamento:** objetivo definido, agendamento, registro e participação da equipe (ACS tem papel central no cadastro e na visita mensal).
- **Atenção Domiciliar:** modalidades AD1 (APS), AD2 e AD3 (Serviço de Atenção Domiciliar — Melhor em Casa), conforme complexidade.

## ⚠️ Pegadinhas
- **Genograma ≠ heredograma:** o genograma inclui relações e contexto; o heredograma foca herança genética.
- **Ecomapa** é sobre **relações externas**; genograma é sobre a **estrutura interna** da família.
- **SIFE** é da experiência da doença, não do exame físico.

## 🎯 Como cai na prova
"Médico pergunta à paciente o que ela acha que está causando a dor e o que espera da consulta." Qual componente do MCCP? **Explorar a experiência da doença (ideias e expectativas — SIFE).**

## 📚 Referências
- Stewart M et al. Medicina centrada na pessoa: transformando o método clínico. 3ª ed. Artmed, 2017.
- Gusso G, Lopes JMC, Dias LC. Tratado de Medicina de Família e Comunidade. 2ª ed. Artmed, 2019.
- Brasil. Ministério da Saúde. Caderno de Atenção Domiciliar (conferir edição vigente).''',
flash=[('O que é SIFE', 'Sentimentos, Ideias, Funções, Expectativas'), ('Componentes do MCCP', 'Experiência da doença; pessoa como um todo; plano conjunto; relação médico-pessoa'), ('Genograma: mínimo de gerações', '3'),
 ('O que o ecomapa mostra', 'Relações da família com o meio externo'), ('APGAR familiar avalia', 'Funcionalidade familiar percebida'), ('PRACTICE', 'Roteiro de entrevista familiar'),
 ('Crise normativa', 'Transição esperada do ciclo de vida familiar'), ('Quem faz visita mensal às famílias', 'Agente comunitário de saúde'), ('Atenção domiciliar pela APS', 'AD1'), ('Programa de atenção domiciliar AD2/AD3', 'Melhor em Casa (SAD)')],
quest='''1. Na consulta, o médico pergunta: "O que o senhor acha que está causando isso? Como isso tem afetado seu trabalho? O que espera de hoje?". Qual componente do MCCP está sendo aplicado?
*a) Explorar a saúde, a doença e a experiência da doença
b) Elaborar um plano conjunto
c) Incorporar prevenção
d) Ser realista
e) Intensificar a relação médico-pessoa
> São perguntas do SIFE (ideias, funções e expectativas).

2. Qual ferramenta representa as relações da família com escola, trabalho, igreja e serviços de saúde?
a) Genograma
*b) Ecomapa
c) APGAR familiar
d) Heredograma
e) FIRO
> O ecomapa mostra as conexões externas da família.

3. Sobre o genograma, é correto:
a) Representa apenas doenças genéticas
*b) Inclui ao menos 3 gerações, com doenças, eventos e relações familiares
c) Substitui a anamnese
d) Só é usado em pediatria
e) Mostra a rede social externa da família
> O genograma é a estrutura interna da família ao longo das gerações.'''))

T.append(dict(
t='Níveis de prevenção e prevenção quaternária', m=MFC, d='Prevenção primordial, primária, secundária, terciária e quaternária, com exemplos e o modelo de Jamoulle.',
cobre=[(MFC, 'Prevenção quaternária')],
fig=('quadro', 'Níveis de prevenção', [
  ('Primária', 'mint', ['Antes da doença', 'Vacinas, cinto de segurança, cessar tabagismo']),
  ('Secundária', 'sun', ['Doença inicial/assintomática', 'Rastreamento e diagnóstico precoce']),
  ('Terciária', 'sky', ['Doença estabelecida', 'Reduzir sequelas e complicações; reabilitação']),
  ('Quaternária', 'pink', ['Evitar dano da própria medicina', 'Sobrediagnóstico, exames e tratamentos desnecessários'])], 'Leavell & Clark 1965; Jamoulle 1986/2015'),
corpo='''## Modelo clássico (Leavell e Clark)
- **Primordial:** evitar que os fatores de risco surjam (políticas públicas, ambiente saudável).
- **Primária:** impedir o aparecimento da doença — promoção da saúde e proteção específica (vacinas, fluoretação, cinto).
- **Secundária:** detectar precocemente e tratar a doença ainda assintomática ou inicial (rastreamento).
- **Terciária:** reduzir incapacidades e complicações de doença estabelecida (reabilitação, prevenção de pé diabético ulcerado).

{FIG}

## Prevenção quaternária (Marc Jamoulle)
- **Definição:** ação para identificar o paciente em **risco de medicalização excessiva**, protegê-lo de intervenções desnecessárias e oferecer alternativas eticamente aceitáveis.
- **Fundamento:** *primum non nocere* — a intervenção médica também causa dano.
- **Exemplos:**
  - evitar rastreamentos sem benefício (PSA sem decisão compartilhada; exames "de rotina" sem indicação);
  - evitar **sobrediagnóstico** (doenças que nunca causariam sintomas) e **sobretratamento**;
  - desprescrição em idosos com polifarmácia;
  - evitar exames de imagem em lombalgia aguda sem sinais de alarme;
  - não pedir check-up amplo em pessoa saudável.
- **Cascata de intervenções:** um exame desnecessário gera achados incidentais, que geram mais exames e procedimentos com riscos.

## Modelo de Jamoulle (2 eixos)
| | Médico vê doença | Médico não vê doença |
|---|---|---|
| **Pessoa se sente doente** | Secundária/terciária (tratar) | **Quaternária** (evitar medicalizar) |
| **Pessoa não se sente doente** | Secundária (rastrear) | Primária |

- **Versão mais recente:** a prevenção quaternária atravessa **todos** os níveis (em cada um é possível causar dano).

## ⚠️ Pegadinhas
- **Rastreamento é prevenção secundária**, não primária.
- **Vacinação é prevenção primária.**
- **Reabilitação pós-AVC é prevenção terciária.**
- **Prevenção quaternária não é "não fazer nada":** é fazer o que traz benefício real e evitar o que traz mais dano.

## 🎯 Como cai na prova
Paciente assintomático de 35 anos pede "check-up completo" com marcadores tumorais e tomografia. Resposta: **prevenção quaternária** — explicar riscos e oferecer só o recomendado para idade e risco.

## 📚 Referências
- Leavell HR, Clark EG. Preventive Medicine for the Doctor in his Community. 3ª ed., 1965.
- Jamoulle M. Quaternary prevention: first, do not harm. Rev Bras Med Fam Comunidade, 2015.
- Norman AH, Tesser CD. Prevenção quaternária na atenção primária à saúde: uma necessidade do Sistema Único de Saúde. Cad Saúde Pública, 2009.''',
flash=[('Prevenção primária', 'Evitar o surgimento da doença (vacina, cinto)'), ('Rastreamento é que nível de prevenção', 'Secundária'), ('Reabilitação após AVC', 'Prevenção terciária'),
 ('Prevenção quaternária', 'Evitar danos da intervenção médica excessiva'), ('Autor da prevenção quaternária', 'Marc Jamoulle'), ('Prevenção primordial', 'Evitar que fatores de risco surjam'),
 ('Sobrediagnóstico', 'Diagnóstico de doença que nunca causaria sintomas ou morte'), ('Cascata de intervenções', 'Exame desnecessário que gera mais exames e procedimentos'), ('Exemplo de P4 em idoso', 'Desprescrição na polifarmácia'), ('Lombalgia aguda sem alarme: imagem?', 'Não (exemplo de prevenção quaternária)')],
quest='''1. Homem de 30 anos, assintomático, pede tomografia de corpo inteiro e marcadores tumorais "para prevenir". A atitude de explicar os riscos e não solicitar esses exames corresponde a qual nível de prevenção?
a) Primária
b) Secundária
c) Terciária
*d) Quaternária
e) Primordial
> Evitar intervenções desnecessárias e seus danos é prevenção quaternária.

2. A mamografia bienal em mulheres de 50 a 69 anos é exemplo de:
a) Prevenção primária
*b) Prevenção secundária
c) Prevenção terciária
d) Prevenção quaternária
e) Promoção da saúde
> Rastreamento detecta doença em fase pré-clínica: prevenção secundária.

3. Fisioterapia para recuperar a marcha após AVC corresponde a:
a) Prevenção primária
b) Prevenção secundária
*c) Prevenção terciária
d) Prevenção quaternária
e) Prevenção primordial
> Reduzir sequelas de doença estabelecida é prevenção terciária.'''))

T.append(dict(
t='Rastreamentos: princípios e recomendações', m=MFC, d='Critérios de Wilson e Jungner, vieses do rastreamento e quais rastreios fazer no adulto (câncer e doenças crônicas).',
cobre=[(MFC, 'Rastreamentos'), ('Oncologia', 'Rastreamento de câncer')],
fig=('quadro', 'Rastreamentos recomendados no adulto (Brasil)', [
  ('Câncer', 'pink', ['Colo do útero: DNA-HPV 25 a 64 anos (a cada 5 anos)', 'Mama: mamografia 50 a 69 anos, a cada 2 anos (MS)', 'Colorretal: sangue oculto/colonoscopia a partir de 45 a 50 anos (conferir)', 'Pulmão: TC baixa dose em tabagistas pesados (discussão)']),
  ('Doenças crônicas', 'sky', ['Hipertensão: aferir PA em adultos', 'Diabetes: ≥ 35 anos ou com fatores de risco (ADA)', 'Dislipidemia: conforme risco cardiovascular']),
  ('Infecções', 'sun', ['HIV, sífilis, hepatites B e C: ao menos 1 vez na vida e conforme risco', 'Gestantes: no pré-natal'])], 'INCA; Ministério da Saúde (CAB 29); USPSTF; ADA 2026'),
corpo='''## Conceito
- **Rastreamento:** aplicação de teste em pessoas **assintomáticas** para identificar doença em fase pré-clínica ou fator de risco.
- **Diagnóstico precoce:** identificar a doença em quem **já tem sinais ou sintomas iniciais** (não é rastreamento).
- **Rastreamento organizado** (convite ativo da população-alvo, com controle de qualidade) é melhor que **oportunístico** (quando a pessoa procura o serviço).

## Critérios de Wilson e Jungner (OMS, 1968) — resumo
- A doença é **problema importante** de saúde.
- Tem **fase pré-clínica** detectável.
- Há **tratamento eficaz** na fase precoce, melhor que na tardia.
- Existe **teste aceitável**, seguro, com boa acurácia e custo razoável.
- Há recursos para **diagnóstico e tratamento** dos positivos.
- **Benefício maior que o dano.**

{FIG}

## Vieses que fazem o rastreio "parecer" melhor
- **Viés de tempo de antecipação (lead time):** diagnosticar antes aumenta a sobrevida medida a partir do diagnóstico, sem mudar a data da morte.
- **Viés de duração (length time):** o rastreio detecta mais os tumores de crescimento lento (melhor prognóstico).
- **Sobrediagnóstico:** lesões que nunca causariam doença.
- **Por isso, o desfecho que importa é a mortalidade** (específica e geral) em ensaio clínico randomizado.

## Pontos de discussão
- **PSA (câncer de próstata):** o Ministério da Saúde e o INCA **não recomendam rastreamento populacional**; sociedades de urologia sugerem decisão compartilhada. Explique benefícios e danos.
- **Mama:** MS recomenda mamografia de 50 a 69 anos a cada 2 anos; algumas sociedades (SBM, FEBRASGO) e a USPSTF 2024 recomendam a partir dos 40 anos. Confira a política vigente.
- **Colorretal:** USPSTF recomenda a partir dos 45 anos; no Brasil, as recomendações variam (50 anos em documentos do MS). Confira.
- **Pulmão:** TC de baixa dose para tabagistas de alta carga (ex.: 50 a 80 anos, ≥ 20 maços-ano) em diretrizes internacionais; no SUS, em implantação/discussão.

## ⚠️ Pegadinhas
- **Aumento da sobrevida em 5 anos não prova benefício** do rastreio (lead time).
- **Exame de rotina em quem não tem indicação** gera mais dano que benefício.
- **Marcadores tumorais (CEA, CA-125, CA 19-9)** não servem para rastreio na população geral.

## 🎯 Como cai na prova
"Após introduzir um rastreio, a sobrevida em 5 anos aumentou, mas a mortalidade não mudou." Explicação: **viés de tempo de antecipação** e/ou **sobrediagnóstico**.

## 📚 Referências
- Wilson JMG, Jungner G. Principles and practice of screening for disease. WHO, 1968.
- Brasil. Ministério da Saúde. Cadernos de Atenção Primária nº 29 — Rastreamento, 2010.
- INCA. Diretrizes para a detecção precoce do câncer de mama, 2015; Diretrizes de rastreamento do câncer do colo do útero, 2025.
- US Preventive Services Task Force. Recommendations (breast 2024; colorectal 2021).''',
flash=[('Rastreamento', 'Teste em pessoas assintomáticas'), ('Diagnóstico precoce', 'Identificar doença em quem já tem sintomas iniciais'), ('Desfecho que prova benefício do rastreio', 'Redução de mortalidade em ensaio randomizado'),
 ('Viés de tempo de antecipação', 'Diagnóstico mais cedo aumenta sobrevida aparente sem adiar a morte'), ('Viés de duração', 'Rastreio detecta mais tumores lentos'), ('Rastreio de mama no MS', 'Mamografia 50 a 69 anos a cada 2 anos'),
 ('PSA populacional no SUS', 'Não recomendado (decisão compartilhada)'), ('Marcadores tumorais para rastreio', 'Não recomendados'), ('Critérios clássicos de rastreio', 'Wilson e Jungner (OMS, 1968)'), ('Rastreio organizado × oportunístico', 'Organizado convida ativamente a população-alvo')],
quest='''1. Após implantar um programa de rastreamento, a sobrevida em 5 anos dos pacientes diagnosticados aumentou, sem mudança na mortalidade pela doença. Qual é a melhor explicação?
*a) Viés de tempo de antecipação (lead time)
b) Viés de seleção do controle
c) Confundimento por idade
d) Aumento real da eficácia do tratamento
e) Viés de aferição
> Antecipar o diagnóstico aumenta a sobrevida medida sem adiar a morte.

2. Segundo o Ministério da Saúde, a mamografia de rastreamento é recomendada:
a) Anualmente a partir dos 35 anos
*b) A cada 2 anos dos 50 aos 69 anos
c) A cada 5 anos a partir dos 40 anos
d) Só em mulheres com sintomas
e) Anualmente a partir dos 60 anos
> É a recomendação do MS/INCA; algumas sociedades recomendam iniciar antes.

3. Qual exame NÃO deve ser usado para rastreamento populacional?
a) Teste de DNA-HPV
b) Mamografia
c) Pesquisa de sangue oculto nas fezes
*d) CA-125 para câncer de ovário
e) Aferição de pressão arterial
> O CA-125 não reduziu mortalidade no rastreio e gera falso-positivos e cirurgias desnecessárias.'''))

T.append(dict(
t='Hipertensão e diabetes na APS', m=MFC, d='Organização do cuidado de HAS e DM na atenção primária: rastreio, estratificação de risco, metas, periodicidade e pé diabético.',
cobre=[(MFC, 'Hipertensão e diabetes na APS')],
fig=('fluxo', 'Cuidado de HAS e DM na APS', [
  ('Rastreio: PA em todos os adultos · glicemia em ≥ 35 anos ou com fatores de risco', 'sky'),
  ('Estratificar risco cardiovascular e avaliar lesões de órgão-alvo', 'white'),
  ('Plano conjunto: mudança de estilo de vida + fármacos conforme diretriz', 'mint'),
  [('Metas: PA < 130/80 (geral)\nHbA1c < 7% (individualizar)', 'sun'), ('Exames anuais: creatinina/TFG,\nalbuminúria, lipídios, fundo de olho,\nexame dos pés', 'lilac')],
  ('Seguimento conforme controle e risco · grupos · matriciamento · referência quando necessário', 'lime')], 'CAB 35/36/37 (MS); SBC 2025; SBD/ADA 2026'),
corpo='''## Por que a APS
- **HAS e DM** são as principais causas de doença cardiovascular, renal e amputação; o cuidado contínuo na APS reduz complicações.
- **Modelo de atenção às condições crônicas:** estratificação, autocuidado apoiado, equipe multiprofissional e cuidado programado.

{FIG}

## Rastreamento e diagnóstico
- **HAS:** PA ≥ 140/90 em consultório confirmada em mais de uma ocasião, ou por **MAPA/MRPA**; a diretriz SBC 2025 classifica 120 a 139/80 a 89 como pré-hipertensão.
- **DM:** glicemia de jejum ≥ 126, HbA1c ≥ 6,5%, TOTG 2 h ≥ 200, ou glicemia casual ≥ 200 com sintomas (confirmar quando assintomático).

## Estratificação e seguimento
- **Risco cardiovascular:** escore de risco (a SBC 2025 adota o PREVENT para HAS), presença de lesão de órgão-alvo, DCV estabelecida, DRC.
- **Periodicidade de consultas:** definida pela estratificação — mais frequente no alto risco e no descontrole; intercalar médico e enfermagem.
- **Exames de acompanhamento (em geral, ao menos anual):** creatinina com TFG, **albuminúria**, perfil lipídico, potássio, ECG (HAS), HbA1c (DM, a cada 3 a 6 meses), **fundo de olho** e **exame dos pés** no DM.

## Pé diabético na APS
- **Exame anual** (mais frequente se alto risco): inspeção, calçados, pulsos, **monofilamento de 10 g**, diapasão de 128 Hz, reflexo aquileu.
- **Orientações:** inspeção diária, hidratação (exceto entre os dedos), não andar descalço, cortar unhas retas.
- **Úlcera ou isquemia crítica:** referenciar com urgência.

## Tratamento em linhas gerais
- **HAS:** meta geral < 130/80; iniciar com combinação de duas classes (IECA/BRA + tiazídico ou bloqueador de cálcio) na maioria; ver resumo específico.
- **DM2:** metformina + MEV; considerar **iSGLT2 ou agonista de GLP-1** se DCV, IC ou DRC; insulinização quando necessário (ver resumos específicos).
- **Estatina** conforme risco; **AAS** só em prevenção secundária na maioria dos casos.
- **Medicamentos da Farmácia Popular e da RENAME** facilitam a adesão.

## ⚠️ Pegadinhas
- **Não diagnosticar HAS** com medida isolada no consultório.
- **Albuminúria** é esquecida e muda o tratamento (iSGLT2, IECA/BRA).
- **AAS em prevenção primária** não é rotina.

## 🎯 Como cai na prova
Diabético na UBS sem sintomas nos pés: o que fazer anualmente? **Exame dos pés com monofilamento**, fundo de olho, albuminúria e TFG.

## 📚 Referências
- Brasil. Ministério da Saúde. Cadernos de Atenção Básica nº 35, 36 e 37 (condições crônicas, DM e HAS), 2013-2014.
- Sociedade Brasileira de Cardiologia. Diretriz Brasileira de Hipertensão Arterial, 2025.
- American Diabetes Association. Standards of Care in Diabetes — 2026; Sociedade Brasileira de Diabetes. Diretriz 2024/2025.
- International Working Group on the Diabetic Foot (IWGDF). Guidelines, 2023.''',
flash=[('Exame de rastreio de neuropatia no pé diabético', 'Monofilamento de 10 g'), ('Exames anuais no diabético', 'Fundo de olho, exame dos pés, albuminúria, TFG, lipídios'), ('Frequência de HbA1c no DM', 'A cada 3 a 6 meses'),
 ('Meta geral de PA (SBC 2025)', '< 130/80 mmHg'), ('Meta geral de HbA1c', '< 7% (individualizar)'), ('Diagnóstico de DM pela HbA1c', '≥ 6,5%'),
 ('Diagnóstico de HAS pode ser com medida isolada?', 'Não; confirmar ou usar MAPA/MRPA'), ('AAS em prevenção primária', 'Não de rotina'), ('Classes de 1ª linha combinadas na HAS', 'IECA/BRA + tiazídico ou bloqueador de cálcio'), ('Orientação de cuidado com os pés', 'Inspeção diária, não andar descalço, unhas retas')],
quest='''1. Na UBS, qual exame deve ser feito anualmente em todo diabético para rastrear risco de úlcera?
a) Radiografia dos pés
*b) Exame dos pés com monofilamento de 10 g
c) Eletroneuromiografia
d) Doppler arterial em todos
e) Cintilografia óssea
> O monofilamento avalia perda da sensibilidade protetora.

2. Paciente com PA 148/94 em uma única consulta, sem lesão de órgão-alvo. Qual é a conduta?
a) Iniciar três anti-hipertensivos
*b) Confirmar com novas medidas, MRPA ou MAPA
c) Encaminhar ao cardiologista
d) Diagnosticar HAS estágio 3
e) Não fazer nada
> O diagnóstico exige confirmação.

3. Diabético com TFG 55 e albuminúria de 350 mg/g. Qual classe de medicamento tem benefício renal e cardiovascular e deve ser considerada?
a) Sulfonilureia
*b) Inibidor de SGLT2
c) Acarbose
d) Insulina NPH isolada
e) Glinida
> iSGLT2 reduzem progressão da DRC e eventos cardiovasculares.'''))

T.append(dict(
t='Saúde mental na APS', m=MFC, d='Rede de Atenção Psicossocial (RAPS), matriciamento, manejo de transtornos comuns e uso racional de psicotrópicos na APS.',
cobre=[(MFC, 'Saúde mental na APS')],
fig=('quadro', 'Rede de Atenção Psicossocial (RAPS)', [
  ('Atenção básica', 'mint', ['UBS/ESF, consultório na rua', 'Centros de convivência', 'Transtornos mentais comuns']),
  ('Atenção especializada', 'sky', ['CAPS I, II, III, AD, infantil (i)', 'Transtornos graves e persistentes', 'CAPS III e AD III: 24 h']),
  ('Urgência e hospitalar', 'red', ['SAMU, UPA, pronto-socorro', 'Leitos de saúde mental em hospital geral']),
  ('Residencial e reabilitação', 'lilac', ['Serviços residenciais terapêuticos', 'Unidades de acolhimento', 'Programa De Volta para Casa'])], 'Portaria GM/MS nº 3.088/2011; Lei 10.216/2001'),
corpo='''## Marco legal
- **Lei nº 10.216/2001 (Reforma Psiquiátrica):** direitos das pessoas com transtorno mental e redirecionamento do modelo para serviços comunitários.
- **Tipos de internação psiquiátrica:**
  - **voluntária:** com consentimento;
  - **involuntária:** sem consentimento, a pedido de terceiro; deve ser **comunicada ao Ministério Público em 72 h**;
  - **compulsória:** determinada pela **Justiça**.
- **Portaria nº 3.088/2011:** institui a **RAPS**.

{FIG}

## Papel da APS
- **Transtornos mentais comuns** (ansiedade, depressão, somatização) são muito frequentes e, na maioria, manejáveis na APS.
- **Ferramentas:**
  - escuta qualificada e vínculo;
  - **projeto terapêutico singular (PTS)**;
  - grupos terapêuticos e de convivência;
  - intervenções breves (ex.: álcool — AUDIT);
  - psicoeducação e ativação comportamental.
- **Matriciamento (apoio matricial):** equipe especializada (CAPS, equipe multiprofissional) apoia a ESF com **consultas conjuntas**, discussão de casos e educação permanente. Não é encaminhamento.

## Uso racional de psicotrópicos
- **Antidepressivo (ISRS)** para depressão moderada/grave e transtornos de ansiedade.
- **Benzodiazepínicos:** uso por tempo curto; dependência e quedas em idosos; **desmame gradual** nos usuários crônicos.
- **Revisar prescrições** antigas ("receita renovada" sem consulta).

## Quando encaminhar ao CAPS ou à urgência
- **Risco de suicídio alto**, psicose aguda, mania, agitação grave.
- **Transtornos graves e persistentes** (esquizofrenia, bipolar) com necessidade de cuidado intensivo.
- **Dependência química grave** (CAPS AD).
- **Mesmo encaminhado,** o paciente **continua vinculado** à APS (coordenação do cuidado).

## ⚠️ Pegadinhas
- **Internação involuntária:** comunicação ao **MP em 72 h** (e também na alta).
- **Matriciamento ≠ referência:** a responsabilidade é compartilhada.
- **CAPS III e CAPS AD III** funcionam 24 h.

## 🎯 Como cai na prova
ESF com muitos casos de ansiedade e uso crônico de benzodiazepínicos. Estratégia: **matriciamento** com o CAPS/equipe multiprofissional, grupos e desmame gradual.

## 📚 Referências
- Brasil. Lei nº 10.216, de 6 de abril de 2001.
- Brasil. Ministério da Saúde. Portaria GM/MS nº 3.088/2011 (RAPS) — consolidada na Portaria de Consolidação nº 3/2017.
- Brasil. Ministério da Saúde. Cadernos de Atenção Básica nº 34 — Saúde Mental, 2013.
- Chiaverini DH (org.). Guia prático de matriciamento em saúde mental. Ministério da Saúde, 2011.''',
flash=[('Lei da Reforma Psiquiátrica', 'Lei 10.216/2001'), ('Internação involuntária: comunicar a quem e em quanto tempo', 'Ministério Público em 72 h'), ('Internação compulsória', 'Determinada pela Justiça'),
 ('Portaria que institui a RAPS', '3.088/2011'), ('O que é matriciamento', 'Apoio especializado à ESF com responsabilidade compartilhada'), ('CAPS para álcool e drogas', 'CAPS AD'),
 ('CAPS que funciona 24 h', 'CAPS III e CAPS AD III'), ('PTS', 'Projeto terapêutico singular'), ('Benzodiazepínico crônico: conduta', 'Desmame gradual'), ('Transtornos mentais comuns', 'Ansiedade, depressão, somatização — manejo na APS')],
quest='''1. Paciente em surto psicótico é internado a pedido da família, sem o seu consentimento. Qual providência legal é obrigatória?
a) Autorização prévia do juiz
*b) Comunicação ao Ministério Público em até 72 horas
c) Nenhuma, pois a família autorizou
d) Registro em cartório
e) Comunicação à polícia
> É internação involuntária (Lei 10.216/2001).

2. O psiquiatra do CAPS faz consultas conjuntas mensais com a equipe de Saúde da Família e discute casos. Essa estratégia é chamada de:
a) Referência e contrarreferência
*b) Matriciamento (apoio matricial)
c) Regulação
d) Internação domiciliar
e) Auditoria clínica
> O matriciamento compartilha o cuidado; o paciente continua vinculado à APS.

3. Qual serviço da RAPS é o mais indicado para acompanhamento intensivo de um adulto com esquizofrenia grave e persistente?
a) Pronto-socorro
*b) Centro de Atenção Psicossocial (CAPS)
c) Hospital psiquiátrico de longa permanência
d) Ambulatório de neurologia
e) Consultório particular apenas
> O CAPS é o serviço de referência para transtornos graves e persistentes.'''))

T.append(dict(
t='Código de Ética Médica e sigilo médico', m=ML, d='Princípios do CEM 2018, consentimento, autonomia, sigilo e suas exceções, prontuário e publicidade médica.',
cobre=[(ML, 'Código de Ética Médica'), (ML, 'Sigilo médico')],
fig=('quadro', 'Sigilo médico: quando pode ser quebrado', [
  ('Motivo justo', 'sky', ['Risco a terceiros identificáveis', 'Ex.: parceiro de paciente com HIV que se recusa a contar (após tentativa)']),
  ('Dever legal', 'sun', ['Notificação compulsória', 'Violência contra criança, idoso, mulher (comunicações legais)', 'Declaração de óbito']),
  ('Consentimento', 'mint', ['Autorização por escrito do paciente', 'Ou do representante legal']),
  ('Mesmo assim, NÃO pode', 'red', ['Revelar ao juiz além do necessário (perito)', 'Expor paciente em publicação identificável', 'Denunciar crime do paciente que o exponha a processo'])], 'Resolução CFM nº 2.217/2018 (Código de Ética Médica), com alterações'),
corpo='''## Código de Ética Médica (CEM)
- **Resolução CFM nº 2.217/2018** (com alterações posteriores; confira a versão consolidada).
- **Estrutura:** princípios fundamentais, direitos dos médicos, deveres (capítulos com vedações) e disposições gerais.
- **Princípios centrais:** a medicina é a serviço da saúde do ser humano e da coletividade, **sem discriminação**; o médico deve agir com o **máximo de zelo**; **autonomia** do paciente; não pode ser exercida como comércio.

## Relação médico-paciente (vedações clássicas)
- **Consentimento:** é vedado deixar de obter consentimento do paciente ou representante legal após esclarecê-lo, **salvo em risco iminente de morte**.
- **Autonomia:** é vedado desrespeitar o direito do paciente de decidir livremente sobre práticas diagnósticas e terapêuticas, **salvo em iminente risco de morte**.
- **Informação:** é vedado deixar de informar diagnóstico, prognóstico, riscos e objetivos do tratamento, salvo quando a comunicação direta puder causar dano (então, ao representante legal).
- **Eutanásia:** é vedado abreviar a vida do paciente, ainda que a pedido; nas doenças incuráveis e terminais, oferecer **cuidados paliativos** sem ações diagnósticas ou terapêuticas inúteis ou obstinadas (**ortotanásia é permitida**; distanásia deve ser evitada).
- **Diretivas antecipadas de vontade:** Resolução CFM nº 1.995/2012.

{FIG}

## Sigilo médico
- **Regra:** é vedado revelar fato de que tenha conhecimento em virtude da profissão, **salvo por motivo justo, dever legal ou consentimento, por escrito, do paciente**.
- **Permanece** mesmo que o fato seja de conhecimento público ou o paciente tenha falecido.
- **Como testemunha:** o médico comparece e **declara seu impedimento** (não revela o segredo).
- **Crime do paciente:** o médico não deve comunicar crime que exponha o paciente a procedimento penal.
- **Perito:** revela ao juiz apenas o necessário para o laudo.
- **Menor de idade:** o sigilo é mantido quando o adolescente tem capacidade de avaliar seu problema e conduzir-se por seus próprios meios, **salvo** quando a não revelação puder acarretar dano ao paciente.
- **Cobrança de honorários** por meio judicial: não pode expor o sigilo.

## Prontuário e documentos
- **Prontuário** pertence ao paciente (informações) e fica sob guarda do médico/instituição; é vedado negar acesso ao paciente; cópia a terceiros só com autorização ou ordem judicial.
- **Guarda:** prazo mínimo de 20 anos para prontuário em papel (Lei 13.787/2018 também regula digitalização). Confira.
- **Atestados:** é vedado atestar falsamente ou sem ter praticado o ato.

## Publicidade médica
- **Resolução CFM nº 2.336/2023:** nova norma de publicidade (permite divulgar preços, equipamentos, imagens de antes e depois com regras; proíbe sensacionalismo e garantia de resultados). Confira detalhes.

## ⚠️ Pegadinhas
- **Transfusão em Testemunha de Jeová:** respeitar a recusa do adulto capaz; em **risco iminente de morte**, o CEM e a Resolução CFM nº 2.232/2019 tratam da recusa terapêutica — confira as exceções (menores, risco iminente).
- **Sigilo após a morte:** continua.
- **Publicar caso clínico:** só sem identificação ou com autorização.

## 🎯 Como cai na prova
Médico é intimado a depor sobre um paciente. Conduta: **comparecer e declarar-se impedido** de revelar o segredo profissional.

## 📚 Referências
- Conselho Federal de Medicina. Resolução CFM nº 2.217/2018 — Código de Ética Médica (versão consolidada).
- Conselho Federal de Medicina. Resolução CFM nº 1.995/2012 (diretivas antecipadas); nº 2.232/2019 (recusa terapêutica); nº 2.336/2023 (publicidade).
- França GV. Medicina Legal. 11ª ed. Guanabara Koogan, 2017.''',
flash=[('Código de Ética Médica vigente', 'Resolução CFM 2.217/2018 (com alterações)'), ('Exceções ao sigilo', 'Motivo justo, dever legal, consentimento escrito'), ('Médico intimado como testemunha', 'Comparece e declara impedimento'),
 ('Sigilo após a morte do paciente', 'Continua'), ('Eutanásia no CEM', 'Vedada'), ('Ortotanásia', 'Permitida (cuidados paliativos sem obstinação)'),
 ('Consentimento dispensado quando', 'Risco iminente de morte'), ('Resolução das diretivas antecipadas de vontade', 'CFM 1.995/2012'), ('Sigilo do adolescente', 'Mantido se capaz, salvo risco de dano'), ('Perito e sigilo', 'Revela ao juiz só o necessário'),
 ('Acesso do paciente ao prontuário', 'Direito do paciente; não pode ser negado')],
quest='''1. Um médico é intimado a depor como testemunha em processo sobre um paciente que atendeu. Qual é a conduta ética?
a) Não comparecer
*b) Comparecer e declarar-se impedido de revelar o sigilo
c) Revelar tudo, pois é ordem judicial
d) Enviar o prontuário ao juiz sem autorização
e) Pedir ao paciente que desista do processo
> O CEM determina comparecer e declarar o impedimento.

2. Adolescente de 16 anos, capaz de avaliar sua situação, pede sigilo sobre o início da vida sexual e quer orientação sobre contracepção. Qual é a conduta?
*a) Manter o sigilo, orientar e prescrever, pois não há risco de dano
b) Informar os pais obrigatoriamente
c) Recusar atendimento sem os pais
d) Comunicar ao Conselho Tutelar
e) Exigir autorização judicial
> O sigilo do adolescente capaz é mantido, salvo risco de dano.

3. Paciente terminal, lúcido, recusa intubação e pede cuidados de conforto. Qual conduta está de acordo com o CEM?
a) Intubar contra a vontade
*b) Respeitar a decisão e oferecer cuidados paliativos (ortotanásia)
c) Administrar droga letal a pedido (eutanásia)
d) Transferir para UTI sem consentimento
e) Suspender toda medicação, inclusive analgesia
> O CEM veda abreviar a vida e veda a obstinação terapêutica; cuidados paliativos são o caminho.'''))

T.append(dict(
t='Atestado médico e declaração de óbito', m=ML, d='Normas do atestado, quem preenche a DO em cada situação (morte natural com e sem assistência, morte violenta), SVO, IML e preenchimento das causas.',
cobre=[(ML, 'Atestado e declaração de óbito')],
fig=('fluxo', 'Quem emite a Declaração de Óbito', [
  ('Morte por causa externa (acidente, homicídio, suicídio) ou suspeita → IML (sempre, mesmo tardia)', 'red'),
  ('Morte natural com assistência médica → médico assistente (ou substituto/plantonista)', 'mint'),
  ('Morte natural sem assistência ou causa mal definida → SVO (onde houver)', 'sky'),
  ('Sem SVO na localidade → médico do serviço público mais próximo ou qualquer médico da localidade', 'sun'),
  ('Parte I: causa direta (a) ← intermediárias (b, c) ← causa BÁSICA (última linha)\nParte II: outras condições que contribuíram', 'lilac')], 'Ministério da Saúde. Declaração de Óbito: manual de instruções, 2022; Resolução CFM 1.779/2005'),
corpo='''## Atestado médico
- **Resolução CFM nº 1.658/2002** (com alterações): o atestado é parte do ato médico; o paciente tem direito a ele sem cobrança adicional.
- **Conteúdo:** tempo de dispensa, identificação do médico (CRM), data; o **diagnóstico (CID)** só com **autorização expressa** do paciente (ou por dever legal).
- **Vedado:** atestar falsamente (também é crime — art. 302 do Código Penal) ou sem ter examinado o paciente.

## Declaração de Óbito (DO)
- **Documento padrão do Ministério da Saúde** (SIM), em 3 vias; base para a certidão de óbito em cartório e para as estatísticas de mortalidade.
- **Resolução CFM nº 1.779/2005:** responsabilidade médica pelo preenchimento.
- **É obrigação do médico** e não pode ser cobrada.
- **Óbito fetal:** emitir DO se gestação ≥ 20 semanas, ou feto ≥ 500 g, ou estatura ≥ 25 cm.
- **Nascido vivo que morre logo após o parto:** emitir **Declaração de Nascido Vivo e DO**, qualquer que seja a idade gestacional.

{FIG}

## Preenchimento das causas (Parte I e II)
- **Parte I:** sequência de causas, de cima para baixo:
  - **linha a:** causa terminal/direta;
  - linhas b, c, d: causas intermediárias e antecedentes;
  - **última linha preenchida:** **causa básica** (a que iniciou a cadeia) — é a usada nas estatísticas.
- **Parte II:** outras condições significativas que contribuíram, mas não fazem parte da cadeia.
- **Evite** termos vagos como causa básica: "parada cardiorrespiratória", "falência de múltiplos órgãos", "insuficiência respiratória" sem causa.
- **Tempo aproximado** entre o início de cada condição e a morte.

## Exemplo
- a) Choque séptico — 1 dia;
- b) Pneumonia — 5 dias;
- c) **Acidente vascular cerebral** (sequela com disfagia) — 2 anos;
- Parte II: diabetes mellitus tipo 2.

## ⚠️ Pegadinhas
- **Morte violenta é sempre IML**, mesmo que a pessoa tenha sido assistida no hospital por dias (ex.: TCE por queda, internado há 15 dias).
- **Plantonista** pode fornecer a DO de paciente internado que faleceu de causa natural, mesmo sem tê-lo acompanhado antes, se puder estabelecer a causa.
- **Médico assistente** de paciente em acompanhamento ambulatorial deve fornecer a DO se a morte for natural e a causa compatível.

## 🎯 Como cai na prova
Idoso internado há 20 dias por fratura de fêmur após queda, morre de TEP. Quem emite a DO? **IML** — a causa básica é externa (queda).

## 📚 Referências
- Brasil. Ministério da Saúde. Declaração de Óbito: manual de instruções para preenchimento. Brasília, 2022.
- Conselho Federal de Medicina. Resolução CFM nº 1.779/2005; Resolução CFM nº 1.658/2002 (atestados).
- Conselho Federal de Medicina. A declaração de óbito: documento necessário e importante (cartilha).''',
flash=[('Quem emite a DO em morte violenta', 'IML, sempre'), ('Quem emite a DO em morte natural sem assistência', 'SVO (onde houver)'), ('Causa usada nas estatísticas', 'Causa básica (última linha da Parte I)'),
 ('Linha a da Parte I', 'Causa direta/terminal'), ('Parte II da DO', 'Condições que contribuíram, fora da cadeia'), ('Óbito fetal: quando emitir DO', '≥ 20 semanas, ≥ 500 g ou ≥ 25 cm'),
 ('Nascido vivo que morre logo após nascer', 'DNV + DO, qualquer idade gestacional'), ('Pode cobrar pela DO?', 'Não'), ('Diagnóstico no atestado', 'Só com autorização do paciente ou dever legal'), ('Resolução sobre a DO', 'CFM 1.779/2005'),
 ('Termos a evitar como causa básica', 'Parada cardiorrespiratória, falência de múltiplos órgãos')],
quest='''1. Idoso internado há 15 dias por TCE após queda da escada morre no hospital. Quem deve emitir a Declaração de Óbito?
a) O médico plantonista
b) O médico assistente
*c) O IML, pois a causa básica é externa
d) O SVO
e) Qualquer médico do hospital
> Morte por causa externa vai sempre ao IML, independentemente do tempo.

2. Na DO de um paciente que teve pneumonia aspirativa por disfagia após AVC e morreu em choque séptico, qual é a causa básica?
a) Choque séptico
b) Pneumonia aspirativa
*c) Acidente vascular cerebral
d) Parada cardiorrespiratória
e) Disfagia
> A causa básica é a doença que iniciou a cadeia de eventos.

3. Feto natimorto com 22 semanas e 480 g. Deve-se emitir Declaração de Óbito?
*a) Sim, pois a idade gestacional é ≥ 20 semanas
b) Não, pois o peso é < 500 g
c) Só se a família pedir
d) Não, emite-se apenas DNV
e) Só em óbito hospitalar
> Basta um dos critérios: ≥ 20 semanas, ≥ 500 g ou ≥ 25 cm.'''))

T.append(dict(
t='Notificação compulsória', m=ML, d='Quem notifica, prazos (imediata e semanal), principais agravos e atualizações recentes da lista nacional.',
cobre=[(ML, 'Notificação compulsória')],
fig=('quadro', 'Notificação compulsória', [
  ('Imediata (até 24 h)', 'red', ['Ex.: cólera, raiva, sarampo, rubéola, meningococo, febre amarela, acidente de trabalho grave/fatal', 'Tentativa de suicídio e violência sexual (municipal)', 'Óbito por dengue, chikungunya, zika; caxumba (2026)']),
  ('Semanal (até 7 dias)', 'sun', ['Ex.: tuberculose, hanseníase, sífilis, HIV/aids, hepatites virais, dengue (caso)', 'Acidente com material biológico', 'Esporotricose, anomalias congênitas, brucelose (inclusões 2025-2026)']),
  ('Quem notifica', 'sky', ['Médicos e outros profissionais de saúde', 'Responsáveis por estabelecimentos de saúde e ensino', 'Notifica a SUSPEITA (não esperar confirmação)'])], 'Portaria de Consolidação GM/MS nº 4/2017, Anexo 1 do Anexo V, e atualizações'),
corpo='''## Base legal
- **Lei nº 6.259/1975:** vigilância epidemiológica e notificação compulsória.
- **Lista Nacional de Notificação Compulsória:** Portaria de Consolidação GM/MS nº 4/2017 (Anexo 1 do Anexo V), **atualizada com frequência** — confira a versão vigente.
- **Atualizações recentes (busca em jan/2027):**
  - esporotricose humana (Portaria GM/MS nº 6.734/2025);
  - anomalias congênitas (Portaria GM/MS nº 10.175/2026);
  - caxumba e febre do Oropouche incluídas, e covid-19 retirada como item independente (Portaria GM/MS nº 11.211/2026);
  - brucelose humana (Portaria GM/MS nº 12.508/2026).

## Quem e quando
- **Obrigatória** para médicos, demais profissionais de saúde e responsáveis por estabelecimentos de saúde e de ensino.
- **Notifica-se a suspeita**, não é preciso aguardar confirmação.
- **Imediata:** em até **24 horas**, por meio mais rápido (telefone, e-mail) à secretaria de saúde.
- **Semanal:** em até **7 dias**.
- **Sistema:** SINAN (ficha de notificação); outros sistemas específicos (e-SUS Notifica, SIVEP).
- **Sigilo:** a notificação é **dever legal**, exceção ao sigilo médico; os dados são protegidos.

{FIG}

## Violências
- **Violência interpessoal e autoprovocada** é de notificação compulsória (SINAN):
  - **violência sexual e tentativa de suicídio:** notificação **imediata ao município**;
  - demais violências: semanal.
- **Criança e adolescente:** comunicação também ao **Conselho Tutelar** (ECA, art. 13).
- **Idoso:** comunicação à autoridade (Estatuto da Pessoa Idosa).
- **Mulher:** notificação compulsória; Lei nº 13.931/2019 prevê comunicação à autoridade policial em 24 h nos casos de indícios ou confirmação (confira o texto e a regulamentação).

## ⚠️ Pegadinhas
- **Não espere confirmação laboratorial** para notificar.
- **Notificação ≠ denúncia:** é instrumento de vigilância e proteção.
- **Sarampo, rubéola, poliomielite/PFA, raiva, cólera, febre amarela, doença meningocócica** → imediata.
- **A lista muda:** confira sempre a versão vigente.

## 🎯 Como cai na prova
Criança com febre e exantema maculopapular, tosse, coriza e conjuntivite. Conduta de vigilância: **notificação imediata** (suspeita de sarampo) e bloqueio vacinal.

## 📚 Referências
- Brasil. Lei nº 6.259/1975.
- Brasil. Ministério da Saúde. Portaria de Consolidação GM/MS nº 4/2017, Anexo 1 do Anexo V, e Portarias GM/MS nº 6.734/2025, nº 10.175/2026, nº 11.211/2026 e nº 12.508/2026 (conferir no DOU).
- Brasil. Ministério da Saúde. Guia de Vigilância em Saúde, 6ª ed., 2023/2024.''',
flash=[('Prazo da notificação imediata', 'Até 24 horas'), ('Prazo da notificação semanal', 'Até 7 dias'), ('Notifica-se a suspeita ou a confirmação?', 'A suspeita'),
 ('Sistema de notificação', 'SINAN'), ('Violência sexual: prazo de notificação', 'Imediata (município)'), ('Tentativa de suicídio: prazo', 'Imediata (município)'),
 ('Violência contra criança: além do SINAN', 'Comunicar o Conselho Tutelar'), ('Sarampo suspeito', 'Notificação imediata'), ('Tuberculose', 'Notificação semanal'), ('Notificação quebra o sigilo indevidamente?', 'Não; é dever legal'),
 ('Lei da vigilância epidemiológica', 'Lei 6.259/1975')],
quest='''1. Criança de 3 anos com febre alta, exantema maculopapular, tosse, coriza e conjuntivite. Qual é a conduta de vigilância?
*a) Notificação imediata (até 24 h) de caso suspeito de sarampo
b) Aguardar a sorologia para notificar
c) Notificação semanal
d) Não notificar, pois é virose comum
e) Notificar apenas se houver óbito
> Notifica-se a suspeita, e sarampo é de notificação imediata.

2. Sobre a notificação compulsória, é correto:
a) Apenas o médico pode notificar
*b) Deve ser feita diante da suspeita, por profissionais de saúde e responsáveis por estabelecimentos de saúde e ensino
c) Fere o sigilo médico e exige autorização do paciente
d) Só é obrigatória em hospitais públicos
e) Deve aguardar a confirmação laboratorial
> É dever legal, baseado na suspeita.

3. Adolescente atendida após violência sexual. Além do atendimento, qual é a providência obrigatória?
a) Apenas registrar em prontuário
*b) Notificação compulsória imediata e comunicação ao Conselho Tutelar
c) Exigir boletim de ocorrência antes do atendimento
d) Aguardar autorização dos pais para notificar
e) Encaminhar direto ao IML sem atendimento
> Violência sexual é de notificação imediata; em menores, comunica-se o Conselho Tutelar.'''))

T.append(dict(
t='Atendimento à violência sexual', m=ML, d='Atendimento integral e obrigatório, profilaxias (contracepção de emergência, PEP, IST, hepatite B), coleta de vestígios e aborto previsto em lei.',
cobre=[(ML, 'Violência sexual: atendimento')],
fig=('fluxo', 'Violência sexual: primeiras 72 horas', [
  ('Acolher, atendimento integral e imediato (Lei 12.845/2013) — B.O. NÃO é exigido', 'sky'),
  [('Contracepção de emergência:\nlevonorgestrel 1,5 mg\n(até 5 dias; melhor < 72 h)', 'mint'), ('PEP HIV em até 72 h\n(TDF + 3TC + DTG por 28 dias)', 'red'), ('IST: ceftriaxona + azitromicina\n+ penicilina benzatina\n(metronidazol pode ser adiado)', 'sun')],
  ('Hepatite B: vacina ± imunoglobulina conforme situação vacinal · tétano se lesão', 'lilac'),
  ('Coleta e registro de vestígios (Decreto 7.958/2013) · notificação imediata · seguimento', 'lime')], 'Ministério da Saúde. Norma técnica de atenção às vítimas de violência sexual; PCDT PEP 2021/2024; PCDT IST 2022'),
corpo='''## Princípios
- **Lei nº 12.845/2013:** atendimento **obrigatório, emergencial, integral e multidisciplinar** em todos os hospitais do SUS.
- **Boletim de ocorrência não é exigido** para o atendimento nem para o aborto previsto em lei.
- **Decreto nº 7.958/2013:** atendimento humanizado e registro de informações e **coleta de vestígios** pelo profissional de saúde (cadeia de custódia), que podem ser usados no inquérito.
- **Notificação compulsória imediata** (SINAN); em criança/adolescente, **Conselho Tutelar**.

{FIG}

## Profilaxias (confira doses no PCDT vigente)
- **Anticoncepção de emergência:** **levonorgestrel 1,5 mg VO em dose única**, o mais cedo possível (eficácia maior nas primeiras 72 h, podendo ser usada até 5 dias).
- **PEP ao HIV:** iniciar o quanto antes, em até **72 h**; esquema preferencial **tenofovir + lamivudina + dolutegravir por 28 dias**.
- **IST bacterianas (PCDT IST 2022 — conferir):** ceftriaxona 500 mg IM + azitromicina 1 g VO (gonorreia/clamídia), **penicilina benzatina 2,4 milhões UI IM** (sífilis) e metronidazol 2 g VO (tricomoníase — pode ser adiado se houver náuseas com os demais).
- **Hepatite B:** vacinar se não imune; **imunoglobulina** (IGHAHB) se a vítima não for vacinada, conforme o protocolo.
- **Não há profilaxia** específica para hepatite C; fazer sorologia e seguimento.

## Exames e seguimento
- **Sorologias basais:** HIV, sífilis, hepatites B e C; β-hCG.
- **Seguimento:** repetir sorologias (ex.: 30 e 90 dias), avaliar adesão à PEP, apoio psicológico e social.

## Aborto previsto em lei (gravidez por estupro)
- **Código Penal, art. 128, II:** não se pune o aborto praticado por médico se a gravidez resulta de estupro, com consentimento da gestante (ou representante legal).
- **Não exige** B.O. nem autorização judicial; baseia-se no relato e em termos previstos em portaria do MS.
- **Objeção de consciência:** o médico pode alegar, **exceto** quando não houver outro médico, em situação de urgência ou risco de dano à paciente; o serviço deve garantir o atendimento.

## ⚠️ Pegadinhas
- **Exigir B.O.** para atender é erro.
- **PEP após 72 h** não é indicada.
- **Vítima menor de 14 anos:** estupro de vulnerável (art. 217-A do CP), independentemente do consentimento.

## 🎯 Como cai na prova
Mulher de 25 anos, vítima de estupro há 30 horas, sem método contraceptivo. Conduta: **levonorgestrel 1,5 mg, PEP ao HIV, profilaxia de IST, avaliação da hepatite B, coleta de vestígios e notificação**, sem exigir boletim de ocorrência.

## 📚 Referências
- Brasil. Lei nº 12.845/2013; Decreto nº 7.958/2013; Código Penal, arts. 128 e 217-A.
- Brasil. Ministério da Saúde. Prevenção e tratamento dos agravos resultantes da violência sexual contra mulheres e adolescentes: norma técnica, 3ª ed., 2012 (conferir atualizações).
- Brasil. Ministério da Saúde. PCDT para Profilaxia Pós-Exposição de Risco à Infecção pelo HIV, IST e Hepatites Virais (versão vigente) e PCDT IST, 2022.''',
flash=[('Lei do atendimento obrigatório à violência sexual', 'Lei 12.845/2013'), ('B.O. é exigido para atendimento?', 'Não'), ('Contracepção de emergência', 'Levonorgestrel 1,5 mg dose única'),
 ('Prazo para iniciar PEP HIV', 'Até 72 horas'), ('Esquema de PEP HIV', 'TDF + 3TC + DTG por 28 dias'), ('Profilaxia de sífilis na violência sexual', 'Penicilina benzatina 2,4 milhões UI IM'),
 ('Profilaxia de gonorreia e clamídia', 'Ceftriaxona 500 mg IM + azitromicina 1 g VO'), ('Há profilaxia para hepatite C?', 'Não; sorologia e seguimento'), ('Base legal do aborto na gravidez por estupro', 'Código Penal, art. 128, II'), ('Decreto da coleta de vestígios pelo profissional de saúde', 'Decreto 7.958/2013'),
 ('Vítima < 14 anos', 'Estupro de vulnerável, independentemente de consentimento')],
quest='''1. Mulher de 22 anos, vítima de estupro há 20 horas, procura o hospital sem boletim de ocorrência. Qual é a conduta correta?
a) Orientar a registrar o B.O. antes do atendimento
*b) Atender integralmente: contracepção de emergência, PEP ao HIV, profilaxia de IST, avaliação de hepatite B e notificação
c) Encaminhar ao IML e não atender
d) Fazer apenas sorologias
e) Aguardar o resultado do HIV para iniciar PEP
> O atendimento é obrigatório e não depende de B.O.

2. Qual é o prazo máximo para iniciar a profilaxia pós-exposição ao HIV?
a) 24 horas
b) 48 horas
*c) 72 horas
d) 7 dias
e) 30 dias
> Após 72 h, a PEP não é indicada.

3. Gestante de 10 semanas com gravidez resultante de estupro solicita interrupção. Sobre o tema, é correto:
a) Exige autorização judicial
b) Exige boletim de ocorrência
*c) É permitido por lei (art. 128, II, do CP), com consentimento da gestante, sem exigência de B.O. ou autorização judicial
d) É crime em qualquer situação
e) Só é permitido se houver risco de vida materno
> O aborto na gravidez resultante de estupro é previsto em lei.'''))

T.append(dict(
t='Traumatologia forense', m=ML, d='Classificação dos instrumentos e lesões (contundente, cortante, perfurante, perfurocontundente), ferimentos por arma de fogo e lesão corporal no Código Penal.',
cobre=[(ML, 'Traumatologia forense')],
fig=('quadro', 'Instrumentos e lesões', [
  ('Contundente', 'sky', ['Ação por pressão/impacto', 'Escoriação, equimose, hematoma, contusa (bordas irregulares, pontes)']),
  ('Cortante', 'mint', ['Gume deslizando (faca, navalha)', 'Lesão incisa: bordas regulares, mais longa que profunda, cauda de escoriação']),
  ('Perfurante', 'sun', ['Ponta (agulha, prego)', 'Lesão punctória; leis de Filhos e Langer']),
  ('Mistos', 'pink', ['Perfurocortante (faca): perfuroincisa', 'Cortocontundente (machado): cortocontusa', 'Perfurocontundente (projétil): perfurocontusa'])], 'França GV, Medicina Legal; Hércules HC, Medicina Legal'),
corpo='''## Energias e instrumentos
- **Energias de ordem mecânica** (instrumentos), física (calor, eletricidade), química (cáusticos, venenos), físico-química (asfixias), biológica e mista.
- **Instrumentos mecânicos** e as lesões correspondentes estão no quadro abaixo.

{FIG}

## Lesões por instrumento contundente
- **Escoriação:** remoção da epiderme.
- **Equimose:** extravasamento de sangue na pele; a **cor evolui** (vermelha → violácea → azul → esverdeada → amarelada), ajudando a estimar a data (espectro equimótico de Legrand du Saulle).
- **Hematoma:** coleção de sangue (há "coleção", ao contrário da equimose).
- **Ferida contusa:** bordas irregulares, fundo irregular, com **pontes de tecido**.

## Ferimentos por arma de fogo (entrada)
- **Orla de escoriação (contusão):** sempre presente na entrada.
- **Orla de enxugo:** resíduos deixados pelo projétil.
- **Zona de tatuagem:** grãos de pólvora incrustados — **não sai com lavagem**; indica tiro a curta distância.
- **Zona de esfumaçamento:** fuligem — **sai com lavagem**; indica tiro a curtíssima distância.
- **Tiro encostado:** câmara de mina de Hoffmann (crânio), sinal de Werkgaertner (marca do cano).
- **Saída:** bordas evertidas, maior e mais irregular, sem orlas.

## Lesão corporal no Código Penal (art. 129) — resumo
- **Leve:** não se enquadra nas demais.
- **Grave (§1º):** incapacidade para as ocupações habituais **por mais de 30 dias**; perigo de vida; debilidade permanente de membro, sentido ou função; aceleração do parto.
- **Gravíssima (§2º):** incapacidade permanente para o trabalho; enfermidade incurável; perda ou inutilização de membro, sentido ou função; deformidade permanente; **aborto**.
- **Exame complementar:** na lesão grave por incapacidade > 30 dias, faz-se exame complementar após 30 dias.

## ⚠️ Pegadinhas
- **Zona de tatuagem não sai com lavagem; esfumaçamento sai.**
- **Lesão incisa** tem **cauda de escoriação** no fim do trajeto (indica a direção).
- **Perda de dente** costuma ser debilidade (grave), não perda de função (gravíssima), em regra.

## 🎯 Como cai na prova
Ferida com orla de escoriação e zona de tatuagem, sem esfumaçamento. Distância do disparo: **curta distância** (dentro do alcance dos grãos de pólvora, mas não da fuligem).

## 📚 Referências
- França GV. Medicina Legal. 11ª ed. Guanabara Koogan, 2017.
- Hércules HC. Medicina Legal: texto e atlas. 2ª ed. Atheneu, 2014.
- Brasil. Código Penal, art. 129.''',
flash=[('Lesão por instrumento cortante', 'Incisa'), ('Lesão por faca (ponta e gume)', 'Perfuroincisa'), ('Lesão por projétil de arma de fogo', 'Perfurocontusa'),
 ('Lesão por machado', 'Cortocontusa'), ('Ferida contusa: característica', 'Bordas irregulares com pontes de tecido'), ('Zona de tatuagem', 'Grãos de pólvora; não sai com lavagem; curta distância'),
 ('Zona de esfumaçamento', 'Fuligem; sai com lavagem; curtíssima distância'), ('Orla sempre presente na entrada', 'Orla de escoriação'), ('Lesão grave: incapacidade', 'Por mais de 30 dias'), ('Aborto resultante de agressão', 'Lesão corporal gravíssima'),
 ('Cauda de escoriação', 'Lesão incisa; indica o fim do trajeto')],
quest='''1. Ferida de entrada por projétil apresenta orla de escoriação e zona de tatuagem, sem zona de esfumaçamento. O disparo ocorreu a:
a) Cano encostado
b) Curtíssima distância
*c) Curta distância
d) Longa distância
e) Impossível estimar
> A tatuagem (pólvora) indica curta distância; a ausência de esfumaçamento afasta a curtíssima.

2. Vítima de agressão ficou incapacitada para suas ocupações habituais por 40 dias. A lesão é classificada como:
a) Leve
*b) Grave
c) Gravíssima
d) Seguida de morte
e) Culposa
> Incapacidade por mais de 30 dias: lesão grave (art. 129, §1º).

3. Lesão de bordas regulares, mais longa que profunda, com cauda de escoriação. O instrumento mais provável é:
a) Contundente
*b) Cortante
c) Perfurante
d) Perfurocontundente
e) Cortocontundente
> São características da lesão incisa.'''))
