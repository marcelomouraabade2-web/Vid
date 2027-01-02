# Lote 7 — Hepatologia e Nefrologia (restantes)
T = []
H = 'Hepatologia'; N = 'Nefrologia'

T.append(dict(
t='Hepatites virais', m=H, d='Hepatites A, B, C, D e E: transmissão, sorologia da hepatite B, rastreio, tratamento (PCDT) e prevenção.',
cobre=[(H, 'Hepatites virais')],
fig=('quadro', 'Sorologia da hepatite B', [
  ('Infecção aguda', 'red', ['HBsAg +', 'Anti-HBc IgM +', 'HBeAg + (replicação)']),
  ('Infecção crônica', 'sun', ['HBsAg + por > 6 meses', 'Anti-HBc IgG (total) +', 'HBV-DNA define atividade']),
  ('Cura (infecção passada)', 'mint', ['HBsAg −', 'Anti-HBc total +', 'Anti-HBs +']),
  ('Vacinado', 'sky', ['HBsAg −', 'Anti-HBc −', 'Anti-HBs + (≥ 10 mUI/mL)'])], 'Ministério da Saúde. PCDT Hepatite B e Coinfecções; PCDT Hepatite C (versões vigentes)'),
corpo='''## Visão geral
| Vírus | Transmissão | Cronifica? | Prevenção |
|---|---|---|---|
| **A** | Fecal-oral | Não | Vacina (calendário infantil), saneamento |
| **B** | Sexual, sangue, **vertical** | Sim (90% no RN; < 5% no adulto) | **Vacina**, imunoglobulina |
| **C** | **Sangue** (drogas injetáveis, transfusão antiga, procedimentos); sexual menos | Sim (~70 a 80%) | Sem vacina; redução de danos |
| **D** | Precisa do **HBV** (coinfecção/superinfecção); Amazônia | Sim | Vacina da hepatite B |
| **E** | Fecal-oral; grave em **gestantes** | Raro (imunossuprimidos) | Saneamento |

{FIG}

## Hepatite aguda
- **Quadro:** pródromo gripal, náuseas, colúria, icterícia, **transaminases muito elevadas** (frequentemente > 1.000).
- **Sinal de gravidade:** **INR alargado e encefalopatia** → insuficiência hepática aguda (transplante).
- **Tratamento:** suporte; antiviral na hepatite B aguda grave.
- **Notificação compulsória** de todas as hepatites virais.

## Hepatite B crônica
- **Janela imunológica:** HBsAg já negativo e anti-HBs ainda negativo → só **anti-HBc IgM** positivo.
- **Indicações de tratamento (linhas gerais — PCDT):** cirrose, HBV-DNA elevado com ALT alterada e/ou fibrose significativa, HBeAg positivo, coinfecção HIV, risco de reativação (quimioterapia, imunossupressão), prevenção da transmissão vertical (carga viral alta no 3º trimestre), história familiar de CHC.
- **Drogas:** **tenofovir (TDF ou TAF)** ou **entecavir** — supressão a longo prazo.
- **Rastreio de CHC:** ultrassom a cada 6 meses em cirróticos e grupos de risco (pode ocorrer sem cirrose na hepatite B).
- **Profilaxia antes de imunossupressão** em HBsAg + ou anti-HBc + (risco de reativação, p. ex. com rituximabe).

## Hepatite C
- **Rastreio:** **anti-HCV ao menos uma vez na vida** em adultos (e em grupos de risco periodicamente); gestantes no pré-natal.
- **Anti-HCV positivo → HCV-RNA** (carga viral) confirma infecção ativa.
- **Tratamento:** **todos os infectados** devem ser tratados; **antivirais de ação direta** (ex.: **sofosbuvir + velpatasvir** ou glecaprevir + pibrentasvir) por 8 a 12 semanas, com **cura (RVS) > 95%**.
- **Resposta virológica sustentada (RVS):** HCV-RNA indetectável 12 semanas após o fim — cura.
- **Manifestações extra-hepáticas:** crioglobulinemia, glomerulonefrite membranoproliferativa, porfiria cutânea tarda, linfoma.

## Transmissão vertical da hepatite B
- **RN de mãe HBsAg +:** **vacina + imunoglobulina nas primeiras 12 a 24 horas** de vida (idealmente na sala de parto).
- **Tenofovir no 3º trimestre** se carga viral alta (ou HBeAg +, conforme PCDT).
- **Aleitamento materno permitido.**

## ⚠️ Pegadinhas
- **Anti-HBc IgM** é o marcador da infecção aguda (e o único na janela).
- **Anti-HBs isolado** = vacinado.
- **Anti-HCV positivo não significa infecção atual:** confirmar com HCV-RNA.
- **Hepatite E em gestante:** risco de insuficiência hepática fulminante.

## 🎯 Como cai na prova
HBsAg negativo, anti-HBc total positivo, anti-HBs positivo. Interpretação: **infecção passada curada**.

## 📚 Referências
- Brasil. Ministério da Saúde. Protocolo Clínico e Diretrizes Terapêuticas para Hepatite B e Coinfecções (versão vigente).
- Brasil. Ministério da Saúde. PCDT para Hepatite C e Coinfecções (versão vigente).
- EASL Clinical Practice Guidelines on the management of hepatitis B virus infection. J Hepatol, 2025 (conferir).''',
flash=[('Hepatites de transmissão fecal-oral', 'A e E'), ('Hepatite que depende do HBV', 'D (delta)'), ('Hepatite grave em gestante', 'E'),
 ('Marcador de infecção aguda pelo HBV', 'Anti-HBc IgM'), ('Perfil do vacinado', 'Anti-HBs + isolado'), ('Perfil de infecção passada curada', 'HBsAg −, anti-HBc total +, anti-HBs +'),
 ('Hepatite B crônica', 'HBsAg + por > 6 meses'), ('Drogas para hepatite B', 'Tenofovir ou entecavir'), ('Anti-HCV positivo: próximo passo', 'HCV-RNA'), ('Tratamento da hepatite C', 'Antivirais de ação direta; cura > 95%'),
 ('RN de mãe HBsAg +', 'Vacina + imunoglobulina nas primeiras 12 a 24 h'), ('Rastreio de CHC', 'Ultrassom a cada 6 meses')],
quest='''1. Paciente com HBsAg negativo, anti-HBc total positivo e anti-HBs positivo. Qual é a interpretação?
a) Hepatite B aguda
b) Hepatite B crônica
*c) Infecção passada com imunidade
d) Vacinação prévia
e) Janela imunológica
> Anti-HBc indica contato com o vírus; anti-HBs indica imunidade.

2. Adulto com anti-HCV positivo em rastreio. Qual é o próximo passo?
a) Iniciar tratamento imediatamente
*b) Solicitar HCV-RNA para confirmar infecção ativa
c) Biópsia hepática
d) Repetir anti-HCV em 5 anos
e) Vacinar contra hepatite C
> O anti-HCV pode permanecer positivo após cura espontânea ou tratamento.

3. Gestante HBsAg positivo. Qual conduta para o recém-nascido?
a) Contraindicar o aleitamento
*b) Vacina contra hepatite B e imunoglobulina nas primeiras 12 a 24 horas
c) Apenas vacina aos 2 meses
d) Cesárea obrigatória
e) Tenofovir no RN
> A imunoprofilaxia ativa e passiva previne a transmissão vertical.'''))

