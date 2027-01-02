# Lote 6 — Pneumologia (restante) e Gastroenterologia
T = []
P = 'Pneumologia'; G = 'Gastroenterologia'

T.append(dict(
t='Derrame pleural e empiema', m=P, d='Critérios de Light, transudato × exsudato, derrame parapneumônico complicado, empiema e drenagem.',
cobre=[(P, 'Derrame pleural'), ('Cirurgia Torácica', 'Empiema')],
fig=('fluxo', 'Derrame pleural: abordagem', [
  ('Confirmar (radiografia/ultrassom) · toracocentese diagnóstica se causa incerta ou > 1 cm no decúbito', 'sky'),
  ('Critérios de Light (exsudato se ≥ 1): proteína P/S > 0,5 · LDH P/S > 0,6 · LDH > 2/3 do limite sérico', 'sun'),
  [('Transudato: IC, cirrose,\nsíndrome nefrótica →\ntratar a causa', 'mint'), ('Exsudato: pneumonia, câncer,\ntuberculose, TEP → investigar', 'pink')],
  ('Parapneumônico complicado/empiema: pH < 7,2, glicose < 60, pus ou Gram/cultura + → DRENAR', 'red')], 'BTS 2023 (doença pleural); Light RW'),
corpo='''## Avaliação inicial
- **Exame:** macicez, redução do frêmito e do murmúrio.
- **Radiografia:** velamento do seio costofrênico (≥ 200 mL no PA; ≥ 50 mL no perfil); **ultrassom** é mais sensível e guia a punção.
- **Derrame bilateral em paciente com IC típica**: pode-se tratar a IC e observar; puncionar se atípico, febre ou dor.

{FIG}

## Análise do líquido
- **Bioquímica:** proteína, LDH, glicose, pH; **celularidade** e diferencial; Gram e cultura; **citologia oncológica**; **ADA** (tuberculose).
- **Aspecto:** purulento (empiema), hemorrágico (câncer, TEP, trauma), leitoso (quilotórax — triglicerídeos > 110 mg/dL).
- **Hemotórax:** hematócrito do líquido > 50% do sérico.

## Transudato × exsudato
- **Transudato** (pressão hidrostática/oncótica): **IC** (o mais comum), cirrose (hidrotórax hepático, mais à direita), síndrome nefrótica, hipoalbuminemia, diálise peritoneal.
- **Exsudato** (inflamação/lesão pleural): **parapneumônico**, **neoplasia** (pulmão, mama, linfoma), **tuberculose**, TEP, pancreatite (amilase alta), doenças autoimunes.
- **Diurético** pode transformar transudato em "falso exsudato": use o **gradiente de albumina soro-líquido > 1,2** (indica transudato).

## Tuberculose pleural
- **Exsudato linfocítico**, **ADA elevada** (> 40 U/L sugere), baixo rendimento da baciloscopia/cultura do líquido; **biópsia pleural** (granuloma) confirma.
- **Tratamento:** esquema da tuberculose (RHZE).

## Derrame parapneumônico e empiema
- **Simples:** pequeno, pH > 7,2, glicose normal — só antibiótico.
- **Complicado:** **pH < 7,2**, **glicose < 60 mg/dL**, LDH > 1.000, **Gram ou cultura positivos**, loculações no ultrassom → **drenagem torácica**.
- **Empiema:** **pus franco** → drenagem.
- **Loculado:** **fibrinolítico intrapleural (alteplase + dornase — estudo MIST-2)** ou **videotoracoscopia** (decorticação).
- **Antibiótico:** cobrir anaeróbios (ex.: amoxicilina-clavulanato ou ceftriaxona + metronidazol), por semanas.

## Derrame neoplásico
- **Recorrente e sintomático:** **pleurodese** (talco) ou **cateter pleural de longa permanência**.

## ⚠️ Pegadinhas
- **Tirar mais de 1,5 L de uma vez** aumenta o risco de **edema de reexpansão**.
- **Derrame com pH < 7,2** em pneumonia = drenar.
- **Líquido hemorrágico** em não traumatizado: pense em neoplasia ou TEP.

## 🎯 Como cai na prova
Paciente com pneumonia e derrame: pH 7,05, glicose 40, LDH 1.500. Diagnóstico: **derrame parapneumônico complicado** → **drenagem torácica** + antibiótico.

## 📚 Referências
- Roberts ME et al. British Thoracic Society Guideline for pleural disease. Thorax, 2023.
- Light RW. Pleural Diseases. 6ª ed. Lippincott, 2013.
- Rahman NM et al. Intrapleural use of tissue plasminogen activator and DNase in pleural infection (MIST-2). N Engl J Med, 2011.''',
flash=[('Critérios de Light', 'Proteína P/S > 0,5; LDH P/S > 0,6; LDH > 2/3 do limite sérico'), ('Causa mais comum de transudato', 'Insuficiência cardíaca'), ('Causa mais comum de exsudato', 'Parapneumônico'),
 ('Falso exsudato por diurético: como resolver', 'Gradiente de albumina soro-líquido > 1,2 = transudato'), ('ADA pleural alta', 'Tuberculose pleural'), ('Derrame parapneumônico complicado', 'pH < 7,2, glicose < 60, LDH > 1.000, Gram/cultura +'),
 ('Empiema', 'Pus na pleura → drenagem'), ('Derrame loculado', 'Fibrinolítico intrapleural ou videotoracoscopia'), ('Quilotórax', 'Triglicerídeos > 110 mg/dL no líquido'), ('Hemotórax', 'Ht do líquido > 50% do sérico'),
 ('Limite de retirada por punção', 'Cerca de 1,5 L (edema de reexpansão)')],
quest='''1. Derrame pleural com proteína líquido/soro 0,7 e LDH líquido/soro 0,8. Como se classifica?
a) Transudato
*b) Exsudato
c) Quilotórax
d) Hemotórax
e) Impossível classificar
> Basta um critério de Light para exsudato.

2. Paciente com pneumonia tem derrame com pH 7,0, glicose 35 mg/dL e Gram com cocos gram-positivos. Qual é a conduta?
a) Apenas antibiótico
*b) Drenagem torácica e antibiótico
c) Toracocentese de alívio e alta
d) Pleurodese
e) Corticoide
> Derrame parapneumônico complicado exige drenagem.

3. Jovem com derrame pleural exsudativo linfocítico e ADA de 80 U/L. Qual é a hipótese principal?
a) Insuficiência cardíaca
*b) Tuberculose pleural
c) Derrame parapneumônico
d) Síndrome nefrótica
e) Cirrose
> Exsudato linfocítico com ADA alta sugere tuberculose.'''))

