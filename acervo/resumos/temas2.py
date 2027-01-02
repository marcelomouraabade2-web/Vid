# Lote 1 — Endocrinologia e Nefrologia
T = []

T.append(dict(
t='Diabetes mellitus tipo 2', m='Endocrinologia e Metabologia', d='Diagnóstico, metas e escolha do tratamento conforme as comorbidades.',
fig=('fluxo', 'DM2: escolha do tratamento', [
  ('Mudança de estilo de vida para todos\n+ metformina (se não houver contraindicação)', 'lime'),
  [('DCV aterosclerótica,\nIC ou DRC?\n→ iSGLT2 e/ou aGLP-1\n(independente da HbA1c)', 'pink'), ('Obesidade?\n→ priorizar aGLP-1\nou agonista duplo', 'sun'), ('HbA1c muito alta ou\ncatabolismo?\n→ insulina', 'red')],
  ('Meta geral: HbA1c < 7%\n(individualizar em idosos e frágeis)', 'mint')], 'ADA Standards of Care 2026/2027; Diretriz SBD — conferir versão vigente'),
corpo='''## Diagnóstico
| Exame | Pré-diabetes | Diabetes |
|---|---|---|
| Glicemia de jejum | 100 a 125 mg/dL | ≥ 126 mg/dL |
| HbA1c | 5,7 a 6,4% | ≥ 6,5% |
| TOTG (2 h após 75 g) | 140 a 199 mg/dL | ≥ 200 mg/dL |
| Glicemia ao acaso + sintomas | — | ≥ 200 mg/dL |

- **Sem sintomas:** confirme com um **segundo exame alterado**, que pode ser o mesmo repetido ou outro.
- **Glicemia de 1 hora no TOTG:** a SBD passou a aceitar esse critério. Confira os pontos de corte na diretriz vigente.
- **Rastreamento:** adultos com sobrepeso e fator de risco, e todos a partir dos **35 anos** (ADA).

{FIG}

## Tratamento
- **Estilo de vida:** dieta, atividade física, perda de peso e cessação do tabagismo.
- **Metformina:** primeira linha na maioria.
  - Efeitos adversos: gastrointestinais e deficiência de **vitamina B12**.
  - **Suspender se TFG < 30**; reduzir a dose entre 30 e 45.
- **Proteção cardiorrenal (ADA e SBD):** use **iSGLT2** (dapagliflozina, empagliflozina) ou **aGLP-1** (semaglutida, liraglutida, dulaglutida) **independentemente da HbA1c** quando houver:
  - doença cardiovascular aterosclerótica;
  - insuficiência cardíaca (iSGLT2);
  - doença renal crônica (iSGLT2; aGLP-1 como alternativa ou associação).
- **Obesidade:** aGLP-1 ou agonista duplo GIP/GLP-1 (tirzepatida) têm grande efeito no peso.
- **Insulina:** considerar quando:
  - **HbA1c ≥ 10%** ou glicemia ≥ 300 mg/dL com sintomas;
  - **catabolismo** (perda de peso, cetose);
  - falha das outras classes.
  Geralmente começa com **insulina basal** à noite (ex.: 10 UI ou 0,1 a 0,2 UI/kg) e ajuste pela glicemia de jejum.

### Classes e o que cai
| Classe | Ponto-chave |
|---|---|
| Sulfonilureias | Baratas; risco de **hipoglicemia** e ganho de peso |
| iSGLT2 | Infecção genital, risco de **cetoacidose euglicêmica**; protegem coração e rim |
| aGLP-1 | Náusea; perda de peso; evitar se houver história pessoal ou familiar de carcinoma medular de tireoide ou NEM 2 |
| Pioglitazona | Retenção hídrica; **contraindicada na IC** |
| iDPP-4 | Neutros no peso; saxagliptina associada a internação por IC |

## Metas e acompanhamento
- **HbA1c < 7%** para a maioria, individualizando (metas menos rígidas em idosos frágeis ou com hipoglicemias).
- **PA < 130/80** e LDL conforme o risco (estatina para a maioria dos diabéticos de 40 a 75 anos).
- **Rastreio anual das complicações:**
  - fundo de olho;
  - TFG e relação albumina/creatinina;
  - exame dos pés com monofilamento.

## ⚠️ Pegadinhas
- **Metformina e contraste iodado:** suspenda em TFG reduzida ou em risco de lesão renal aguda, conforme o protocolo.
- **Cetoacidose em usuário de iSGLT2** pode ocorrer com **glicemia quase normal**.
- **HbA1c não é confiável** em anemias, hemoglobinopatias, gestação e DRC avançada.

## 🎯 Como cai na prova
Diabético de 60 anos com infarto prévio, HbA1c de 7,2% e em uso de metformina. Resposta: **associar iSGLT2 ou aGLP-1 com benefício cardiovascular**, mesmo com HbA1c perto da meta.

## 📚 Referências
- American Diabetes Association. Standards of Care in Diabetes — 2026 e 2027. Diabetes Care (suplemento anual).
- Diretriz da Sociedade Brasileira de Diabetes (edição vigente, diretriz.diabetes.org.br).''',
flash=[('Glicemia de jejum diagnóstica de DM', '≥ 126 mg/dL'), ('HbA1c diagnóstica de DM', '≥ 6,5%'), ('TOTG de 2 h diagnóstico de DM', '≥ 200 mg/dL'),
 ('Faixa de pré-diabetes na HbA1c', '5,7 a 6,4%'), ('Primeira linha no DM2 (maioria)', 'Metformina + estilo de vida'), ('Metformina: quando suspender', 'TFG < 30 mL/min'),
 ('DM2 com infarto prévio: o que associar', 'iSGLT2 ou aGLP-1 com benefício cardiovascular'), ('DM2 com IC: classe preferida', 'iSGLT2'), ('Efeito adverso grave e raro do iSGLT2', 'Cetoacidose euglicêmica'), ('Antidiabético contraindicado na IC', 'Pioglitazona'),
 ('Meta geral de HbA1c', '< 7%'), ('Quando considerar insulina no DM2', 'HbA1c ≥ 10%, glicemia ≥ 300 com sintomas ou catabolismo')],
quest='''1. Mulher de 52 anos, assintomática, tem glicemia de jejum de 132 mg/dL. Qual é a conduta diagnóstica?
a) Diagnosticar DM e iniciar insulina
*b) Confirmar com um segundo exame (repetir a glicemia ou dosar HbA1c)
c) Diagnosticar pré-diabetes
d) Nenhuma, o valor é normal
e) Pedir apenas peptídeo C
> Em assintomáticos, o diagnóstico exige dois resultados alterados, no mesmo exame repetido ou em exames diferentes.

2. Homem de 63 anos com DM2, IC com FEVE de 35% e HbA1c de 7,6%, em uso de metformina. Qual medicamento traz benefício adicional na IC?
a) Glibenclamida
b) Pioglitazona
*c) Dapagliflozina
d) Saxagliptina
e) Insulina NPH
> O iSGLT2 reduz hospitalização por IC e mortalidade cardiovascular.
> A pioglitazona é contraindicada na IC, e a saxagliptina foi associada a internação por IC.

3. Paciente com DM2, glicemias acima de 350 mg/dL, poliúria, perda de 6 kg e HbA1c de 12%. Qual é a melhor conduta?
a) Apenas metformina
b) Apenas dieta por 3 meses
*c) Iniciar insulina, além das outras medidas
d) Sulfonilureia isolada
e) Acarbose
> HbA1c muito elevada com sintomas e catabolismo indica insulinoterapia.'''))