T.append(dict(
t='Doença hepática gordurosa associada à disfunção metabólica (MASLD)', m=H, d='Nova nomenclatura, avaliação de fibrose (FIB-4, elastografia), tratamento com perda de peso e novas drogas.',
cobre=[(H, 'Doença hepática gordurosa (MASLD)')],
fig=('fluxo', 'MASLD: estratificação de fibrose', [
  ('Esteatose + ≥ 1 fator cardiometabólico (obesidade, DM2, HAS, dislipidemia) = MASLD', 'sky'),
  ('FIB-4 (idade, AST, ALT, plaquetas)', 'white'),
  [('< 1,3: baixo risco\n→ APS, repetir em 2 a 3 anos', 'mint'), ('≥ 1,3: elastografia hepática', 'sun')],
  ('Elastografia < 8 kPa baixo risco · 8 a 12 indeterminado · > 12 alto risco → hepatologista', 'lilac')], 'AASLD 2023; EASL-EASD-EASO 2024; Consenso SBH'),
corpo='''## Nova nomenclatura (2023)
- **MASLD** (*metabolic dysfunction-associated steatotic liver disease*) substitui **DHGNA/NAFLD**.
- **Definição:** esteatose hepática + **pelo menos 1 fator de risco cardiometabólico** (sobrepeso/obesidade ou cintura aumentada, glicemia alterada/DM2, PA elevada, TG alto, HDL baixo).
- **MASH:** forma com inflamação e dano (esteato-hepatite).
- **MetALD:** MASLD com consumo moderado de álcool.

{FIG}

## Importância
- **Doença hepática crônica mais comum** no mundo; pode evoluir para **cirrose e CHC**.
- **Principal causa de morte:** **cardiovascular** (não hepática).
- **Fibrose** é o principal determinante de prognóstico.

## Avaliação
- **Ultrassom** (esteatose) e exclusão de outras causas (álcool, hepatites virais, drogas como amiodarona e metotrexato, hemocromatose, doença de Wilson, autoimune).
- **FIB-4** como triagem inicial de fibrose avançada.
- **Elastografia** (transitória — FibroScan — ou por ressonância) para estratificar.
- **Biópsia:** casos duvidosos.

## Tratamento
- **Perda de peso** é o pilar:
  - ≥ 5%: reduz esteatose;
  - 7 a 10%: melhora inflamação;
  - **≥ 10%**: pode **regredir fibrose**.
- **Dieta mediterrânea**, redução de açúcares/frutose e ultraprocessados, **atividade física**, evitar álcool.
- **Tratar comorbidades:** DM2 (agonistas de GLP-1, pioglitazona, iSGLT2), dislipidemia (estatinas são seguras e recomendadas), HAS.
- **Drogas com indicação hepática:** **resmetirom** (agonista do receptor β da tireoide) e **semaglutida** para MASH com fibrose moderada a avançada (aprovações FDA 2024/2025 — confira a disponibilidade no Brasil).
- **Cirurgia bariátrica:** obesos elegíveis; melhora MASH e fibrose.
- **Vitamina E:** opção em não diabéticos com MASH comprovada (uso limitado).

## ⚠️ Pegadinhas
- **Estatina não é contraindicada** na MASLD (é benéfica).
- **Transaminases normais não excluem** fibrose avançada.
- **FIB-4 tem menor acurácia** em < 35 anos e > 65 anos.

## 🎯 Como cai na prova
Diabético obeso com esteatose no ultrassom e FIB-4 de 2,1. Próximo passo: **elastografia hepática**.

## 📚 Referências
- Rinella ME et al. A multisociety Delphi consensus statement on new fatty liver disease nomenclature. J Hepatol, 2023.
- Rinella ME et al. AASLD Practice Guidance on the clinical assessment and management of NAFLD. Hepatology, 2023.
- EASL-EASD-EASO Clinical Practice Guidelines on the management of MASLD. J Hepatol, 2024.''',
flash=[('O que é MASLD', 'Esteatose + ≥ 1 fator cardiometabólico'), ('Nome antigo da MASLD', 'DHGNA/NAFLD'), ('Principal causa de morte na MASLD', 'Cardiovascular'),
 ('Principal determinante de prognóstico', 'Fibrose'), ('Triagem de fibrose', 'FIB-4'), ('FIB-4 ≥ 1,3', 'Elastografia'),
 ('Elastografia > 12 kPa', 'Alto risco → hepatologista'), ('Perda de peso que pode regredir fibrose', '≥ 10%'), ('Estatina na MASLD', 'Segura e recomendada'), ('Drogas com indicação para MASH', 'Resmetirom e semaglutida (conferir aprovação local)'),
 ('MetALD', 'MASLD com consumo moderado de álcool')],
quest='''1. Homem de 55 anos, diabético e obeso, com esteatose no ultrassom, ALT 60, AST 45, plaquetas 180 mil. FIB-4 = 1,9. Qual é o próximo passo?
a) Biópsia hepática imediata
*b) Elastografia hepática
c) Tranquilizar e repetir FIB-4 em 5 anos
d) Suspender a estatina
e) Transplante
> FIB-4 ≥ 1,3 exige estratificação com elastografia.

2. Qual intervenção tem maior impacto na regressão da fibrose na MASLD?
a) Vitamina C
*b) Perda de peso ≥ 10%
c) Suspender estatina
d) Silimarina
e) Ursodesoxicólico
> A perda ponderal robusta é o pilar do tratamento.

3. Paciente com MASLD e LDL de 160 mg/dL pergunta se pode usar estatina. Qual é a orientação?
*a) Pode e deve, pois a estatina é segura e reduz o risco cardiovascular
b) Estatina é contraindicada em doença hepática
c) Só após biópsia
d) Só se as transaminases forem normais
e) Preferir fibrato sempre
> A principal causa de morte na MASLD é cardiovascular.'''))