T.append(dict(
t='Nódulo pulmonar e câncer de pulmão', m=P, d='Avaliação do nódulo solitário, rastreio com TC de baixa dose, tipos histológicos, estadiamento e síndromes associadas.',
cobre=[(P, 'Nódulo pulmonar e câncer de pulmão')],
fig=('quadro', 'Nódulo pulmonar: benigno × maligno', [
  ('Sugere benignidade', 'mint', ['Calcificação central, difusa, laminar ou em pipoca (hamartoma)', 'Estável por 2 anos (sólido)', 'Tamanho < 6 mm em baixo risco']),
  ('Sugere malignidade', 'red', ['Margens espiculadas', 'Tamanho > 8 mm, crescimento', 'Lobo superior, tabagista, idade', 'Componente sólido em nódulo subsólido']),
  ('Conduta (Fleischner/BTS)', 'sky', ['< 6 mm: sem seguimento (baixo risco)', '6 a 8 mm: TC em 6 a 12 meses', '> 8 mm: PET-CT, biópsia ou ressecção'])], 'Fleischner Society 2017; BTS 2015; NCCN'),
corpo='''## Nódulo pulmonar solitário
- **Definição:** opacidade arredondada **≤ 3 cm** circundada por parênquima; **> 3 cm = massa** (alta chance de câncer).
- **Probabilidade de câncer:** idade, tabagismo, tamanho, espiculação, lobo superior, enfisema (calculadoras de Brock/Mayo).
- **Nódulos subsólidos (vidro fosco):** crescimento lento; seguimento mais longo (até 5 anos).

{FIG}

## Rastreio de câncer de pulmão
- **TC de baixa dose anual** reduziu mortalidade (NLST, NELSON).
- **Critérios internacionais (USPSTF 2021):** 50 a 80 anos, **≥ 20 maços-ano**, fumante atual ou que parou há < 15 anos.
- **No Brasil,** a oferta no SUS é limitada e discutida; confira a recomendação vigente.

## Tipos histológicos
| Tipo | Características |
|---|---|
| **Adenocarcinoma** | **Mais comum** (inclusive em não fumantes e mulheres); periférico; mutações tratáveis (EGFR, ALK, ROS1, KRAS) |
| **Escamoso** | Central; tabagismo; **hipercalcemia (PTHrP)**; cavitação |
| **Pequenas células** | Central, muito agressivo; **SIADH, Cushing ectópico, Lambert-Eaton**; geralmente já disseminado |
| **Grandes células** | Periférico, indiferenciado |

## Quadro e complicações
- **Sintomas:** tosse, hemoptise, emagrecimento, dor torácica, dispneia; muitos já avançados ao diagnóstico.
- **Tumor de Pancoast (ápice):** **síndrome de Horner** (ptose, miose, anidrose) + dor no ombro/braço (plexo braquial).
- **Síndrome da veia cava superior:** edema de face e membros superiores, circulação colateral (ver emergências oncológicas).
- **Metástases:** cérebro, ossos, fígado, adrenais.

## Estadiamento e tratamento (linhas gerais)
- **TNM (8ª/9ª edição)** com TC, **PET-CT**, RM de crânio e amostragem mediastinal (EBUS).
- **Não pequenas células inicial (I-II):** **ressecção cirúrgica** (lobectomia) ± quimioterapia adjuvante; radioterapia estereotáxica se inoperável.
- **Localmente avançado (III):** quimiorradioterapia seguida de **imunoterapia** (durvalumabe), ou cirurgia em selecionados.
- **Metastático:** **terapia-alvo** se mutação (osimertinibe para EGFR, alectinibe para ALK), **imunoterapia** (anti-PD-1/PD-L1) conforme PD-L1, quimioterapia.
- **Pequenas células:** quimioterapia + imunoterapia; radioterapia torácica na doença limitada.
- **Cessar tabagismo** em todas as fases.

## ⚠️ Pegadinhas
- **Calcificação em pipoca** = hamartoma (benigno).
- **Lambert-Eaton** melhora com esforço repetido (diferente da miastenia).
- **Adenocarcinoma** é o tipo mais comum, não o escamoso.

## 🎯 Como cai na prova
Tabagista com ptose, miose e anidrose à direita e dor no braço. Diagnóstico: **tumor de Pancoast** (ápice pulmonar) com síndrome de Horner.

## 📚 Referências
- MacMahon H et al. Guidelines for Management of Incidental Pulmonary Nodules Detected on CT Images: Fleischner Society 2017. Radiology, 2017.
- US Preventive Services Task Force. Screening for Lung Cancer. JAMA, 2021.
- National Lung Screening Trial Research Team. N Engl J Med, 2011; de Koning HJ et al. NELSON. N Engl J Med, 2020.
- NCCN Guidelines: Non-Small Cell Lung Cancer (versão vigente).''',
flash=[('Nódulo × massa', 'Nódulo ≤ 3 cm; massa > 3 cm'), ('Calcificação em pipoca', 'Hamartoma'), ('Tipo histológico mais comum de câncer de pulmão', 'Adenocarcinoma'),
 ('Câncer de pulmão com hipercalcemia', 'Escamoso (PTHrP)'), ('Câncer de pulmão com SIADH', 'Pequenas células'), ('Síndrome de Horner', 'Ptose, miose, anidrose'),
 ('Tumor de Pancoast', 'Ápice pulmonar; Horner e dor no braço'), ('Rastreio (USPSTF 2021)', 'TC baixa dose 50 a 80 anos, ≥ 20 maços-ano'), ('Nódulo sólido estável por', '2 anos sugere benignidade'), ('Mutação com terapia-alvo', 'EGFR, ALK, ROS1'),
 ('Lambert-Eaton', 'Fraqueza proximal que melhora com esforço; pequenas células')],
quest='''1. Tabagista de 62 anos com ptose palpebral, miose e anidrose à esquerda, além de dor no ombro e braço esquerdos. Qual é o diagnóstico mais provável?
*a) Tumor de Pancoast com síndrome de Horner
b) Miastenia gravis
c) AVC de tronco
d) Síndrome da veia cava superior
e) Hérnia de disco cervical
> Tumor do ápice pulmonar acomete a cadeia simpática e o plexo braquial.

2. Nódulo pulmonar de 5 mm, sólido, em não tabagista de 40 anos. Qual é a conduta segundo Fleischner?
*a) Sem necessidade de seguimento de rotina
b) Biópsia imediata
c) Lobectomia
d) PET-CT
e) TC a cada 3 meses por 5 anos
> Nódulo < 6 mm em baixo risco não exige seguimento.

3. Paciente com câncer de pulmão, hiponatremia euvolêmica e osmolaridade urinária inapropriadamente alta. Qual tipo histológico é mais provável?
a) Adenocarcinoma
b) Escamoso
*c) Pequenas células
d) Grandes células
e) Carcinoide típico
> SIADH é a síndrome paraneoplásica clássica do carcinoma de pequenas células.'''))

T.append(dict(
t='Espirometria', m=P, d='Como interpretar: VEF1, CVF, VEF1/CVF, padrão obstrutivo, restritivo e misto, prova broncodilatadora.',
cobre=[(P, 'Espirometria')],
fig=('quadro', 'Padrões espirométricos', [
  ('Obstrutivo', 'sun', ['VEF1/CVF < LIN (ou < 0,70)', 'VEF1 reduzido', 'Asma, DPOC, bronquiectasias']),
  ('Restritivo (sugerido)', 'sky', ['VEF1/CVF normal ou alto', 'CVF reduzida', 'Confirmar com CPT (pletismografia)', 'Intersticiais, obesidade, neuromuscular']),
  ('Prova broncodilatadora', 'mint', ['Positiva: ↑ VEF1 ou CVF > 10% do previsto (ATS/ERS 2022)', 'Critério antigo: ≥ 12% e ≥ 200 mL', 'Sugere asma; não exclui DPOC'])], 'ATS/ERS 2022 (interpretação); SBPT; GOLD'),
corpo='''## Parâmetros
- **CVF:** capacidade vital forçada (volume total expirado com força).
- **VEF1:** volume expirado no 1º segundo.
- **VEF1/CVF (índice de Tiffeneau):** o marcador de **obstrução**.
- **FEF 25-75%:** fluxo nas pequenas vias (variável, pouco usado isoladamente).
- **Referência:** valores previstos por idade, sexo, altura e etnia; a ATS/ERS 2022 recomenda o **limite inferior da normalidade (LIN)** e o **escore Z**, em vez de percentuais fixos.

{FIG}

## Obstrução
- **VEF1/CVF abaixo do LIN** (ou < 0,70 pós-broncodilatador para diagnóstico de DPOC pelo GOLD).
- **Gravidade (ATS/ERS 2022, pelo escore Z do VEF1):** leve (> −2,5), moderada (−2,5 a −4), grave (< −4).
- **GOLD (DPOC):** GOLD 1 VEF1 ≥ 80%, 2 de 50 a 79%, 3 de 30 a 49%, 4 < 30%.

## Restrição
- **CVF reduzida com VEF1/CVF normal ou aumentado sugere restrição**, mas o diagnóstico exige **capacidade pulmonar total (CPT) reduzida** na pletismografia.
- **Padrão inespecífico (PRISm):** VEF1 e CVF reduzidos com relação normal e CPT normal.
- **DLCO (difusão):** reduzida em intersticiais, enfisema, doença vascular pulmonar; normal na asma e na restrição extraparenquimatosa (obesidade, neuromuscular).

## Prova broncodilatadora
- **Resposta significativa (ATS/ERS 2022):** aumento do VEF1 ou da CVF **> 10% do valor previsto**.
- **Critério clássico:** aumento ≥ 12% e ≥ 200 mL.
- **Resposta positiva** favorece asma, mas ocorre em parte dos pacientes com DPOC; **resposta negativa não exclui asma**.
- **Broncoprovocação** (metacolina): investigar asma com espirometria normal.

## Qualidade
- **Critérios de aceitabilidade e reprodutibilidade:** início rápido, sem tosse no 1º segundo, expiração até platô; 3 manobras aceitáveis com diferença ≤ 150 mL.
- **Contraindicações:** IAM recente, pneumotórax recente, cirurgia ocular/abdominal recente, hemoptise.

## ⚠️ Pegadinhas
- **DPOC exige relação VEF1/CVF reduzida pós-broncodilatador.**
- **Espirometria normal entre crises** não exclui asma.
- **Restrição só se confirma com volumes pulmonares.**

## 🎯 Como cai na prova
Tabagista com VEF1/CVF 0,58 pós-broncodilatador e VEF1 55% do previsto, sem resposta significativa. Diagnóstico: **obstrução compatível com DPOC GOLD 2**.

## 📚 Referências
- Stanojevic S et al. ERS/ATS technical standard on interpretive strategies for routine lung function tests. Eur Respir J, 2022.
- Pereira CAC. Espirometria. J Pneumol, 2002 (Diretrizes para Testes de Função Pulmonar — SBPT).
- Global Initiative for Chronic Obstructive Lung Disease (GOLD) Report 2026.''',
flash=[('Marcador de obstrução', 'VEF1/CVF reduzida'), ('Critério GOLD de obstrução', 'VEF1/CVF < 0,70 pós-broncodilatador'), ('Prova broncodilatadora positiva (ATS/ERS 2022)', 'Aumento > 10% do previsto em VEF1 ou CVF'),
 ('Critério clássico de resposta ao BD', '≥ 12% e ≥ 200 mL'), ('Exame que confirma restrição', 'CPT reduzida (pletismografia)'), ('Padrão restritivo sugerido', 'CVF reduzida com VEF1/CVF normal ou alta'),
 ('DLCO normal com restrição', 'Causa extraparenquimatosa (obesidade, neuromuscular)'), ('DLCO reduzida', 'Intersticial, enfisema, doença vascular pulmonar'), ('GOLD 3', 'VEF1 30 a 49%'), ('Espirometria normal exclui asma?', 'Não'),
 ('Exame para asma com espirometria normal', 'Broncoprovocação (metacolina)')],
quest='''1. Espirometria pós-broncodilatador: VEF1/CVF 0,60, VEF1 45% do previsto. Qual é a classificação GOLD da obstrução?
a) GOLD 1
b) GOLD 2
*c) GOLD 3
d) GOLD 4
e) Não há obstrução
> VEF1 entre 30 e 49%: GOLD 3.

2. Paciente com CVF 60% do previsto e VEF1/CVF 0,88. Qual exame confirma o padrão restritivo?
a) Nova espirometria
b) Prova broncodilatadora
*c) Medida da capacidade pulmonar total por pletismografia
d) Gasometria arterial
e) Radiografia de tórax
> A restrição é definida pela redução da CPT.

3. Jovem com sintomas sugestivos de asma e espirometria normal. Qual é o próximo passo diagnóstico?
a) Excluir asma
*b) Teste de broncoprovocação com metacolina
c) Iniciar corticoide oral por 30 dias
d) TC de tórax
e) Biópsia brônquica
> A broncoprovocação demonstra hiper-responsividade brônquica.'''))

