# Lote 5 — Cardiologia (restante) e Cirurgia Cardiovascular
T = []
C = 'Cardiologia'

T.append(dict(
t='ECG básico', m=C, d='Leitura sistemática do ECG: ritmo, frequência, eixo, intervalos, sobrecargas, bloqueios e isquemia.',
cobre=[(C, 'ECG básico')],
fig=('fluxo', 'Leitura do ECG em 8 passos', [
  ('1. Calibração (10 mm/mV, 25 mm/s) · 2. Ritmo: P antes de cada QRS, positiva em DII → sinusal', 'sky'),
  ('3. FC: 300 ÷ nº de quadrados grandes entre R-R (ou 1.500 ÷ quadradinhos)', 'white'),
  ('4. Eixo: DI e aVF positivos → normal (−30° a +90°)', 'mint'),
  ('5. Intervalos: PR 120 a 200 ms · QRS < 120 ms · QTc < 450 (H) / 460 (M) ms', 'sun'),
  ('6. Sobrecargas (atrial e ventricular) · 7. Bloqueios de ramo', 'lilac'),
  ('8. Isquemia: onda T, segmento ST (supra/infra), onda Q patológica', 'pink')], 'Diretriz SBC de Análise e Emissão de Laudos Eletrocardiográficos, 2022'),
corpo='''## Papel e medidas
- **Quadradinho:** 1 mm = 0,04 s (40 ms) na horizontal; 0,1 mV na vertical.
- **Quadrado grande:** 5 mm = 0,20 s.
- **Derivações:** inferiores (DII, DIII, aVF), laterais (DI, aVL, V5, V6), septais (V1, V2), anteriores (V3, V4).

{FIG}

## Eixo (regra rápida)
- **DI + e aVF +:** normal.
- **DI + e aVF −:** desvio para a esquerda (se DII negativo: < −30°, ex.: bloqueio divisional anterossuperior).
- **DI − e aVF +:** desvio para a direita (sobrecarga de VD, bloqueio divisional posteroinferior, TEP).

## Sobrecargas
- **Átrio direito:** P apiculada ≥ 2,5 mm em DII ("P pulmonale").
- **Átrio esquerdo:** P alargada ≥ 120 ms, bífida em DII; componente negativo em V1 (índice de Morris).
- **VE:** **Sokolow-Lyon** (S V1 + R V5 ou V6 ≥ 35 mm); **Cornell** (R aVL + S V3 > 28 mm H / > 20 mm M); padrão strain.
- **VD:** R > S em V1, desvio do eixo para a direita.

## Bloqueios
- **BRD:** QRS ≥ 120 ms, **rSR' em V1** ("orelha de coelho"), S empastado em DI e V6.
- **BRE:** QRS ≥ 120 ms, **R alargado e entalhado em DI, aVL, V5-V6**, ausência de q septal; **novo BRE** com dor torácica → avaliar como possível IAM (critérios de Sgarbossa).
- **BAV 1º grau:** PR > 200 ms fixo.
- **BAV 2º grau Mobitz I (Wenckebach):** PR aumenta até uma P não conduzir (geralmente nodal, benigno).
- **BAV 2º grau Mobitz II:** PR fixo com P bloqueada súbita (infranodal — **marca-passo**).
- **BAV total:** dissociação AV (P e QRS independentes) — marca-passo.

## Isquemia e infarto
- **Supra de ST** em ≥ 2 derivações contíguas: ≥ 1 mm (exceto V2-V3: ≥ 2 mm em homens ≥ 40 anos, ≥ 2,5 mm < 40 anos, ≥ 1,5 mm em mulheres).
- **Localização:** V1-V4 anterior (DA); DII, DIII, aVF inferior (CD); DI, aVL, V5-V6 lateral (circunflexa); supra em V3R-V4R = VD.
- **Equivalentes de IAM com supra:** BRE novo/Sgarbossa, **infra de V1-V3 (posterior)**, **padrão de De Winter**, supra em aVR com infra difuso (tronco/multiarterial).
- **Onda Q patológica:** ≥ 40 ms ou > 25% do R — necrose.

## Distúrbios eletrolíticos
- **Hipercalemia:** T apiculada → PR longo e P achatada → QRS alargado → sinusoidal.
- **Hipocalemia:** T achatada, **onda U**, QT(U) longo.
- **Hipercalcemia:** QT curto; **hipocalcemia:** QT longo.

## ⚠️ Pegadinhas
- **QT longo** (drogas: macrolídeos, quinolonas, antipsicóticos, ondansetrona) predispõe a **torsades de pointes**.
- **Pericardite:** supra de ST **difuso e côncavo** com **infra de PR**, sem imagem em espelho.
- **Síndrome de Brugada:** supra de ST em "sela/convexo" em V1-V2 com BRD — risco de morte súbita.
- **Wolff-Parkinson-White:** PR curto, **onda delta**, QRS alargado.

## 🎯 Como cai na prova
Supra de ST em DII, DIII e aVF com infra em DI e aVL. Diagnóstico: **IAM inferior** (coronária direita); pesquisar VD (V3R, V4R) antes de nitrato.

## 📚 Referências
- Samesima N et al. Diretriz da Sociedade Brasileira de Cardiologia sobre a Análise e Emissão de Laudos Eletrocardiográficos – 2022. Arq Bras Cardiol, 2022.
- Thygesen K et al. Fourth Universal Definition of Myocardial Infarction. Circulation, 2018.
- Goldberger AL. Clinical Electrocardiography: A Simplified Approach. 9ª ed. Elsevier, 2017.''',
flash=[('Quadradinho do ECG', '40 ms (0,04 s)'), ('FC pelo ECG', '300 ÷ quadrados grandes ou 1.500 ÷ quadradinhos'), ('PR normal', '120 a 200 ms'),
 ('QRS alargado', '≥ 120 ms'), ('Eixo normal', 'DI e aVF positivos'), ('Critério de Sokolow-Lyon', 'S V1 + R V5/V6 ≥ 35 mm'),
 ('rSR\' em V1', 'Bloqueio de ramo direito'), ('BAV Mobitz II: conduta', 'Marca-passo'), ('Supra em DII, DIII, aVF', 'IAM inferior (coronária direita)'), ('Pericardite no ECG', 'Supra difuso côncavo + infra de PR'),
 ('Sinal precoce de hipercalemia', 'Onda T apiculada'), ('Onda delta', 'Wolff-Parkinson-White'), ('Onda U', 'Hipocalemia')],
quest='''1. ECG com PR que aumenta progressivamente até uma onda P não ser conduzida, repetindo o ciclo. Qual é o diagnóstico?
*a) BAV de 2º grau Mobitz I
b) BAV de 2º grau Mobitz II
c) BAV de 1º grau
d) BAV total
e) Fibrilação atrial
> É o fenômeno de Wenckebach.

2. Homem com dor torácica há 1 hora. ECG: supra de ST de 3 mm em V1 a V4. Qual é a artéria mais provavelmente acometida?
a) Coronária direita
*b) Descendente anterior
c) Circunflexa
d) Tronco da coronária esquerda obrigatoriamente
e) Artéria do nó sinusal
> Parede anterior: descendente anterior.

3. Paciente renal crônico com K 7,2. Qual é o achado mais precoce esperado no ECG?
a) Onda U
*b) Onda T apiculada
c) QT curto
d) Onda delta
e) Supra de ST difuso
> A T apiculada é o primeiro sinal da hipercalemia.'''))