T.append(dict(
t='Hepatite alcoólica', m=H, d='Quadro, índice de Maddrey e MELD, critérios de gravidade, corticoide, escore de Lille e abstinência.',
cobre=[(H, 'Hepatite alcoólica')],
fig=('fluxo', 'Hepatite alcoólica', [
  ('Etilista com icterícia recente (< 8 semanas), febre, hepatomegalia dolorosa,\nAST/ALT > 1,5 (AST < 400), leucocitose', 'sky'),
  ('Gravidade: Maddrey ≥ 32 ou MELD > 20', 'sun'),
  ('Excluir infecção, sangramento e lesão renal · suporte nutricional · abstinência', 'white'),
  ('Grave sem contraindicação: prednisolona 40 mg/dia por 28 dias', 'mint'),
  [('Lille < 0,45 no 7º dia:\nmanter', 'lime'), ('Lille ≥ 0,45:\nsuspender (não responde)\n· avaliar transplante precoce', 'red')]], 'AASLD 2024 (doença hepática associada ao álcool); EASL 2018; STOPAH'),
corpo='''## Quadro
- **Etilista pesado** com **icterícia de início recente** (< 8 semanas), mal-estar, febre baixa, **hepatomegalia dolorosa**, ascite, encefalopatia.
- **Laboratório:** **AST/ALT > 1,5 a 2**, com AST geralmente **< 400 UI/L**; bilirrubina > 3 mg/dL; leucocitose; INR alargado; GGT alta; macrocitose.
- **Diferencial:** hepatite viral, por drogas, isquêmica, obstrução biliar, sepse.

{FIG}

## Gravidade
- **Índice de Maddrey (função discriminante):** 4,6 × (TP do paciente − TP controle) + bilirrubina; **≥ 32 = grave**.
- **MELD > 20** também indica forma grave.
- **Mortalidade em 30 a 90 dias** da forma grave: 20 a 50%.

## Tratamento
- **Abstinência alcoólica** (pilar), tratamento da síndrome de abstinência (benzodiazepínico com cautela; lorazepam/oxazepam preferidos na hepatopatia), **tiamina**.
- **Nutrição:** 35 a 40 kcal/kg/dia, proteína 1,2 a 1,5 g/kg; via enteral se necessário.
- **Prednisolona 40 mg/dia por 28 dias** nas formas graves, **após excluir** infecção ativa, sangramento digestivo, lesão renal, pancreatite.
- **Escore de Lille no 7º dia:** ≥ 0,45 = não respondedor → suspender corticoide.
- **Pentoxifilina:** não mostrou benefício de mortalidade (STOPAH).
- **Transplante hepático precoce:** centros selecionados, pacientes não respondedores criteriosamente avaliados.
- **Rastrear e tratar infecções** (frequentes e fatais).

## Tratamento do uso de álcool
- **Intervenção psicossocial** (CAPS AD, grupos).
- **Medicamentos seguros na hepatopatia:** **baclofeno** e acamprosato; naltrexona e dissulfiram evitados em doença hepática grave.

## ⚠️ Pegadinhas
- **AST > 400** não combina com hepatite alcoólica pura: pense em outra causa associada.
- **Corticoide com infecção ativa não controlada** piora o prognóstico.
- **Paracetamol:** dose máxima reduzida (≤ 2 g/dia) em etilistas.

## 🎯 Como cai na prova
Etilista com icterícia há 3 semanas, febre, hepatomegalia dolorosa, AST 220, ALT 90, Maddrey 45, sem infecção. Conduta: **prednisolona 40 mg/dia**, abstinência, nutrição; Lille no 7º dia.

## 📚 Referências
- Crabb DW et al. Diagnosis and Treatment of Alcohol-Associated Liver Diseases: 2019 Practice Guidance from AASLD. Hepatology, 2020 (e atualização 2024).
- Thursz MR et al. Prednisolone or Pentoxifylline for Alcoholic Hepatitis (STOPAH). N Engl J Med, 2015.
- EASL Clinical Practice Guidelines: Management of alcohol-related liver disease. J Hepatol, 2018.''',
flash=[('Relação AST/ALT na hepatite alcoólica', '> 1,5 a 2'), ('AST típica da hepatite alcoólica', '< 400 UI/L'), ('Maddrey que define gravidade', '≥ 32'),
 ('MELD de gravidade', '> 20'), ('Tratamento da forma grave', 'Prednisolona 40 mg/dia por 28 dias'), ('Avaliação de resposta ao corticoide', 'Escore de Lille no 7º dia'),
 ('Lille ≥ 0,45', 'Não respondedor: suspender corticoide'), ('Pentoxifilina', 'Sem benefício de mortalidade (STOPAH)'), ('Droga para abstinência segura na hepatopatia', 'Baclofeno'), ('Vitamina obrigatória no etilista', 'Tiamina'),
 ('Contraindicações ao corticoide', 'Infecção ativa, sangramento digestivo, LRA, pancreatite')],
quest='''1. Etilista com icterícia há 4 semanas, febre baixa, hepatomegalia dolorosa, AST 250, ALT 100, bilirrubina 12, Maddrey 48. Culturas negativas. Qual é o tratamento?
*a) Prednisolona 40 mg/dia, abstinência e suporte nutricional
b) Pentoxifilina isolada como primeira escolha
c) Antibiótico empírico por 28 dias
d) Transplante imediato sem avaliar resposta
e) Apenas orientação
> Hepatite alcoólica grave sem contraindicação: corticoide.

2. No 7º dia de corticoide, o escore de Lille é 0,62. Qual é a conduta?
a) Aumentar a dose de corticoide
*b) Suspender o corticoide (não respondedor)
c) Manter por 3 meses
d) Associar pentoxifilina
e) Iniciar dissulfiram
> Lille ≥ 0,45 indica ausência de resposta.

3. Qual medicamento é mais seguro para ajudar na abstinência alcoólica em paciente com cirrose?
a) Dissulfiram
b) Naltrexona
*c) Baclofeno
d) Topiramato em dose alta
e) Diazepam contínuo
> Baclofeno tem segurança estudada na hepatopatia.'''))