T.append(dict(
t='Doenças pulmonares intersticiais', m=P, d='Fibrose pulmonar idiopática, pneumonites por hipersensibilidade, intersticiais das colagenoses, sarcoidose e antifibróticos.',
cobre=[(P, 'Doenças intersticiais')],
fig=('quadro', 'Intersticiais: pistas', [
  ('Fibrose pulmonar idiopática', 'lilac', ['Homem > 60 anos, tabagista', 'Estertores em "velcro", baqueteamento', 'TC: padrão PIU (faveolamento basal e periférico)', 'Antifibróticos: nintedanibe, pirfenidona']),
  ('Pneumonite por hipersensibilidade', 'sun', ['Exposição: aves, mofo, feno', 'Vidro fosco, mosaico, lobos superiores/médios', 'Afastar o antígeno; corticoide']),
  ('Sarcoidose', 'sky', ['Adulto jovem', 'Adenopatia hilar bilateral', 'Granuloma não caseoso', 'Eritema nodoso, uveíte, hipercalcemia'])], 'ATS/ERS/JRS/ALAT 2022 (FPI e fibrose pulmonar progressiva); SBPT'),
corpo='''## Quadro geral
- **Dispneia progressiva** aos esforços, **tosse seca**, **estertores finos tipo "velcro"** nas bases, baqueteamento digital.
- **Espirometria:** restritiva; **DLCO reduzida**; dessaturação ao exercício (teste de caminhada de 6 min).
- **TC de alta resolução:** exame principal.
- **Investigar causas:** exposições (ocupacionais, aves, mofo), **drogas** (amiodarona, metotrexato, nitrofurantoína, bleomicina), **colagenoses** (FAN, FR, anti-CCP, anti-Scl-70, anticorpos de miosite).

{FIG}

## Fibrose pulmonar idiopática (FPI)
- **Homem idoso, ex-tabagista**; diagnóstico de exclusão.
- **TC: padrão de pneumonia intersticial usual (PIU):** reticulação **subpleural e basal**, **faveolamento**, bronquiectasias de tração, pouco vidro fosco.
- **Prognóstico ruim** (sobrevida mediana de 3 a 5 anos sem tratamento).
- **Tratamento:** **antifibróticos — nintedanibe ou pirfenidona** (reduzem o declínio da CVF); oxigênio, reabilitação, vacinação, **transplante** em selecionados.
- **Corticoide e imunossupressores não são indicados** na FPI (PANTHER-IPF mostrou dano com prednisona + azatioprina + N-acetilcisteína).
- **Exacerbação aguda:** alta mortalidade.

## Fibrose pulmonar progressiva (não FPI)
- Outras intersticiais fibrosantes que progridem apesar do tratamento: **nintedanibe** tem benefício (INBUILD).

## Pneumonite por hipersensibilidade
- **Exposição a antígenos orgânicos:** aves (pulmão do criador de pássaros), mofo, feno (pulmão do fazendeiro).
- **TC:** vidro fosco, nódulos centrolobulares, **padrão em mosaico/aprisionamento aéreo**, predomínio em campos superiores e médios.
- **Lavado broncoalveolar:** linfocitose.
- **Tratamento:** **afastar o antígeno**; corticoide/imunossupressor nas formas fibróticas.

## Sarcoidose
- **Granulomas não caseosos** multissistêmicos; adulto jovem.
- **Radiografia (estágios de Scadding):** 0 normal; I adenopatia hilar bilateral; II adenopatia + parênquima; III só parênquima; IV fibrose.
- **Síndrome de Löfgren:** eritema nodoso + adenopatia hilar bilateral + febre + artrite de tornozelos (bom prognóstico).
- **Outros órgãos:** olhos (uveíte), pele, coração (bloqueios, arritmias), **hipercalcemia** (calcitriol produzido pelos granulomas).
- **Tratamento:** muitos casos regridem; **corticoide** se sintomática ou com disfunção orgânica.

## ⚠️ Pegadinhas
- **FPI não se trata com corticoide.**
- **Amiodarona** é causa clássica de intersticial por droga.
- **Sarcoidose:** diagnóstico diferencial com **tuberculose** (granuloma caseoso) e linfoma.

## 🎯 Como cai na prova
Homem de 68 anos, ex-tabagista, com dispneia progressiva, estertores em velcro e TC com faveolamento basal subpleural. Diagnóstico: **FPI**; tratamento: **nintedanibe ou pirfenidona**.

## 📚 Referências
- Raghu G et al. Idiopathic Pulmonary Fibrosis (an Update) and Progressive Pulmonary Fibrosis in Adults: An Official ATS/ERS/JRS/ALAT Clinical Practice Guideline. Am J Respir Crit Care Med, 2022.
- Flaherty KR et al. Nintedanib in Progressive Fibrosing Interstitial Lung Diseases (INBUILD). N Engl J Med, 2019.
- Baldi BG et al. Diretrizes de Doenças Pulmonares Intersticiais da SBPT. J Bras Pneumol, 2012 (conferir atualizações).''',
flash=[('Estertores típicos da intersticial', 'Finos, tipo velcro, nas bases'), ('Padrão tomográfico da FPI', 'PIU: reticulação subpleural basal e faveolamento'), ('Tratamento da FPI', 'Antifibróticos: nintedanibe ou pirfenidona'),
 ('Corticoide na FPI?', 'Não'), ('Pneumonite por hipersensibilidade: conduta principal', 'Afastar o antígeno'), ('Padrão em mosaico na TC', 'Pneumonite por hipersensibilidade (aprisionamento aéreo)'),
 ('Granuloma da sarcoidose', 'Não caseoso'), ('Síndrome de Löfgren', 'Eritema nodoso, adenopatia hilar, febre, artrite'), ('Sarcoidose estágio I', 'Adenopatia hilar bilateral isolada'), ('Droga cardíaca que causa intersticial', 'Amiodarona'),
 ('Função pulmonar na intersticial', 'Restritiva com DLCO reduzida')],
quest='''1. Homem de 70 anos, ex-tabagista, com dispneia progressiva há 2 anos, estertores em velcro e baqueteamento. TC: faveolamento subpleural basal com bronquiectasias de tração, sem exposições nem colagenose. Qual é o tratamento?
a) Prednisona em dose alta
b) Prednisona + azatioprina
*c) Antifibrótico (nintedanibe ou pirfenidona)
d) Antibiótico prolongado
e) Broncodilatador isolado
> Fibrose pulmonar idiopática: antifibróticos.

2. Criador de pombos com dispneia, tosse e TC com vidro fosco, nódulos centrolobulares e mosaico. Qual é a principal medida?
*a) Afastar a exposição aos pássaros
b) Antifibrótico isolado
c) Antibiótico
d) Pleurodese
e) Nada, a doença é autolimitada
> Pneumonite por hipersensibilidade: a base é afastar o antígeno.

3. Mulher de 28 anos com eritema nodoso, artrite de tornozelos, febre e adenopatia hilar bilateral. Qual é a hipótese?
a) Tuberculose miliar
*b) Sarcoidose (síndrome de Löfgren)
c) Linfoma de Hodgkin obrigatoriamente
d) Lúpus
e) Pneumonite por hipersensibilidade
> A síndrome de Löfgren é forma aguda da sarcoidose, de bom prognóstico.'''))