T.append(dict(
t='Dislipidemia e risco cardiovascular', m=C, d='Estratificação de risco (SBC 2025, com categoria de risco extremo), metas de LDL, estatinas e terapia combinada.',
cobre=[(C, 'Dislipidemia e risco cardiovascular')],
fig=('quadro', 'Metas de LDL-c (SBC 2025)', [
  ('Baixo', 'mint', ['LDL < 115 mg/dL']),
  ('Intermediário', 'sky', ['LDL < 100 mg/dL']),
  ('Alto', 'sun', ['LDL < 70 mg/dL', 'Ex.: DM com fator de risco, DRC, aterosclerose subclínica']),
  ('Muito alto', 'pink', ['LDL < 50 mg/dL', 'Doença aterosclerótica estabelecida']),
  ('Extremo', 'red', ['LDL < 40 mg/dL', 'Múltiplos eventos ou evento + ≥ 2 condições de alto risco'])], 'SBC. Diretriz Brasileira de Dislipidemias e Prevenção da Aterosclerose, 2025 (conferir)'),
corpo='''## Conceitos
- **LDL-c** é causal na aterosclerose: quanto mais baixo e por mais tempo, menor o risco ("quanto menor, melhor").
- **Não-HDL-c** (CT − HDL) e **apoB**: metas secundárias, úteis com triglicerídeos altos.
- **Lp(a):** medir ao menos uma vez na vida (risco genético independente).

{FIG}

## Estratificação (linhas gerais — SBC 2025)
- **Escore adotado:** **PREVENT** (risco em 10 anos) para pessoas sem doença aterosclerótica.
- **Categorias:** baixo, intermediário, alto, muito alto e **extremo** (novidade de 2025).
- **Risco muito alto:** doença aterosclerótica clínica (IAM, AVC isquêmico, doença arterial periférica) ou obstrução significativa em exame de imagem.
- **Risco extremo:** **múltiplos eventos** cardiovasculares maiores ou evento associado a ≥ 2 condições de alto risco.
- **Agravantes e exames de reclassificação:** escore de cálcio coronário, Lp(a), história familiar precoce, doenças inflamatórias.
- **Valores numéricos e critérios exatos:** confira o texto oficial (Arq Bras Cardiol 2025).

## Tratamento
- **Mudança de estilo de vida** para todos (dieta mediterrânea, atividade física, peso, cessar tabagismo).
- **Estatinas** são a base:
  - **alta intensidade** (redução ≥ 50%): atorvastatina 40 a 80 mg, rosuvastatina 20 a 40 mg;
  - moderada (30 a 50%): sinvastatina 20 a 40 mg, atorvastatina 10 a 20 mg, rosuvastatina 5 a 10 mg.
- **Terapia combinada desde o início** nos riscos alto, muito alto e extremo, conforme a diretriz: estatina + **ezetimiba**; se insuficiente, **anti-PCSK9** (alirocumabe, evolocumabe), inclisirana ou ácido bempedoico.
- **Triglicerídeos > 500 a 1.000 mg/dL:** risco de **pancreatite** → fibrato e dieta; ômega-3 (icosapente de etila) em casos selecionados.
- **Controle:** perfil lipídico e enzimas 4 a 12 semanas após início/ajuste.

## Efeitos adversos das estatinas
- **Mialgia** (queixa comum, frequentemente não causada pela estatina — efeito nocebo); **miopatia** e **rabdomiólise** (raras; CK > 10× LSN).
- **Elevação de transaminases** (geralmente leve); aumento discreto do risco de diabetes (benefício supera).
- **Interações:** fibrato (genfibrozila), macrolídeos, antifúngicos azólicos, ciclosporina.
- **Contraindicação:** gestação e lactação.

## ⚠️ Pegadinhas
- **Hipercolesterolemia familiar:** LDL ≥ 190 mg/dL — alto risco por si; rastrear familiares.
- **Jejum** não é obrigatório para perfil lipídico (exceto TG muito altos).
- **Hipotireoidismo, síndrome nefrótica, colestase** causam dislipidemia secundária — investigue.

## 🎯 Como cai na prova
Homem após IAM, LDL 110 em uso de rosuvastatina 20 mg. Conduta: **aumentar para alta intensidade máxima e associar ezetimiba**; meta < 50 mg/dL (ou < 40 se risco extremo).

## 📚 Referências
- Sociedade Brasileira de Cardiologia. Diretriz Brasileira de Dislipidemias e Prevenção da Aterosclerose – 2025. Arq Bras Cardiol, 2025;122(9):e20250640.
- Mach F et al. 2019 ESC/EAS Guidelines for the management of dyslipidaemias (e focused update 2025). Eur Heart J.
- Grundy SM et al. 2018 AHA/ACC Guideline on the Management of Blood Cholesterol. Circulation, 2019.''',
flash=[('Meta de LDL no risco muito alto (SBC 2025)', '< 50 mg/dL'), ('Meta de LDL no risco extremo (SBC 2025)', '< 40 mg/dL'), ('Meta de LDL no risco alto', '< 70 mg/dL'),
 ('Escore de risco adotado pela SBC 2025', 'PREVENT'), ('Estatinas de alta intensidade', 'Atorvastatina 40 a 80 mg; rosuvastatina 20 a 40 mg'), ('Droga associada à estatina em 1º lugar', 'Ezetimiba'),
 ('Inibidores de PCSK9', 'Alirocumabe e evolocumabe'), ('TG > 500 a 1.000: risco', 'Pancreatite aguda'), ('LDL ≥ 190 mg/dL', 'Suspeita de hipercolesterolemia familiar'), ('Lp(a): quando dosar', 'Ao menos uma vez na vida'),
 ('Estatina na gestação', 'Contraindicada'), ('Interação perigosa da estatina', 'Genfibrozila, macrolídeos, azólicos, ciclosporina')],
quest='''1. Homem de 60 anos, 3 meses após IAM, com LDL de 95 mg/dL em uso de atorvastatina 80 mg. Qual é a conduta?
a) Manter, pois LDL < 100
*b) Associar ezetimiba para atingir a meta de risco muito alto
c) Trocar por sinvastatina 20 mg
d) Associar fibrato
e) Suspender a estatina
> Após evento, a meta é < 50 mg/dL (SBC 2025): associar ezetimiba.

2. Mulher com triglicerídeos de 1.400 mg/dL. Qual é a principal complicação a prevenir?
a) IAM imediato
*b) Pancreatite aguda
c) Nefrolitíase
d) Gota
e) Esteatose hepática aguda
> Hipertrigliceridemia grave é causa de pancreatite.

3. Paciente com LDL de 240 mg/dL, xantomas tendíneos e pai com IAM aos 45 anos. Qual é a hipótese?
*a) Hipercolesterolemia familiar
b) Hipotireoidismo obrigatoriamente
c) Dislipidemia mista leve
d) Síndrome metabólica
e) Colestase
> LDL ≥ 190, xantomas e história familiar precoce sugerem hipercolesterolemia familiar.'''))