T.append(dict(
t='Cetoacidose diabética e estado hiperosmolar', m='Endocrinologia e Metabologia', d='Critérios, hidratação, potássio e insulina: a ordem que salva.',
fig=('fluxo', 'Cetoacidose: ordem do tratamento', [
  ('1. Hidratação: cristaloide isotônico\n(ex.: 15 a 20 mL/kg na 1ª hora no adulto)', 'sky'),
  ('2. Potássio ANTES da insulina', 'sun'),
  [('K < 3,3\nRepor K e adiar insulina', 'red'), ('K de 3,3 a 5,2\nRepor K junto com a insulina', 'lime'), ('K > 5,2\nNão repor; dosar a cada 2 h', 'lilac')],
  ('3. Insulina regular IV contínua\n(ex.: 0,1 UI/kg/h) · glicose no soro quando a glicemia\ncair abaixo de 200 a 250 mg/dL', 'mint')], 'Consenso ADA/EASD/JBDS/AACE de crises hiperglicêmicas, 2024'),
corpo='''## Critérios (adulto)
| | Cetoacidose (CAD) | Estado hiperosmolar (EHH) |
|---|---|---|
| Glicemia | ≥ 200 mg/dL ou diabetes conhecido* | > 600 mg/dL |
| pH | < 7,3 | > 7,3 |
| HCO₃⁻ | < 18 mEq/L | > 18 mEq/L |
| Cetonas | Positivas (β-hidroxibutirato ≥ 3 mmol/L) | Ausentes ou discretas |
| Osmolalidade | Variável | > 300 a 320 mOsm/kg |
| Perfil típico | Jovem com DM1, instalação rápida | Idoso com DM2, instalação lenta, mais desidratado |

*O consenso de 2024 incluiu a **cetoacidose euglicêmica**, como a associada ao iSGLT2.

## Gatilhos
- **Infecção:** o mais comum.
- Omissão de insulina.
- Abertura do quadro de DM1.
- Infarto, AVC, pancreatite.
- Drogas: corticoide e iSGLT2.

{FIG}

## Tratamento em detalhe
1. **Volume:** cristaloide isotônico na 1ª hora e depois conforme a volemia e o sódio corrigido.
2. **Potássio:** a insulina leva o K para dentro da célula e pode causar **hipocalemia fatal**.
   - Com K < 3,3, **reponha antes** de iniciar a insulina.
3. **Insulina regular IV:** infusão contínua.
   - Quando a glicemia cair abaixo de cerca de 250 mg/dL (CAD), **acrescente glicose** e reduza a infusão.
   - **Não suspenda a insulina** enquanto a cetose não resolver.
4. **Bicarbonato:** **não é rotina**. Fica reservado para acidose extrema (pH < 7,0 no consenso de 2024).
5. **Resolução da CAD:** pH ≥ 7,3, HCO₃⁻ ≥ 18 e cetonemia < 0,6 mmol/L.
   - Transição para insulina subcutânea: dê a basal **1 a 2 h antes** de desligar a bomba.
6. **Ânion gap:** costuma estar **elevado**. Acompanhe a queda junto com a cetonemia.

## ⚠️ Pegadinhas
- **Sódio corrigido:** some cerca de **1,6 mEq/L para cada 100 mg/dL** de glicose acima de 100. Algumas referências usam 2,4.
- **Dor abdominal** é comum na CAD e pode ser só da acidose. Investigue se não melhorar.
- **Criança com CAD:** risco de **edema cerebral**. Hidratação mais cautelosa, sem bolus de insulina. Sinais: cefaleia, bradicardia, rebaixamento.
- **No EHH**, a prioridade é a **hidratação**. A queda da glicemia deve ser gradual.

## 🎯 Como cai na prova
CAD com K = 3,0 mEq/L. A pergunta é o que fazer antes da insulina. Resposta: **repor potássio**.

## 📚 Referências
- Umpierrez GE et al. Hyperglycemic crises in adults with diabetes: a consensus report (ADA, EASD, JBDS, AACE, DTS). Diabetes Care, 2024. Conferir doses no texto oficial.
- Diretriz da Sociedade Brasileira de Diabetes, capítulo de complicações agudas (edição vigente).''',
flash=[('Critérios de CAD (pH e HCO₃⁻)', 'pH < 7,3 e HCO₃⁻ < 18 mEq/L'), ('Glicemia típica do estado hiperosmolar', '> 600 mg/dL'), ('Primeiro passo no tratamento da CAD', 'Hidratação com cristaloide isotônico'),
 ('K < 3,3 na CAD', 'Repor potássio e adiar a insulina'), ('K > 5,2 na CAD', 'Não repor; dosar a cada 2 h'), ('Quando acrescentar glicose ao soro na CAD', 'Glicemia abaixo de cerca de 250 mg/dL'),
 ('Bicarbonato na CAD', 'Não é rotina; só em acidose extrema (pH < 7,0)'), ('Gatilho mais comum da CAD', 'Infecção'), ('Complicação temida da CAD na criança', 'Edema cerebral'), ('Droga associada à cetoacidose euglicêmica', 'iSGLT2')],
quest='''1. Jovem com DM1 chega com vômitos e taquipneia. Glicemia 480, pH 7,12, HCO₃⁻ 8, cetonas positivas e K 3,0 mEq/L. Após iniciar soro fisiológico, qual é o próximo passo?
a) Insulina regular 0,1 UI/kg em bolus imediatamente
*b) Repor potássio e adiar a insulina até K ≥ 3,3
c) Bicarbonato de sódio
d) Glicose 5% imediatamente
e) Furosemida
> A insulina leva o potássio para dentro da célula. Com K < 3,3, o risco de arritmia fatal obriga a repor antes.

2. Sobre o estado hiperosmolar hiperglicêmico, é correto afirmar:
a) É típico de jovens com DM1 e pH muito baixo
*b) Cursa com glicemia muito alta, hiperosmolaridade e desidratação intensa, sem cetoacidose importante
c) O tratamento inicial é bicarbonato
d) A glicemia deve cair o mais rápido possível
e) Não exige hidratação
> No EHH predominam a desidratação e a hiperosmolaridade, geralmente em idosos com DM2.

3. Na CAD, quando a glicemia chega a 230 mg/dL e o pH ainda é 7,20, a conduta é:
a) Suspender a insulina
*b) Manter a insulina (em taxa menor) e acrescentar glicose ao soro
c) Aumentar a insulina
d) Dar alta com insulina subcutânea
e) Iniciar bicarbonato
> A insulina é mantida até a cetoacidose resolver. A glicose no soro evita a hipoglicemia.'''))