T.append(dict(
t='Apneia obstrutiva do sono', m=P, d='Quadro, escalas de triagem (STOP-Bang, Epworth), polissonografia, IAH e tratamento com CPAP.',
cobre=[(P, 'Apneia do sono')],
fig=('fluxo', 'Apneia obstrutiva do sono', [
  ('Ronco, pausas testemunhadas, sonolência diurna, HAS resistente, obesidade, pescoço largo', 'sky'),
  ('Triagem: STOP-Bang (≥ 3 = risco) · sonolência: Epworth (> 10)', 'white'),
  ('Polissonografia (ou poligrafia domiciliar): IAH ≥ 5 com sintomas ou ≥ 15', 'sun'),
  [('Leve (IAH 5 a 14):\nmedidas gerais, aparelho\nintraoral, posicional', 'mint'), ('Moderada/grave (≥ 15 / ≥ 30):\nCPAP', 'lilac')]], 'AASM; Diretriz Brasileira de Apneia do Sono (ABS/SBPT)'),
corpo='''## Definição
- **Episódios repetidos de obstrução das vias aéreas superiores** durante o sono, com dessaturação e microdespertares.
- **Índice de apneia-hipopneia (IAH):** eventos por hora de sono.
  - **Leve:** 5 a 14; **moderada:** 15 a 29; **grave:** ≥ 30.
- **Diagnóstico:** IAH ≥ 5 com sintomas ou comorbidades, ou IAH ≥ 15 independentemente de sintomas.

{FIG}

## Quadro e fatores de risco
- **Sintomas:** ronco alto, **pausas respiratórias testemunhadas**, engasgos noturnos, **sonolência diurna excessiva**, cefaleia matinal, noctúria, déficit de atenção.
- **Fatores de risco:** **obesidade**, circunferência cervical aumentada, sexo masculino, idade, retrognatia, hipertrofia de amígdalas (crianças), álcool e sedativos.
- **Associações:** **HAS resistente**, FA, IC, AVC, diabetes, acidentes de trânsito.

## Triagem
- **STOP-Bang:** **S**noring (ronco), **T**iredness (cansaço), **O**bserved apnea, **P**ressure (HAS), **B**MI > 35, **A**ge > 50, **N**eck > 40 cm, **G**ender masculino. ≥ 3 = risco aumentado.
- **Escala de Epworth:** sonolência diurna (> 10 = sonolência excessiva).

## Tratamento
- **Medidas gerais:** **perda de peso**, evitar álcool e sedativos à noite, terapia posicional (se posicional), higiene do sono.
- **CPAP:** tratamento de escolha na **moderada e grave** e na leve sintomática; melhora sonolência, qualidade de vida e PA.
- **Aparelho intraoral (avanço mandibular):** leve/moderada ou intolerância ao CPAP.
- **Cirurgia:** amigdalectomia em crianças (causa principal); cirurgias de via aérea ou bariátrica em adultos selecionados; estimulação do hipoglosso.
- **Tirzepatida:** aprovada (EUA) para apneia moderada/grave com obesidade (SURMOUNT-OSA). Confira aprovação local.

## ⚠️ Pegadinhas
- **Benzodiazepínico** piora a apneia.
- **HAS resistente:** sempre pense em apneia do sono.
- **Motorista profissional sonolento:** risco de acidente; orientar e tratar.
- **Criança com ronco e apneia:** hipertrofia adenoamigdaliana → avaliação para **adenoamigdalectomia**.

## 🎯 Como cai na prova
Homem obeso, hipertenso resistente, ronco e sonolência diurna; polissonografia com IAH de 38. Tratamento: **CPAP** + perda de peso.

## 📚 Referências
- Kapur VK et al. Clinical Practice Guideline for Diagnostic Testing for Adult Obstructive Sleep Apnea. J Clin Sleep Med, 2017; Patil SP et al. Treatment of Adult OSA With PAP: AASM Guideline. J Clin Sleep Med, 2019.
- Associação Brasileira do Sono. Diretrizes para o diagnóstico e tratamento da apneia obstrutiva do sono (conferir versão vigente).
- Malhotra A et al. Tirzepatide for the Treatment of Obstructive Sleep Apnea and Obesity (SURMOUNT-OSA). N Engl J Med, 2024.''',
flash=[('IAH na apneia grave', '≥ 30'), ('IAH na apneia moderada', '15 a 29'), ('Exame diagnóstico', 'Polissonografia (ou poligrafia domiciliar)'),
 ('Escala de sonolência', 'Epworth (> 10)'), ('Triagem STOP-Bang positiva', '≥ 3 pontos'), ('Tratamento da apneia moderada/grave', 'CPAP'),
 ('Alternativa ao CPAP na leve/moderada', 'Aparelho intraoral de avanço mandibular'), ('Causa principal em crianças', 'Hipertrofia adenoamigdaliana'), ('Associação cardiovascular clássica', 'HAS resistente'), ('Droga que piora a apneia', 'Benzodiazepínico')],
quest='''1. Homem de 52 anos, IMC 36, hipertenso com 3 drogas, ronco alto e sonolência ao dirigir. Qual é o próximo passo?
*a) Polissonografia
b) Aumentar para 4 anti-hipertensivos sem investigar
c) Prescrever benzodiazepínico para dormir
d) Espirometria
e) TC de seios da face
> Suspeita de apneia obstrutiva como causa de HAS resistente.

2. Polissonografia com IAH de 42 eventos/hora. Qual é o tratamento de escolha?
a) Somente orientação postural
*b) CPAP associado à perda de peso
c) Oxigênio noturno isolado
d) Benzodiazepínico
e) Uvulopalatofaringoplastia como primeira linha
> Apneia grave: CPAP.

3. Criança de 5 anos com ronco, pausas respiratórias e amígdalas grau 4. Qual é a conduta mais provável?
a) CPAP como primeira linha
*b) Avaliação para adenoamigdalectomia
c) Corticoide oral prolongado
d) Observar até a adolescência
e) Traqueostomia
> Na criança, a hipertrofia adenoamigdaliana é a principal causa.'''))

T.append(dict(
t='Doença do refluxo gastroesofágico', m=G, d='Sintomas típicos e atípicos, sinais de alarme, quando fazer endoscopia, tratamento com IBP, esôfago de Barrett.',
cobre=[(G, 'Doença do refluxo gastroesofágico')],
fig=('fluxo', 'DRGE: conduta', [
  ('Pirose e regurgitação típicas, sem sinais de alarme', 'sky'),
  ('Teste terapêutico: IBP dose plena por 8 semanas + medidas comportamentais', 'mint'),
  ('Endoscopia se: alarme (disfagia, odinofagia, perda de peso, anemia, sangramento,\nvômitos), idade > 40 a 45 anos com sintomas novos, refratário', 'sun'),
  [('Esofagite/Barrett:\nIBP contínuo, vigilância\nendoscópica', 'lilac'), ('Refratário com endoscopia normal:\npHmetria/impedanciometria', 'pink')]], 'Consenso Brasileiro de DRGE; ACG 2022; Lyon 2.0 (2023)'),
corpo='''## Quadro
- **Típicos:** **pirose** (queimação retroesternal) e **regurgitação**.
- **Atípicos/extraesofágicos:** tosse crônica, rouquidão, asma de difícil controle, dor torácica não cardíaca, erosão dentária.
- **Fatores:** obesidade, hérnia de hiato, gestação, tabagismo, álcool, refeições volumosas e noturnas.

{FIG}

## Sinais de alarme (indicam endoscopia)
- **Disfagia, odinofagia**, **perda de peso**, **anemia**, **hematêmese/melena**, vômitos persistentes, massa, história familiar de câncer gastrointestinal alto, início após 40 a 45 anos (no Brasil, considerar também a alta prevalência de câncer gástrico).

## Diagnóstico
- **Clínico** nos casos típicos, com resposta ao IBP.
- **Endoscopia:** esofagite erosiva (classificação de **Los Angeles** A a D), Barrett, estenose; **normal em grande parte** (doença não erosiva).
- **pHmetria/impedanciometria de 24 h:** casos refratários, atípicos, antes de cirurgia; tempo de exposição ácida > 6% confirma (Lyon 2.0).
- **Manometria:** antes de cirurgia (excluir distúrbio motor como acalasia).

## Tratamento
- **Medidas comportamentais:** perder peso, elevar a cabeceira, evitar deitar 2 a 3 h após refeições, reduzir gatilhos individuais, cessar tabagismo.
- **IBP** (omeprazol 20 a 40 mg, pantoprazol 40 mg, esomeprazol) **30 min antes do café da manhã** por 8 semanas.
  - Refratário: dose dobrada (antes do café e do jantar).
  - **Manutenção:** menor dose eficaz ou sob demanda (não erosiva); contínua em esofagite grave (LA C/D) e Barrett.
- **Vonoprazana** (bloqueador ácido competitivo do potássio): alternativa em esofagite erosiva.
- **Cirurgia (fundoplicatura de Nissen laparoscópica):** refratários com refluxo comprovado, regurgitação volumosa, intolerância ou desejo de não usar IBP por longo prazo.

## Esôfago de Barrett
- **Metaplasia intestinal** (epitélio colunar) no esôfago distal; **lesão pré-maligna para adenocarcinoma**.
- **Conduta:** IBP contínuo e **vigilância endoscópica** (intervalo conforme extensão e displasia); **displasia** → **ablação por radiofrequência** ou ressecção endoscópica.

## ⚠️ Pegadinhas
- **IBP deve ser tomado em jejum, 30 a 60 min antes da refeição.**
- **Uso prolongado de IBP:** risco associado a hipomagnesemia, deficiência de B12, fraturas, infecção por C. difficile — use a menor dose necessária.
- **Disfagia em refluxo crônico:** pense em **estenose péptica** ou **adenocarcinoma**.

## 🎯 Como cai na prova
Homem de 30 anos com pirose 3 vezes por semana, sem alarme. Conduta: **IBP por 8 semanas** + medidas comportamentais, sem endoscopia inicial.

## 📚 Referências
- Moraes-Filho JPP et al. Brazilian Consensus on Gastroesophageal Reflux Disease. Arq Gastroenterol, 2010 (e atualizações).
- Katz PO et al. ACG Clinical Guideline for the Diagnosis and Management of GERD. Am J Gastroenterol, 2022.
- Gyawali CP et al. Updates to the modern diagnosis of GERD: Lyon consensus 2.0. Gut, 2024.''',
flash=[('Sintomas típicos da DRGE', 'Pirose e regurgitação'), ('Sinais de alarme na DRGE', 'Disfagia, odinofagia, perda de peso, anemia, sangramento, vômitos'), ('Tratamento inicial sem alarme', 'IBP dose plena por 8 semanas'),
 ('Quando tomar o IBP', '30 a 60 min antes do café da manhã'), ('Classificação da esofagite', 'Los Angeles (A a D)'), ('Exame para DRGE refratária com EDA normal', 'pHmetria/impedanciometria 24 h'),
 ('Exame antes da fundoplicatura', 'Manometria esofágica'), ('Esôfago de Barrett', 'Metaplasia intestinal; risco de adenocarcinoma'), ('Barrett com displasia', 'Ablação por radiofrequência ou ressecção endoscópica'), ('Cirurgia antirrefluxo', 'Fundoplicatura de Nissen'),
 ('Efeitos do IBP prolongado', 'Hipomagnesemia, deficiência de B12, fraturas, C. difficile')],
quest='''1. Homem de 28 anos com pirose e regurgitação há 3 meses, sem disfagia, perda de peso ou sangramento. Qual é a conduta inicial?
*a) IBP por 8 semanas e medidas comportamentais
b) Endoscopia imediata
c) pHmetria de 24 h
d) Fundoplicatura
e) Manometria
> Sem sinais de alarme, faz-se teste terapêutico com IBP.

2. Paciente com DRGE há 15 anos passa a apresentar disfagia progressiva para sólidos e emagrecimento. Qual é a conduta?
a) Dobrar o IBP
*b) Endoscopia digestiva alta
c) pHmetria
d) Antiespasmódico
e) Observação
> Sinais de alarme: investigar estenose e adenocarcinoma.

3. Endoscopia mostra esôfago de Barrett sem displasia. Qual é a conduta?
a) Esofagectomia
*b) IBP contínuo e vigilância endoscópica periódica
c) Ablação imediata obrigatória
d) Alta sem seguimento
e) Quimioterapia
> Barrett sem displasia: IBP e vigilância.'''))