T.append(dict(
t='Valvopatias', m=C, d='Estenose e insuficiência aórtica e mitral: sopros, sinais, ecocardiograma, indicações de intervenção e febre reumática como causa.',
cobre=[(C, 'Valvopatias')],
fig=('quadro', 'Valvopatias: sopros', [
  ('Estenose aórtica', 'red', ['Sistólico ejetivo, foco aórtico, irradia para carótidas', 'Pulso parvus et tardus', 'Angina, síncope, dispneia → intervir']),
  ('Insuficiência aórtica', 'sky', ['Diastólico aspirativo, borda esternal esquerda', 'Pulso em martelo d\'água; PA divergente', 'Sinais periféricos (Musset, Quincke)']),
  ('Estenose mitral', 'sun', ['Ruflar diastólico, foco mitral, estalido de abertura', 'Hiperfonese de B1', 'FA, embolia, hipertensão pulmonar']),
  ('Insuficiência mitral', 'lilac', ['Sistólico regurgitativo (holossistólico), irradia para axila', 'B3 se volumosa', 'Primária × secundária'])], 'Diretriz Brasileira de Valvopatias SBC 2020; ESC/EACTS 2025; ACC/AHA 2020'),
corpo='''## Princípios
- **Ecocardiograma** confirma o diagnóstico e quantifica a gravidade.
- **Intervenção** em geral quando a valvopatia é **grave e sintomática**, ou grave assintomática com disfunção ventricular/marcadores de mau prognóstico.
- **No Brasil,** a **febre reumática** ainda é causa importante (sobretudo mitral em jovens).

{FIG}

## Estenose aórtica
- **Causas:** degenerativa calcífica (idosos), valva bicúspide (jovens), reumática.
- **Sintomas clássicos:** **angina, síncope e dispneia (IC)** — após sintomas, sobrevida cai muito sem tratamento.
- **Grave:** área valvar < 1 cm², gradiente médio ≥ 40 mmHg, velocidade ≥ 4 m/s.
- **Tratamento:** troca valvar **cirúrgica** ou **TAVI** (implante transcateter — preferido em idosos e alto risco cirúrgico; decisão do Heart Team).
- **Evitar:** vasodilatadores potentes e hipovolemia (pré-carga-dependente).

## Insuficiência aórtica
- **Causas:** dilatação da raiz aórtica, bicúspide, reumática, endocardite; aguda: endocardite, **dissecção**.
- **Sinais:** PA divergente, pulso em martelo d'água (Corrigan), sinal de Musset (cabeça), Quincke (unha), Traube e Duroziez (femoral), sopro de Austin Flint.
- **Intervir:** grave sintomática ou com disfunção/dilatação do VE.

## Estenose mitral
- **Quase sempre reumática**; mais em mulheres jovens.
- **Sintomas:** dispneia, **hemoptise**, **FA** e embolia; piora na **gestação** e com taquicardia.
- **Tratamento:** betabloqueador (controlar FC), diurético, **anticoagulação se FA** (varfarina na estenose mitral moderada/grave — DOAC não indicado); **valvoplastia mitral por balão** se anatomia favorável (escore de Wilkins ≤ 8), senão cirurgia.

## Insuficiência mitral
- **Primária (valva):** prolapso, reumática, endocardite, rotura de cordoalha (aguda, pós-IAM).
- **Secundária (funcional):** dilatação do VE (miocardiopatia) — tratar a IC; MitraClip em selecionados.
- **Primária grave:** **plástica** (reparo) preferível à troca.

## Próteses
- **Mecânica:** durável; **anticoagulação com varfarina por toda a vida** (DOAC contraindicado).
- **Biológica:** sem anticoagulação crônica; degenera (10 a 15 anos); preferida em idosos e mulheres que desejam engravidar (debate).

## ⚠️ Pegadinhas
- **Manobras:** sopros do lado direito aumentam na inspiração (Rivero-Carvallo); o sopro da **cardiomiopatia hipertrófica** e do **prolapso mitral** aumenta com **Valsalva** e em pé.
- **DOAC** não é usado em prótese mecânica nem em estenose mitral moderada/grave com FA.
- **Profilaxia de febre reumática secundária** (penicilina benzatina) na valvopatia reumática.

## 🎯 Como cai na prova
Idoso com síncope ao esforço, sopro sistólico ejetivo em foco aórtico irradiado para carótidas e B2 hipofonética. Diagnóstico: **estenose aórtica grave sintomática** → troca valvar (cirurgia ou TAVI).

## 📚 Referências
- Tarasoutchi F et al. Atualização das Diretrizes Brasileiras de Valvopatias – 2020. Arq Bras Cardiol, 2020.
- Otto CM et al. 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease. Circulation, 2021.
- ESC/EACTS Guidelines for the management of valvular heart disease, 2025 (conferir).''',
flash=[('Tríade da estenose aórtica', 'Angina, síncope, dispneia'), ('Sopro da estenose aórtica', 'Sistólico ejetivo, foco aórtico, irradia para carótidas'), ('Pulso parvus et tardus', 'Estenose aórtica'),
 ('Estenose aórtica grave: velocidade', '≥ 4 m/s (gradiente médio ≥ 40)'), ('TAVI', 'Implante de valva aórtica transcateter'), ('Pulso em martelo d\'água', 'Insuficiência aórtica'),
 ('Causa principal de estenose mitral', 'Febre reumática'), ('Sopro da estenose mitral', 'Ruflar diastólico com estalido de abertura e B1 hiperfonética'), ('Tratamento da estenose mitral com anatomia favorável', 'Valvoplastia por balão'), ('Anticoagulante na prótese mecânica', 'Varfarina (DOAC contraindicado)'),
 ('Sopro que aumenta com Valsalva', 'Cardiomiopatia hipertrófica e prolapso mitral'), ('Insuficiência mitral primária grave: preferir', 'Plástica (reparo)')],
quest='''1. Homem de 78 anos com síncope ao esforço, sopro sistólico ejetivo rude em foco aórtico irradiado para as carótidas. Eco: velocidade de 4,6 m/s. Qual é a conduta?
a) Observação com eco anual
b) Nitrato e vasodilatador
*c) Troca valvar aórtica (cirúrgica ou TAVI, conforme Heart Team)
d) Valvoplastia mitral
e) Apenas betabloqueador
> Estenose aórtica grave sintomática tem indicação de intervenção.

2. Mulher de 28 anos, com história de febre reumática, tem dispneia, hemoptise e ruflar diastólico com estalido de abertura. Está em FA. Qual anticoagulante é indicado?
a) Rivaroxabana
b) Apixabana
*c) Varfarina
d) AAS
e) Nenhum
> Na estenose mitral moderada/grave com FA, usa-se varfarina.

3. Qual sinal é típico da insuficiência aórtica grave?
a) Pulso parvus et tardus
*b) Pressão arterial divergente com pulso em martelo d'água
c) Estalido de abertura
d) B1 hiperfonética
e) Sopro que aumenta com Valsalva
> A regurgitação aumenta a pressão de pulso.'''))

T.append(dict(
t='Endocardite infecciosa', m=C, d='Critérios de Duke (revisão 2023), agentes por contexto, tratamento empírico, indicações cirúrgicas e profilaxia.',
cobre=[(C, 'Endocardite infecciosa')],
fig=('fluxo', 'Suspeita de endocardite', [
  ('Febre + sopro novo/prótese/usuário de drogas/fenômenos embólicos', 'sky'),
  ('3 pares de hemoculturas ANTES do antibiótico (intervalos, locais diferentes)', 'sun'),
  ('Ecocardiograma: transtorácico → transesofágico se dúvida, prótese ou complicação', 'mint'),
  ('Critérios de Duke-ISCVID 2023: 2 maiores, ou 1 maior + 3 menores, ou 5 menores', 'lilac'),
  [('Antibiótico IV prolongado\n(4 a 6 semanas)', 'lime'), ('Cirurgia se: IC, infecção não controlada\n(abscesso, fungo), embolia/vegetação grande', 'red')]], 'ESC 2023; Duke-ISCVID 2023; AHA 2015'),
corpo='''## Agentes por contexto
- **Staphylococcus aureus:** **principal agente atual**; agudo e agressivo; usuário de drogas IV (valva **tricúspide**), cateteres, hemodiálise.
- **Estreptococos do grupo viridans:** valva nativa com lesão prévia, após procedimento dentário; curso **subagudo**.
- **Enterococos:** idosos, manipulação geniturinária/gastrointestinal.
- **Streptococcus gallolyticus (bovis):** associado a **câncer colorretal** → colonoscopia.
- **Estafilococos coagulase-negativos:** **prótese precoce** (< 1 ano).
- **HACEK e fungos:** endocardite com hemocultura negativa; também Coxiella, Bartonella.

{FIG}

## Critérios de Duke (ISCVID 2023 — resumo)
- **Maiores:**
  - **microbiológico:** hemoculturas positivas para agente típico em duas amostras (ou persistente); sorologia para Coxiella;
  - **imagem:** vegetação, abscesso, pseudoaneurisma, deiscência de prótese no eco, ou **PET-CT** com captação em prótese/valva; TC cardíaca.
- **Menores:** predisposição (valvopatia, prótese, drogas IV), **febre ≥ 38 °C**, **fenômenos vasculares** (embolia arterial, infarto pulmonar séptico, aneurisma micótico, hemorragia intracraniana, **lesões de Janeway**, hemorragia conjuntival), **fenômenos imunológicos** (**nódulos de Osler**, **manchas de Roth**, glomerulonefrite, fator reumatoide), evidência microbiológica que não preenche critério maior.
- **Definitiva:** 2 maiores; 1 maior + 3 menores; ou 5 menores.

## Tratamento (linhas gerais — confira o esquema local e o antibiograma)
- **Empírico (valva nativa, comunitária):** ampicilina + oxacilina + gentamicina, ou **vancomicina** + gentamicina/ceftriaxona conforme risco de MRSA.
- **Prótese:** vancomicina + gentamicina + **rifampicina** (estafilococo).
- **Duração:** **4 a 6 semanas** IV (esquemas orais de consolidação em pacientes estáveis — estudo POET).
- **Cirurgia precoce:** **IC** por disfunção valvar (principal indicação), infecção não controlada (abscesso, fístula, fungos, germes multirresistentes, bacteremia persistente), **prevenção de embolia** (vegetação > 10 mm com embolia, ou muito grande).

## Profilaxia (AHA/ESC)
- **Apenas em alto risco** (prótese valvar, endocardite prévia, cardiopatia congênita cianótica não corrigida) **e** procedimentos dentários com manipulação gengival/periapical.
- **Esquema:** amoxicilina 2 g VO 30 a 60 min antes (clindamicina não é mais recomendada na alergia; usar azitromicina/claritromicina ou doxiciclina).
- **Higiene oral** é a medida mais importante.

## ⚠️ Pegadinhas
- **Colher hemoculturas antes do antibiótico** (3 pares).
- **S. aureus em hemocultura** sempre merece eco.
- **Streptococcus gallolyticus** → colonoscopia.
- **Janeway** (indolor, palmas/plantas, vascular) × **Osler** (doloroso, polpas digitais, imunológico).

## 🎯 Como cai na prova
Usuário de drogas IV com febre, tosse e nódulos pulmonares múltiplos escavados; sopro em foco tricúspide. Diagnóstico: **endocardite tricúspide por S. aureus** com embolia séptica pulmonar.

## 📚 Referências
- Delgado V et al. 2023 ESC Guidelines for the management of endocarditis. Eur Heart J, 2023.
- Fowler VG et al. The 2023 Duke-International Society for Cardiovascular Infectious Diseases Criteria for Infective Endocarditis. Clin Infect Dis, 2023.
- Iversen K et al. Partial Oral versus Intravenous Antibiotic Treatment of Endocarditis (POET). N Engl J Med, 2019.''',
flash=[('Agente mais comum atual de endocardite', 'Staphylococcus aureus'), ('Valva acometida no usuário de drogas IV', 'Tricúspide'), ('Endocardite subaguda após procedimento dentário', 'Estreptococo viridans'),
 ('Agente associado a câncer colorretal', 'Streptococcus gallolyticus (bovis)'), ('Prótese precoce: agente', 'Estafilococo coagulase-negativo'), ('Hemoculturas antes do antibiótico', '3 pares'),
 ('Diagnóstico definitivo (Duke)', '2 maiores, 1 maior + 3 menores ou 5 menores'), ('Nódulos de Osler', 'Dolorosos, polpas digitais (imunológico)'), ('Lesões de Janeway', 'Indolores, palmas e plantas (vascular)'), ('Principal indicação de cirurgia', 'Insuficiência cardíaca por disfunção valvar'),
 ('Profilaxia antes de dentista', 'Só alto risco: amoxicilina 2 g 30 a 60 min antes'), ('Duração do tratamento', '4 a 6 semanas')],
quest='''1. Usuário de drogas injetáveis com febre há 10 dias, sopro holossistólico em borda esternal esquerda baixa que aumenta na inspiração e nódulos pulmonares escavados. Qual é o agente mais provável?
*a) Staphylococcus aureus
b) Streptococcus viridans
c) Enterococcus faecalis
d) HACEK
e) Candida
> Endocardite tricúspide com êmbolos sépticos pulmonares.

2. Paciente com endocardite por Streptococcus gallolyticus. Qual exame deve ser solicitado?
a) Endoscopia digestiva alta
*b) Colonoscopia
c) Cistoscopia
d) TC de crânio
e) Broncoscopia
> Associação com neoplasia colorretal.

3. Paciente com prótese valvar mecânica vai extrair um dente. Qual é a profilaxia recomendada?
a) Nenhuma
*b) Amoxicilina 2 g VO 30 a 60 minutos antes do procedimento
c) Ceftriaxona por 7 dias
d) Vancomicina por 14 dias
e) Clindamicina por 5 dias
> Prótese é alto risco; procedimento dentário com manipulação gengival tem indicação de profilaxia.'''))