T.append(dict(
t='Hipotireoidismo e hipertireoidismo', m='Endocrinologia e Metabologia', d='TSH como ponto de partida, causas principais e tratamento.',
fig=('quadro', 'Tireoide: como ler TSH e T4 livre', [
  ('TSH ↑ · T4L ↓', 'sky', ['Hipotireoidismo primário', 'Causa mais comum: Hashimoto (anti-TPO)', 'Levotiroxina']),
  ('TSH ↑ · T4L normal', 'mint', ['Hipotireoidismo subclínico', 'Tratar se TSH ≥ 10, gestação ou desejo de gestar']),
  ('TSH ↓ · T4L ↑', 'red', ['Hipertireoidismo', 'Graves, bócio multinodular tóxico, adenoma tóxico, tireoidites']),
  ('TSH ↓ ou normal · T4L ↓', 'lilac', ['Hipotireoidismo central (hipófise)', 'Seguir pelo T4L, não pelo TSH'])], 'ATA; SBEM — conferir diretrizes vigentes'),
corpo='''## Comece pelo TSH
O TSH é o melhor exame inicial para a **disfunção primária**. O T4 livre confirma e classifica.

{FIG}

## Hipotireoidismo
- **Causa mais comum (em áreas com iodo suficiente):** tireoidite de **Hashimoto**, com **anti-TPO** positivo.
- **Quadro:** cansaço, frio, ganho de peso, constipação, pele seca, bradicardia, hiporreflexia e alteração menstrual.
- **Laboratório:** pode haver hipercolesterolemia, anemia, hiponatremia e CK elevada.
- **Tratamento: levotiroxina.**
  - Dose plena de cerca de **1,6 µg/kg/dia** em adultos jovens.
  - Em **idosos e coronariopatas**, comece com **12,5 a 25 µg** e aumente devagar.
  - Tome **em jejum**, 30 a 60 min antes do café, longe de cálcio, ferro e omeprazol.
  - Reavalie o TSH em **6 a 8 semanas**.
- **Gestação:** costuma exigir **aumento de cerca de 25 a 30%** da dose logo no início.
- **Subclínico (TSH alto com T4L normal):** trate se TSH ≥ 10, na gestação ou se houver desejo de engravidar. Nos demais casos, individualize.
- **Coma mixedematoso:**
  - quadro: hipotermia, rebaixamento, bradicardia e hiponatremia;
  - tratamento: levotiroxina IV e **hidrocortisona** (até afastar insuficiência adrenal).

## Hipertireoidismo
| Causa | Pistas | Captação do iodo radioativo |
|---|---|---|
| Doença de Graves | Bócio difuso, **oftalmopatia**, dermopatia, **TRAb** positivo | Alta e difusa |
| Bócio multinodular tóxico | Idoso, nódulos | Alta e heterogênea |
| Adenoma tóxico (Plummer) | Nódulo único "quente" | Alta no nódulo |
| Tireoidite subaguda (de Quervain) | **Dor** na tireoide, pós-viral, VHS alto | **Baixa** |
| Tireoidite pós-parto ou silenciosa | Indolor, transitória | **Baixa** |

### Tratamento
- **Betabloqueador** para os sintomas adrenérgicos, em quase todos.
- **Antitireoidianos:**
  - **metimazol** é o preferido;
  - **propiltiouracil (PTU)** no **1º trimestre da gestação** e na **crise tireotóxica**.
  - Efeito grave: **agranulocitose**. Febre ou dor de garganta obrigam a fazer hemograma e suspender.
- **Iodo radioativo:** contraindicado na gestação e na amamentação. Pode piorar a oftalmopatia.
- **Cirurgia:** bócios grandes, suspeita de câncer, oftalmopatia grave e gestantes que não toleram a medicação.
- **Tireoidites com captação baixa:** **não use antitireoidiano**. Trate com betabloqueador (e anti-inflamatório na subaguda).

### Crise tireotóxica
- **Quadro:** febre alta, taquiarritmia, agitação e disfunção de órgãos.
- **Tratamento:**
  - PTU;
  - **iodo só 1 h depois** do antitireoidiano;
  - corticoide;
  - betabloqueador;
  - suporte.

## ⚠️ Pegadinhas
- Na **tireoidite**, o hormônio "vaza" da glândula inflamada. Antitireoidiano **não funciona**.
- **Hipotireoidismo central:** o TSH pode ser normal. Siga pelo **T4 livre**.
- **Amiodarona** pode causar hipo ou hipertireoidismo.

## 🎯 Como cai na prova
Mulher com hipertireoidismo, dor cervical após gripe e VHS elevado. Resposta:
- **tireoidite subaguda**;
- captação baixa;
- tratamento com **AINE e betabloqueador**, sem metimazol.

## 📚 Referências
- American Thyroid Association. Guidelines for the diagnosis and management of hyperthyroidism and other causes of thyrotoxicosis, 2016.
- Jonklaas J et al. Guidelines for the treatment of hypothyroidism (ATA). Thyroid, 2014.
- Consensos da SBEM (conferir atualizações vigentes).''',
flash=[('Melhor exame inicial para disfunção tireoidiana primária', 'TSH'), ('Causa mais comum de hipotireoidismo', 'Tireoidite de Hashimoto (anti-TPO)'), ('Dose plena de levotiroxina (adulto jovem)', 'Cerca de 1,6 µg/kg/dia'),
 ('Levotiroxina em idoso coronariopata', 'Começar com 12,5 a 25 µg e subir devagar'), ('Quando tratar hipotireoidismo subclínico', 'TSH ≥ 10, gestação ou desejo de gestar'), ('Anticorpo típico da doença de Graves', 'TRAb (anticorpo antirreceptor de TSH)'),
 ('Antitireoidiano no 1º trimestre da gestação', 'Propiltiouracil'), ('Efeito adverso grave dos antitireoidianos', 'Agranulocitose'), ('Captação baixa com hipertireoidismo e dor cervical', 'Tireoidite subaguda (de Quervain)'), ('Na crise tireotóxica, quando dar iodo', '1 h após o antitireoidiano')],
quest='''1. Mulher de 34 anos com palpitação, perda de peso, exoftalmia e bócio difuso. TSH suprimido e T4L elevado. Qual é o diagnóstico mais provável?
*a) Doença de Graves
b) Tireoidite de Hashimoto
c) Adenoma tóxico
d) Tireoidite subaguda
e) Hipotireoidismo central
> Bócio difuso com oftalmopatia é típico de Graves, doença autoimune com TRAb positivo.

2. Paciente em uso de metimazol apresenta febre de 38,8 °C e dor de garganta. Qual é a conduta?
a) Manter a dose e prescrever antitérmico
*b) Suspender o metimazol e solicitar hemograma com urgência
c) Dobrar a dose
d) Trocar por iodo radioativo no mesmo dia
e) Iniciar corticoide
> Febre e odinofagia em usuário de antitireoidiano sugerem agranulocitose até prova em contrário.

3. Mulher de 70 anos, coronariopata, com hipotireoidismo primário recém-diagnosticado (TSH 38). Como iniciar a levotiroxina?
a) Dose plena de 1,6 µg/kg/dia
*b) Dose baixa (12,5 a 25 µg/dia), com aumentos lentos
c) Não tratar, pois é idosa
d) Iniciar T3 isolado
e) Levotiroxina IV
> Em idosos e coronariopatas, a reposição rápida pode precipitar isquemia. Comece com dose baixa.'''))