T.append(dict(
t='Doença ulcerosa péptica e Helicobacter pylori', m=G, d='Causas (H. pylori e AINE), diagnóstico, esquemas de erradicação (Consenso Brasileiro), controle de cura e complicações.',
cobre=[(G, 'Doença ulcerosa péptica e H. pylori')],
fig=('quadro', 'H. pylori: quem tratar e como', [
  ('Indicações de pesquisa/tratamento', 'sky', ['Úlcera péptica (ativa ou prévia)', 'Linfoma MALT, câncer gástrico precoce ressecado', 'Dispepsia', 'Uso crônico de AINE/AAS', 'Familiar de 1º grau com câncer gástrico']),
  ('1ª linha (exemplo)', 'mint', ['IBP + amoxicilina + claritromicina por 14 dias', 'Ou esquema quádruplo com bismuto', 'Conferir esquemas no consenso vigente']),
  ('Controle de cura', 'sun', ['Teste respiratório com ureia ou antígeno fecal', '≥ 4 semanas após antibiótico', '≥ 2 semanas sem IBP'])], 'IV/V Consenso Brasileiro sobre H. pylori (FBG); Maastricht VI/Florence 2022'),
corpo='''## Causas
- **Helicobacter pylori** e **AINE/AAS** respondem pela maioria das úlceras.
- **Outras:** síndrome de Zollinger-Ellison (gastrinoma — úlceras múltiplas, atípicas, refratárias, com diarreia), estresse (UTI), tabagismo (piora a cicatrização).
- **Úlcera gástrica:** **biopsiar** (risco de câncer) e **reavaliar endoscopicamente** a cicatrização.

{FIG}

## Quadro
- **Dispepsia:** dor/queimação epigástrica.
- **Duodenal:** dor que **melhora com alimentação** e reaparece 2 a 3 h depois; acorda à noite.
- **Gástrica:** dor que **piora com alimentação**.
- **Complicações:** **hemorragia** (a mais comum), **perfuração** (pneumoperitônio — cirurgia), **obstrução pilórica** (vômitos, alcalose hipoclorêmica).

## Diagnóstico de H. pylori
- **Invasivos (endoscopia):** teste rápido da urease, histologia, cultura (antibiograma).
- **Não invasivos:** **teste respiratório com ureia marcada** (padrão não invasivo), **antígeno fecal** monoclonal; sorologia não serve para controle de cura.
- **Falsos-negativos:** uso de **IBP (suspender 2 semanas)**, antibiótico ou bismuto (suspender 4 semanas), sangramento ativo.

## Tratamento
- **IBP** (cicatrização): 4 semanas na duodenal; 8 semanas na gástrica.
- **Erradicação do H. pylori** — exemplos (confira o consenso vigente, pois a resistência à claritromicina cresce):
  - **terapia tripla:** IBP + **amoxicilina 1 g** + **claritromicina 500 mg**, 2×/dia por **14 dias**;
  - **quádrupla com bismuto:** IBP + bismuto + tetraciclina + metronidazol por 10 a 14 dias;
  - alergia à penicilina: esquemas com bismuto ou quinolona conforme consenso;
  - **resgate:** levofloxacino + amoxicilina + IBP, ou quádrupla com bismuto.
- **Controle de erradicação obrigatório**, ≥ 4 semanas após o tratamento.
- **Usuários de AINE:** suspender se possível; se necessário, IBP profilático ou AINE COX-2 seletivo.

## ⚠️ Pegadinhas
- **Sorologia positiva não indica infecção atual.**
- **Úlcera gástrica = biópsia** e controle endoscópico.
- **Pneumoperitônio na radiografia** em paciente com dor súbita intensa = úlcera perfurada → cirurgia.

## 🎯 Como cai na prova
Úlcera duodenal com teste da urease positivo. Tratamento: **IBP + amoxicilina + claritromicina por 14 dias** (ou esquema do consenso) e **controle de cura** com teste respiratório após 4 semanas.

## 📚 Referências
- Coelho LGV et al. IVth Brazilian Consensus Conference on Helicobacter pylori infection. Arq Gastroenterol, 2018 (conferir o V Consenso).
- Malfertheiner P et al. Management of Helicobacter pylori infection: the Maastricht VI/Florence consensus report. Gut, 2022.
- Chey WD et al. ACG Clinical Guideline: Treatment of Helicobacter pylori Infection. Am J Gastroenterol, 2024.''',
flash=[('Principais causas de úlcera péptica', 'H. pylori e AINE'), ('Dor que melhora com alimentação', 'Úlcera duodenal'), ('Complicação mais comum da úlcera', 'Hemorragia'),
 ('Úlcera gástrica: cuidado obrigatório', 'Biópsia e controle endoscópico'), ('Teste não invasivo padrão para H. pylori', 'Teste respiratório com ureia'), ('Suspender IBP antes do teste de H. pylori', '2 semanas'),
 ('Terapia tripla clássica', 'IBP + amoxicilina + claritromicina por 14 dias'), ('Controle de erradicação', '≥ 4 semanas após tratamento (respiratório ou antígeno fecal)'), ('Úlceras múltiplas refratárias com diarreia', 'Síndrome de Zollinger-Ellison'), ('Sorologia para controle de cura?', 'Não serve'),
 ('Linfoma associado ao H. pylori', 'Linfoma MALT')],
quest='''1. Paciente com úlcera duodenal e teste da urease positivo. Qual é o tratamento e o seguimento?
*a) Esquema de erradicação (ex.: IBP + amoxicilina + claritromicina por 14 dias) e controle de cura após 4 semanas
b) IBP isolado por 8 semanas
c) Antiácido sob demanda
d) Cirurgia eletiva
e) Sorologia de controle em 1 mês
> Erradicar o H. pylori reduz recorrência; controle com teste respiratório ou antígeno fecal.

2. Qual exame é adequado para confirmar a erradicação do H. pylori?
a) Sorologia IgG
*b) Teste respiratório com ureia marcada
c) Hemograma
d) Radiografia contrastada
e) Gastrina sérica
> A sorologia permanece positiva por muito tempo.

3. Paciente com dor epigástrica súbita e intensa, abdome em tábua e ar livre sob as cúpulas diafragmáticas. Qual é a conduta?
a) IBP e observação
b) Endoscopia imediata
*c) Cirurgia de urgência (úlcera perfurada)
d) Erradicação de H. pylori ambulatorial
e) Colonoscopia
> Pneumoperitônio com peritonite indica perfuração.'''))

T.append(dict(
t='Doenças inflamatórias intestinais', m=G, d='Doença de Crohn × retocolite ulcerativa: diferenças, manifestações extraintestinais, avaliação de atividade e tratamento.',
cobre=[(G, 'Doenças inflamatórias intestinais')],
fig=('quadro', 'Crohn × retocolite ulcerativa', [
  ('Doença de Crohn', 'sky', ['Boca ao ânus (íleo terminal é o mais comum)', 'Transmural, salteada, granulomas', 'Fístulas, estenoses, doença perianal', 'Tabagismo piora']),
  ('Retocolite ulcerativa', 'pink', ['Só cólon, contínua a partir do reto', 'Mucosa/submucosa', 'Diarreia com sangue, tenesmo', 'Tabagismo "protege"; colectomia cura']),
  ('Em comum', 'sun', ['Artrite, uveíte, eritema nodoso, pioderma', 'Colangite esclerosante (mais na RCU)', 'Risco de câncer colorretal (colite extensa)'])], 'ECCO 2022-2024; ACG 2025; GEDIIB'),
corpo='''## Quadro
- **Adulto jovem** (pico 15 a 35 anos), com segundo pico após 60.
- **Crohn:** dor abdominal (FID), diarreia, **perda de peso**, febre, **massa**, **fístulas** e **abscessos perianais**, estenoses com suboclusão, **aftas orais**; deficiência de B12 (íleo).
- **RCU:** **diarreia com sangue e muco**, **tenesmo**, urgência evacuatória; extensão: proctite, colite esquerda, pancolite.

{FIG}

## Diagnóstico
- **Colonoscopia com biópsias** (íleo e cólon) é central.
- **Crohn:** lesões salteadas, úlceras aftoides/serpiginosas, aspecto em "**pedra de calçamento**", **granulomas não caseosos**.
- **RCU:** inflamação contínua a partir do reto, friabilidade, perda do padrão vascular.
- **Calprotectina fecal:** marcador de inflamação (diferencia de SII e monitora atividade).
- **Enterorressonância/enterotomografia:** intestino delgado, fístulas, estenoses.
- **Excluir infecção** (C. difficile, parasitas, tuberculose intestinal, CMV) antes de imunossuprimir.

## Manifestações extraintestinais
- **Articulares** (as mais comuns), **eritema nodoso** e **pioderma gangrenoso**, **uveíte/episclerite**, **colangite esclerosante primária** (associada sobretudo à RCU), litíase renal (oxalato, Crohn), litíase biliar (Crohn ileal), tromboembolismo.

## Tratamento (linhas gerais)
- **RCU leve a moderada:** **mesalazina (5-ASA)** oral e/ou retal.
- **Crohn:** 5-ASA tem pouca eficácia; **budesonida** na doença ileocecal leve.
- **Surto moderado/grave:** **corticoide** (não é manutenção).
- **Manutenção/doença moderada a grave:** tiopurinas (azatioprina), metotrexato (Crohn), **biológicos** (anti-TNF: infliximabe, adalimumabe; vedolizumabe; ustequinumabe; risanquizumabe), **pequenas moléculas** (tofacitinibe, upadacitinibe).
- **Colite grave aguda:** internação, **corticoide IV**, profilaxia de TEV; sem resposta em 3 a 5 dias → infliximabe/ciclosporina ou **colectomia**.
- **Megacólon tóxico:** dilatação colônica com toxicidade sistêmica → cirurgia se não melhorar.
- **Crohn fistulizante perianal:** drenagem de abscesso + antibiótico + anti-TNF.
- **Antes de biológico:** rastrear **tuberculose latente**, hepatite B e atualizar vacinas.

## ⚠️ Pegadinhas
- **Cirurgia cura a RCU** (proctocolectomia), mas **não cura Crohn** (recorre).
- **Tabagismo piora Crohn** e "protege" na RCU (não recomendar fumar).
- **Vigilância colonoscópica** para câncer a partir de 8 anos de colite extensa (anual se colangite esclerosante).

## 🎯 Como cai na prova
Jovem com diarreia crônica, dor na FID, perda de peso e fístula perianal; colonoscopia com lesões salteadas e granulomas. Diagnóstico: **doença de Crohn**.

## 📚 Referências
- Gordon H et al. ECCO Guidelines on Therapeutics in Crohn's Disease, 2024; Raine T et al. ECCO Guidelines on Therapeutics in Ulcerative Colitis, 2022.
- Rubin DT et al. ACG Clinical Guideline Update: Ulcerative Colitis in Adults, 2025 (conferir).
- Brasil. Ministério da Saúde. PCDT Doença de Crohn e PCDT Retocolite Ulcerativa (versões vigentes).''',
flash=[('Local mais comum da doença de Crohn', 'Íleo terminal'), ('Padrão de lesão na RCU', 'Contínua a partir do reto, só cólon'), ('Crohn: profundidade', 'Transmural'),
 ('Granuloma não caseoso', 'Doença de Crohn'), ('Fístulas e doença perianal', 'Crohn'), ('Sintoma típico da RCU', 'Diarreia com sangue, tenesmo'),
 ('Colangite esclerosante primária associada a', 'Retocolite ulcerativa'), ('Marcador fecal de inflamação', 'Calprotectina'), ('1ª linha na RCU leve/moderada', 'Mesalazina (5-ASA)'), ('Corticoide é manutenção?', 'Não'),
 ('Rastrear antes de anti-TNF', 'Tuberculose latente e hepatite B'), ('Tabagismo na DII', 'Piora Crohn; "protege" RCU')],
quest='''1. Jovem de 22 anos com dor na fossa ilíaca direita, diarreia, perda de peso e fístula perianal. Colonoscopia: úlceras salteadas no íleo e cólon com granulomas não caseosos. Qual é o diagnóstico?
*a) Doença de Crohn
b) Retocolite ulcerativa
c) Síndrome do intestino irritável
d) Tuberculose intestinal obrigatoriamente
e) Colite isquêmica
> Lesões salteadas, transmurais, fístulas e granulomas: Crohn.

2. Paciente com retocolite ulcerativa e 10 evacuações com sangue por dia, febre, taquicardia e Hb 9. Qual é a conduta inicial?
a) Mesalazina oral ambulatorial
*b) Internação, corticoide IV, excluir infecção e profilaxia de TEV
c) Loperamida
d) Colectomia eletiva em 6 meses
e) Antibiótico isolado
> Colite grave aguda: internar e tratar com corticoide IV.

3. Antes de iniciar infliximabe, é obrigatório:
a) Colonoscopia
*b) Rastrear tuberculose latente e hepatite B
c) Biópsia hepática
d) Teste ergométrico
e) Dosar vitamina D
> Anti-TNF reativa tuberculose latente e hepatite B.'''))