T.append(dict(
t='Pericardite e tamponamento cardíaco', m=C, d='Diagnóstico de pericardite aguda, tratamento com AINE e colchicina, derrame pericárdico e tamponamento.',
cobre=[(C, 'Pericardite e tamponamento')],
fig=('quadro', 'Pericardite × tamponamento', [
  ('Pericardite aguda (≥ 2 de 4)', 'sun', ['Dor torácica pleurítica que melhora inclinado para a frente', 'Atrito pericárdico', 'Supra de ST difuso + infra de PR', 'Derrame pericárdico novo']),
  ('Tratamento', 'mint', ['AINE (ibuprofeno) ou AAS + colchicina 3 meses', 'Restringir atividade física', 'Corticoide só em 2ª linha']),
  ('Tamponamento', 'red', ['Tríade de Beck: hipotensão, jugular túrgida, bulhas abafadas', 'Pulso paradoxal > 10 mmHg', 'Eco: colapso de câmaras direitas', 'Pericardiocentese'])], 'ESC 2015 (pericárdio) e 2025 (miocardite/pericardite)'),
corpo='''## Pericardite aguda
- **Causas:** a maioria é **viral/idiopática**; outras: tuberculose (importante no Brasil), pós-IAM (Dressler), uremia, neoplasia, autoimune, pós-cirurgia cardíaca.
- **Diagnóstico (≥ 2 de 4 critérios):** dor típica, atrito, alterações de ECG, derrame.
- **ECG:** supra de ST **difuso, côncavo**, **infra de PR**, sem imagem em espelho (exceto aVR e V1).
- **Exames:** PCR, troponina (se elevada: **miopericardite**), eco, radiografia.

{FIG}

## Tratamento
- **AINE:** ibuprofeno 600 mg 8/8 h ou **AAS** 750 a 1.000 mg 8/8 h (preferido pós-IAM), por 1 a 2 semanas com redução gradual; proteção gástrica.
- **Colchicina** 0,5 mg 1 a 2×/dia por **3 meses** (6 meses na recorrente): reduz recorrência pela metade.
- **Corticoide:** 2ª linha (contraindicação a AINE, autoimune); aumenta recorrência.
- **Internar se alto risco:** febre > 38 °C, derrame volumoso, tamponamento, ausência de resposta ao AINE em 1 semana, imunossupressão, anticoagulação, trauma, miopericardite.
- **Recorrente refratária:** anti-IL-1 (anacinra, rilonacepte).

## Tamponamento cardíaco
- **Fisiopatologia:** o líquido restringe o enchimento diastólico; o que importa é a **velocidade** de acúmulo, mais que o volume.
- **Tríade de Beck:** hipotensão, turgência jugular, bulhas abafadas.
- **Pulso paradoxal:** queda da PAS > 10 mmHg na inspiração.
- **ECG:** baixa voltagem e **alternância elétrica**.
- **Eco:** derrame com **colapso diastólico do átrio e ventrículo direitos**, veia cava pletórica.
- **Tratamento:** **pericardiocentese** guiada por eco (ou drenagem cirúrgica); volume como ponte; **evitar diuréticos e vasodilatadores** e cuidado com a ventilação com pressão positiva.
- **Trauma:** tamponamento traumático → cirurgia (pericardiocentese é só ponte).

## Pericardite constritiva
- **Pericárdio espessado/calcificado** (tuberculose, radioterapia, pós-cirurgia).
- **Sinais:** **sinal de Kussmaul** (jugular sobe na inspiração), **knock pericárdico**, ascite e edema desproporcionais.
- **Tratamento:** pericardiectomia.

## ⚠️ Pegadinhas
- **Corticoide de primeira linha** na pericardite viral aumenta recorrência.
- **Supra de ST com espelho** e convexo → pense em IAM, não pericardite.
- **Pulso paradoxal** também ocorre em asma grave e DPOC.

## 🎯 Como cai na prova
Jovem com dor torácica após gripe, que melhora sentado inclinado para a frente; ECG com supra difuso e infra de PR. Conduta: **AINE + colchicina por 3 meses**, ambulatorial se sem critérios de alto risco.

## 📚 Referências
- Adler Y et al. 2015 ESC Guidelines for the diagnosis and management of pericardial diseases. Eur Heart J, 2015.
- ESC 2025 Guidelines for the management of myocarditis and pericarditis (conferir).
- Imazio M et al. A Randomized Trial of Colchicine for Acute Pericarditis (ICAP). N Engl J Med, 2013.''',
flash=[('Critérios de pericardite aguda', '≥ 2: dor típica, atrito, ECG, derrame'), ('ECG da pericardite', 'Supra difuso côncavo + infra de PR'), ('Posição que alivia a dor pericárdica', 'Sentado, inclinado para a frente'),
 ('Tratamento da pericardite aguda', 'AINE/AAS + colchicina por 3 meses'), ('Efeito da colchicina', 'Reduz recorrência'), ('Tríade de Beck', 'Hipotensão, turgência jugular, bulhas abafadas'),
 ('Pulso paradoxal', 'Queda da PAS > 10 mmHg na inspiração'), ('ECG do tamponamento', 'Baixa voltagem e alternância elétrica'), ('Tratamento do tamponamento', 'Pericardiocentese'), ('Sinal de Kussmaul', 'Pericardite constritiva'),
 ('Causa infecciosa importante no Brasil', 'Tuberculose')],
quest='''1. Jovem de 25 anos com dor torácica há 2 dias, pior ao deitar e melhor ao inclinar-se para a frente, após quadro gripal. ECG: supra de ST difuso com infra de PR. Sem febre, sem derrame importante. Qual é o tratamento?
*a) Ibuprofeno e colchicina por 3 meses, ambulatorial
b) Prednisona 1 mg/kg como primeira linha
c) Cateterismo de urgência
d) Trombólise
e) Antibiótico empírico
> Pericardite aguda de baixo risco: AINE + colchicina.

2. Paciente com hipotensão, turgência jugular, bulhas abafadas e pulso paradoxal. ECG com alternância elétrica. Qual é a conduta?
a) Furosemida IV
b) Nitroglicerina
*c) Pericardiocentese guiada por ecocardiograma
d) Intubação imediata antes de qualquer medida
e) Trombólise
> Tamponamento cardíaco: drenar o pericárdio.

3. Paciente com tuberculose prévia tem ascite, edema e jugular que aumenta na inspiração. Qual é o diagnóstico mais provável?
a) Tamponamento agudo
*b) Pericardite constritiva
c) Cirrose
d) Insuficiência mitral
e) Síndrome nefrótica
> O sinal de Kussmaul é típico da constrição pericárdica.'''))