T.append(dict(
t='Lesão renal aguda', m='Nefrologia', d='Critérios KDIGO, pré-renal × renal × pós-renal e indicações de diálise.',
fig=('quadro', 'LRA: onde está o problema?', [
  ('Pré-renal', 'sky', ['Hipovolemia, IC, cirrose', 'FENa < 1% (FEureia < 35% se usa diurético)', 'Urina concentrada, sedimento normal', 'Reverte com volume']),
  ('Renal (intrínseca)', 'red', ['Necrose tubular aguda: isquemia, nefrotóxicos', 'FENa > 2%', 'Cilindros granulosos "marrom-barrento"']),
  ('Pós-renal', 'sun', ['Obstrução: próstata, cálculo, tumor', 'Hidronefrose no ultrassom', 'Tratar desobstruindo'])], 'KDIGO Acute Kidney Injury Guideline, 2012'),
corpo='''## Definição (KDIGO)
Há LRA se houver **qualquer um** destes critérios:
- aumento da creatinina **≥ 0,3 mg/dL em 48 h**;
- aumento **≥ 1,5 vez o basal** em 7 dias;
- diurese **< 0,5 mL/kg/h por 6 h**.

| Estágio | Creatinina | Diurese |
|---|---|---|
| 1 | 1,5 a 1,9 × basal ou ↑ ≥ 0,3 | < 0,5 mL/kg/h por 6 a 12 h |
| 2 | 2,0 a 2,9 × basal | < 0,5 mL/kg/h por ≥ 12 h |
| 3 | ≥ 3,0 × basal, ou ≥ 4,0 mg/dL, ou início de diálise | < 0,3 mL/kg/h por ≥ 24 h ou anúria ≥ 12 h |

{FIG}

## Abordagem
1. **Volemia e hemodinâmica:** o paciente está desidratado, congesto ou em choque?
2. **Remédios:** suspenda os nefrotóxicos e ajuste as doses.
   - Nefrotóxicos: AINE, aminoglicosídeo, vancomicina, contraste.
   - Em contexto de LRA, avalie também IECA, BRA e diurético.
3. **Urina tipo 1 e sedimento:**
   - **cilindros hemáticos** sugerem glomerulonefrite;
   - **cilindros leucocitários** sugerem nefrite intersticial ou pielonefrite.
4. **Ultrassom de vias urinárias:** afasta obstrução.
5. **Índices urinários:** FENa e FEureia ajudam a separar pré-renal de NTA.

## Indicações de diálise de urgência ("AEIOU")
- **A**cidose metabólica grave refratária.
- **E**letrólitos: **hipercalemia** refratária.
- **I**ntoxicação dialisável (lítio, metanol, etilenoglicol, salicilato).
- **O**verload: **hipervolemia** refratária, como edema agudo de pulmão que não responde a diurético.
- **U**remia sintomática: **pericardite**, encefalopatia, sangramento.

## ⚠️ Pegadinhas
- **FENa engana em quem usa diurético.** Use a **FEureia** (< 35% sugere pré-renal).
- **Rabdomiólise:** urina com sangue na fita e poucas hemácias no sedimento (mioglobina), com CK muito alta. Tratamento: **volume vigoroso**.
- **Nefropatia por contraste:** a prevenção é **hidratação** em quem tem risco. N-acetilcisteína não tem benefício consistente.
- **Sonda vesical:** resolve só a obstrução baixa. Cálculo ureteral bilateral exige desobstrução alta.

## 🎯 Como cai na prova
Idoso com HPB, oligúria e bexiga palpável. Resposta:
- **pós-renal**;
- sondagem vesical;
- ultrassom.

## 📚 Referências
- KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl, 2012 (conferir atualização em andamento).''',
flash=[('Critério KDIGO de LRA pela creatinina em 48 h', 'Aumento ≥ 0,3 mg/dL'), ('Critério KDIGO pela diurese', '< 0,5 mL/kg/h por 6 h'), ('FENa do pré-renal', '< 1%'),
 ('FENa na necrose tubular aguda', '> 2%'), ('Índice urinário em quem usa diurético', 'FEureia (< 35% sugere pré-renal)'), ('Cilindros da NTA', 'Granulosos "marrom-barrento"'),
 ('Cilindros hemáticos sugerem', 'Glomerulonefrite'), ('Indicações de diálise de urgência (AEIOU)', 'Acidose, eletrólitos (K), intoxicação, hipervolemia, uremia'), ('Prevenção da nefropatia por contraste', 'Hidratação em pacientes de risco'), ('Urina com sangue na fita e sedimento sem hemácias', 'Mioglobinúria (rabdomiólise)')],
quest='''1. Idoso com diarreia há 3 dias, creatinina de 2,4 mg/dL (basal 1,0), ureia elevada, urina concentrada e FENa de 0,5%. Qual é o tipo de LRA e a conduta?
*a) Pré-renal: reposição volêmica
b) NTA: diálise imediata
c) Pós-renal: nefrostomia
d) Glomerulonefrite: corticoide
e) Nefrite intersticial: suspender antibiótico
> Perda de volume com FENa < 1% e urina concentrada indica pré-renal, que costuma reverter com volume.

2. Paciente com LRA tem K de 7,2 mEq/L refratário ao tratamento clínico, pH 7,08 e oligúria. Qual é a conduta?
a) Apenas furosemida em dose alta
*b) Diálise de urgência
c) Bicarbonato e alta
d) Aguardar 24 h
e) Restrição hídrica isolada
> Hipercalemia e acidose refratárias são indicações de diálise de urgência.

3. Homem de 72 anos com dificuldade para urinar, anúria há 12 h, dor suprapúbica e globo vesical palpável. Qual é a conduta inicial?
a) Hidratação vigorosa
*b) Sondagem vesical de alívio
c) Diurético de alça
d) Biópsia renal
e) Diálise imediata
> É LRA pós-renal por obstrução infravesical (provavelmente HPB). A desobstrução é a prioridade.'''))