T.append(dict(
t='Diarreia aguda e crônica no adulto', m=G, d='Classificação, sinais de alarme, quando investigar e tratar com antibiótico, C. difficile e abordagem da diarreia crônica.',
cobre=[(G, 'Diarreia aguda e crônica')],
fig=('quadro', 'Diarreia no adulto', [
  ('Aguda (< 14 dias)', 'sky', ['Maioria viral e autolimitada', 'Hidratação oral', 'Investigar se: disenteria, febre alta, desidratação, imunossupressão, > 7 dias, idoso']),
  ('C. difficile', 'red', ['Após antibiótico/internação', 'Toxina/PCR nas fezes', 'Fidaxomicina ou vancomicina oral']),
  ('Crônica (> 4 semanas)', 'sun', ['Aquosa: SII, microscópica, secretora', 'Inflamatória: DII, infecções', 'Disabsortiva: celíaca, insuficiência pancreática'])], 'ACG 2016 (aguda); IDSA 2017; BSG 2018 (crônica)'),
corpo='''## Diarreia aguda
- **Definição:** ≥ 3 evacuações amolecidas em 24 h por **< 14 dias**.
- **Causas:** vírus (norovírus), bactérias (E. coli, Salmonella, Shigella, Campylobacter), toxinas pré-formadas (S. aureus, B. cereus — início em poucas horas), parasitas (Giardia).
- **Maioria autolimitada:** **hidratação oral** é a base (solução de reidratação oral).

{FIG}

## Quando investigar (coprocultura, pesquisa de toxinas, parasitológico)
- **Disenteria** (sangue/muco), **febre alta**, **desidratação grave**, sintomas > 7 dias, **imunossupressão**, idosos, surtos, internação recente ou uso de antibiótico (C. difficile).

## Tratamento
- **Hidratação** e dieta conforme tolerância.
- **Loperamida:** alívio sintomático em diarreia **sem febre e sem sangue**; **evitar na disenteria**.
- **Antibiótico empírico** só em casos selecionados: disenteria com febre/toxemia, diarreia do viajante moderada/grave, imunossupressão — **azitromicina** (preferida por resistência às quinolonas) ou ciprofloxacino conforme o local.
- **Evitar antibiótico na E. coli produtora de Shiga-toxina (O157:H7):** aumenta o risco de **síndrome hemolítico-urêmica**.

## Clostridioides difficile
- **Fatores de risco:** **antibióticos** (clindamicina, cefalosporinas, quinolonas), internação, idade, IBP.
- **Diagnóstico:** teste de toxina/PCR em fezes diarreicas.
- **Tratamento (IDSA 2021):** **fidaxomicina** (preferida) ou **vancomicina oral** por 10 dias; metronidazol só se os outros não estiverem disponíveis em casos leves.
- **Fulminante:** vancomicina oral em dose alta + metronidazol IV; cirurgia se megacólon/perfuração.
- **Recorrência múltipla:** **transplante de microbiota fecal**.
- **Suspender o antibiótico indutor** se possível; higiene das mãos com **água e sabão** (álcool não elimina esporos).

## Diarreia crônica (> 4 semanas)
- **Aquosa:**
  - **osmótica** (para com jejum): lactose, laxativos osmóticos, sorbitol;
  - **secretora** (persiste em jejum): tumores neuroendócrinos, colite microscópica, ácidos biliares;
  - **funcional:** síndrome do intestino irritável.
- **Inflamatória:** DII, colite infecciosa crônica, colite isquêmica, neoplasia.
- **Disabsortiva/esteatorreia:** **doença celíaca**, **insuficiência pancreática** (pancreatite crônica, fibrose cística), supercrescimento bacteriano, Giardia.
- **Exames iniciais:** hemograma, PCR, função tireoidiana, **sorologia para celíaca (anti-transglutaminase IgA + IgA total)**, **calprotectina fecal**, parasitológico/Giardia, elastase fecal se suspeita pancreática; **colonoscopia com biópsias** (colite microscópica só se diagnostica por biópsia).

## ⚠️ Pegadinhas
- **Loperamida na disenteria** é erro.
- **Diarreia que persiste em jejum** sugere secretora.
- **Sinais de alarme na diarreia crônica:** sangue, perda de peso, início após 50 anos, anemia, sintomas noturnos → colonoscopia.

## 🎯 Como cai na prova
Idoso internado em uso de ceftriaxona há 6 dias com diarreia aquosa e leucocitose. Conduta: **pesquisa de toxina de C. difficile** e **vancomicina oral ou fidaxomicina**; suspender o antibiótico se possível.

## 📚 Referências
- Riddle MS et al. ACG Clinical Guideline: Diagnosis, Treatment, and Prevention of Acute Diarrheal Infections in Adults. Am J Gastroenterol, 2016.
- Johnson S et al. 2021 Focused Update Guidelines on Management of Clostridioides difficile Infection in Adults (IDSA/SHEA). Clin Infect Dis, 2021.
- Arasaradnam RP et al. Guidelines for the investigation of chronic diarrhoea in adults: BSG, 3rd edition. Gut, 2018.''',
flash=[('Diarreia aguda no adulto', '< 14 dias'), ('Diarreia crônica', '> 4 semanas'), ('Base do tratamento da diarreia aguda', 'Hidratação oral'),
 ('Loperamida é contraindicada quando', 'Disenteria (sangue) ou febre alta'), ('Antibiótico preferido na disenteria do adulto', 'Azitromicina'), ('Antibiótico piora qual infecção', 'E. coli produtora de Shiga-toxina (risco de SHU)'),
 ('Tratamento de C. difficile', 'Fidaxomicina ou vancomicina oral'), ('Higiene das mãos no C. difficile', 'Água e sabão (álcool não mata esporos)'), ('Diarreia que persiste em jejum', 'Secretora'), ('Colite microscópica: diagnóstico', 'Biópsia na colonoscopia'),
 ('C. difficile com recorrências múltiplas', 'Transplante de microbiota fecal')],
quest='''1. Paciente internado, em uso de cefalosporina, desenvolve diarreia aquosa com leucocitose. Pesquisa de toxina de C. difficile positiva. Qual é o tratamento?
a) Metronidazol como primeira escolha obrigatória
*b) Fidaxomicina ou vancomicina oral
c) Vancomicina IV
d) Loperamida
e) Ciprofloxacino
> Diretriz IDSA/SHEA 2021.

2. Adulto com diarreia com sangue, febre de 39 °C e cólicas há 2 dias. Qual medicamento deve ser evitado?
a) Solução de reidratação oral
*b) Loperamida
c) Azitromicina
d) Paracetamol
e) Ondansetrona em dose única
> Antiperistálticos podem piorar a disenteria invasiva.

3. Mulher de 35 anos com diarreia crônica, distensão, anemia ferropriva e perda de peso. Qual exame de triagem é fundamental?
a) Sorologia para H. pylori
*b) Anti-transglutaminase IgA com dosagem de IgA total
c) CEA
d) Cortisol
e) Amilase
> Doença celíaca é causa frequente de diarreia crônica com anemia ferropriva.'''))