T.append(dict(
t='Icterícia: abordagem', m=H, d='Bilirrubina indireta × direta, causas pré-hepáticas, hepáticas e pós-hepáticas, colestase e exames de imagem.',
cobre=[(H, 'Icterícia: abordagem')],
fig=('fluxo', 'Investigação da icterícia', [
  ('Bilirrubina total e frações', 'sky'),
  [('Predomínio INDIRETA:\nhemólise (LDH ↑, haptoglobina ↓,\nreticulócitos ↑) ou Gilbert', 'sun'), ('Predomínio DIRETA:\nhepatocelular ou colestática', 'pink')],
  ('Direta: padrão das enzimas — ALT/AST (hepatocelular) × FA/GGT (colestático)', 'white'),
  ('Colestase: ULTRASSOM → vias dilatadas (obstrução extra-hepática) ou não dilatadas (intra-hepática)', 'mint'),
  [('Dilatadas: colangiorressonância/\necoendoscopia → CPRE terapêutica', 'lilac'), ('Não dilatadas: drogas, CBP (AMA),\nCEP, infiltrativas, sepse', 'lime')]], 'ACG 2017 (testes hepáticos); Harrison'),
corpo='''## Metabolismo
- **Bilirrubina indireta (não conjugada):** produto da hemoglobina; ligada à albumina; **não aparece na urina**.
- **No fígado:** conjugação (glicuroniltransferase) → **direta (conjugada)**, hidrossolúvel → bile.
- **Colúria** (urina escura) = bilirrubina **direta** elevada; **acolia** (fezes claras) = obstrução ao fluxo biliar.
- **Icterícia clínica:** bilirrubina > 2,5 a 3 mg/dL.

{FIG}

## Hiperbilirrubinemia indireta
- **Hemólise:** anemia, reticulocitose, LDH alta, haptoglobina baixa.
- **Síndrome de Gilbert:** benigna, comum; icterícia leve com **jejum, estresse, infecção**; enzimas normais, sem hemólise. **Não precisa tratar.**
- **Crigler-Najjar:** deficiência grave da conjugação (neonatal).
- **Fármacos:** rifampicina, atazanavir.

## Hiperbilirrubinemia direta
- **Hepatocelular:** hepatites virais, alcoólica, drogas, isquêmica, autoimune, Wilson — **transaminases muito altas**.
- **Colestase intra-hepática:** drogas (amoxicilina-clavulanato, anabolizantes, estrogênio), **colangite biliar primária** (mulher de meia-idade, prurido, **antimitocôndria — AMA**), **colangite esclerosante primária** (associada à RCU; colangiorressonância com "contas de rosário"), sepse, nutrição parenteral, colestase da gravidez, infiltração (linfoma, metástases).
- **Obstrução extra-hepática:** **coledocolitíase** (dor, icterícia flutuante), **câncer de cabeça de pâncreas** (icterícia progressiva **indolor**, **vesícula palpável — sinal de Courvoisier**), colangiocarcinoma, ampuloma, estenoses.
- **Síndromes de Dubin-Johnson e Rotor:** direta, benignas.

## Exames de imagem
- **Ultrassom:** primeiro exame — **vias biliares dilatadas?** (colédoco > 6 mm, maior em idosos e colecistectomizados).
- **Colangiorressonância:** mapeia as vias biliares sem invasão.
- **Ecoendoscopia:** pequenos cálculos e tumores periampulares.
- **CPRE:** **terapêutica** (extração de cálculo, prótese); risco de pancreatite.
- **TC:** tumores e estadiamento.

## ⚠️ Pegadinhas
- **Icterícia indolor + vesícula palpável** = neoplasia periampular até prova em contrário.
- **Colangite aguda:** tríade de Charcot (febre, icterícia, dor) — drenagem biliar urgente.
- **Gilbert** não exige investigação extensa se enzimas normais e sem hemólise.

## 🎯 Como cai na prova
Idoso com icterícia progressiva indolor, colúria, acolia, prurido, perda de peso e vesícula palpável. Diagnóstico provável: **adenocarcinoma de cabeça de pâncreas** (Courvoisier) → TC de abdome.

## 📚 Referências
- Kwo PY, Cohen SM, Lim JK. ACG Clinical Guideline: Evaluation of Abnormal Liver Chemistries. Am J Gastroenterol, 2017.
- Lindor KD et al. Primary Biliary Cholangitis: 2018 Practice Guidance from AASLD. Hepatology, 2019.
- Fauci AS et al. Harrison's Principles of Internal Medicine. 21ª ed. McGraw-Hill, 2022.''',
flash=[('Colúria indica', 'Bilirrubina direta elevada'), ('Bilirrubina indireta alta com enzimas normais e sem hemólise', 'Síndrome de Gilbert'), ('Gatilhos da icterícia no Gilbert', 'Jejum, estresse, infecção'),
 ('Primeiro exame de imagem na colestase', 'Ultrassom'), ('Sinal de Courvoisier', 'Vesícula palpável indolor com icterícia (neoplasia periampular)'), ('Anticorpo da colangite biliar primária', 'Antimitocôndria (AMA)'),
 ('Colangite esclerosante primária: associação', 'Retocolite ulcerativa'), ('Tríade de Charcot', 'Febre, icterícia, dor em hipocôndrio direito'), ('CPRE é', 'Terapêutica (extração de cálculo, prótese)'), ('Exame não invasivo das vias biliares', 'Colangiorressonância'),
 ('Sinais de hemólise', 'Reticulócitos e LDH altos, haptoglobina baixa')],
quest='''1. Homem de 24 anos com icterícia leve após jejum prolongado. Bilirrubina total 3,0 (indireta 2,6), hemograma, reticulócitos, LDH e enzimas hepáticas normais. Qual é o diagnóstico?
*a) Síndrome de Gilbert
b) Hepatite viral aguda
c) Coledocolitíase
d) Anemia hemolítica
e) Colangite biliar primária
> Hiperbilirrubinemia indireta leve isolada, sem hemólise, desencadeada por jejum.

2. Idosa com icterícia progressiva indolor, colúria, acolia, emagrecimento e vesícula palpável. Qual é a hipótese principal?
a) Coledocolitíase
b) Hepatite alcoólica
*c) Neoplasia periampular (cabeça de pâncreas)
d) Síndrome de Gilbert
e) Colecistite aguda
> Sinal de Courvoisier-Terrier.

3. Mulher de 50 anos com prurido, fadiga, FA e GGT elevadas, ultrassom sem dilatação de vias biliares e antimitocôndria positivo. Qual é o diagnóstico e o tratamento?
a) Colangite esclerosante; CPRE
*b) Colangite biliar primária; ácido ursodesoxicólico
c) Coledocolitíase; colecistectomia
d) Hepatite autoimune; prednisona
e) Esteatose; dieta
> AMA positivo com colestase intra-hepática: CBP, tratada com ácido ursodesoxicólico.'''))

T.append(dict(
t='Insuficiência hepática aguda e carcinoma hepatocelular', m=H, d='Definição e causas da insuficiência hepática aguda, N-acetilcisteína, transplante; rastreio, diagnóstico (LI-RADS) e tratamento do CHC.',
cobre=[(H, 'Insuficiência hepática aguda'), (H, 'Carcinoma hepatocelular')],
fig=('quadro', 'Fígado grave: dois cenários', [
  ('Insuficiência hepática aguda', 'red', ['INR ≥ 1,5 + encefalopatia em fígado previamente sadio (< 26 semanas)', 'Causas: paracetamol, vírus (A, B, E), drogas, autoimune, Wilson', 'N-acetilcisteína; UTI; centro de transplante (critérios do King\'s College)']),
  ('Carcinoma hepatocelular', 'lilac', ['Cirrose de qualquer causa; hepatite B mesmo sem cirrose', 'Rastreio: ultrassom ± AFP a cada 6 meses', 'Diagnóstico por imagem (LI-RADS 5) sem biópsia', 'Tratamento pelo estadiamento BCLC'])], 'EASL 2017 (IHA); AASLD 2023 e BCLC 2022 (CHC)'),
corpo='''## Insuficiência hepática aguda (IHA)
- **Definição:** **coagulopatia (INR ≥ 1,5)** + **encefalopatia** em paciente **sem doença hepática prévia**, com início há menos de 26 semanas.
- **Causas:**
  - **paracetamol** (principal em países desenvolvidos);
  - hepatites virais (**A, B, E** — E grave em gestantes);
  - **drogas idiossincrásicas** (isoniazida, antiepilépticos, fitoterápicos, suplementos);
  - hepatite autoimune, **doença de Wilson** (hemólise, FA baixa), isquêmica, **fígado gorduroso agudo da gestação/HELLP**, Budd-Chiari.
- **Complicações:** **edema cerebral e hipertensão intracraniana** (amônia > 150 a 200), infecções, hipoglicemia, insuficiência renal, coagulopatia.

{FIG}

## Tratamento da IHA
- **UTI** e **contato precoce com centro de transplante**.
- **N-acetilcisteína:** **intoxicação por paracetamol** e também benefício em IHA não paracetamol em estágios iniciais de encefalopatia.
- **Tratar a causa:** antiviral (HBV), corticoide (autoimune), parto (gestação).
- **Medidas para hipertensão intracraniana:** cabeceira elevada, salina hipertônica/manitol, evitar hipotonia.
- **Critérios do King's College:** indicam **transplante hepático** (ex.: paracetamol com pH < 7,3 após ressuscitação, ou INR > 6,5 + creatinina > 3,4 + encefalopatia III/IV).

## Carcinoma hepatocelular (CHC)
- **Fatores de risco:** **cirrose** (qualquer causa), **hepatite B** (mesmo sem cirrose), hepatite C, álcool, MASLD, aflatoxina, hemocromatose.
- **Rastreio:** **ultrassom a cada 6 meses** (± alfafetoproteína) em cirróticos e grupos de risco de hepatite B.
- **Diagnóstico:** em cirrótico, nódulo ≥ 1 cm com **realce arterial (hiperrealce) e lavagem (washout) na fase portal/tardia** na TC ou RM multifásica — **LI-RADS 5** — dispensa biópsia.
- **Estadiamento BCLC** (considera tumor, função hepática — Child-Pugh — e performance status):
  - **muito precoce/precoce (0/A):** **ressecção**, **ablação** (radiofrequência/micro-ondas) ou **transplante** (critérios de Milão: 1 nódulo ≤ 5 cm ou até 3 nódulos ≤ 3 cm, sem invasão vascular);
  - **intermediário (B):** **quimioembolização (TACE)**;
  - **avançado (C):** **imunoterapia** (atezolizumabe + bevacizumabe; durvalumabe + tremelimumabe) ou inibidores de tirosina-quinase;
  - **terminal (D):** cuidados paliativos.

## ⚠️ Pegadinhas
- **IHA ≠ cirrose descompensada:** IHA é em fígado previamente sadio.
- **Hepatite B causa CHC mesmo sem cirrose.**
- **LI-RADS 5 no cirrótico não precisa de biópsia.**

## 🎯 Como cai na prova
Jovem após ingestão de 20 g de paracetamol, com INR 4, encefalopatia e pH 7,2. Conduta: **N-acetilcisteína, UTI e avaliação urgente para transplante** (critérios do King's College).

## 📚 Referências
- Wendon J et al. EASL Clinical Practical Guidelines on the management of acute (fulminant) liver failure. J Hepatol, 2017.
- Reig M et al. BCLC strategy for prognosis prediction and treatment recommendation: The 2022 update. J Hepatol, 2022.
- Singal AG et al. AASLD Practice Guidance on prevention, diagnosis, and treatment of hepatocellular carcinoma. Hepatology, 2023.''',
flash=[('Definição de insuficiência hepática aguda', 'INR ≥ 1,5 + encefalopatia sem hepatopatia prévia'), ('Principal causa de IHA em países desenvolvidos', 'Paracetamol'), ('Antídoto e tratamento na IHA por paracetamol', 'N-acetilcisteína'),
 ('Complicação mais temida da IHA', 'Edema cerebral/hipertensão intracraniana'), ('Critérios de transplante na IHA', 'King\'s College'), ('Rastreio de CHC', 'Ultrassom ± AFP a cada 6 meses'),
 ('Padrão de imagem do CHC', 'Realce arterial + washout (LI-RADS 5)'), ('CHC sem cirrose: vírus', 'Hepatite B'), ('Critérios de Milão', '1 nódulo ≤ 5 cm ou até 3 ≤ 3 cm, sem invasão vascular'), ('BCLC B: tratamento', 'Quimioembolização (TACE)'),
 ('BCLC C: tratamento', 'Imunoterapia (atezolizumabe + bevacizumabe)'), ('Wilson na IHA: pista', 'Hemólise com FA baixa')],
quest='''1. Jovem sem hepatopatia prévia ingeriu grande dose de paracetamol há 36 horas. Apresenta INR 5, encefalopatia grau III e pH 7,2 após reposição volêmica. Qual é a conduta?
*a) N-acetilcisteína, UTI e avaliação urgente para transplante hepático
b) Carvão ativado e alta
c) Corticoide
d) Lactulose isolada
e) Hemodiálise e alta
> Preenche critérios do King's College.

2. Cirrótico por hepatite C em rastreio tem nódulo de 3 cm com realce arterial e washout na RM. Qual é a conduta diagnóstica?
a) Biópsia obrigatória
*b) Diagnóstico de CHC pela imagem (LI-RADS 5), sem biópsia
c) Repetir ultrassom em 6 meses
d) Dosar CEA
e) PET-CT
> Em cirróticos, o padrão típico na imagem multifásica confirma CHC.

3. Qual é o intervalo recomendado para rastreio de CHC em cirróticos?
a) Anual
*b) A cada 6 meses
c) A cada 3 anos
d) Mensal
e) Não há rastreio
> Ultrassom semestral (± AFP).'''))