T.append(dict(
t='Bradiarritmias e taquiarritmias', m=C, d='Abordagem pelo algoritmo ACLS: instabilidade, bradicardia (atropina, marca-passo), taquicardias de QRS estreito e largo.',
cobre=[(C, 'Bradi e taquiarritmias')],
fig=('fluxo', 'Arritmia com pulso: primeiro a estabilidade', [
  ('Sinais de instabilidade: hipotensão, choque, alteração aguda da consciência,\ndor torácica isquêmica, IC aguda', 'red'),
  [('Bradicardia instável:\natropina 1 mg (até 3 mg) →\nmarca-passo transcutâneo\nou dopamina/adrenalina', 'sky'), ('Taquicardia instável:\nCARDIOVERSÃO elétrica sincronizada\n(sedação se possível)', 'pink')],
  [('Taqui estável QRS estreito regular:\nmanobra vagal → adenosina 6 mg\n→ 12 mg', 'mint'), ('Taqui estável QRS largo:\namiodarona (ou procainamida)\n· consultar especialista', 'sun')]], 'AHA 2025 (ACLS); Diretriz SBC de Arritmias'),
corpo='''## Primeiro passo: estável ou instável?
- **Instabilidade** causada pela arritmia: hipotensão, sinais de choque, **rebaixamento agudo da consciência**, **dor torácica isquêmica**, **insuficiência cardíaca aguda**.
- **Instável:** tratamento **elétrico** (cardioversão na taqui; marca-passo na bradi).
- **Estável:** tempo para ECG de 12 derivações e tratamento farmacológico.

{FIG}

## Bradiarritmias
- **Causas reversíveis:** hipercalemia, isquemia (IAM inferior), drogas (betabloqueador, bloqueador de cálcio, digoxina), hipotireoidismo, hipotermia, hipertensão intracraniana.
- **Atropina 1 mg IV** a cada 3 a 5 min (máx. 3 mg) — pouco eficaz em BAV infranodal (Mobitz II, BAV total com QRS largo).
- **Marca-passo transcutâneo** ou **infusão de dopamina ou adrenalina** se sem resposta.
- **Marca-passo definitivo:** BAV total, Mobitz II, doença do nó sinusal sintomática.

## Taquicardias de QRS estreito
- **Regular:** **taquicardia supraventricular por reentrada** (nodal — TRN, ou via acessória — TRAV), flutter atrial com condução fixa, taquicardia sinusal.
  - **Manobra vagal** (Valsalva modificada: elevar as pernas após o esforço — estudo REVERT) → **adenosina 6 mg** em bolus rápido com flush, depois **12 mg**.
  - Alternativa: bloqueador de cálcio (verapamil/diltiazem) ou betabloqueador.
  - Definitivo para TSV recorrente: **ablação por cateter**.
- **Irregular:** **fibrilação atrial** (ver resumo próprio), flutter com condução variável, taquicardia atrial multifocal (DPOC).

## Taquicardias de QRS largo
- **Considere taquicardia ventricular** até prova em contrário (sobretudo em cardiopata).
- **Estável:** **amiodarona** 150 mg IV em 10 min; procainamida; adenosina só se regular e monomórfica (pode ajudar no diagnóstico).
- **Torsades de pointes** (QT longo): **sulfato de magnésio 2 g IV**; corrigir K; suspender drogas que alongam o QT; overdrive.
- **FA pré-excitada (WPW):** irregular, QRS largo e variável → **evitar** adenosina, betabloqueador, bloqueador de cálcio, digoxina e amiodarona (podem acelerar a condução pela via acessória); **procainamida** ou cardioversão.

## Cardioversão
- **Sincronizada:** taquicardias com pulso (FA, flutter, TSV, TV monomórfica com pulso). Energias conforme o aparelho (bifásico).
- **Não sincronizada (desfibrilação):** FV, TV sem pulso, **TV polimórfica instável**.

## ⚠️ Pegadinhas
- **Taquicardia sinusal** não se cardioverte: trate a causa (febre, dor, hipovolemia).
- **Adenosina** em asmático grave: cuidado (broncoespasmo).
- **FA de início > 48 h** sem anticoagulação prévia: cardioversão eletiva só após ETE ou 3 semanas de anticoagulação (ver FA).

## 🎯 Como cai na prova
Jovem com palpitação súbita, FC 190, QRS estreito regular, PA 120/80. Conduta: **manobra vagal → adenosina 6 mg → 12 mg**.

## 📚 Referências
- American Heart Association. 2025 Guidelines for CPR and ECC — Adult Advanced Life Support (bradicardia e taquicardia com pulso).
- Page RL et al. 2015 ACC/AHA/HRS Guideline for the Management of Adult Patients With Supraventricular Tachycardia. Circulation, 2016.
- Appelboam A et al. Postural modification to the standard Valsalva manoeuvre (REVERT). Lancet, 2015.''',
flash=[('Critérios de instabilidade', 'Hipotensão, choque, rebaixamento agudo, dor isquêmica, IC aguda'), ('Taquicardia instável com pulso', 'Cardioversão elétrica sincronizada'), ('Bradicardia instável: 1ª droga', 'Atropina 1 mg (máx. 3 mg)'),
 ('Bradicardia sem resposta à atropina', 'Marca-passo transcutâneo ou dopamina/adrenalina'), ('TSV estável: sequência', 'Manobra vagal → adenosina 6 mg → 12 mg'), ('QRS largo em cardiopata', 'Considerar TV'),
 ('TV estável: droga', 'Amiodarona 150 mg IV em 10 min'), ('Tratamento da torsades de pointes', 'Sulfato de magnésio 2 g IV'), ('FA pré-excitada (WPW): evitar', 'Adenosina, betabloqueador, bloqueador de cálcio, digoxina, amiodarona'), ('FA pré-excitada: tratar com', 'Procainamida ou cardioversão'),
 ('Indicação de marca-passo definitivo', 'BAV total, Mobitz II, doença do nó sinusal sintomática'), ('TV polimórfica instável', 'Desfibrilação (não sincronizada)')],
quest='''1. Mulher de 30 anos com palpitação súbita, FC 188 bpm, QRS estreito e regular, PA 118/76, sem dor. Manobra vagal sem sucesso. Qual é a próxima conduta?
*a) Adenosina 6 mg IV em bolus rápido
b) Cardioversão elétrica imediata
c) Amiodarona 300 mg em bolus
d) Atropina
e) Digoxina IV lenta
> TSV estável: adenosina após manobra vagal.

2. Idoso com FC 32 bpm, BAV total, PA 70/40 e confuso. Atropina 1 mg sem resposta. Qual é a conduta?
a) Aguardar e repetir a atropina até 10 mg
*b) Marca-passo transcutâneo (ou infusão de dopamina/adrenalina) e preparar marca-passo transvenoso
c) Adenosina
d) Amiodarona
e) Cardioversão sincronizada
> Bradicardia instável refratária à atropina.

3. Paciente com ECG de taquicardia irregular, de QRS largo e de morfologia variável, FC 240, com WPW conhecido. Qual droga deve ser evitada?
a) Procainamida
b) Cardioversão elétrica
*c) Verapamil
d) Ibutilida
e) Nenhuma, todas são seguras
> Bloqueadores do nó AV podem acelerar a condução pela via acessória e causar FV.'''))