T.append(dict(
t='Síndrome do intestino irritável', m=G, d='Critérios de Roma IV, subtipos, sinais de alarme, investigação mínima e tratamento.',
cobre=[(G, 'Síndrome do intestino irritável')],
fig=('fluxo', 'SII: abordagem', [
  ('Dor abdominal recorrente ≥ 1 dia/semana nos últimos 3 meses (início ≥ 6 meses),\nassociada à evacuação ou mudança de frequência/forma das fezes (Roma IV)', 'sky'),
  ('Sem sinais de alarme: idade > 50 anos, sangue, perda de peso, anemia,\nsintomas noturnos, história familiar de câncer/DII/celíaca', 'sun'),
  ('Exames mínimos: hemograma, PCR, anti-transglutaminase, calprotectina (se diarreia)', 'white'),
  [('SII-C: fibras solúveis (psyllium),\nlaxativo osmótico, linaclotida', 'mint'), ('SII-D: dieta low-FODMAP,\nloperamida, rifaximina', 'pink'), ('Dor: antiespasmódico,\nantidepressivo tricíclico/ISRS,\nterapia cognitiva', 'lilac')]], 'Roma IV (2016); ACG 2021; BSG 2021'),
corpo='''## Conceito
- **Distúrbio da interação intestino-cérebro** (funcional), muito prevalente, mais em mulheres jovens.
- **Mecanismos:** hipersensibilidade visceral, alteração da motilidade, microbiota, pós-infecciosa, eixo intestino-cérebro, fatores psicossociais.

{FIG}

## Critérios de Roma IV
- **Dor abdominal recorrente**, em média **≥ 1 dia por semana** nos últimos **3 meses**, associada a ≥ 2:
  1. relacionada à **evacuação**;
  2. associada a **mudança na frequência** das evacuações;
  3. associada a **mudança na forma (aparência)** das fezes.
- **Início dos sintomas ≥ 6 meses** antes do diagnóstico.
- **Subtipos (escala de Bristol):** **SII-C** (constipação), **SII-D** (diarreia), **SII-M** (misto), não classificada.

## Diagnóstico
- **Diagnóstico positivo** pelos critérios, não de exclusão exaustiva.
- **Exames mínimos:** hemograma, PCR, **sorologia para celíaca**; **calprotectina fecal** na SII-D (excluir DII); parasitológico/Giardia se pertinente.
- **Colonoscopia:** se **sinais de alarme** ou idade de rastreio do câncer colorretal.

## Tratamento
- **Relação médico-paciente**, explicação do diagnóstico e tranquilização (muito eficazes).
- **Dieta:** refeições regulares; **dieta low-FODMAP** (com nutricionista) para distensão e diarreia; **fibra solúvel (psyllium)** — a insolúvel (farelo) pode piorar.
- **SII-C:** psyllium, **polietilenoglicol**, linaclotida, lubiprostona.
- **SII-D:** loperamida, **rifaximina**, colestiramina em selecionados, ondansetrona/eluxadolina (conforme disponibilidade).
- **Dor:** **antiespasmódicos** (escopolamina, óleo de menta), **antidepressivos tricíclicos em baixa dose** (amitriptilina), ISRS.
- **Terapias psicológicas:** terapia cognitivo-comportamental, hipnoterapia dirigida ao intestino.
- **Exercício** e manejo do estresse.

## ⚠️ Pegadinhas
- **Sinais de alarme afastam o diagnóstico até investigação.**
- **SII não causa sangramento, anemia ou perda de peso.**
- **Sintomas que acordam o paciente** sugerem causa orgânica.

## 🎯 Como cai na prova
Mulher de 28 anos com dor abdominal que melhora após evacuar, alternando diarreia e constipação há 1 ano, sem alarmes, exames normais. Diagnóstico: **SII mista**; explicação, dieta e antiespasmódico.

## 📚 Referências
- Lacy BE et al. Bowel Disorders (Rome IV). Gastroenterology, 2016.
- Lacy BE et al. ACG Clinical Guideline: Management of Irritable Bowel Syndrome. Am J Gastroenterol, 2021.
- Vasant DH et al. British Society of Gastroenterology guidelines on the management of IBS. Gut, 2021.''',
flash=[('Critério de tempo de Roma IV', 'Dor ≥ 1 dia/semana nos últimos 3 meses, início ≥ 6 meses'), ('Dor da SII se relaciona com', 'Evacuação e mudança na frequência/forma das fezes'), ('Escala das fezes', 'Bristol'),
 ('Subtipos da SII', 'SII-C, SII-D, SII-M, não classificada'), ('Exame para excluir DII na SII-D', 'Calprotectina fecal'), ('Dieta útil na SII', 'Low-FODMAP'),
 ('Tipo de fibra recomendada', 'Solúvel (psyllium)'), ('Antibiótico na SII-D', 'Rifaximina'), ('Antidepressivo usado para dor na SII', 'Tricíclico em baixa dose'), ('SII causa anemia ou perda de peso?', 'Não (sinal de alarme)')],
quest='''1. Mulher de 26 anos com dor abdominal 2 vezes por semana há 8 meses, que melhora após evacuar, com fezes ora endurecidas, ora amolecidas. Sem alarmes; hemograma, PCR e anti-transglutaminase normais. Qual é o diagnóstico?
*a) Síndrome do intestino irritável subtipo misto
b) Doença de Crohn
c) Doença celíaca
d) Câncer colorretal
e) Colite microscópica
> Critérios de Roma IV preenchidos, sem alarmes.

2. Qual achado afasta o diagnóstico de SII até investigação?
a) Dor que melhora com evacuação
b) Distensão abdominal
*c) Perda de peso e sangue nas fezes
d) Piora com estresse
e) Alternância de hábito intestinal
> São sinais de alarme que exigem colonoscopia.

3. Paciente com SII com constipação predominante. Qual é a primeira medida farmacológica razoável?
a) Loperamida
*b) Fibra solúvel (psyllium) ou polietilenoglicol
c) Rifaximina
d) Corticoide
e) Antibiótico de amplo espectro
> Na SII-C, fibra solúvel e laxativo osmótico são primeira linha.'''))

T.append(dict(
t='Doença celíaca', m=G, d='Manifestações, diagnóstico sorológico e histológico, dieta sem glúten e complicações.',
cobre=[(G, 'Doença celíaca')],
fig=('fluxo', 'Diagnóstico da doença celíaca', [
  ('Suspeita: diarreia, distensão, anemia ferropriva refratária, osteoporose precoce,\ndermatite herpetiforme, aumento de transaminases, familiar de 1º grau', 'sky'),
  ('ANTES de retirar o glúten: anti-transglutaminase IgA + IgA total', 'sun'),
  ('Positivo → endoscopia com biópsias duodenais (≥ 4 no duodeno distal + 1 a 2 no bulbo)', 'mint'),
  ('Marsh: linfocitose intraepitelial, hiperplasia de criptas, atrofia vilositária', 'lilac'),
  ('Dieta sem glúten por toda a vida · seguimento sorológico', 'lime')], 'ACG 2023; ESPGHAN 2020 (crianças); FENACELBRA'),
corpo='''## Conceito
- **Enteropatia imunomediada** desencadeada pelo **glúten** (trigo, centeio, cevada) em geneticamente predispostos (**HLA-DQ2/DQ8**).
- **Prevalência:** cerca de 1% da população; subdiagnosticada.

## Manifestações
- **Clássicas:** diarreia crônica, esteatorreia, distensão, perda de peso, déficit de crescimento (crianças).
- **Não clássicas (mais comuns em adultos):** **anemia ferropriva refratária**, osteoporose, aumento de transaminases, aftas, infertilidade, baixa estatura, neuropatia, ataxia.
- **Dermatite herpetiforme:** vesículas pruriginosas em superfícies extensoras — "celíaca da pele"; biópsia com IgA granular.
- **Grupos de risco para rastreio:** **familiares de 1º grau**, **DM1**, tireoidite autoimune, **síndrome de Down**, Turner, Williams, deficiência de IgA.

{FIG}

## Diagnóstico
- **Fazer os exames em uso de glúten** (retirar antes causa falso-negativo).
- **Anti-transglutaminase tecidual IgA (anti-tTG IgA)** + **IgA total** (deficiência de IgA dá falso-negativo; nesse caso, usar testes IgG — anti-DGP IgG).
- **Antiendomísio IgA:** alta especificidade.
- **Biópsia duodenal:** padrão-ouro no adulto — **classificação de Marsh** (linfocitose intraepitelial → hiperplasia de criptas → atrofia vilositária).
- **Crianças (ESPGHAN 2020):** diagnóstico sem biópsia possível se anti-tTG IgA ≥ 10× o limite superior + antiendomísio positivo em segunda amostra.
- **HLA-DQ2/DQ8:** alto valor preditivo **negativo** (se negativo, praticamente exclui).

## Tratamento
- **Dieta sem glúten estrita por toda a vida** (atenção à contaminação cruzada; aveia pura pode ser tolerada por muitos).
- **Acompanhamento com nutricionista**; corrigir deficiências (ferro, folato, B12, vitamina D, cálcio); densitometria.
- **Seguimento:** sorologia após 6 a 12 meses (queda indica adesão).
- **Vacina pneumocócica:** hipoesplenismo funcional em alguns casos.

## Complicações
- **Doença celíaca refratária**, **linfoma de células T associado à enteropatia**, adenocarcinoma de delgado, osteoporose.

## ⚠️ Pegadinhas
- **Não retirar o glúten antes dos exames.**
- **Dosar IgA total** junto com o anti-tTG IgA.
- **Sensibilidade ao glúten não celíaca:** sintomas com glúten, mas sorologia e biópsia normais.

## 🎯 Como cai na prova
Mulher com anemia ferropriva sem resposta ao ferro oral, sem sangramento. Próximo passo: **anti-transglutaminase IgA + IgA total**; se positivo, **biópsia duodenal**.

## 📚 Referências
- Rubio-Tapia A et al. ACG Clinical Guidelines: Diagnosis and Management of Celiac Disease. Am J Gastroenterol, 2023.
- Husby S et al. European Society Paediatric Gastroenterology, Hepatology and Nutrition Guidelines for Diagnosing Coeliac Disease 2020. J Pediatr Gastroenterol Nutr, 2020.
- Brasil. Ministério da Saúde. PCDT Doença Celíaca (versão vigente).''',
flash=[('Gatilho da doença celíaca', 'Glúten (trigo, centeio, cevada)'), ('Genética da celíaca', 'HLA-DQ2/DQ8'), ('Exame sorológico inicial', 'Anti-transglutaminase IgA + IgA total'),
 ('Por que dosar IgA total', 'Deficiência de IgA dá falso-negativo'), ('Padrão-ouro no adulto', 'Biópsia duodenal'), ('Classificação histológica', 'Marsh'),
 ('Lesão de pele da celíaca', 'Dermatite herpetiforme'), ('Manifestação não clássica comum', 'Anemia ferropriva refratária'), ('Tratamento', 'Dieta sem glúten por toda a vida'), ('HLA-DQ2/DQ8 negativo', 'Praticamente exclui a doença'),
 ('Complicação neoplásica', 'Linfoma T associado à enteropatia'), ('Grupos de rastreio', 'Familiares de 1º grau, DM1, tireoidite, Down, Turner')],
quest='''1. Mulher de 30 anos com anemia ferropriva refratária ao ferro oral, sem sangramento. Qual exame deve ser solicitado?
*a) Anti-transglutaminase IgA com IgA total
b) Sorologia para H. pylori isolada
c) CEA
d) Colonoscopia obrigatória
e) Cintilografia
> Doença celíaca é causa frequente de ferropenia refratária.

2. Paciente iniciou dieta sem glúten por conta própria há 6 meses e agora quer confirmar o diagnóstico de doença celíaca. Qual é a conduta?
a) Sorologia imediata, pois a dieta não interfere
*b) Reintroduzir o glúten por algumas semanas antes da sorologia e da biópsia (ou testar HLA para excluir)
c) Confirmar o diagnóstico sem exames
d) Biópsia imediata sem reintrodução
e) Dosar IgE para trigo
> A dieta sem glúten negativa a sorologia e normaliza a histologia.

3. Criança com DM1 deve ser rastreada para qual doença autoimune gastrointestinal?
a) Doença de Crohn
*b) Doença celíaca
c) Hepatite autoimune obrigatoriamente
d) Colangite biliar primária
e) Pancreatite autoimune
> DM1 é grupo de risco para doença celíaca.'''))