T.append(dict(
t='Síndrome nefrótica e síndrome nefrítica', m=N, d='Definições, principais glomerulopatias por idade, exames e tratamento em linhas gerais.',
cobre=[(N, 'Síndrome nefrótica e nefrítica'), ('Patologia Especial', 'Glomerulopatias (histologia)')],
fig=('quadro', 'Nefrótica × nefrítica', [
  ('Síndrome nefrótica', 'sky', ['Proteinúria > 3,5 g/dia (criança > 50 mg/kg/dia)', 'Hipoalbuminemia, edema, dislipidemia', 'Lipidúria (cilindros graxos)', 'Trombose (veia renal), infecções']),
  ('Síndrome nefrítica', 'red', ['Hematúria dismórfica, cilindros hemáticos', 'HAS, edema, oligúria', 'Perda de função renal', 'Proteinúria < 3,5 g']),
  ('Glomerulonefrite rapidamente progressiva', 'lilac', ['Perda rápida de função (dias a semanas)', 'Crescentes na biópsia', 'Anti-MBG, ANCA, imunocomplexos', 'Urgência: pulso de corticoide'])], 'KDIGO 2021 (doenças glomerulares); KDIGO 2025 (nefropatia por IgA/ANCA — conferir)'),
corpo='''## Síndrome nefrótica — causas por idade
- **Criança:** **doença de lesões mínimas** (~80%) — responde a corticoide; biópsia só se atípica ou corticorresistente.
- **Adulto:**
  - **glomeruloesclerose segmentar e focal (GESF)** — comum em negros, HIV, obesidade;
  - **nefropatia membranosa** — **anticorpo anti-PLA2R**; associada a neoplasias, hepatite B, LES, drogas; **maior risco de trombose de veia renal**;
  - secundárias: **diabetes** (a causa mais comum no geral), **amiloidose**, lúpus (classe V).

{FIG}

## Síndrome nefrítica — causas
- **Glomerulonefrite pós-estreptocócica (GNPE):**
  - criança 1 a 3 semanas após **faringite** ou 3 a 6 semanas após **impetigo**;
  - **C3 baixo** (normaliza em 6 a 8 semanas), ASLO alto;
  - tratamento de **suporte** (restrição de sal e água, diurético, anti-hipertensivo); bom prognóstico.
- **Nefropatia por IgA (doença de Berger):** **a glomerulopatia primária mais comum no mundo**; hematúria macroscópica **concomitante** (1 a 2 dias) à infecção respiratória; complemento normal.
- **Nefrite lúpica** (complemento baixo, anti-DNA), **vasculites ANCA**, **síndrome de Goodpasture (anti-MBG** — hemorragia pulmonar + GN), glomerulonefrite membranoproliferativa (hepatite C, crioglobulinemia — complemento baixo).

## Complemento ajuda a diferenciar
- **Baixo:** GNPE, lúpus, membranoproliferativa/crioglobulinemia, endocardite.
- **Normal:** nefropatia por IgA, vasculites ANCA, anti-MBG.

## Tratamento em linhas gerais
- **Medidas gerais da nefrótica:** **IECA/BRA** (reduz proteinúria), restrição de sal, **diurético**, **estatina**, anticoagulação em selecionados (membranosa com albumina muito baixa), vacinas.
- **Lesões mínimas:** prednisona.
- **Membranosa:** risco alto → **rituximabe** ou ciclofosfamida + corticoide.
- **GESF primária:** corticoide/inibidores de calcineurina.
- **Nefropatia por IgA:** IECA/BRA, iSGLT2; imunossupressão/novas drogas em risco alto.
- **GN rapidamente progressiva:** **pulso de metilprednisolona** + ciclofosfamida ou rituximabe; **plasmaférese** no anti-MBG.
- **iSGLT2** reduzem progressão em DRC proteinúrica de várias causas.

## ⚠️ Pegadinhas
- **Hematúria sincrônica à infecção** = IgA; **após 1 a 3 semanas** = pós-estreptocócica.
- **Síndrome nefrótica em criança**: tratar com corticoide sem biópsia inicial.
- **Membranosa:** lembrar neoplasia oculta em idosos.

## 🎯 Como cai na prova
Criança de 7 anos com edema, urina "cor de coca-cola" e HAS 2 semanas após amigdalite; C3 baixo. Diagnóstico: **GNPE**; tratamento de suporte.

## 📚 Referências
- KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases. Kidney Int, 2021.
- Rovin BH et al. KDIGO 2024 Clinical Practice Guideline for the Management of Lupus Nephritis; KDIGO 2025 IgA Nephropathy (conferir).
- Johnson RJ, Feehally J, Floege J. Comprehensive Clinical Nephrology. 7ª ed. Elsevier, 2023.''',
flash=[('Proteinúria nefrótica no adulto', '> 3,5 g/dia'), ('Causa de nefrótica mais comum na criança', 'Doença de lesões mínimas'), ('Anticorpo da nefropatia membranosa', 'Anti-PLA2R'),
 ('Nefrótica com maior risco de trombose de veia renal', 'Nefropatia membranosa'), ('Glomerulopatia primária mais comum no mundo', 'Nefropatia por IgA'), ('Hematúria concomitante à infecção respiratória', 'Nefropatia por IgA'),
 ('GNPE: intervalo após faringite', '1 a 3 semanas'), ('GNPE: complemento', 'C3 baixo, normaliza em 6 a 8 semanas'), ('GN com complemento normal', 'IgA, ANCA, anti-MBG'), ('Hemorragia pulmonar + GN', 'Goodpasture (anti-MBG) ou vasculite ANCA'),
 ('Tratamento da GNPE', 'Suporte (sal, diurético, anti-hipertensivo)'), ('Droga para reduzir proteinúria', 'IECA/BRA (e iSGLT2)')],
quest='''1. Criança de 6 anos com edema periorbital, urina escura e PA elevada, 2 semanas após amigdalite. C3 baixo e ASLO elevado. Qual é o tratamento?
*a) Suporte: restrição de sal e água, diurético e anti-hipertensivo
b) Pulso de metilprednisolona
c) Ciclofosfamida
d) Biópsia renal imediata obrigatória
e) Plasmaférese
> GNPE tem bom prognóstico com tratamento de suporte.

2. Adulto jovem com hematúria macroscópica no segundo dia de uma infecção de vias aéreas superiores, complemento normal. Qual é a hipótese?
a) Glomerulonefrite pós-estreptocócica
*b) Nefropatia por IgA
c) Nefrite lúpica
d) Síndrome de Alport obrigatoriamente
e) Nefropatia membranosa
> A hematúria sincrônica à infecção é típica da IgA.

3. Criança de 4 anos com edema generalizado, proteinúria maciça, albumina 1,8 g/dL, sem hematúria nem HAS. Qual é a conduta?
a) Biópsia renal antes de tratar
*b) Prednisona (provável doença de lesões mínimas)
c) Ciclofosfamida
d) Rituximabe
e) Apenas diurético
> Lesões mínimas responde a corticoide; biópsia se corticorresistente ou atípica.'''))