T.append(dict(
t='Síncope', m=C, d='Classificação (reflexa, ortostática, cardíaca), sinais de alarme, exames iniciais e estratificação de risco.',
cobre=[(C, 'Síncope')],
fig=('quadro', 'Tipos de síncope', [
  ('Reflexa (neuromediada)', 'mint', ['Vasovagal: pródromo, calor, náusea, gatilho (dor, ficar em pé)', 'Situacional: tosse, micção', 'Seio carotídeo', 'Mais comum; bom prognóstico']),
  ('Ortostática', 'sky', ['Queda da PAS ≥ 20 ou PAD ≥ 10 em pé', 'Drogas, hipovolemia, disautonomia (DM, Parkinson)']),
  ('Cardíaca', 'red', ['Ao esforço ou deitado; sem pródromo', 'Palpitação antes; cardiopatia', 'Arritmias, estenose aórtica, CMH, TEP', 'Pior prognóstico → internar'])], 'ESC 2018 Guidelines for syncope'),
corpo='''## Definição
- **Síncope:** perda **transitória** da consciência por **hipoperfusão cerebral global**, de início rápido, curta duração e **recuperação completa e espontânea**.
- **Não é síncope:** convulsão, hipoglicemia, intoxicação, TCE com perda de consciência, AIT (raramente causa perda de consciência), pseudossíncope psicogênica.

{FIG}

## Avaliação inicial (para todos)
1. **História detalhada** (testemunhas): posição, gatilho, pródromo, duração, recuperação.
2. **Exame físico** com **PA deitado e em pé** (hipotensão ortostática) e ausculta (sopros).
3. **ECG de 12 derivações.**
- Com isso, o diagnóstico é feito em boa parte dos casos.

## Sinais de alto risco (sugerem causa cardíaca)
- **Síncope durante esforço** ou em decúbito.
- **Palpitações súbitas** antes do evento; **ausência de pródromo**.
- **Cardiopatia estrutural** ou doença coronariana conhecida; IC.
- **História familiar de morte súbita** precoce.
- **ECG alterado:** BAV de 2º grau Mobitz II ou BAV total, bradicardia sinusal < 40 bpm, bloqueio bifascicular, TV não sustentada, **QT longo ou curto, Brugada, pré-excitação**, onda épsilon (displasia arritmogênica), sinais de isquemia.
- **Sopro** de estenose aórtica ou CMH; hipotensão persistente; sangramento (Hb baixa).

## Diferenciar de convulsão
- **Favorece crise epiléptica:** mordedura lateral da língua, aura, **confusão pós-ictal prolongada**, movimentos tônico-clônicos prolongados, cabeça virada.
- **Síncope:** mioclonias breves podem ocorrer (síncope convulsiva), mas a **recuperação é rápida**; incontinência urinária ocorre em ambas.

## Exames complementares (guiados)
- **Ecocardiograma:** suspeita de cardiopatia estrutural.
- **Holter, monitor de eventos, monitor implantável:** suspeita arrítmica recorrente.
- **Teste ergométrico:** síncope ao esforço.
- **Tilt test:** síncope reflexa duvidosa.
- **Massagem do seio carotídeo:** > 40 anos com suspeita de hipersensibilidade.
- **TC de crânio e EEG:** **não** de rotina.

## Tratamento
- **Reflexa:** educação, evitar gatilhos, hidratação e sal, **manobras de contrapressão** (cruzar as pernas, apertar as mãos); medicamentos raramente.
- **Ortostática:** revisar drogas, hidratação, meias compressivas; fludrocortisona/midodrina em casos selecionados.
- **Cardíaca:** tratar a causa (marca-passo, CDI, troca valvar, ablação).

## ⚠️ Pegadinhas
- **Síncope ao esforço = investigar estenose aórtica, CMH e arritmias** antes de liberar.
- **TC de crânio de rotina** na síncope é desperdício.
- **Idoso com síncope e anti-hipertensivos:** revisar doses (ortostática).

## 🎯 Como cai na prova
Jovem que desmaia em pé em fila, com calor, náuseas e visão turva antes, recuperação rápida, ECG normal. Diagnóstico: **síncope vasovagal**; orientação e manobras de contrapressão, alta.

## 📚 Referências
- Brignole M et al. 2018 ESC Guidelines for the diagnosis and management of syncope. Eur Heart J, 2018.
- Shen WK et al. 2017 ACC/AHA/HRS Guideline for the Evaluation and Management of Patients With Syncope. Circulation, 2017.''',
flash=[('Definição de síncope', 'Perda transitória da consciência por hipoperfusão cerebral global, com recuperação espontânea'), ('Tipo mais comum de síncope', 'Reflexa (vasovagal)'), ('Hipotensão ortostática', 'Queda PAS ≥ 20 ou PAD ≥ 10 em pé'),
 ('Avaliação inicial de toda síncope', 'História, exame com PA ortostática e ECG'), ('Síncope ao esforço', 'Sugere causa cardíaca (estenose aórtica, CMH, arritmia)'), ('Favorece crise epiléptica', 'Mordedura lateral de língua, confusão pós-ictal prolongada'),
 ('TC de crânio na síncope', 'Não de rotina'), ('Tratamento da vasovagal', 'Educação, hidratação, manobras de contrapressão'), ('Exame para síncope reflexa duvidosa', 'Tilt test'), ('Arritmia recorrente rara', 'Monitor de eventos ou implantável')],
quest='''1. Jovem de 19 anos desmaia após ver sangue, com calor, sudorese e náusea antes; recupera-se em 30 segundos, sem confusão. ECG e exame normais. Qual é a conduta?
*a) Orientação, evitar gatilhos e manobras de contrapressão; alta
b) TC de crânio e EEG
c) Internação em UTI
d) Marca-passo
e) Anticonvulsivante
> Síncope vasovagal típica, de baixo risco.

2. Idoso tem síncope durante caminhada em subida, sem pródromo. Há sopro sistólico ejetivo em foco aórtico. Qual é a conduta?
a) Alta com orientação
*b) Internar e investigar causa cardíaca com ecocardiograma
c) Tilt test ambulatorial
d) EEG
e) Fludrocortisona
> Síncope ao esforço com sopro sugere estenose aórtica: alto risco.

3. Qual achado favorece crise epiléptica em vez de síncope?
a) Palidez antes do evento
b) Recuperação rápida
*c) Mordedura lateral da língua e confusão pós-ictal prolongada
d) Sudorese e náusea prévias
e) Ocorrência após ficar muito tempo em pé
> São marcadores clássicos de crise epiléptica.'''))