T.append(dict(
t='Câncer colorretal', m=G, d='Fatores de risco, rastreamento, sequência adenoma-carcinoma, quadro por localização, estadiamento e tratamento cirúrgico.',
cobre=[(G, 'Câncer colorretal e rastreio'), ('Coloproctologia', 'Câncer colorretal (cirurgia)')],
fig=('quadro', 'Câncer colorretal por localização', [
  ('Cólon direito', 'sky', ['Anemia ferropriva, astenia', 'Massa em FID', 'Obstrução tardia (fezes líquidas)']),
  ('Cólon esquerdo/sigmoide', 'sun', ['Alteração do hábito intestinal', 'Fezes afiladas, sangue', 'Obstrução (lesão "em anel de guardanapo")']),
  ('Reto', 'pink', ['Hematoquezia, tenesmo', 'Toque retal', 'Neoadjuvância (quimiorradioterapia) nos localmente avançados'])], 'NCCN; INCA; USPSTF 2021; Sociedade Brasileira de Coloproctologia'),
corpo='''## Epidemiologia e fatores de risco
- **Um dos cânceres mais incidentes no Brasil** (excluindo pele não melanoma); incidência crescente em **adultos jovens**.
- **Fatores de risco:** idade, **história familiar**, **pólipos adenomatosos**, **DII**, obesidade, sedentarismo, carne vermelha/processada, álcool, tabagismo, dieta pobre em fibras.
- **Síndromes hereditárias:**
  - **Síndrome de Lynch** (HNPCC): genes de reparo (MLH1, MSH2, MSH6, PMS2); câncer colorretal precoce, endométrio, ovário; **critérios de Amsterdam II/Bethesda**;
  - **Polipose adenomatosa familiar (PAF):** gene APC; centenas a milhares de pólipos; **colectomia profilática**.

## Sequência adenoma-carcinoma
- **A maioria surge de adenomas** ao longo de ~10 anos → base do rastreio (remover pólipos previne o câncer).
- **Maior risco:** adenomas > 1 cm, **vilosos**, displasia de alto grau, serrilhados sésseis.

{FIG}

## Rastreamento (risco médio)
- **Início:** **45 anos** (USPSTF 2021, ACS) ou 50 anos (documentos brasileiros mais antigos; confira a recomendação vigente).
- **Métodos:** **pesquisa de sangue oculto nas fezes imunoquímica (FIT) anual** ou **colonoscopia a cada 10 anos** (outros: sigmoidoscopia, colonografia por TC).
- **FIT positivo → colonoscopia.**
- **Alto risco:** familiar de 1º grau com CCR antes de 60 anos → colonoscopia a partir dos **40 anos** ou 10 anos antes do caso mais jovem, a cada 5 anos.

## Diagnóstico e estadiamento
- **Colonoscopia com biópsia** (e avaliação de todo o cólon — lesões sincrônicas).
- **Estadiamento:** **TC de tórax, abdome e pelve**; **RM de pelve** no câncer de reto; **CEA** (prognóstico e seguimento, não para rastreio).
- **TNM:** estádio III = linfonodos positivos.

## Tratamento
- **Cólon:** **colectomia** com linfadenectomia (≥ 12 linfonodos); **quimioterapia adjuvante** no estádio III (e II de alto risco).
- **Reto:** excisão total do mesorreto; **neoadjuvância** (quimiorradioterapia/terapia neoadjuvante total) nos localmente avançados; estratégia de "observar e esperar" em resposta completa selecionada.
- **Metastático:** quimioterapia ± anti-EGFR (se RAS selvagem) ou antiangiogênico; **ressecção de metástases hepáticas** quando possível; **imunoterapia** se instabilidade de microssatélites (MSI-H/dMMR).
- **Obstrução aguda:** cirurgia de urgência ou stent como ponte.

## ⚠️ Pegadinhas
- **Anemia ferropriva em homem ou mulher pós-menopausa = investigar o trato gastrointestinal** (colonoscopia e endoscopia).
- **CEA não é exame de rastreio.**
- **Endocardite por S. gallolyticus** → colonoscopia.

## 🎯 Como cai na prova
Homem de 62 anos com anemia ferropriva e astenia, sem sangramento visível. Conduta: **colonoscopia** (suspeita de câncer de cólon direito) e endoscopia.

## 📚 Referências
- US Preventive Services Task Force. Screening for Colorectal Cancer. JAMA, 2021.
- Instituto Nacional de Câncer (INCA). Estimativa 2026 e documentos sobre câncer colorretal (conferir).
- NCCN Clinical Practice Guidelines: Colon Cancer and Rectal Cancer (versões vigentes).''',
flash=[('Origem da maioria dos CCR', 'Adenomas (sequência adenoma-carcinoma)'), ('Pólipo de maior risco', 'Viloso, > 1 cm, displasia de alto grau'), ('Rastreio (USPSTF 2021): início', '45 anos'),
 ('Métodos de rastreio', 'FIT anual ou colonoscopia a cada 10 anos'), ('Síndrome de Lynch: genes', 'Reparo de DNA (MLH1, MSH2, MSH6, PMS2)'), ('PAF: gene', 'APC'),
 ('Câncer de cólon direito: apresentação', 'Anemia ferropriva'), ('Câncer de cólon esquerdo: apresentação', 'Alteração do hábito, obstrução'), ('Exame de estadiamento local do reto', 'RM de pelve'), ('CEA serve para rastreio?', 'Não (prognóstico e seguimento)'),
 ('Quimioterapia adjuvante no cólon', 'Estádio III (e II de alto risco)'), ('Familiar de 1º grau com CCR < 60 anos', 'Colonoscopia a partir de 40 anos, a cada 5 anos')],
quest='''1. Homem de 64 anos com anemia ferropriva (Hb 8,5) e astenia, sem sangramento visível. Qual é a principal hipótese e o exame indicado?
*a) Câncer de cólon direito; colonoscopia
b) Câncer de reto; toque retal apenas
c) Anemia de doença crônica; nenhum exame
d) Talassemia; eletroforese
e) Úlcera gástrica; sorologia para H. pylori
> Anemia ferropriva no homem exige investigação do trato gastrointestinal.

2. Pessoa de risco médio, 46 anos, assintomática. Qual é uma estratégia de rastreamento aceita pela USPSTF?
a) CEA anual
*b) Teste imunoquímico de sangue oculto nas fezes anual ou colonoscopia a cada 10 anos
c) TC de abdome anual
d) Colonoscopia anual
e) Nenhum rastreio antes dos 60 anos
> Rastreio a partir dos 45 anos nos EUA; confira a recomendação brasileira vigente.

3. Paciente de 30 anos com centenas de pólipos adenomatosos no cólon e mutação no gene APC. Qual é a conduta?
a) Polipectomia anual indefinidamente
*b) Colectomia profilática
c) Quimioterapia
d) Observação
e) Radioterapia
> Na PAF, o risco de câncer é praticamente 100%.'''))