T.append(dict(
t='Infecção do trato urinário no adulto', m=N, d='Cistite, pielonefrite, bacteriúria assintomática, ITU na gestante e no homem, escolha do antibiótico.',
cobre=[(N, 'Infecção urinária')],
fig=('quadro', 'ITU: quem é quem', [
  ('Cistite não complicada (mulher)', 'mint', ['Disúria, polaciúria, urgência; sem febre', 'Diagnóstico clínico', 'Nitrofurantoína 5 dias, fosfomicina dose única']),
  ('Pielonefrite', 'red', ['Febre, dor lombar, Giordano +', 'Urocultura sempre', 'Quinolona 7 dias ou ceftriaxona; internar se grave']),
  ('Bacteriúria assintomática', 'sky', ['Tratar APENAS: gestante e antes de procedimento urológico com sangramento de mucosa', 'Não tratar: idoso, diabético, sonda']),
  ('ITU complicada', 'sun', ['Homem, gestante, obstrução, sonda, imunossupressão', 'Urocultura; tratamento mais longo'])], 'IDSA 2010 (cistite/pielonefrite); IDSA 2019 (bacteriúria assintomática); EAU 2025; SBU'),
corpo='''## Agentes
- **Escherichia coli** (70 a 90%), Staphylococcus saprophyticus (mulher jovem), Klebsiella, Proteus (cálculos de estruvita — urina alcalina), Enterococcus.

## Cistite não complicada (mulher não gestante)
- **Quadro:** disúria, polaciúria, urgência, dor suprapúbica, hematúria; **sem febre nem dor lombar**.
- **Diagnóstico clínico**; urina tipo 1 e urocultura não obrigatórias (pedir se recorrente, dúvida ou falha).
- **Tratamento (exemplos; ajustar à resistência local):**
  - **nitrofurantoína** 100 mg 6/6 h (ou macrocristais 12/12 h) por **5 dias**;
  - **fosfomicina 3 g dose única**;
  - sulfametoxazol-trimetoprima 3 dias se resistência local < 20%;
  - **evitar quinolonas** na cistite simples (reservar; efeitos adversos).

{FIG}

## Pielonefrite
- **Febre, calafrios, dor lombar, punho-percussão (Giordano) positiva**, náuseas; pode ter sintomas de cistite.
- **Urocultura** sempre; hemoculturas se grave.
- **Ambulatorial:** ciprofloxacino 7 dias (se resistência baixa) ou cefalosporina/ceftriaxona inicial.
- **Internar:** sepse, vômitos, gestante, falha ambulatorial, obstrução.
- **Imagem (ultrassom/TC):** sem melhora em 48 a 72 h, suspeita de obstrução ou abscesso, sepse.
- **Pielonefrite obstrutiva** (cálculo + febre): **desobstrução urgente** (duplo J ou nefrostomia).

## Bacteriúria assintomática
- **Urocultura ≥ 10⁵ UFC/mL sem sintomas.**
- **Rastrear e tratar somente:** **gestantes** e antes de **procedimento urológico** com sangramento de mucosa.
- **Não tratar:** idosos, diabéticos, lesados medulares, pacientes com sonda vesical (aumenta resistência).

## Situações especiais
- **Gestante:** urocultura no pré-natal; cistite e bacteriúria tratadas com amoxicilina, cefalexina, fosfomicina ou nitrofurantoína (evitar no termo); pielonefrite → internar e ceftriaxona.
- **Homem:** ITU é considerada complicada; investigar próstata (prostatite); tratar 7 a 14 dias.
- **Sonda vesical:** trocar a sonda e tratar só se sintomático.
- **ITU recorrente** (≥ 2 em 6 meses ou ≥ 3 em 1 ano): medidas comportamentais, **estrogênio vaginal** na pós-menopausa, profilaxia antibiótica contínua ou pós-coito, metenamina.

## ⚠️ Pegadinhas
- **Nitrofurantoína não serve para pielonefrite** (não atinge níveis teciduais renais).
- **Idoso com urina turva/cheiro forte sem sintomas** não tem indicação de antibiótico.
- **Fosfomicina:** só cistite.

## 🎯 Como cai na prova
Mulher de 25 anos com disúria e polaciúria há 2 dias, afebril. Conduta: **nitrofurantoína por 5 dias ou fosfomicina dose única**, sem necessidade de urocultura.

## 📚 Referências
- Gupta K et al. International Clinical Practice Guidelines for the Treatment of Acute Uncomplicated Cystitis and Pyelonephritis in Women (IDSA/ESCMID). Clin Infect Dis, 2011.
- Nicolle LE et al. Clinical Practice Guideline for the Management of Asymptomatic Bacteriuria: 2019 Update by IDSA. Clin Infect Dis, 2019.
- European Association of Urology. Guidelines on Urological Infections, 2025.''',
flash=[('Agente mais comum de ITU', 'E. coli'), ('Cistite: tratamento com dose única', 'Fosfomicina 3 g'), ('Duração da nitrofurantoína na cistite', '5 dias'),
 ('Nitrofurantoína trata pielonefrite?', 'Não'), ('Sinais de pielonefrite', 'Febre, dor lombar, Giordano positivo'), ('Pielonefrite: duração com quinolona', '7 dias'),
 ('Bacteriúria assintomática: quando tratar', 'Gestante e antes de procedimento urológico com sangramento'), ('Bacteriúria em idoso ou com sonda', 'Não tratar'), ('Pielonefrite + cálculo obstrutivo', 'Desobstrução urgente (duplo J ou nefrostomia)'), ('ITU no homem', 'Complicada; 7 a 14 dias'),
 ('Proteus e cálculo', 'Estruvita, urina alcalina')],
quest='''1. Mulher de 28 anos, não gestante, com disúria e polaciúria há 1 dia, sem febre nem dor lombar. Qual é a conduta?
*a) Nitrofurantoína por 5 dias ou fosfomicina em dose única, sem necessidade de exames
b) Ciprofloxacino por 14 dias
c) Urocultura e aguardar o resultado para tratar
d) Internação e ceftriaxona
e) Ultrassom de vias urinárias
> Cistite não complicada: diagnóstico clínico e tratamento curto.

2. Idoso de 82 anos, institucionalizado, assintomático, com urocultura de 10⁵ UFC/mL de E. coli. Qual é a conduta?
a) Ciprofloxacino por 7 dias
b) Nitrofurantoína por 5 dias
*c) Não tratar
d) Internar para antibiótico IV
e) Trocar o antibiótico a cada mês
> Bacteriúria assintomática no idoso não deve ser tratada.

3. Paciente com febre, dor lombar, leucocitose e ultrassom com hidronefrose por cálculo ureteral. Qual é a conduta além do antibiótico?
a) Observação
*b) Desobstrução urgente da via urinária (duplo J ou nefrostomia)
c) Litotripsia extracorpórea imediata
d) Alfabloqueador e alta
e) Aumentar a hidratação e aguardar a eliminação
> Pielonefrite obstrutiva é emergência urológica.'''))