T.append(dict(
t='Doença renal crônica', m='Nefrologia', d='Estadiamento por TFG e albuminúria, proteção renal e complicações.',
fig=('quadro', 'DRC: estadiamento KDIGO', [
  ('TFG (mL/min/1,73 m²)', 'sky', ['G1 ≥ 90', 'G2 60 a 89', 'G3a 45 a 59', 'G3b 30 a 44', 'G4 15 a 29', 'G5 < 15']),
  ('Albuminúria (mg/g)', 'sun', ['A1 < 30', 'A2 30 a 300', 'A3 > 300']),
  ('Proteção renal', 'lime', ['Controle de PA', 'IECA/BRA se houver albuminúria', 'iSGLT2', 'Finerenona no DM2 com albuminúria', 'Evitar nefrotóxicos'])], 'KDIGO 2024 Clinical Practice Guideline for CKD'),
corpo='''## Definição
Alteração da **estrutura ou da função renal por mais de 3 meses**, com implicação para a saúde. Por exemplo:
- TFG < 60 mL/min/1,73 m²;
- albuminúria ≥ 30 mg/g;
- alterações no sedimento ou na imagem.

- **Causas principais:** **diabetes** e **hipertensão**.
- **Estimativa da TFG:** **CKD-EPI 2021** (sem fator de raça). A cistatina C ajuda em casos duvidosos.

{FIG}

## Tratamento para frear a progressão
- **PA:** meta rígida conforme a tolerância (KDIGO sugere PAS < 120 quando tolerado; diretrizes brasileiras usam < 130/80).
- **IECA ou BRA** na dose máxima tolerada se houver **albuminúria**. Creatinina que sobe até **30%** é aceitável.
- **iSGLT2:** a KDIGO 2024 recomenda para a maioria dos pacientes com DRC e TFG ≥ 20.
- **Finerenona:** no DM2 com albuminúria, apesar de IECA ou BRA.
- **Estatina** e controle glicêmico.
- **Evite AINE e contraste desnecessário**, e ajuste as doses dos medicamentos.

## Complicações e o que fazer
| Complicação | Conduta |
|---|---|
| Anemia (falta de eritropoetina) | Repor ferro primeiro; depois agente estimulador da eritropoese |
| Distúrbio mineral e ósseo | Fósforo alto, PTH alto, vitamina D baixa: dieta, quelantes, vitamina D |
| Acidose metabólica | Bicarbonato oral se HCO₃⁻ < 18 (ou conforme a diretriz) |
| Hipercalemia | Dieta, revisar remédios, quelantes de potássio |
| Hipervolemia | Restrição de sal e diurético |

## Terapia renal substitutiva
- **Encaminhe ao nefrologista** com TFG < 30, albuminúria A3 ou progressão rápida.
- **Prepare a fístula arteriovenosa com antecedência**, com TFG próxima de 15 a 20.
- **Diálise:** indicada por **sintomas ou complicações refratárias** (em geral com TFG < 10 a 15), não por um número isolado.
- **Opções:** hemodiálise, diálise peritoneal e **transplante**. O transplante é o melhor para quem pode.

## ⚠️ Pegadinhas
- **Metformina:** suspender com TFG < 30.
- **Gadolínio** na DRC avançada: risco de fibrose nefrogênica sistêmica.
- **Rins pequenos no ultrassom** sugerem cronicidade. Exceções com rins normais ou grandes: diabetes, amiloidose e doença policística.

## 🎯 Como cai na prova
Diabético com TFG de 50 e albuminúria de 400 mg/g. Classificação **G3a A3**. Resposta:
- IECA ou BRA;
- iSGLT2;
- considerar finerenona.

## 📚 Referências
- KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int, 2024.''',
flash=[('Definição de DRC', 'Alteração renal estrutural ou funcional por mais de 3 meses'), ('Equação recomendada para TFG', 'CKD-EPI 2021, sem fator de raça'), ('Estágio G3b', 'TFG de 30 a 44'),
 ('Albuminúria A3', '> 300 mg/g'), ('Causas principais de DRC', 'Diabetes e hipertensão'), ('Aumento aceitável da creatinina após IECA/BRA', 'Até 30%'),
 ('iSGLT2 na DRC (KDIGO 2024)', 'Para a maioria com TFG ≥ 20'), ('Primeiro passo na anemia da DRC', 'Repor ferro e depois agente estimulador da eritropoese'), ('Quando encaminhar ao nefrologista', 'TFG < 30, albuminúria A3 ou progressão rápida'), ('Melhor terapia renal substitutiva para quem pode', 'Transplante renal')],
quest='''1. Diabético de 58 anos com TFG de 52 mL/min e relação albumina/creatinina de 420 mg/g, em uso de losartana em dose máxima. O que acrescentar para proteção renal?
a) AINE para dor lombar
*b) Inibidor de SGLT2
c) Enalapril junto com a losartana
d) Espironolactona em dose alta sem monitorização
e) Nada, pois a TFG é > 30
> O iSGLT2 reduz a progressão da DRC. IECA com BRA não deve ser associado.

2. Após iniciar IECA, a creatinina de um paciente com DRC passou de 1,8 para 2,1 mg/dL (17%), com K de 4,8. Qual é a conduta?
*a) Manter o IECA e monitorar
b) Suspender o IECA definitivamente
c) Iniciar diálise
d) Trocar por AINE
e) Associar BRA
> Aumento de até 30% da creatinina é esperado pela redução da pressão intraglomerular e não indica suspensão.

3. Qual é a causa da anemia na DRC e o primeiro passo do tratamento?
a) Hemólise; corticoide
*b) Deficiência de eritropoetina; corrigir a reserva de ferro antes do agente estimulador
c) Deficiência de B12; vitamina B12 IM
d) Sangramento oculto; colonoscopia em todos
e) Aplasia; transplante de medula
> A anemia da DRC decorre principalmente da menor produção de eritropoetina.'''))