T.append(dict(
t='Miocardiopatias', m=C, d='Dilatada, hipertrófica, restritiva, chagásica e arritmogênica: quadro, exames e tratamento.',
cobre=[(C, 'Miocardiopatias')],
fig=('quadro', 'Principais miocardiopatias', [
  ('Dilatada', 'sky', ['VE dilatado, FE reduzida', 'Idiopática, alcoólica, viral, periparto, genética', 'Tratamento de IC FE reduzida']),
  ('Hipertrófica', 'sun', ['Hipertrofia assimétrica do septo; genética (AD)', 'Sopro que ↑ com Valsalva', 'Morte súbita em jovens atletas', 'Betabloqueador; evitar vasodilatador/diurético em excesso']),
  ('Chagásica', 'pink', ['Trypanosoma cruzi (Brasil)', 'BRD + BDAS, arritmias, aneurisma apical', 'IC, morte súbita, tromboembolismo']),
  ('Restritiva', 'lilac', ['Amiloidose, sarcoidose, hemocromatose', 'VE não dilatado, disfunção diastólica', 'Diferenciar de constrição'])], 'ESC 2023 (cardiomiopatias); Diretriz SBC de Cardiopatia Chagásica 2023'),
corpo='''## Dilatada
- **VE dilatado** com **disfunção sistólica**, sem doença coronariana ou valvar que explique.
- **Causas:** genética (~30%), **álcool**, pós-miocardite viral, quimioterapia (antraciclinas, trastuzumabe), **periparto**, taquicardiomiopatia, doença de Chagas.
- **Tratamento:** como IC de FE reduzida (4 pilares), tratar a causa, **CDI** conforme indicação, anticoagulação se trombo.

{FIG}

## Hipertrófica (CMH)
- **Genética** (autossômica dominante, sarcômero); hipertrofia ≥ 15 mm sem causa de sobrecarga.
- **Obstrução dinâmica da via de saída do VE** em parte dos pacientes.
- **Sopro sistólico** que **aumenta com Valsalva e ao ficar em pé** (menos pré-carga) e diminui ao agachar.
- **Principal causa de morte súbita em jovens atletas** em várias séries.
- **Tratamento:** **betabloqueador** ou bloqueador de cálcio não di-hidropiridínico; **mavacanteno** (inibidor de miosina) na obstrutiva sintomática; miectomia ou ablação septal alcoólica; **CDI** se alto risco de morte súbita; rastrear familiares.
- **Evitar:** vasodilatadores, nitratos, diuréticos em excesso e desidratação.

## Chagásica
- **Forma crônica cardíaca** em parte dos infectados, décadas após a infecção.
- **ECG clássico:** **bloqueio de ramo direito + bloqueio divisional anterossuperior**; extrassístoles, TV, BAV.
- **Eco:** **aneurisma apical** (trombo), disfunção segmentar.
- **Complicações:** IC, **morte súbita** (arritmias), **tromboembolismo**.
- **Tratamento:** IC, **amiodarona** para arritmias, **CDI/marca-passo** quando indicado, anticoagulação se trombo/AVC. **Benznidazol** na fase crônica tem benefício limitado na cardiopatia estabelecida (estudo BENEFIT); indicado em crianças e fase aguda/indeterminada conforme diretriz.
- **Notificação:** fase aguda é de notificação compulsória.

## Restritiva
- **Disfunção diastólica**, átrios grandes, VE não dilatado; **amiloidose** (sobretudo transtirretina em idosos — baixa voltagem no ECG com parede espessa no eco; tafamidis), sarcoidose, hemocromatose.
- **Diferenciar de pericardite constritiva** (tratável com pericardiectomia).

## Arritmogênica do VD
- **Substituição fibrogordurosa** do VD; **onda épsilon**, T invertida em V1-V3, TV com morfologia de BRE; morte súbita em jovens; evitar esporte competitivo.

## Outras
- **Takotsubo:** disfunção apical transitória após estresse, em mulheres pós-menopausa; simula IAM (coronárias sem obstrução).
- **Periparto:** IC no último mês da gestação até 5 meses após o parto; bromocriptina em casos selecionados.

## ⚠️ Pegadinhas
- **CMH + nitrato** pode causar síncope (piora a obstrução).
- **Chagas:** BRD + BDAS em paciente de área endêmica.
- **Amiloidose:** baixa voltagem no ECG com hipertrofia no eco ("dissociação").

## 🎯 Como cai na prova
Atleta de 17 anos com síncope ao esforço e sopro sistólico que aumenta com Valsalva. Diagnóstico: **cardiomiopatia hipertrófica**; afastar de esporte competitivo, eco, betabloqueador e avaliar CDI.

## 📚 Referências
- Arbelo E et al. 2023 ESC Guidelines for the management of cardiomyopathies. Eur Heart J, 2023.
- Marin-Neto JA et al. Diretriz da SBC sobre Diagnóstico e Tratamento de Pacientes com Cardiomiopatia da Doença de Chagas – 2023. Arq Bras Cardiol, 2023.
- Morillo CA et al. Randomized Trial of Benznidazole for Chronic Chagas' Cardiomyopathy (BENEFIT). N Engl J Med, 2015.''',
flash=[('Sopro da CMH', 'Sistólico que aumenta com Valsalva e em pé'), ('Herança da CMH', 'Autossômica dominante'), ('Droga a evitar na CMH obstrutiva', 'Nitrato e vasodilatadores'),
 ('Inibidor de miosina na CMH', 'Mavacanteno'), ('ECG clássico da cardiopatia chagásica', 'BRD + bloqueio divisional anterossuperior'), ('Achado do eco na doença de Chagas', 'Aneurisma apical'),
 ('Causas de miocardiopatia dilatada', 'Genética, álcool, viral, quimioterapia, periparto, Chagas'), ('Amiloidose cardíaca: pista', 'Baixa voltagem no ECG com parede espessa no eco'), ('Onda épsilon', 'Displasia arritmogênica do VD'), ('Takotsubo', 'Disfunção apical transitória após estresse, coronárias normais'),
 ('Periparto: janela', 'Último mês da gestação até 5 meses após o parto')],
quest='''1. Adolescente atleta com síncope durante o jogo. Sopro sistólico em borda esternal esquerda que aumenta com Valsalva e diminui ao agachar. Qual é o diagnóstico mais provável?
a) Estenose aórtica reumática
*b) Cardiomiopatia hipertrófica
c) Prolapso mitral benigno
d) Comunicação interventricular
e) Síndrome vasovagal
> O sopro dinâmico que aumenta com redução da pré-carga é típico da CMH obstrutiva.

2. Homem de 55 anos, natural de área endêmica, com palpitações; ECG com BRD e bloqueio divisional anterossuperior e eco com aneurisma apical. Qual é a hipótese?
*a) Cardiopatia chagásica crônica
b) Miocardiopatia hipertrófica
c) Amiloidose
d) Pericardite constritiva
e) Takotsubo
> Achados clássicos da doença de Chagas crônica.

3. Mulher de 70 anos com dor torácica e supra de ST após a morte do marido. Cateterismo sem lesões e ventriculografia com balonamento apical. Qual é o diagnóstico?
a) IAM com supra
*b) Síndrome de Takotsubo
c) Miocardiopatia chagásica
d) Pericardite
e) Dissecção de aorta
> Disfunção apical transitória após estresse emocional com coronárias normais.'''))

T.append(dict(
t='Dissecção de aorta', m='Cirurgia Cardiovascular', d='Classificação de Stanford e DeBakey, quadro clínico, diagnóstico por angiotomografia, controle de FC e PA e indicação cirúrgica.',
cobre=[('Cirurgia Cardiovascular', 'Dissecção de aorta')],
fig=('fluxo', 'Dissecção aguda de aorta', [
  ('Dor torácica súbita, lancinante, migratória (para o dorso), máxima no início · assimetria de pulsos/PA', 'red'),
  ('Angiotomografia de aorta (ou ETE se instável) · radiografia pode mostrar mediastino alargado', 'sky'),
  ('Controle imediato: betabloqueador IV (FC ≤ 60) → depois vasodilatador (PAS 100 a 120) · analgesia', 'sun'),
  [('Stanford A (aorta ascendente):\nCIRURGIA de emergência', 'pink'), ('Stanford B (só descendente):\nclínico; endoprótese (TEVAR)\nse complicada', 'mint')]], 'ESC 2024 (aorta e artérias periféricas); ACC/AHA 2022 (doença da aorta)'),
corpo='''## Fisiopatologia e fatores de risco
- **Rotura da íntima** com formação de **falsa luz** na camada média.
- **Fatores de risco:** **hipertensão** (o principal), **síndrome de Marfan** e outras doenças do tecido conjuntivo (Ehlers-Danlos vascular, Loeys-Dietz), **valva aórtica bicúspide**, **cocaína**, gestação, aneurisma prévio, cirurgia/cateterismo, trauma.

## Classificação
- **Stanford A:** envolve a **aorta ascendente** (independentemente de onde começa) → **cirurgia de emergência**.
- **Stanford B:** **não** envolve a ascendente → tratamento **clínico** (endoprótese se complicada).
- **DeBakey:** I (ascendente e descendente), II (só ascendente), III (só descendente).

{FIG}

## Quadro clínico
- **Dor súbita, intensa, "rasgando"**, máxima desde o início, irradiando para o **dorso** e migrando.
- **Déficit ou assimetria de pulsos** e de PA entre os membros (> 20 mmHg).
- **Complicações:** **insuficiência aórtica aguda** (sopro diastólico), **tamponamento**, IAM (geralmente inferior — coronária direita), AVC, isquemia mesentérica, renal ou de membros, paraplegia, choque.
- **Radiografia:** alargamento do mediastino (pode ser normal).
- **D-dímero < 500** reduz a probabilidade em risco baixo (ajuda a excluir).

## Diagnóstico
- **Angiotomografia de aorta:** exame de escolha no estável.
- **Ecocardiograma transesofágico:** no instável, à beira do leito.
- **Escore de risco (ADD-RS):** condições de alto risco, características da dor e achados do exame.

## Tratamento
- **Analgesia com opioide.**
- **Betabloqueador IV primeiro** (esmolol, metoprolol, labetalol) — meta **FC ≤ 60 bpm** — para reduzir o estresse de cisalhamento (dP/dt).
- **Depois vasodilatador** (nitroprussiato) se a PAS continuar alta — meta **PAS 100 a 120 mmHg**.
- **Tipo A:** **cirurgia de emergência** (mortalidade de ~1 a 2% por hora nas primeiras horas sem cirurgia).
- **Tipo B não complicada:** clínico; **TEVAR** se complicada (má perfusão, rotura, dor refratária, expansão).

## ⚠️ Pegadinhas
- **Vasodilatador antes do betabloqueador** causa taquicardia reflexa e piora a dissecção.
- **Trombólise** em dissecção confundida com IAM é catastrófica — sempre considerar antes de trombolisar IAM inferior com dor atípica.
- **Anticoagulação e antiagregação** são contraindicadas.

## 🎯 Como cai na prova
Hipertenso com dor torácica súbita "rasgando" irradiada para o dorso, PA 180/100 no braço direito e 140/80 no esquerdo, mediastino alargado. Próximos passos: **angiotomografia, betabloqueador IV** e, se tipo A, **cirurgia**.

## 📚 Referências
- Mazzolai L et al. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases. Eur Heart J, 2024.
- Isselbacher EM et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation, 2022.''',
flash=[('Principal fator de risco de dissecção de aorta', 'Hipertensão arterial'), ('Stanford A', 'Envolve a aorta ascendente → cirurgia de emergência'), ('Stanford B', 'Poupa a ascendente → tratamento clínico'),
 ('Característica da dor', 'Súbita, lancinante, máxima no início, irradia ao dorso'), ('Exame de escolha no estável', 'Angiotomografia de aorta'), ('Exame no instável', 'Ecocardiograma transesofágico'),
 ('1ª droga na dissecção', 'Betabloqueador IV (FC ≤ 60)'), ('Meta de PAS', '100 a 120 mmHg'), ('Por que não começar pelo vasodilatador', 'Taquicardia reflexa'), ('Tipo B complicada', 'Endoprótese (TEVAR)'),
 ('Doença genética associada', 'Síndrome de Marfan'), ('IAM associado à dissecção', 'Inferior (coronária direita)')],
quest='''1. Homem hipertenso com dor torácica súbita e lancinante irradiada para o dorso. PA 190/110 no braço direito e 150/90 no esquerdo. Angiotomografia: dissecção envolvendo a aorta ascendente. Qual é a conduta?
*a) Betabloqueador IV, controle pressórico e cirurgia de emergência
b) Trombólise
c) Tratamento clínico exclusivo
d) Heparina plena
e) Nitroprussiato isolado sem betabloqueador
> Stanford A: controle de FC e PA e cirurgia de emergência.

2. No controle inicial da dissecção de aorta, a primeira droga deve ser:
a) Nitroprussiato
*b) Betabloqueador IV
c) Hidralazina
d) Furosemida
e) Nifedipino sublingual
> Reduz FC e dP/dt antes de vasodilatar.

3. Dissecção de aorta restrita à aorta descendente, sem má perfusão e com dor controlada. Qual é o tratamento?
a) Cirurgia aberta de emergência
*b) Tratamento clínico com controle de FC e PA
c) Trombólise
d) Alta sem medicação
e) Anticoagulação plena
> Stanford B não complicada: tratamento clínico.'''))