T.append(dict(
t='Litíase urinária', m='Urologia', d='Cólica renal, diagnóstico por TC sem contraste, analgesia, terapia expulsiva, indicações de intervenção e prevenção.',
cobre=[('Urologia', 'Litíase urinária'), (N, 'Litíase renal')],
fig=('fluxo', 'Cólica renal', [
  ('Dor lombar em cólica irradiada para a virilha/genitália, agitação, hematúria', 'sky'),
  ('TC de abdome sem contraste (baixa dose) · ultrassom em gestante e criança', 'white'),
  ('Analgesia: AINE (1ª linha) ± opioide · antiemético', 'mint'),
  [('Cálculo ≤ 10 mm, sem complicação:\nterapia expulsiva (tansulosina)\nreavaliar em 4 a 6 semanas', 'sun'), ('Infecção + obstrução, rim único,\nLRA ou dor refratária:\ndesobstrução URGENTE', 'red')],
  ('Tratamento definitivo: LECO, ureteroscopia ou nefrolitotripsia percutânea', 'lilac')], 'EAU Guidelines on Urolithiasis 2025; AUA 2016/2019'),
corpo='''## Tipos de cálculo
| Tipo | Frequência / causa | Pista |
|---|---|---|
| **Oxalato de cálcio** | ~80%; hipercalciúria, hiperoxalúria (doença de Crohn), hipocitratúria | Radiopaco |
| **Ácido úrico** | Gota, urina ácida, síndrome metabólica | **Radiotransparente** na radiografia (visível na TC); dissolve com alcalinização |
| **Estruvita** | **Infecção por germes produtores de urease (Proteus)** | Cálculo coraliforme, urina alcalina |
| **Cistina** | Cistinúria (genética) | Cristais hexagonais |

{FIG}

## Quadro e diagnóstico
- **Cólica renal:** dor lombar intensa, **em cólica**, irradiada para flanco, virilha, testículo/grande lábio; inquietude; náuseas; **hematúria**.
- **TC de abdome sem contraste** (baixa dose): padrão-ouro.
- **Ultrassom:** gestantes, crianças, seguimento (hidronefrose).
- **Exames:** urina tipo 1, urocultura se suspeita de infecção, creatinina.

## Tratamento da crise
- **AINE** (diclofenaco, cetoprofeno) é a **1ª linha** (se função renal permite); opioide como complemento.
- **Hidratação venosa forçada não acelera** a eliminação.
- **Chance de eliminação espontânea:** alta para cálculos < 5 mm; menor para > 10 mm.
- **Terapia expulsiva:** **tansulosina** (alfabloqueador) para cálculos ureterais distais de 5 a 10 mm.

## Indicações de intervenção urgente
- **Infecção com obstrução** (pielonefrite obstrutiva, sepse) → **desobstrução** (duplo J ou nefrostomia) + antibiótico; tratamento do cálculo depois.
- **Rim único obstruído**, **LRA**, **anúria**, dor ou vômitos refratários.

## Tratamento definitivo
- **Litotripsia extracorpórea (LECO):** cálculos renais < 2 cm.
- **Ureteroscopia flexível/semirrígida com laser:** cálculos ureterais e renais.
- **Nefrolitotripsia percutânea:** cálculos renais > 2 cm, coraliformes.

## Prevenção
- **Ingestão hídrica** para diurese > 2 a 2,5 L/dia.
- **Reduzir sódio e proteína animal**; **não restringir cálcio** da dieta (paradoxalmente aumenta oxalato).
- **Tiazídico** (hipercalciúria), **citrato de potássio** (hipocitratúria, ácido úrico), **alopurinol** (hiperuricosúria).
- **Avaliação metabólica** (urina de 24 h) em recorrentes ou de alto risco.

## ⚠️ Pegadinhas
- **Restringir cálcio aumenta** o risco de litíase por oxalato.
- **Ácido úrico** não aparece na radiografia simples.
- **Febre + cálculo obstrutivo = urgência.**

## 🎯 Como cai na prova
Cólica renal com cálculo de 4 mm no ureter distal, sem febre, função renal normal. Conduta: **AINE, tansulosina e seguimento**.

## 📚 Referências
- European Association of Urology. EAU Guidelines on Urolithiasis, 2025.
- Pearle MS et al. Medical Management of Kidney Stones: AUA Guideline, 2014/2019; Assimos D et al. Surgical Management of Stones: AUA/Endourology Society Guideline, 2016.''',
flash=[('Tipo de cálculo mais comum', 'Oxalato de cálcio'), ('Cálculo radiotransparente', 'Ácido úrico'), ('Cálculo coraliforme por infecção', 'Estruvita (Proteus, urease)'),
 ('Exame padrão-ouro na cólica renal', 'TC de abdome sem contraste'), ('Analgesia de 1ª linha', 'AINE'), ('Terapia expulsiva', 'Tansulosina (cálculos ureterais distais 5 a 10 mm)'),
 ('Cálculo + febre + obstrução', 'Desobstrução urgente + antibiótico'), ('Cálculo renal > 2 cm', 'Nefrolitotripsia percutânea'), ('Restringir cálcio na dieta?', 'Não (aumenta oxalato)'), ('Droga para hipercalciúria', 'Tiazídico'),
 ('Hidratação venosa forçada acelera eliminação?', 'Não')],
quest='''1. Homem com cólica renal à direita. TC: cálculo de 5 mm no ureter distal, sem hidronefrose importante, afebril, creatinina normal. Qual é a conduta?
*a) AINE, tansulosina e seguimento
b) Nefrostomia de urgência
c) Nefrolitotripsia percutânea
d) Hidratação venosa de 4 L para "empurrar" o cálculo
e) Antibiótico por 14 dias
> Cálculo pequeno não complicado: terapia expulsiva.

2. Paciente com cólica renal, febre de 39 °C, calafrios e cálculo obstrutivo de 8 mm. Qual é a conduta?
a) Tansulosina e alta
b) LECO imediata
*c) Antibiótico e desobstrução urgente com cateter duplo J ou nefrostomia
d) Apenas analgesia
e) Ureteroscopia com fragmentação no mesmo momento, sem drenagem
> Infecção com obstrução: drenar primeiro.

3. Paciente com nefrolitíase recorrente por oxalato de cálcio pergunta sobre dieta. Qual orientação é correta?
a) Cortar todos os laticínios
*b) Aumentar a ingestão de água, reduzir sal e proteína animal, manter cálcio dietético normal
c) Aumentar a proteína animal
d) Suplementar vitamina C em altas doses
e) Restringir líquidos
> Restringir cálcio aumenta a absorção de oxalato.'''))