T.append(dict(
t='Distúrbios do sódio e do potássio', m='Nefrologia', d='Hiponatremia e hipercalemia: classificação, urgência e velocidade de correção.',
fig=('fluxo', 'Hipercalemia: tratamento em 3 tempos', [
  ('ECG alterado? (T apiculada, PR longo, QRS largo)', 'sky'),
  ('1. Estabilizar a membrana: gluconato de cálcio IV', 'red'),
  ('2. Empurrar o K para dentro da célula:\ninsulina regular + glicose · β2-agonista inalatório\n(bicarbonato se houver acidose)', 'sun'),
  ('3. Retirar o K do corpo: diurético de alça,\nquelantes intestinais ou diálise', 'lime')], 'Consensos de nefrologia e emergência; conferir doses do serviço'),
corpo='''## Hiponatremia (Na < 135 mEq/L)
### Passo a passo
1. **Osmolalidade sérica:**
   - **normal** (pseudo-hiponatremia por lipídeos ou proteínas);
   - **alta** (hiperglicemia, manitol);
   - **baixa:** é a hiponatremia verdadeira (hipotônica).
2. **Osmolalidade urinária:**
   - **< 100 mOsm/kg:** o rim está diluindo. Causas: polidipsia primária, dieta pobre em solutos ("potomania").
   - **> 100 mOsm/kg:** há ação de ADH.
3. **Volemia e sódio urinário:**
   - **Hipovolêmica:**
     - Na urinário < 20: perdas extrarrenais (vômitos, diarreia);
     - Na urinário > 20: perda renal (diurético, insuficiência adrenal).
   - **Euvolêmica:** **SIADH**, hipotireoidismo, insuficiência adrenal (déficit de cortisol).
   - **Hipervolêmica:** **IC, cirrose, síndrome nefrótica.**

### Tratamento
- **Sintomas graves** (convulsão, rebaixamento, vômitos):
  - **salina hipertônica 3%** em bolus (ex.: 150 mL em 20 min, repetir se preciso);
  - objetivo inicial: **subir 4 a 6 mEq/L**.
- **Limite de correção: não subir mais que 8 a 10 mEq/L em 24 h** (8 nos pacientes de risco).
  - Risco de **síndrome de desmielinização osmótica**.
  - Pacientes de risco: alcoolistas, desnutridos, hipocalêmicos e hepatopatas.
- **SIADH:**
  - **restrição hídrica**;
  - trate a causa (pulmão, SNC, drogas como ISRS e carbamazepina, dor, pós-operatório);
  - opções: ureia oral e tolvaptana.
- **Hipovolêmica:** soro fisiológico. **Hipervolêmica:** restrição e diurético de alça.

## Hipercalemia (K > 5,5 mEq/L)
- **Causas:**
  - DRC e LRA;
  - drogas (IECA, BRA, espironolactona, AINE, trimetoprima, heparina);
  - insuficiência adrenal;
  - acidose;
  - rabdomiólise e lise tumoral.
- **ECG, em ordem de gravidade:**
  1. onda T apiculada;
  2. PR longo e perda da onda P;
  3. QRS largo;
  4. onda sinusoidal;
  5. FV ou assistolia.

{FIG}

- **Gluconato de cálcio 10%:** age em minutos e **não baixa o potássio**, só protege o coração. Repita se o ECG não melhorar.
- **Insulina regular + glicose:** o efeito aparece em 15 a 30 min. Monitore a glicemia.

## Hipocalemia (K < 3,5)
- **Causas:** perdas digestivas, diuréticos, alcalose, insulina e hipomagnesemia.
- **ECG:** onda U, achatamento de T e arritmias.
- **Tratamento:**
  - reponha por via oral se possível;
  - IV com limite de velocidade (em geral até 10 a 20 mEq/h, conforme o acesso e a monitorização);
  - **corrija o magnésio**, senão o potássio não sobe.

## ⚠️ Pegadinhas
- **Pseudo-hipercalemia:** hemólise na coleta, leucocitose ou plaquetose extremas. **Repita o exame** se não combinar com o quadro.
- **Hiperglicemia "dilui" o sódio.** Corrija: cerca de +1,6 a 2,4 para cada 100 mg/dL de glicose acima de 100.
- **Corrigir hiponatremia crônica rápido demais** é erro grave de prova e de plantão.

## 🎯 Como cai na prova
- **Pós-operatório com Na de 118 e convulsão:** salina 3% em bolus, subindo 4 a 6 mEq/L, com limite de 8 a 10 em 24 h.
- **K de 7,5 com QRS largo:** **gluconato de cálcio primeiro**.

## 📚 Referências
- Spasovski G et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia (ESE/ESICM/ERBP). Eur J Endocrinol, 2014.
- KDIGO Controversies Conference on potassium management (2020) e protocolos institucionais (conferir doses do serviço).''',
flash=[('Primeiro passo na hiponatremia', 'Medir a osmolalidade sérica'), ('Causas de hiponatremia hipervolêmica', 'IC, cirrose e síndrome nefrótica'), ('Tratamento da hiponatremia com convulsão', 'Salina 3% em bolus, subindo 4 a 6 mEq/L'),
 ('Limite de correção do sódio em 24 h', '8 a 10 mEq/L (8 nos pacientes de risco)'), ('Complicação da correção rápida do sódio', 'Síndrome de desmielinização osmótica'), ('Tratamento base da SIADH', 'Restrição hídrica e tratar a causa'),
 ('Primeiro achado de hipercalemia no ECG', 'Onda T apiculada'), ('Primeira droga na hipercalemia com ECG alterado', 'Gluconato de cálcio IV'), ('Gluconato de cálcio baixa o potássio?', 'Não, só estabiliza a membrana'), ('Hipocalemia que não corrige: pensar em', 'Hipomagnesemia'), ('Onda U no ECG sugere', 'Hipocalemia')],
quest='''1. Mulher de 45 anos no 2º dia de pós-operatório apresenta convulsão. Na = 116 mEq/L. Qual é a conduta inicial?
a) Restrição hídrica isolada
*b) Salina hipertônica 3% em bolus, buscando elevar o sódio em 4 a 6 mEq/L
c) Soro fisiológico 0,9% a 250 mL/h até normalizar o sódio
d) Tolvaptana oral
e) Aguardar correção espontânea
> Hiponatremia com sintomas graves pede salina 3% em bolus. O objetivo inicial é modesto, respeitando o limite de 24 h.

2. Homem com DRC e K de 7,4 mEq/L, com QRS alargado no ECG. Qual é a primeira medida?
a) Poliestirenossulfonato de cálcio oral
b) Furosemida
*c) Gluconato de cálcio intravenoso
d) Diálise antes de qualquer medicação
e) Repetir o exame em 24 h
> Com alteração no ECG, a prioridade é proteger o miocárdio com cálcio IV. Depois, desloque e retire o potássio.

3. Paciente com câncer de pulmão, euvolêmico, com Na de 126, osmolalidade sérica baixa, osmolalidade urinária de 480 mOsm/kg e Na urinário de 60. Qual é o diagnóstico mais provável?
a) Polidipsia primária
b) Desidratação por vômitos
*c) SIADH
d) Insuficiência cardíaca
e) Pseudo-hiponatremia
> Euvolemia, urina inapropriadamente concentrada e Na urinário alto em paciente com câncer de pulmão indicam SIADH.'''))