T.append(dict(
t='Revascularização miocárdica: quando angioplastia e quando cirurgia', m='Cirurgia Cardiovascular', d='Indicações de revascularização na doença coronariana crônica, escolha entre ICP e cirurgia (CRM) e enxertos.',
cobre=[('Cirurgia Cardiovascular', 'Indicações de revascularização')],
fig=('quadro', 'ICP × cirurgia (CRM)', [
  ('Favorece CRM', 'pink', ['Lesão de tronco complexa', 'Multiarterial com diabetes', 'Disfunção de VE com anatomia complexa', 'SYNTAX alto']),
  ('Favorece ICP', 'sky', ['Uniarterial ou biarterial simples', 'SYNTAX baixo', 'Alto risco cirúrgico/fragilidade', 'IAM com supra (ICP primária)']),
  ('Decisão', 'sun', ['Heart Team', 'Sintomas, anatomia, função do VE, comorbidades', 'Preferência informada do paciente'])], 'ESC 2024 (síndromes coronarianas crônicas); ACC/AHA 2021 (revascularização)'),
corpo='''## Objetivos da revascularização
- **Aliviar sintomas** (angina refratária ao tratamento clínico otimizado).
- **Melhorar sobrevida** em anatomias de alto risco.
- **No paciente estável**, o tratamento clínico otimizado é a base: em muitos casos a revascularização não reduz mortalidade em relação a ele (estudo ISCHEMIA).

## Quando revascularizar para prognóstico (doença crônica)
- **Lesão de tronco da coronária esquerda** significativa.
- **Doença multiarterial** com disfunção do VE, sobretudo com **diabetes**.
- **Lesão proximal da descendente anterior** com isquemia extensa.

{FIG}

## Angioplastia (ICP)
- **Stents farmacológicos** são o padrão.
- **Dupla antiagregação** (AAS + inibidor de P2Y12) por tempo definido (em geral 6 meses na estável; 12 meses na SCA), depois simples, individualizando o risco de sangramento.
- **Reestenose e trombose de stent** são as complicações tardias.

## Cirurgia de revascularização (CRM)
- **Enxertos:**
  - **artéria torácica interna esquerda para a descendente anterior** — melhor patência (> 90% em 10 anos) e benefício de sobrevida;
  - artéria radial;
  - veia safena (menor patência a longo prazo).
- **Vantagem no diabético multiarterial** (estudo FREEDOM) e no escore SYNTAX alto.
- **Complicações:** FA pós-operatória (comum), AVC, infecção esternal, disfunção renal, sangramento.

## Na síndrome coronariana aguda
- **IAM com supra:** **ICP primária** em até 120 min do diagnóstico (ou trombólise se não disponível).
- **SCA sem supra de alto risco:** estratégia invasiva precoce (< 24 h); muito alto risco (instabilidade, dor refratária): < 2 h.

## ⚠️ Pegadinhas
- **Angina estável com boa resposta ao tratamento clínico** não exige revascularização de rotina.
- **Diabético multiarterial:** CRM tende a ser melhor que ICP.
- **A decisão é do Heart Team**, com participação do paciente.

## 🎯 Como cai na prova
Diabético com lesão em três vasos e SYNTAX alto, FE 40%. Melhor estratégia: **cirurgia de revascularização** com artéria torácica interna para a DA.

## 📚 Referências
- Vrints C et al. 2024 ESC Guidelines for the management of chronic coronary syndromes. Eur Heart J, 2024.
- Lawton JS et al. 2021 ACC/AHA/SCAI Guideline for Coronary Artery Revascularization. Circulation, 2022.
- Maron DJ et al. Initial Invasive or Conservative Strategy for Stable Coronary Disease (ISCHEMIA). N Engl J Med, 2020; Farkouh ME et al. FREEDOM. N Engl J Med, 2012.''',
flash=[('Melhor enxerto na CRM', 'Artéria torácica interna esquerda para a DA'), ('Diabético multiarterial: preferir', 'Cirurgia (estudo FREEDOM)'), ('Quem decide a revascularização', 'Heart Team com o paciente'),
 ('Lesão que indica revascularização para prognóstico', 'Tronco da coronária esquerda'), ('Estudo ISCHEMIA', 'Estratégia invasiva não reduziu mortalidade na DAC estável'), ('Complicação comum após CRM', 'Fibrilação atrial'),
 ('Dupla antiagregação após stent na DAC estável', 'Em geral 6 meses'), ('Dupla antiagregação após SCA', 'Em geral 12 meses'), ('IAM com supra: reperfusão preferida', 'ICP primária em até 120 min'), ('Escore de complexidade anatômica', 'SYNTAX')],
quest='''1. Diabético de 62 anos com angina, lesões graves em três vasos (SYNTAX alto) e FE de 40%. Qual estratégia de revascularização é mais indicada?
*a) Cirurgia de revascularização miocárdica
b) Angioplastia com stent farmacológico em todos os vasos
c) Apenas tratamento clínico, sem discussão
d) Trombólise
e) Angioplastia apenas da lesão mais grave
> Diabético multiarterial com anatomia complexa se beneficia mais da cirurgia.

2. Qual enxerto tem maior patência a longo prazo na CRM?
a) Veia safena
*b) Artéria torácica interna esquerda
c) Veia cefálica
d) Artéria gastroepiploica
e) Prótese de PTFE
> A artéria torácica interna para a DA tem patência > 90% em 10 anos.

3. Paciente com angina estável bem controlada com tratamento clínico otimizado e lesão uniarterial em artéria não proximal. Qual é a conduta?
a) Angioplastia obrigatória
b) Cirurgia de urgência
*c) Manter o tratamento clínico otimizado
d) Trombólise eletiva
e) Transplante cardíaco
> Revascularização não é obrigatória na doença estável controlada sem anatomia de alto risco.'''))