T.append(dict(
t='Doença renal do diabetes', m=N, d='Rastreio (TFG e albuminúria), estadiamento e proteção renal com IECA/BRA, iSGLT2, finerenona e agonistas de GLP-1.',
cobre=[(N, 'Doença renal do diabetes')],
fig=('quadro', 'Os 4 pilares de proteção renal no DM2', [
  ('IECA ou BRA', 'sky', ['Dose máxima tolerada', 'Se albuminúria e/ou HAS', 'Não associar IECA + BRA']),
  ('iSGLT2', 'mint', ['TFG ≥ 20 mL/min', 'Reduz progressão e eventos CV', 'Independe da glicemia']),
  ('Finerenona', 'sun', ['Antagonista mineralocorticoide não esteroide', 'Albuminúria persistente apesar de IECA/BRA', 'Monitorar potássio']),
  ('Agonista de GLP-1', 'lilac', ['Semaglutida (FLOW)', 'Reduz eventos renais e CV', 'Também para glicemia e peso'])], 'KDIGO 2022 (diabetes e DRC); KDIGO 2024; ADA 2026'),
corpo='''## Conceito
- **Doença renal do diabetes (DRD):** principal causa de DRC e de entrada em diálise no Brasil e no mundo.
- **Definida por:** **albuminúria** persistente e/ou **TFG < 60 mL/min/1,73 m²** por > 3 meses em diabético, sem outra causa aparente.

## Rastreio
- **DM1:** a partir de 5 anos do diagnóstico; **DM2:** **ao diagnóstico**. Depois **anual**.
- **Exames:** **TFG** (CKD-EPI) + **relação albumina/creatinina em amostra isolada (RAC)**.
- **Albuminúria confirmada** em 2 de 3 amostras em 3 a 6 meses (exercício, febre, ITU e descompensação elevam transitoriamente).
- **Classificação (KDIGO):** G1 a G5 pela TFG; A1 (< 30 mg/g), A2 (30 a 300), A3 (> 300).

{FIG}

## Quando pensar em outra causa (e biopsiar)
- **Ausência de retinopatia** (especialmente no DM1), **hematúria** com dismorfismo, sedimento ativo, **queda rápida da TFG**, proteinúria de início súbito/síndrome nefrótica abrupta, sinais de doença sistêmica.

## Tratamento
- **Controle glicêmico** individualizado (HbA1c ~7%), **PA < 130/80** (KDIGO: PAS < 120 quando tolerado — confira), **estatina**, cessar tabagismo.
- **IECA ou BRA** em dose máxima tolerada se albuminúria (A2/A3) — **nunca associar** os dois.
- **iSGLT2 (dapagliflozina, empagliflozina, canagliflozina):** para todos com TFG ≥ 20 (manter até diálise); reduzem progressão e IC.
- **Finerenona:** albuminúria persistente (≥ 30 mg/g) apesar de IECA/BRA, com K normal.
- **Agonista de GLP-1 (semaglutida):** reduz eventos renais (estudo FLOW) e cardiovasculares.
- **Metformina:** ajustar dose com TFG 30 a 45; **suspender se < 30**.
- **Evitar nefrotóxicos** (AINE, contraste sem preparo).

## Monitorização
- **Potássio e creatinina** 2 a 4 semanas após iniciar IECA/BRA/finerenona.
- **Queda inicial da TFG até 30%** com IECA/BRA/iSGLT2 é esperada (hemodinâmica) e não exige suspensão.

## ⚠️ Pegadinhas
- **IECA + BRA juntos:** mais hipercalemia e LRA, sem benefício.
- **iSGLT2 reduz a TFG no início** — não suspender por isso.
- **DM1 sem retinopatia com proteinúria:** investigar outra nefropatia.

## 🎯 Como cai na prova
Diabético tipo 2 com TFG 48 e RAC 450 mg/g em uso de losartana em dose máxima. Próximo passo: **associar iSGLT2** (e considerar finerenona/GLP-1).

## 📚 Referências
- KDIGO 2022 Clinical Practice Guideline for Diabetes Management in CKD. Kidney Int, 2022.
- KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD. Kidney Int, 2024.
- Perkovic V et al. Effects of Semaglutide on Chronic Kidney Disease in Patients with Type 2 Diabetes (FLOW). N Engl J Med, 2024.
- American Diabetes Association. Standards of Care in Diabetes — 2026, seção 11.''',
flash=[('Principal causa de diálise', 'Doença renal do diabetes'), ('Rastreio no DM2: quando começar', 'Ao diagnóstico, depois anual'), ('Exames de rastreio renal no DM', 'TFG + relação albumina/creatinina'),
 ('Albuminúria A2', '30 a 300 mg/g'), ('Albuminúria A3', '> 300 mg/g'), ('Pilares de proteção renal no DM2', 'IECA/BRA, iSGLT2, finerenona, agonista de GLP-1'),
 ('iSGLT2: TFG mínima para iniciar', '≥ 20 mL/min'), ('Associar IECA + BRA?', 'Não'), ('Metformina com TFG < 30', 'Suspender'), ('Queda inicial esperada da TFG com IECA/iSGLT2', 'Até 30%'),
 ('Pista de outra nefropatia no DM', 'Ausência de retinopatia, hematúria dismórfica, queda rápida da TFG')],
quest='''1. Diabético tipo 2, TFG 52 e relação albumina/creatinina de 380 mg/g, em uso de losartana 100 mg e metformina. Qual medida reduz a progressão da doença renal?
*a) Associar inibidor de SGLT2
b) Associar enalapril à losartana
c) Suspender a metformina
d) Restringir proteína para 0,3 g/kg
e) Iniciar AINE
> iSGLT2 reduz progressão da DRC no diabético.

2. Após iniciar dapagliflozina, a creatinina sobe de 1,4 para 1,6 mg/dL (queda de 15% da TFG). Qual é a conduta?
a) Suspender imediatamente
*b) Manter, pois a queda inicial é esperada e hemodinâmica
c) Associar diurético
d) Iniciar diálise
e) Trocar por sulfonilureia
> Quedas de até 30% são esperadas no início.

3. Em qual situação deve-se suspeitar de nefropatia não diabética em diabético?
a) Albuminúria progressiva com retinopatia
*b) Síndrome nefrótica de início abrupto, hematúria dismórfica e ausência de retinopatia
c) Diabetes há mais de 10 anos
d) HAS associada
e) Obesidade
> Esses achados indicam investigar outra causa (possível biópsia).'''))
