# Lote 8 — Endocrinologia e Hematologia (restantes)
T = []
E = 'Endocrinologia e Metabologia'; HE = 'Hematologia'

T.append(dict(
t='Diabetes tipo 1 e insulinoterapia', m=E, d='Diagnóstico do DM1, esquemas basal-bolus, tipos de insulina, ajuste de dose, hipoglicemia e tecnologia.',
cobre=[(E, 'Diabetes tipo 1 e insulinoterapia')],
fig=('quadro', 'Insulinas: perfil de ação', [
  ('Ultrarrápidas (bolus)', 'pink', ['Lispro, asparte, glulisina', 'Início 5 a 15 min · pico 1 h · duração 3 a 5 h', 'Aplicar imediatamente antes da refeição']),
  ('Regular (rápida)', 'sun', ['Início 30 min · pico 2 a 3 h · duração 6 a 8 h', 'Aplicar 30 min antes da refeição', 'Única IV (cetoacidose)']),
  ('NPH (intermediária)', 'sky', ['Pico 4 a 10 h · duração 10 a 16 h', '2 a 3 doses/dia', 'Mais hipoglicemia noturna']),
  ('Análogos basais', 'mint', ['Glargina U100/U300, detemir, degludeca', 'Sem pico; 20 a 42 h', 'Menos hipoglicemia noturna'])], 'Diretriz SBD 2025; ADA Standards of Care 2026'),
corpo='''## Diagnóstico
- **Destruição autoimune das células β** → deficiência absoluta de insulina.
- **Quadro típico:** criança/adolescente ou adulto jovem com **poliúria, polidipsia, perda de peso**; frequentemente abre com **cetoacidose diabética**.
- **Autoanticorpos:** anti-GAD, anti-IA2, anti-insulina, anti-ZnT8; **peptídeo C baixo**.
- **LADA:** diabetes autoimune latente do adulto — parece DM2, mas com anticorpos e progressão para insulina.

{FIG}

## Esquema basal-bolus (padrão)
- **Dose total diária inicial:** cerca de **0,4 a 0,5 U/kg/dia** (varia com puberdade, peso, atividade).
- **~50% basal** (glargina, degludeca, detemir ou NPH) + **~50% bolus** divididos nas refeições.
- **Bolus prandial** pela **contagem de carboidratos** (relação insulina/carboidrato, ex.: 1 U para 15 g) + **fator de correção/sensibilidade** (ex.: 1 U reduz 50 mg/dL; regra aproximada 1.800 ÷ dose total com ultrarrápida).
- **Bomba de insulina (SICI)** e **sistemas de alça fechada (pâncreas artificial híbrido)**: melhor controle e menos hipoglicemia em selecionados.
- **Monitorização contínua de glicose (CGM):** meta **tempo no alvo (70 a 180 mg/dL) > 70%**, tempo abaixo de 70 < 4%.

## Metas (linhas gerais)
- **HbA1c < 7%** para a maioria (individualizar; < 6,5% se seguro).
- **Glicemia pré-prandial 80 a 130 mg/dL**; pós-prandial < 180 mg/dL.

## Ajustes
- **Hiperglicemia de jejum:** aumentar basal noturna; afastar **fenômeno do alvorecer** (hormônios contrarreguladores) × **efeito Somogyi** (hipoglicemia de madrugada seguida de rebote — **reduzir** a dose noturna).
- **Exercício:** reduzir bolus anterior, carboidrato extra, monitorizar.
- **Dias de doença:** **nunca suspender a insulina basal**; medir cetonas; hidratar.

## Hipoglicemia
- **Nível 1:** < 70 mg/dL; **nível 2:** < 54; **nível 3:** alteração de consciência que exige ajuda.
- **Regra dos 15:** **15 g de carboidrato rápido**, reavaliar em 15 min.
- **Inconsciente:** **glucagon** (IM, SC ou intranasal) ou **glicose 50% IV**.
- **Hipoglicemia sem aviso:** afrouxar metas, CGM com alarmes.

## Rastreios no DM1
- **Tireoidite autoimune** (TSH), **doença celíaca**, retinopatia, nefropatia, neuropatia, lipídios.
- **Teplizumabe:** retarda o início do DM1 em estágio 2 (anticorpos + disglicemia) — aprovado nos EUA; confira disponibilidade.

## ⚠️ Pegadinhas
- **DM1 não usa antidiabético oral como base** (insulina é obrigatória).
- **Somogyi:** reduzir insulina noturna; **alvorecer:** aumentar/ajustar.
- **Lipodistrofia** por aplicação no mesmo local: rodiziar.

## 🎯 Como cai na prova
Adolescente com DM1 e glicemias de jejum altas; glicemia às 3 h de 50 mg/dL. Diagnóstico: **efeito Somogyi** → **reduzir a insulina basal noturna**.

## 📚 Referências
- Sociedade Brasileira de Diabetes. Diretriz Oficial da SBD, 2025 (capítulos de DM1 e insulinoterapia).
- American Diabetes Association. Standards of Care in Diabetes — 2026. Diabetes Care, 2026.
- Battelino T et al. Clinical Targets for Continuous Glucose Monitoring Data Interpretation. Diabetes Care, 2019.''',
flash=[('Fisiopatologia do DM1', 'Destruição autoimune das células β'), ('Anticorpos do DM1', 'Anti-GAD, anti-IA2, anti-insulina, anti-ZnT8'), ('Dose inicial de insulina no DM1', '0,4 a 0,5 U/kg/dia'),
 ('Divisão basal-bolus', '~50% basal e ~50% bolus'), ('Insulinas ultrarrápidas', 'Lispro, asparte, glulisina'), ('Única insulina usada IV na CAD', 'Regular'),
 ('Meta de tempo no alvo (CGM)', '> 70% entre 70 e 180 mg/dL'), ('Efeito Somogyi', 'Hipoglicemia de madrugada com rebote → reduzir insulina noturna'), ('Fenômeno do alvorecer', 'Hiperglicemia matinal por hormônios contrarreguladores'), ('Regra dos 15', '15 g de carboidrato, reavaliar em 15 min'),
 ('Hipoglicemia grave fora do hospital', 'Glucagon'), ('Dias de doença no DM1', 'Nunca suspender a insulina basal'), ('Rastreios associados ao DM1', 'Tireoidite autoimune e doença celíaca')],
quest='''1. Adolescente com DM1 em uso de NPH à noite apresenta glicemia de jejum de 250 mg/dL; a medida às 3 h mostra 48 mg/dL. Qual é a conduta?
a) Aumentar a NPH noturna
*b) Reduzir a NPH noturna (efeito Somogyi)
c) Suspender a insulina rápida
d) Iniciar metformina
e) Manter e repetir em 1 mês
> Hipoglicemia de madrugada com rebote.

2. Paciente com DM1 encontrado inconsciente em casa pela família, com glicemia capilar de 35 mg/dL. Qual é a conduta domiciliar?
a) Dar suco pela boca
*b) Glucagon IM, SC ou intranasal
c) Insulina rápida
d) Aguardar o SAMU sem intervir
e) Água com açúcar forçada
> Não oferecer nada por via oral a paciente inconsciente.

3. Qual é a recomendação em dias de doença (febre, vômitos) no DM1?
a) Suspender toda a insulina
*b) Manter a insulina basal, monitorizar glicemia e cetonas e hidratar
c) Suspender a basal e manter só a rápida
d) Trocar por antidiabético oral
e) Dobrar a insulina basal sempre
> Suspender a basal precipita cetoacidose.'''))

T.append(dict(
t='Nódulo de tireoide', m=E, d='Avaliação com TSH e ultrassom (TI-RADS), indicação de PAAF, classificação de Bethesda e conduta cirúrgica.',
cobre=[(E, 'Nódulo de tireoide'), ('Cirurgia de Cabeça e Pescoço', 'Nódulo de tireoide (cirurgia)')],
fig=('fluxo', 'Nódulo tireoidiano', [
  ('Nódulo palpável ou incidental → TSH + ultrassom', 'sky'),
  [('TSH baixo: cintilografia\n(nódulo quente = raramente maligno,\nsem PAAF)', 'mint'), ('TSH normal/alto: ultrassom\nTI-RADS define PAAF pelo tamanho', 'sun')],
  ('PAAF → citologia de Bethesda (I a VI)', 'lilac'),
  ('I: repetir · II benigno: seguir · III/IV: molecular/repetir/lobectomia · V/VI: cirurgia', 'pink')], 'ATA 2015 (atualização 2025); ACR TI-RADS 2017; SBEM'),
corpo='''## Epidemiologia
- **Muito comum** (até 50% em ultrassom); **maioria benigna** (~90 a 95%).
- **Fatores de risco para câncer:** radiação cervical na infância, história familiar (carcinoma medular — NEM 2), extremos de idade, sexo masculino, crescimento rápido, nódulo endurecido e fixo, rouquidão, linfonodos cervicais.

{FIG}

## Ultrassom: achados suspeitos (ACR TI-RADS)
- **Sólido hipoecoico**, **microcalcificações**, **margens irregulares/infiltrativas**, **mais alto que largo**, extensão extratireoidiana, linfonodos suspeitos.
- **PAAF conforme TI-RADS:** TR5 ≥ 1 cm; TR4 ≥ 1,5 cm; TR3 ≥ 2,5 cm; TR1-2 não.
- **Cistos puros e espongiformes:** benignos (não puncionar).

## Bethesda (citologia)
| Categoria | Significado | Conduta geral |
|---|---|---|
| I | Não diagnóstica | Repetir PAAF |
| II | Benigna | Seguimento com ultrassom |
| III | Atipia de significado indeterminado | Repetir, teste molecular ou cirurgia |
| IV | Neoplasia folicular | Teste molecular ou lobectomia diagnóstica |
| V | Suspeita de malignidade | Cirurgia |
| VI | Maligna | Cirurgia |

## Câncer de tireoide
- **Papilífero** (~80 a 85%): disseminação **linfática**, excelente prognóstico; corpos psamomatosos, núcleos em "olho da órfã Annie".
- **Folicular:** disseminação **hematogênica** (osso, pulmão); diagnóstico exige **invasão capsular/vascular** (não se faz pela PAAF).
- **Medular:** células C, **calcitonina** e CEA; **NEM 2 (RET)** → rastrear feocromocitoma antes da cirurgia; tireoidectomia total.
- **Anaplásico:** idosos, crescimento rapidíssimo, péssimo prognóstico.

## Tratamento do carcinoma diferenciado
- **Lobectomia** em tumores de baixo risco 1 a 4 cm selecionados; **tireoidectomia total** em tumores maiores, extensão extratireoidiana, metástases ou alto risco.
- **Microcarcinoma papilífero (< 1 cm) de baixo risco:** **vigilância ativa** é opção.
- **Radioiodo (I-131)** conforme risco; **TSH suprimido** nos de maior risco; **tireoglobulina** como marcador de seguimento após tireoidectomia total.

## Complicações da tireoidectomia
- **Hipoparatireoidismo/hipocalcemia** (parestesias, Chvostek, Trousseau) — a mais comum.
- **Lesão do nervo laríngeo recorrente** (rouquidão; bilateral → estridor e insuficiência respiratória).
- **Hematoma cervical** com compressão da via aérea → **abrir a ferida à beira do leito**.

## ⚠️ Pegadinhas
- **TSH baixo → cintilografia antes da PAAF.**
- **Carcinoma folicular** não se diagnostica na PAAF (Bethesda IV).
- **Carcinoma medular:** rastrear feocromocitoma antes de operar.

## 🎯 Como cai na prova
Nódulo de 1,8 cm, sólido, hipoecoico, com microcalcificações, TSH normal. Conduta: **PAAF**; Bethesda VI → **cirurgia**.

## 📚 Referências
- Haugen BR et al. 2015 American Thyroid Association Management Guidelines for Adult Patients with Thyroid Nodules and Differentiated Thyroid Cancer. Thyroid, 2016 (atualização ATA 2025 — conferir).
- Tessler FN et al. ACR Thyroid Imaging, Reporting and Data System (TI-RADS). J Am Coll Radiol, 2017.
- Ali SZ et al. The 2023 Bethesda System for Reporting Thyroid Cytopathology. Thyroid, 2023.''',
flash=[('Primeiros exames no nódulo de tireoide', 'TSH e ultrassom'), ('TSH baixo com nódulo', 'Cintilografia (nódulo quente raramente maligno)'), ('Achados suspeitos no ultrassom', 'Hipoecoico, microcalcificações, margens irregulares, mais alto que largo'),
 ('Sistema de citologia', 'Bethesda (I a VI)'), ('Bethesda II', 'Benigno → seguimento'), ('Bethesda V e VI', 'Cirurgia'),
 ('Câncer de tireoide mais comum', 'Papilífero (disseminação linfática)'), ('Folicular: diagnóstico', 'Invasão capsular/vascular na histologia'), ('Carcinoma medular: marcador', 'Calcitonina (e CEA)'), ('Antes de operar carcinoma medular', 'Rastrear feocromocitoma (NEM 2)'),
 ('Complicação mais comum da tireoidectomia', 'Hipocalcemia por hipoparatireoidismo'), ('Rouquidão após tireoidectomia', 'Lesão do nervo laríngeo recorrente'), ('Marcador de seguimento do carcinoma diferenciado', 'Tireoglobulina')],
quest='''1. Mulher de 40 anos com nódulo tireoidiano de 2 cm e TSH suprimido. Qual é o próximo passo?
a) PAAF imediata
*b) Cintilografia de tireoide
c) Tireoidectomia total
d) Dosar calcitonina apenas
e) TC cervical
> Com TSH baixo, avalia-se se o nódulo é hiperfuncionante.

2. Nódulo de 1,5 cm, sólido, hipoecoico, com microcalcificações; PAAF Bethesda VI. Qual é a conduta?
a) Repetir a PAAF
b) Seguimento com ultrassom anual
*c) Tratamento cirúrgico
d) Radioiodo sem cirurgia
e) Levotiroxina supressiva isolada
> Bethesda VI: malignidade.

3. Após tireoidectomia total, paciente tem parestesias periorais e sinal de Trousseau positivo. Qual é a causa?
a) Lesão do nervo laríngeo superior
*b) Hipocalcemia por hipoparatireoidismo
c) Hipertireoidismo residual
d) Hipomagnesemia isolada sem relação
e) Crise tireotóxica
> Lesão ou desvascularização das paratireoides.'''))

T.append(dict(
t='Obesidade e cirurgia bariátrica', m=E, d='Diagnóstico e classificação, tratamento em etapas, antiobesidade (agonistas de GLP-1/GIP), indicações e complicações da cirurgia bariátrica.',
cobre=[(E, 'Obesidade'), ('Cirurgia do Aparelho Digestivo', 'Cirurgia bariátrica')],
fig=('quadro', 'Tratamento da obesidade em etapas', [
  ('Base para todos', 'mint', ['Dieta com déficit calórico', 'Atividade física (150 a 300 min/semana)', 'Sono, terapia comportamental']),
  ('Farmacológico', 'sky', ['IMC ≥ 30, ou ≥ 27 com comorbidade', 'Semaglutida, tirzepatida, liraglutida', 'Orlistate, naltrexona-bupropiona, sibutramina']),
  ('Cirurgia bariátrica', 'pink', ['IMC ≥ 40, ou ≥ 35 com comorbidade', 'Metabólica: IMC 30 a 35 com DM2 de difícil controle (critérios específicos)', 'Bypass gástrico e sleeve'])], 'ABESO/SBEM 2022-2024; CFM Res. 2.429/2025 (conferir); ASMBS/IFSO 2022'),
corpo='''## Diagnóstico
- **IMC** (kg/m²): sobrepeso 25 a 29,9; obesidade grau I 30 a 34,9; II 35 a 39,9; **III ≥ 40**.
- **Circunferência abdominal** (risco metabólico): ≥ 94 cm em homens e ≥ 80 cm em mulheres (IDF) — ou ≥ 102 e ≥ 88 cm (outros critérios).
- **Conceito atual:** obesidade como **doença crônica**; tendência a definir obesidade "clínica" pela presença de disfunção orgânica, não só pelo IMC (Lancet Commission 2025).
- **Investigar causas secundárias** quando houver pistas: hipotireoidismo, Cushing, drogas (antipsicóticos, corticoide, insulina), síndromes genéticas.

{FIG}

## Tratamento farmacológico (linhas gerais)
- **Indicação:** IMC ≥ 30, ou ≥ 27 com comorbidade, após/junto com mudança de estilo de vida.
- **Agonistas do receptor de GLP-1:** **semaglutida 2,4 mg/semana** (perda média ~15%), liraglutida 3 mg/dia. Semaglutida reduziu eventos cardiovasculares em obesos com DCV sem diabetes (SELECT).
- **Tirzepatida** (agonista GIP/GLP-1): perda média de ~20%.
- **Outros:** orlistate (inibe lipase; esteatorreia), naltrexona-bupropiona, sibutramina (contraindicada em doença cardiovascular).
- **Efeitos adversos dos GLP-1:** náuseas, vômitos, constipação, colelitíase, pancreatite (rara); **contraindicados** em história pessoal/familiar de **carcinoma medular de tireoide/NEM 2** e na gestação.
- **Reganho** de peso ao suspender: tratamento crônico.

## Cirurgia bariátrica
- **Indicações clássicas:** **IMC ≥ 40**, ou **≥ 35 com comorbidades** (DM2, HAS, apneia, MASLD, artrose), após falha de tratamento clínico; **cirurgia metabólica** em DM2 com IMC 30 a 35 conforme critérios do CFM (confira a resolução vigente).
- **Técnicas:**
  - **gastrectomia vertical (sleeve):** restritiva; mais simples; pode piorar refluxo;
  - **bypass gástrico em Y de Roux:** restritiva + disabsortiva; melhor para DM2 e DRGE.
- **Contraindicações:** doença psiquiátrica grave descompensada, uso ativo de álcool/drogas, incapacidade de aderir ao seguimento.

## Complicações
- **Precoces:** **fístula** (taquicardia é o sinal mais precoce), sangramento, TEP.
- **Tardias:**
  - **deficiências nutricionais** (ferro, **B12**, folato, vitamina D, cálcio, **tiamina** — Wernicke com vômitos);
  - **síndrome de dumping** (precoce: sintomas vasomotores após doces; tardio: hipoglicemia);
  - **hérnia interna** (dor abdominal após bypass — pode ser grave), úlcera marginal, colelitíase, estenose.
- **Suplementação vitamínica por toda a vida** e seguimento multiprofissional.
- **Gestação:** aguardar 12 a 18 meses após a cirurgia.

## ⚠️ Pegadinhas
- **Taquicardia inexplicada** no pós-operatório de bariátrica = fístula até prova em contrário.
- **Dor abdominal tardia após bypass** = considerar hérnia interna (TC; laparoscopia).
- **Vômitos persistentes + confusão** após bariátrica = reposição de tiamina antes de glicose.

## 🎯 Como cai na prova
Paciente com IMC 37, DM2 e apneia, sem sucesso no tratamento clínico. Indicação: **cirurgia bariátrica** (IMC ≥ 35 com comorbidades), preferencialmente **bypass** pelo diabetes.

## 📚 Referências
- ABESO/SBEM. Posicionamentos sobre tratamento farmacológico da obesidade (2022-2024).
- Conselho Federal de Medicina. Resolução sobre cirurgia bariátrica e metabólica (versão vigente — conferir Res. CFM 2.429/2025).
- Lincoff AM et al. Semaglutide and Cardiovascular Outcomes in Obesity without Diabetes (SELECT). N Engl J Med, 2023; Jastreboff AM et al. Tirzepatide Once Weekly for the Treatment of Obesity (SURMOUNT-1). N Engl J Med, 2022.
- Rubino F et al. Definition and diagnostic criteria of clinical obesity. Lancet Diabetes Endocrinol, 2025.''',
flash=[('Obesidade grau III', 'IMC ≥ 40'), ('Indicação de farmacoterapia', 'IMC ≥ 30, ou ≥ 27 com comorbidade'), ('Semaglutida na obesidade', '2,4 mg/semana; perda média ~15%'),
 ('Tirzepatida', 'Agonista GIP/GLP-1; perda média ~20%'), ('Contraindicação dos agonistas de GLP-1', 'Carcinoma medular de tireoide/NEM 2; gestação'), ('Indicação clássica de bariátrica', 'IMC ≥ 40 ou ≥ 35 com comorbidades'),
 ('Técnica bariátrica melhor para DM2 e refluxo', 'Bypass gástrico em Y de Roux'), ('Sinal precoce de fístula pós-bariátrica', 'Taquicardia'), ('Dor abdominal tardia após bypass', 'Hérnia interna'), ('Vômitos + confusão após bariátrica', 'Encefalopatia de Wernicke: tiamina'),
 ('Dumping precoce', 'Sintomas vasomotores após carboidratos simples'), ('Gestação após bariátrica', 'Aguardar 12 a 18 meses')],
quest='''1. Paciente com IMC 38, DM2 e apneia do sono, sem resposta a 2 anos de tratamento clínico. Qual é a conduta?
*a) Indicar cirurgia bariátrica, preferencialmente bypass gástrico
b) Nenhuma cirurgia antes do IMC 40
c) Sibutramina como primeira escolha
d) Balão intragástrico definitivo
e) Dieta de 400 kcal por tempo indeterminado
> IMC ≥ 35 com comorbidades tem indicação cirúrgica.

2. No 2º dia após bypass gástrico, paciente tem FC 125 bpm, febre baixa e dor abdominal discreta. Qual é a principal hipótese?
a) Ansiedade
*b) Fístula anastomótica
c) Dumping
d) Deficiência de B12
e) Hérnia incisional
> Taquicardia é o sinal mais precoce de fístula.

3. Paciente com história familiar de carcinoma medular de tireoide quer usar semaglutida para perder peso. Qual é a orientação?
a) Pode usar sem restrição
*b) Contraindicado; considerar outras opções
c) Usar em dose dobrada
d) Dosar TSH e liberar
e) Usar apenas com levotiroxina
> Agonistas de GLP-1 são contraindicados com história de CMT/NEM 2.'''))

T.append(dict(
t='Doenças da adrenal: insuficiência adrenal e síndrome de Cushing', m=E, d='Insuficiência adrenal primária e secundária, crise adrenal, investigação e tratamento do hipercortisolismo.',
cobre=[(E, 'Insuficiência adrenal'), (E, 'Síndrome de Cushing')],
fig=('quadro', 'Adrenal: pouco × muito cortisol', [
  ('Insuficiência adrenal primária (Addison)', 'sun', ['Hiperpigmentação (ACTH alto)', 'Hiponatremia + HIPERCALEMIA', 'Hipotensão, fadiga, perda de peso', 'Autoimune, tuberculose, hemorragia']),
  ('Crise adrenal', 'red', ['Choque refratário, dor abdominal, vômitos', 'Hidrocortisona 100 mg IV JÁ', 'Soro fisiológico; tratar gatilho']),
  ('Síndrome de Cushing', 'lilac', ['Obesidade central, estrias violáceas > 1 cm', 'Fraqueza proximal, pletora, equimoses', 'HAS, DM, osteoporose', 'Causa mais comum: corticoide exógeno'])], 'Endocrine Society 2016 (IA) e 2008/2021 (Cushing); SBEM'),
corpo='''## Insuficiência adrenal
- **Primária (doença de Addison):** lesão da adrenal — **autoimune** (mais comum), **tuberculose** (importante no Brasil), infecções fúngicas (paracoccidioidomicose), HIV, metástases, **hemorragia** (anticoagulação, Waterhouse-Friderichsen na meningococcemia).
  - Falta **cortisol e aldosterona** → **hiperpigmentação**, **hipercalemia**, hiponatremia, avidez por sal.
- **Secundária/terciária:** hipófise/hipotálamo — **causa mais comum: suspensão abrupta de corticoide** de uso crônico.
  - Falta só cortisol (aldosterona preservada) → **sem hiperpigmentação e sem hipercalemia**.

{FIG}

## Diagnóstico
- **Cortisol basal às 8 h:** < 3 a 5 µg/dL sugere; > 15 a 18 µg/dL praticamente exclui (valores variam com o ensaio).
- **Teste de estímulo com ACTH (cosintropina 250 µg):** cortisol < 18 µg/dL (ou cutoff do ensaio) confirma.
- **ACTH plasmático:** **alto na primária**, baixo/normal na secundária.
- **Crise:** **não atrasar o tratamento** para exames (colher cortisol e tratar).

## Tratamento
- **Crise adrenal:** **hidrocortisona 100 mg IV em bolus**, seguida de 200 mg/24 h (ou 50 mg 6/6 h); **soro fisiológico** e glicose; tratar o desencadeante.
- **Crônico:** **hidrocortisona** 15 a 25 mg/dia em 2 a 3 doses (ou prednisolona); **fludrocortisona** na primária.
- **Educação (regras dos dias de doença):** **dobrar/triplicar a dose** em febre/doença; injetável de emergência; identificação; cobertura em cirurgias.

## Síndrome de Cushing
- **Causa mais comum:** **iatrogênica** (corticoide exógeno).
- **Endógena:**
  - **ACTH-dependente:** **doença de Cushing** (adenoma hipofisário — a mais comum das endógenas), ACTH ectópico (carcinoma de pequenas células, carcinoides — hipocalemia intensa, hiperpigmentação);
  - **ACTH-independente:** adenoma ou carcinoma adrenal.
- **Rastreio (2 de 3 testes alterados):**
  1. **cortisol salivar à meia-noite** (perda do ritmo);
  2. **cortisol livre urinário de 24 h**;
  3. **supressão com 1 mg de dexametasona** (cortisol às 8 h > 1,8 µg/dL = não suprimiu).
- **Localização:** **ACTH** (suprimido = adrenal → TC de adrenais; normal/alto = hipófise ou ectópico → RM de sela, cateterismo de seio petroso inferior).
- **Tratamento:** cirurgia (transesfenoidal na doença de Cushing; adrenalectomia); medicamentos (cetoconazol, metirapona, osilodrostate) se necessário; **reposição de glicocorticoide no pós-operatório**.

## ⚠️ Pegadinhas
- **Hipercalemia e hiperpigmentação** = primária.
- **Suspensão abrupta de prednisona** = insuficiência secundária.
- **Dexametasona não interfere** na dosagem de cortisol (pode ser usada na crise se o teste de ACTH for necessário).
- **Incidentaloma adrenal:** testar para Cushing subclínico, feocromocitoma e (se HAS/hipocalemia) hiperaldosteronismo.

## 🎯 Como cai na prova
Paciente com hiperpigmentação de mucosas, hipotensão, Na 128 e K 6,1. Diagnóstico: **insuficiência adrenal primária**; confirmar com cortisol + teste do ACTH; tratar com hidrocortisona e fludrocortisona.

## 📚 Referências
- Bornstein SR et al. Diagnosis and Treatment of Primary Adrenal Insufficiency: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab, 2016.
- Nieman LK et al. The Diagnosis of Cushing's Syndrome: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab, 2008; Fleseriu M et al. Consensus on diagnosis and management of Cushing's disease. Lancet Diabetes Endocrinol, 2021.''',
flash=[('Causa mais comum de Addison', 'Autoimune (tuberculose importante no Brasil)'), ('Achados exclusivos da insuficiência primária', 'Hiperpigmentação e hipercalemia'), ('Causa mais comum de insuficiência secundária', 'Suspensão abrupta de corticoide crônico'),
 ('Teste confirmatório da insuficiência adrenal', 'Estímulo com ACTH (cosintropina)'), ('Tratamento da crise adrenal', 'Hidrocortisona 100 mg IV + soro fisiológico'), ('Reposição mineralocorticoide', 'Fludrocortisona'),
 ('Regra dos dias de doença', 'Dobrar/triplicar a dose de hidrocortisona'), ('Causa mais comum de Cushing', 'Corticoide exógeno'), ('Causa endógena mais comum de Cushing', 'Doença de Cushing (adenoma hipofisário)'), ('Testes de rastreio de Cushing', 'Cortisol salivar noturno, urinário 24 h, supressão com 1 mg de dexametasona'),
 ('ACTH suprimido no Cushing', 'Causa adrenal → TC de adrenais'), ('Cushing com hipocalemia intensa e hiperpigmentação', 'ACTH ectópico (pequenas células)')],
quest='''1. Paciente em uso crônico de prednisona, que suspendeu por conta própria, chega em choque refratário a volume, com vômitos e dor abdominal. Qual é a conduta imediata?
*a) Hidrocortisona 100 mg IV e soro fisiológico
b) Noradrenalina isolada e aguardar o cortisol
c) Teste de estímulo com ACTH antes de tratar
d) Fludrocortisona oral
e) Dexametasona 0,5 mg VO
> Crise adrenal: tratar sem atrasar por exames.

2. Mulher com hiperpigmentação, hipotensão, Na 129 e K 6,0. Qual é a hipótese?
a) Insuficiência adrenal secundária
*b) Insuficiência adrenal primária
c) Síndrome de Cushing
d) Hiperaldosteronismo primário
e) SIADH
> Hipercalemia e hiperpigmentação indicam lesão adrenal.

3. Paciente com obesidade central, estrias violáceas e fraqueza proximal. Cortisol não suprime com 1 mg de dexametasona e ACTH está suprimido. Qual exame de imagem é indicado?
*a) TC de adrenais
b) RM de sela túrcica
c) TC de tórax para ACTH ectópico
d) Cateterismo de seio petroso
e) Cintilografia óssea
> ACTH suprimido indica causa adrenal.'''))

T.append(dict(
t='Osteoporose', m=E, d='Diagnóstico por densitometria e fratura por fragilidade, FRAX, tratamento com bisfosfonatos, denosumabe e anabólicos.',
cobre=[(E, 'Osteoporose')],
fig=('fluxo', 'Osteoporose: decisão de tratar', [
  ('Densitometria (T-score): normal ≥ −1 · osteopenia −1 a −2,5 · osteoporose ≤ −2,5', 'sky'),
  ('Fratura por fragilidade de quadril ou vértebra = OSTEOPOROSE (independe do T-score)', 'red'),
  ('Osteopenia: FRAX-Brasil define risco e tratamento', 'sun'),
  [('Bisfosfonato (alendronato, risedronato,\nácido zoledrônico) — 1ª linha', 'mint'), ('Muito alto risco: anabólico\n(teriparatida, romosozumabe)\n→ depois antirreabsortivo', 'lilac')]], 'ABRASSO/SBEM; Endocrine Society 2019/2020; Ministério da Saúde PCDT Osteoporose'),
corpo='''## Conceito e fatores de risco
- **Redução da massa e deterioração da microarquitetura óssea** → fraturas por trauma mínimo.
- **Fatores de risco:** **mulher pós-menopausa**, idade, baixo peso, **fratura prévia**, história familiar de fratura de quadril, **corticoide** (≥ 5 mg/dia de prednisona por ≥ 3 meses), tabagismo, álcool, artrite reumatoide, hipogonadismo, hiperparatireoidismo, hipertireoidismo, doença celíaca, inibidores de aromatase.

{FIG}

## Diagnóstico
- **Densitometria (DXA)** de coluna lombar e fêmur (colo e total).
- **T-score** (comparação com adulto jovem) em pós-menopausa e homens ≥ 50 anos; **Z-score** (mesma idade) em jovens — Z ≤ −2 = "abaixo do esperado".
- **Indicações de DXA:** mulheres ≥ 65 anos, homens ≥ 70 anos, mais jovens com fatores de risco, fratura por fragilidade, uso de corticoide.
- **FRAX:** risco de fratura em 10 anos (há versão brasileira); ajuda a decidir tratamento na osteopenia.
- **Investigar causas secundárias:** hemograma, cálcio, fósforo, função renal e hepática, **25-OH-vitamina D**, **PTH**, TSH, eletroforese de proteínas (mieloma) e outros conforme o caso.

## Tratamento
- **Medidas gerais:** **cálcio** (1.000 a 1.200 mg/dia, preferir dieta), **vitamina D** (manter 25-OH-D ≥ 30 ng/mL em risco), exercícios resistidos e de equilíbrio, **prevenção de quedas**, cessar tabagismo e álcool.
- **Bisfosfonatos (1ª linha):** alendronato 70 mg/semana ou risedronato (em **jejum**, com água, **ficar em pé 30 min**); **ácido zoledrônico** 5 mg IV anual.
  - Efeitos adversos: esofagite, reação de fase aguda (IV), **osteonecrose de mandíbula** e **fratura atípica de fêmur** (raros, com uso prolongado) → **"férias" do bisfosfonato** após 3 a 5 anos em risco não alto.
  - Evitar se **TFG < 30 a 35**.
- **Denosumabe** 60 mg SC semestral: pode ser usado na DRC; **não suspender sem transição** para bisfosfonato (efeito rebote com fraturas vertebrais múltiplas).
- **Anabólicos:** **teriparatida** (PTH 1-34) e **romosozumabe** (anti-esclerostina; cautela com DCV) — **muito alto risco** (fraturas múltiplas, T-score ≤ −3); depois sequenciar com antirreabsortivo.
- **Terapia hormonal:** opção na pós-menopausa recente com sintomas vasomotores.

## ⚠️ Pegadinhas
- **Fratura vertebral ou de quadril por fragilidade já é osteoporose**, mesmo com T-score > −2,5.
- **Suspender denosumabe abruptamente** causa perda óssea rápida.
- **Bisfosfonato oral:** tomar em jejum, em pé, longe de cálcio e outros medicamentos.

## 🎯 Como cai na prova
Mulher de 68 anos com fratura de colo de fêmur após queda da própria altura. Conduta: **tratar osteoporose** (ex.: ácido zoledrônico após a cirurgia), cálcio, vitamina D, prevenção de quedas.

## 📚 Referências
- Eastell R et al. Pharmacological Management of Osteoporosis in Postmenopausal Women: An Endocrine Society Guideline Update. J Clin Endocrinol Metab, 2019/2020.
- Radominski SC et al. Diretrizes brasileiras para o diagnóstico e tratamento da osteoporose em mulheres na pós-menopausa. Rev Bras Reumatol, 2017.
- Brasil. Ministério da Saúde. PCDT Osteoporose (versão vigente).''',
flash=[('T-score de osteoporose', '≤ −2,5'), ('Osteopenia', 'T-score entre −1 e −2,5'), ('Fratura de quadril por fragilidade', 'Osteoporose, independentemente do T-score'),
 ('Quando usar Z-score', 'Pré-menopausa e homens < 50 anos'), ('Ferramenta de risco de fratura em 10 anos', 'FRAX'), ('1ª linha no tratamento', 'Bisfosfonatos'),
 ('Como tomar alendronato', 'Jejum, com água, em pé por 30 min'), ('Efeitos raros do uso prolongado de bisfosfonato', 'Osteonecrose de mandíbula e fratura atípica de fêmur'), ('Risco ao suspender denosumabe', 'Rebote com fraturas vertebrais múltiplas'), ('Anabólicos ósseos', 'Teriparatida e romosozumabe'),
 ('Dose de corticoide que exige atenção óssea', '≥ 5 mg/dia de prednisona por ≥ 3 meses'), ('Meta de 25-OH-vitamina D em risco', '≥ 30 ng/mL')],
quest='''1. Mulher de 70 anos com fratura vertebral após carregar uma sacola. Densitometria: T-score −2,1. Qual é o diagnóstico?
a) Osteopenia, sem tratamento
*b) Osteoporose (fratura por fragilidade)
c) Densidade normal
d) Osteomalácia obrigatoriamente
e) Doença de Paget
> Fratura vertebral por fragilidade define osteoporose.

2. Qual é a orientação correta para tomar alendronato oral?
a) Junto com o café da manhã e leite
*b) Em jejum, com água, permanecendo em pé por 30 minutos antes de comer
c) À noite, deitado
d) Com suplemento de cálcio no mesmo horário
e) Diariamente com suco de laranja
> Reduz esofagite e garante absorção.

3. Paciente em uso de denosumabe há 4 anos quer parar por conta própria. Qual é a orientação?
a) Pode parar sem problema
*b) Não suspender sem transição para outro antirreabsortivo (bisfosfonato)
c) Trocar por cálcio isolado
d) Substituir por vitamina D em dose alta
e) Parar e repetir densitometria em 10 anos
> Há perda óssea rebote com risco de fraturas vertebrais múltiplas.'''))

T.append(dict(
t='Hiperprolactinemia e prolactinoma', m=E, d='Causas (fisiológicas, drogas, hipotireoidismo, tumores), quadro clínico, macroprolactina e tratamento com agonista dopaminérgico.',
cobre=[(E, 'Hiperprolactinemia')],
fig=('quadro', 'Hiperprolactinemia: causas', [
  ('Fisiológicas', 'mint', ['Gestação, lactação', 'Estresse, exercício, sono, coito', 'Estímulo mamilar']),
  ('Drogas (muito comum)', 'sun', ['Antipsicóticos (risperidona, haloperidol)', 'Metoclopramida, domperidona', 'Antidepressivos, metildopa, verapamil, opioides']),
  ('Patológicas', 'red', ['Prolactinoma (micro < 1 cm; macro ≥ 1 cm)', 'Compressão da haste (pseudoprolactinoma)', 'Hipotireoidismo primário (TRH)', 'DRC, cirrose'])], 'Endocrine Society 2011; Pituitary Society 2023'),
corpo='''## Quadro clínico
- **Mulher:** **amenorreia/oligomenorreia**, **galactorreia**, infertilidade, diminuição da libido.
- **Homem:** **diminuição da libido**, disfunção erétil, ginecomastia, infertilidade; diagnóstico mais tardio (macroadenomas).
- **Hipogonadismo** → perda de massa óssea.
- **Macroadenoma:** cefaleia, **hemianopsia bitemporal** (compressão do quiasma), hipopituitarismo.

{FIG}

## Investigação
- **Prolactina** (coleta sem estresse; repetir se discreta elevação).
- **Excluir:** **gestação (β-hCG)**, **drogas**, **hipotireoidismo (TSH)**, DRC.
- **Macroprolactinemia:** prolactina "grande" biologicamente inativa — paciente assintomática; **pesquisar com precipitação por polietilenoglicol (PEG)**; não tratar.
- **Efeito gancho (hook):** macroprolactinoma com prolactina falsamente "normal/pouco alta" — pedir **dosagem com diluição** se tumor grande.
- **RM de sela túrcica** quando não há causa secundária.
- **Níveis:** > 200 a 250 ng/mL sugerem fortemente prolactinoma (macro); elevações discretas com macroadenoma sugerem compressão da haste.

## Tratamento
- **Drogas:** suspender/trocar se possível (ex.: antipsicótico por aripiprazol, com o psiquiatra).
- **Prolactinoma:** **agonista dopaminérgico — cabergolina** (1ª escolha: mais eficaz e tolerada) ou bromocriptina (preferida por alguns na gestação pelo maior histórico de uso).
  - Reduz prolactina e **tamanho do tumor** — mesmo em macroadenomas com alteração visual.
  - **Cirurgia transesfenoidal:** intolerância/resistência ao agonista, apoplexia com piora visual.
- **Microprolactinoma assintomático** (sem desejo de gestação nem hipogonadismo): pode ser observado.
- **Gestação:** suspender o agonista ao confirmar gravidez (micro); macroadenomas exigem vigilância de campo visual.

## ⚠️ Pegadinhas
- **Primeiro passo:** β-hCG, drogas e TSH antes da RM.
- **Cirurgia não é primeira linha** no prolactinoma, mesmo com alteração visual.
- **Cabergolina em doses altas (doença de Parkinson)**: valvopatia; nas doses do prolactinoma o risco é baixo (eco se dose alta prolongada).

## 🎯 Como cai na prova
Mulher de 28 anos com amenorreia e galactorreia, β-hCG negativo, TSH normal, sem drogas; prolactina 180 ng/mL; RM com adenoma de 7 mm. Tratamento: **cabergolina**.

## 📚 Referências
- Melmed S et al. Diagnosis and Treatment of Hyperprolactinemia: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab, 2011.
- Petersenn S et al. Diagnosis and management of prolactin-secreting pituitary adenomas: a Pituitary Society international Consensus Statement. Nat Rev Endocrinol, 2023.''',
flash=[('Quadro da hiperprolactinemia na mulher', 'Amenorreia e galactorreia'), ('Primeiros exames na hiperprolactinemia', 'β-hCG, revisão de drogas e TSH'), ('Drogas que elevam prolactina', 'Antipsicóticos, metoclopramida, domperidona, antidepressivos'),
 ('Hipotireoidismo e prolactina', 'TRH elevado estimula prolactina'), ('Macroprolactina', 'Forma inativa; pesquisar com PEG; não tratar'), ('Efeito gancho', 'Prolactina falsamente baixa em macroprolactinoma → diluir'),
 ('Microprolactinoma', '< 1 cm'), ('1ª escolha no prolactinoma', 'Cabergolina'), ('Prolactinoma com alteração visual', 'Ainda assim, agonista dopaminérgico é 1ª linha'), ('Defeito de campo visual', 'Hemianopsia bitemporal (quiasma)'),
 ('Pseudoprolactinoma', 'Compressão da haste hipofisária')],
quest='''1. Mulher de 30 anos com galactorreia e amenorreia. Qual é o primeiro exame a solicitar?
*a) β-hCG
b) RM de sela túrcica
c) Campimetria
d) Dosagem de GH
e) Cateterismo de seio petroso
> Gestação é a causa mais comum de amenorreia.

2. Homem com cefaleia, hemianopsia bitemporal e prolactina de 1.500 ng/mL; RM com macroadenoma de 2,5 cm. Qual é o tratamento inicial?
a) Cirurgia transesfenoidal de urgência
*b) Cabergolina
c) Radioterapia
d) Observação
e) Octreotida
> Mesmo com alteração visual, o agonista dopaminérgico é primeira linha no prolactinoma.

3. Paciente em uso de risperidona com prolactina de 75 ng/mL e galactorreia. Qual é a conduta mais adequada?
a) RM de sela e cirurgia
*b) Discutir com o psiquiatra a troca do antipsicótico (ex.: aripiprazol) e reavaliar
c) Cabergolina em dose alta sem avaliar
d) Suspender a risperidona abruptamente por conta própria
e) Bromocriptina obrigatória
> Hiperprolactinemia induzida por drogas.'''))

T.append(dict(
t='Anemias megaloblásticas', m=HE, d='Deficiência de B12 e folato: causas, manifestações neurológicas, diagnóstico (ácido metilmalônico, homocisteína) e reposição.',
cobre=[(HE, 'Anemias megaloblásticas')],
fig=('quadro', 'B12 × folato', [
  ('Vitamina B12', 'pink', ['Anemia perniciosa (anti-fator intrínseco)', 'Gastrectomia/bariátrica, metformina, IBP, veganos', 'Sintomas NEUROLÓGICOS (degeneração combinada subaguda)', 'Ácido metilmalônico ↑ e homocisteína ↑']),
  ('Folato', 'sun', ['Dieta pobre, etilismo, gestação', 'Metotrexato, fenitoína, trimetoprima', 'SEM sintomas neurológicos', 'Homocisteína ↑, ácido metilmalônico normal']),
  ('Em comum', 'sky', ['VCM > 100 fL', 'Neutrófilos hipersegmentados', 'LDH e bilirrubina indireta ↑ (hemólise intramedular)', 'Pancitopenia possível'])], 'BSH 2014 (B12/folato); NICE 2024; Hoffbrand'),
corpo='''## Conceito
- **Defeito na síntese de DNA** → células grandes e imaturas (**megaloblastos**); eritropoese ineficaz com hemólise intramedular.
- **Macrocitose não megaloblástica** (diferencial): álcool, hepatopatia, hipotireoidismo, reticulocitose, mielodisplasia, drogas (hidroxiureia, zidovudina).

{FIG}

## Deficiência de vitamina B12
- **Causas:**
  - **anemia perniciosa** (gastrite atrófica autoimune; anticorpos **anti-fator intrínseco** e **anticélula parietal**; associação com outras autoimunes e **câncer gástrico**);
  - gastrectomia e **cirurgia bariátrica**; doença/ressecção ileal (**Crohn**);
  - **metformina** e **IBP** de uso prolongado; **dieta vegana** estrita; óxido nitroso; Diphyllobothrium latum.
- **Quadro neurológico:** **degeneração combinada subaguda da medula** (colunas posteriores — perda da sensibilidade vibratória e proprioceptiva, ataxia, Romberg +; tratos corticoespinhais), neuropatia periférica, **demência**, depressão. **Pode ocorrer sem anemia.**
- **Glossite** (língua lisa e vermelha), icterícia leve ("cor de limão").

## Deficiência de folato
- **Causas:** dieta pobre (vegetais folhosos), **etilismo**, **gestação**, hemólise crônica, drogas (**metotrexato**, fenitoína, trimetoprima), má absorção (celíaca).
- **Sem alterações neurológicas.**
- **Prevenção de defeitos do tubo neural:** ácido fólico 0,4 mg/dia antes da concepção e no 1º trimestre (4 a 5 mg se alto risco).

## Diagnóstico
- **Hemograma:** VCM > 100, **neutrófilos hipersegmentados** (≥ 5 lobos), reticulócitos baixos, pode haver pancitopenia.
- **LDH muito alta**, bilirrubina indireta alta, haptoglobina baixa.
- **B12 sérica e folato**; em valores limítrofes, **ácido metilmalônico** (aumenta só na falta de B12) e **homocisteína** (aumenta em ambas).

## Tratamento
- **B12:** **cianocobalamina IM** (ex.: 1.000 µg/dia ou em dias alternados por 1 a 2 semanas, depois semanal e mensal; vitalícia na perniciosa). **B12 oral em dose alta** (1.000 a 2.000 µg/dia) é alternativa eficaz em muitos casos (absorção por difusão passiva).
- **Folato:** ácido fólico 5 mg/dia VO.
- **Nunca repor só folato se houver deficiência de B12:** corrige a anemia, mas **piora/permite progressão do dano neurológico**.
- **Resposta:** reticulocitose em 3 a 7 dias; **risco de hipocalemia** no início do tratamento da anemia grave.

## ⚠️ Pegadinhas
- **Sintoma neurológico = B12**, não folato.
- **Vegano, metformina, bariátrica** = lembrar de B12.
- **Transfusão na anemia megaloblástica grave:** cuidado com sobrecarga de volume (paciente adaptado).

## 🎯 Como cai na prova
Idosa com anemia macrocítica, parestesias, perda de sensibilidade vibratória e Romberg positivo. Diagnóstico: **deficiência de B12** (provável anemia perniciosa); tratar com **B12 IM**.

## 📚 Referências
- Devalia V et al. Guidelines for the diagnosis and treatment of cobalamin and folate disorders. Br J Haematol, 2014.
- NICE Guideline NG239. Vitamin B12 deficiency in over 16s: diagnosis and management, 2024.
- Stabler SP. Vitamin B12 Deficiency. N Engl J Med, 2013.''',
flash=[('VCM da anemia megaloblástica', '> 100 fL'), ('Achado do esfregaço', 'Neutrófilos hipersegmentados'), ('Causa autoimune de falta de B12', 'Anemia perniciosa (anti-fator intrínseco)'),
 ('Drogas que reduzem B12', 'Metformina e IBP'), ('Manifestação neurológica da falta de B12', 'Degeneração combinada subaguda da medula'), ('Folato causa sintoma neurológico?', 'Não'),
 ('Ácido metilmalônico elevado', 'Deficiência de B12'), ('Homocisteína elevada', 'B12 ou folato'), ('Erro ao repor só folato na falta de B12', 'Progressão do dano neurológico'), ('Drogas que causam falta de folato', 'Metotrexato, fenitoína, trimetoprima'),
 ('Risco eletrolítico no início da reposição', 'Hipocalemia'), ('Resposta ao tratamento', 'Reticulocitose em 3 a 7 dias')],
quest='''1. Idosa com Hb 8, VCM 118, neutrófilos hipersegmentados, parestesias em pés e perda da sensibilidade vibratória. Qual é a deficiência mais provável?
*a) Vitamina B12
b) Folato isolado
c) Ferro
d) Vitamina B6
e) Cobre
> Alterações neurológicas apontam para B12.

2. Diabético em uso de metformina há 10 anos com anemia macrocítica e neuropatia. Qual exame deve ser solicitado?
a) Ferritina
*b) Vitamina B12 (e ácido metilmalônico se limítrofe)
c) Eletroforese de hemoglobina
d) Mielograma imediato
e) Coombs direto
> A metformina reduz a absorção de B12.

3. Por que não se deve repor apenas ácido fólico em paciente com deficiência de B12?
a) Porque piora a anemia
*b) Porque corrige a anemia, mas permite a progressão do dano neurológico
c) Porque causa hipercalemia
d) Porque provoca trombose
e) Porque é hepatotóxico
> O folato mascara a anemia da falta de B12.'''))

T.append(dict(
t='Anemias hemolíticas e doença falciforme', m=HE, d='Sinais laboratoriais de hemólise, causas (autoimune, esferocitose, G6PD, microangiopáticas) e manejo da doença falciforme.',
cobre=[(HE, 'Anemias hemolíticas e falciforme')],
fig=('fluxo', 'Investigação da hemólise', [
  ('Anemia + reticulócitos ↑ + LDH ↑ + bilirrubina indireta ↑ + haptoglobina ↓', 'sky'),
  ('Coombs direto (antiglobulina direta)', 'sun'),
  [('Positivo: anemia hemolítica\nautoimune (quente IgG ×\nfria IgM), transfusional, drogas', 'pink'), ('Negativo: esfregaço →\nesferócitos, esquizócitos,\ndrepanócitos, corpúsculos de Heinz', 'mint')],
  ('Esquizócitos + plaquetopenia = microangiopatia (PTT, SHU, CIVD) → URGÊNCIA', 'red')], 'BSH 2017 (AHAI); MS — Doença falciforme: condutas básicas 2012/2024'),
corpo='''## Sinais de hemólise
- **Reticulocitose**, **LDH alta**, **bilirrubina indireta alta**, **haptoglobina baixa**.
- **Intravascular:** hemoglobinúria, hemossiderinúria (PTT, G6PD, transfusão incompatível, HPN, valva mecânica).
- **Extravascular (baço):** esplenomegalia (esferocitose, AHAI quente).

{FIG}

## Principais causas
- **Anemia hemolítica autoimune (AHAI):**
  - **quente (IgG):** idiopática, **lúpus**, **LLC/linfomas**, drogas; esferócitos; **Coombs IgG +**; tratamento com **corticoide**, rituximabe, esplenectomia;
  - **fria (IgM, aglutininas frias):** Mycoplasma, mononucleose, linfoma; piora com frio; acrocianose; **evitar frio**; corticoide pouco eficaz (rituximabe).
- **Esferocitose hereditária:** defeito de membrana (espectrina/anquirina); esferócitos, **CHCM alto**, **Coombs negativo**, esplenomegalia, **litíase biliar** precoce; teste de fragilidade osmótica/EMA; esplenectomia em formas graves; ácido fólico.
- **Deficiência de G6PD:** ligada ao X; hemólise após **oxidantes** (primaquina, dapsona, sulfas, nitrofurantoína, **fava**, infecções); **corpúsculos de Heinz** e "bite cells"; dosar G6PD fora da crise.
- **Microangiopáticas:** **PTT**, **SHU**, CIVD, HELLP, HAS maligna — **esquizócitos**.
- **HPN (hemoglobinúria paroxística noturna):** hemólise + trombose em locais atípicos + citopenias; citometria de fluxo (CD55/CD59); eculizumabe/ravulizumabe.

## Doença falciforme
- **Hemoglobina S** (mutação na β-globina): afoiçamento com hipóxia, desidratação, frio, acidose → **vaso-oclusão** e hemólise.
- **Diagnóstico:** **teste do pezinho**; eletroforese de hemoglobina (HbSS, HbSC, HbS-β-talassemia).
- **Complicações agudas:**
  - **crise vaso-oclusiva dolorosa** (a mais comum) → analgesia agressiva (opioides), hidratação, aquecimento;
  - **síndrome torácica aguda** (dor torácica, febre, infiltrado novo, hipoxemia) → antibiótico (cobrir atípicos), O₂, analgesia, **transfusão**; principal causa de morte;
  - **sequestro esplênico** (crianças: queda brusca de Hb + baço aumentando) → transfusão;
  - **crise aplásica** (**parvovírus B19**: reticulócitos baixos);
  - **AVC** (crianças) → transfusão de troca; **priapismo**; **infecções** (asplenia funcional: pneumococo, Salmonella — osteomielite).
- **Prevenção e tratamento crônico:**
  - **penicilina profilática** dos 3 meses aos 5 anos; **vacinação** ampliada (pneumococo, meningococo, Hib, influenza);
  - **ácido fólico**;
  - **hidroxiureia** (aumenta HbF; reduz crises, síndrome torácica e mortalidade) — indicada a partir dos 9 meses no PCDT;
  - **Doppler transcraniano** anual de 2 a 16 anos (velocidade > 200 cm/s → transfusões crônicas);
  - transplante de medula e terapias gênicas em selecionados.
- **Febre em falciforme = urgência** (risco de sepse pneumocócica).

## ⚠️ Pegadinhas
- **Crise aplásica** tem reticulócitos **baixos** (parvovírus), diferente da crise hemolítica.
- **G6PD:** dosagem logo após a crise pode ser falsamente normal (reticulócitos jovens têm mais enzima).
- **Esferocitose × AHAI quente:** ambos têm esferócitos; **Coombs diferencia**.

## 🎯 Como cai na prova
Criança falciforme com febre, dor torácica, tosse e infiltrado novo na radiografia, SatO₂ 89%. Diagnóstico: **síndrome torácica aguda** → O₂, antibiótico (ceftriaxona + macrolídeo), analgesia, transfusão.

## 📚 Referências
- Hill QA et al. The diagnosis and management of primary autoimmune haemolytic anaemia. Br J Haematol, 2017.
- Brasil. Ministério da Saúde. Doença falciforme: condutas básicas para tratamento; PCDT Doença Falciforme (versões vigentes).
- National Heart, Lung, and Blood Institute. Evidence-Based Management of Sickle Cell Disease: Expert Panel Report, 2014.''',
flash=[('Laboratório de hemólise', 'Reticulócitos, LDH e BI altos; haptoglobina baixa'), ('Exame que define hemólise autoimune', 'Coombs direto'), ('AHAI quente: anticorpo', 'IgG (lúpus, LLC)'),
 ('AHAI fria: associações', 'Mycoplasma, mononucleose, linfoma (IgM)'), ('Esferocitose: pistas', 'Esferócitos, CHCM alto, Coombs negativo, litíase biliar'), ('G6PD: gatilhos', 'Oxidantes (primaquina, dapsona, sulfas), fava, infecção'),
 ('Corpúsculos de Heinz', 'Deficiência de G6PD'), ('Esquizócitos', 'Anemia microangiopática (PTT, SHU, CIVD)'), ('Principal causa de morte na falciforme', 'Síndrome torácica aguda'), ('Crise aplásica na falciforme', 'Parvovírus B19 (reticulócitos baixos)'),
 ('Droga que aumenta HbF', 'Hidroxiureia'), ('Rastreio de AVC na falciforme', 'Doppler transcraniano anual (2 a 16 anos)'), ('Penicilina profilática na falciforme', 'Dos 3 meses aos 5 anos')],
quest='''1. Paciente com anemia, reticulocitose, LDH alta, haptoglobina baixa, esferócitos e Coombs direto positivo (IgG), com diagnóstico de lúpus. Qual é o tratamento inicial?
*a) Corticoide
b) Esplenectomia imediata
c) Ferro oral
d) Ácido fólico isolado
e) Hidroxiureia
> AHAI quente: corticoide é primeira linha.

2. Criança com doença falciforme chega com febre de 39 °C. Qual é a conduta?
a) Antitérmico e retorno em 48 h
*b) Avaliação urgente, hemocultura e antibiótico parenteral empírico (ex.: ceftriaxona)
c) Transfusão de rotina
d) Esperar o resultado do hemograma para decidir
e) Apenas hidratação oral
> Asplenia funcional: risco de sepse pneumocócica fulminante.

3. Criança falciforme com palidez súbita, Hb caindo de 8 para 4 e reticulócitos muito baixos, sem esplenomegalia. Qual é a causa provável?
a) Sequestro esplênico
*b) Crise aplásica por parvovírus B19
c) Síndrome torácica aguda
d) Hemólise por G6PD
e) Deficiência de ferro
> Reticulócitos baixos indicam aplasia eritroide.'''))

T.append(dict(
t='Leucemias agudas', m=HE, d='LMA e LLA: quadro, diagnóstico por mielograma e imunofenotipagem, LPA (urgência), síndrome de lise tumoral e leucostase.',
cobre=[(HE, 'Leucemias agudas')],
fig=('quadro', 'LMA × LLA', [
  ('LMA (mieloide)', 'pink', ['Adultos (idade média ~68 anos)', 'Bastonetes de Auer, MPO +', 'LPA (M3): t(15;17), CIVD → ATRA urgente', 'Infiltração gengival (monocítica)']),
  ('LLA (linfoide)', 'sky', ['Crianças (2 a 5 anos) — câncer infantil mais comum', 'TdT +, CD19/CD10 (B)', 'Dor óssea, linfonodomegalia, SNC, massa mediastinal (T)', 'Cura > 85% em crianças']),
  ('Em comum', 'sun', ['Blastos ≥ 20% na medula (LMA)', 'Anemia, sangramento, infecção', 'Síndrome de lise tumoral', 'Leucostase se leucócitos muito altos'])], 'OMS 2022 / ICC 2022; ELN 2022 (LMA); NCCN'),
corpo='''## Quadro clínico
- **Insuficiência medular:** **anemia** (fadiga, palidez), **plaquetopenia** (petéquias, sangramentos), **neutropenia** (infecções, febre).
- **Infiltração:** hepatoesplenomegalia, linfonodos, **dor óssea** (crianças com LLA — pode simular artrite), gengivas (LMA monocítica), pele, **SNC** (LLA), testículo.
- **Hemograma:** leucócitos altos, normais ou baixos; **blastos no sangue periférico**; citopenias.

{FIG}

## Diagnóstico
- **Mielograma e biópsia de medula:** **blastos ≥ 20%** (LMA pela OMS; algumas alterações genéticas definem LMA com ≥ 10% na ICC 2022).
- **Imunofenotipagem por citometria de fluxo:** define linhagem (mieloide: MPO, CD13, CD33, CD117; B: CD19, CD10, CD22; T: CD3, CD7).
- **Citogenética e biologia molecular:** prognóstico e alvos (FLT3, NPM1, IDH, cromossomo Philadelphia na LLA).
- **Punção lombar** na LLA (doença no SNC).

## Leucemia promielocítica aguda (LPA, antiga M3)
- **t(15;17) — PML-RARA**; promielócitos com muitos bastonetes de Auer ("células em feixe").
- **Coagulopatia (CIVD/hiperfibrinólise)** com alto risco de **hemorragia fatal** precoce.
- **Emergência:** iniciar **ácido transretinoico (ATRA) imediatamente à suspeita**, antes da confirmação molecular; **trióxido de arsênio**; suporte com plaquetas, plasma e crioprecipitado.
- **Síndrome de diferenciação** (febre, dispneia, infiltrados, edema) → dexametasona.
- **Prognóstico excelente** quando sobrevive à fase inicial.

## Tratamento geral
- **Quimioterapia de indução** (LMA: "7+3" — citarabina + antraciclina; pacientes não aptos: venetoclax + azacitidina), consolidação e **transplante alogênico** em risco intermediário/alto.
- **LLA:** protocolos de múltiplas fases (indução, consolidação, profilaxia do SNC, manutenção por ~2 a 3 anos); **inibidor de tirosina-quinase** se Philadelphia +; imunoterapias (blinatumomabe, CAR-T).
- **Suporte:** transfusão, profilaxia antimicrobiana, tratar neutropenia febril.

## Emergências
- **Síndrome de lise tumoral:** hiperuricemia, **hipercalemia**, **hiperfosfatemia**, **hipocalcemia**, LRA → **hidratação vigorosa**, **alopurinol** ou **rasburicase** (risco alto; contraindicada na deficiência de G6PD).
- **Leucostase:** leucócitos > 100.000 (LMA) com sintomas pulmonares/neurológicos → **citorredução** (hidroxiureia, quimioterapia), leucaférese; **evitar transfusão de hemácias** (aumenta viscosidade).

## ⚠️ Pegadinhas
- **LPA:** ATRA já na suspeita (não esperar exame molecular).
- **Criança com dor óssea, palidez e petéquias** = LLA até prova em contrário.
- **Rasburicase** e deficiência de G6PD: hemólise.

## 🎯 Como cai na prova
Adulto com pancitopenia, sangramento gengival, CIVD e promielócitos com bastonetes de Auer. Conduta: **ATRA imediato** + suporte hemoterápico (suspeita de LPA).

## 📚 Referências
- Döhner H et al. Diagnosis and management of AML in adults: 2022 recommendations from an international expert panel on behalf of the ELN. Blood, 2022.
- Khoury JD et al. The 5th edition of the WHO Classification of Haematolymphoid Tumours. Leukemia, 2022; Arber DA et al. International Consensus Classification. Blood, 2022.
- Sanz MA et al. Management of acute promyelocytic leukemia: updated recommendations from an expert panel of the ELN. Blood, 2019.''',
flash=[('Câncer mais comum da infância', 'Leucemia linfoblástica aguda'), ('Blastos na medula para LMA (OMS)', '≥ 20%'), ('Bastonetes de Auer', 'LMA (muitos na LPA)'),
 ('Translocação da LPA', 't(15;17) PML-RARA'), ('Complicação precoce da LPA', 'CIVD com hemorragia'), ('Tratamento urgente da LPA', 'ATRA na suspeita + trióxido de arsênio'),
 ('Exame que define a linhagem', 'Imunofenotipagem por citometria de fluxo'), ('Esquema clássico de indução da LMA', '7+3 (citarabina + antraciclina)'), ('LLA Philadelphia +', 'Associar inibidor de tirosina-quinase'), ('Alterações da lise tumoral', 'Hiperuricemia, hipercalemia, hiperfosfatemia, hipocalcemia'),
 ('Rasburicase é contraindicada em', 'Deficiência de G6PD'), ('Leucostase: evitar', 'Transfusão de hemácias')],
quest='''1. Homem de 35 anos com gengivorragia, equimoses, pancitopenia, fibrinogênio baixo e D-dímero alto. Esfregaço com promielócitos e bastonetes de Auer em feixes. Qual é a conduta imediata?
*a) Iniciar ácido transretinoico (ATRA) e suporte hemoterápico, sem aguardar confirmação molecular
b) Aguardar o PCR para PML-RARA antes de tratar
c) Heparina plena
d) Corticoide isolado
e) Esplenectomia
> LPA é emergência hematológica.

2. Criança de 4 anos com palidez, petéquias, dor nas pernas e hepatoesplenomegalia. Hemograma com blastos. Qual é a hipótese mais provável?
a) LMA
*b) LLA
c) LMC
d) Linfoma de Hodgkin
e) Aplasia de medula
> LLA é a leucemia mais frequente da infância.

3. Após início de quimioterapia para leucemia com alta carga tumoral, paciente desenvolve K 6,8, fósforo 8 e ácido úrico 14. Qual é a síndrome?
a) SIADH
*b) Síndrome de lise tumoral
c) Hipercalcemia maligna
d) Síndrome de diferenciação
e) Crise adrenal
> Liberação de conteúdo intracelular após destruição tumoral.'''))

T.append(dict(
t='Linfomas e mieloma múltiplo', m=HE, d='Linfoma de Hodgkin e não Hodgkin, estadiamento (Lugano/PET-CT), sintomas B; mieloma múltiplo (CRAB, SLiM) e gamopatias.',
cobre=[(HE, 'Linfomas'), (HE, 'Mieloma múltiplo')],
fig=('quadro', 'Linfoproliferativos: pistas', [
  ('Linfoma de Hodgkin', 'lilac', ['Adulto jovem (bimodal)', 'Adenopatia cervical/mediastinal contígua', 'Células de Reed-Sternberg (CD15/CD30)', 'Dor nos linfonodos com álcool; prurido']),
  ('Linfoma não Hodgkin', 'sky', ['Mais comum; idosos', 'Difuso de grandes células B (agressivo)', 'Folicular t(14;18) (indolente)', 'Burkitt t(8;14) (muito rápido)']),
  ('Mieloma múltiplo', 'red', ['Idoso; plasmócitos ≥ 10% na medula', 'CRAB: hiperCalcemia, Renal, Anemia, lesões ósseas (Bone)', 'Pico monoclonal; cadeias leves', 'Rouleaux; VHS muito alta'])], 'OMS 2022; Lugano 2014; IMWG 2014/2024'),
corpo='''## Linfomas: quadro geral
- **Linfonodomegalia indolor** persistente (> 2 cm, > 4 a 6 semanas, endurecida) → **biópsia excisional** (preferível à PAAF).
- **Sintomas B:** **febre** > 38 °C, **sudorese noturna**, **perda de peso** > 10% em 6 meses (pior prognóstico).
- **Estadiamento:** **PET-CT** (Lugano/Ann Arbor: I uma região; II duas ou mais do mesmo lado do diafragma; III ambos os lados; IV extranodal difuso/medula).
- **Exames:** hemograma, LDH, função hepática e renal, sorologias (HIV, hepatites B e C antes de rituximabe), eco antes de antraciclina.

{FIG}

## Linfoma de Hodgkin
- **Distribuição bimodal** (jovens e > 55 anos); associação com **EBV**.
- **Células de Reed-Sternberg** (CD15 e CD30 +) em fundo inflamatório.
- **Disseminação contígua**; massa mediastinal (esclerose nodular, o subtipo mais comum).
- **Tratamento:** **ABVD** (± radioterapia) ou esquemas com brentuximabe; **cura em > 80%**.
- **Efeitos tardios:** segundas neoplasias (mama após radioterapia), cardiotoxicidade, hipotireoidismo, infertilidade.

## Linfomas não Hodgkin
- **Difuso de grandes células B (o mais comum):** agressivo, curável — **R-CHOP** (rituximabe + ciclofosfamida, doxorrubicina, vincristina, prednisona) ou pola-R-CHP.
- **Folicular:** indolente, **t(14;18) BCL2**; assintomático pode ser observado ("esperar e observar").
- **Burkitt:** **t(8;14) MYC**, "céu estrelado", crescimento rapidíssimo, **lise tumoral**; endêmico (mandíbula, África, EBV) e associado ao HIV.
- **MALT gástrico:** **H. pylori** — erradicação pode curar.
- **Linfoma T do adulto:** HTLV-1.
- **Linfomas no HIV:** SNC primário (EBV), Burkitt, difuso de grandes células.

## Mieloma múltiplo
- **Neoplasia de plasmócitos** que produzem **proteína monoclonal** (IgG > IgA; ou só cadeias leves).
- **Critérios (IMWG):** plasmócitos clonais ≥ 10% + evento definidor:
  - **CRAB:** **hiperCalcemia**, insuficiência **Renal** (rim do mieloma — cilindros de cadeias leves), **Anemia**, lesões **ósseas líticas** (Bone);
  - **SLiM:** plasmócitos ≥ **60%**, relação de cadeias leves livres ≥ **100**, > 1 lesão focal na **RM**.
- **Exames:** eletroforese de proteínas séricas e urinárias (**pico M**), **imunofixação**, **cadeias leves livres séricas**, β2-microglobulina, albumina (estadiamento ISS/R-ISS), **TC de corpo inteiro de baixa dose**/PET, mielograma.
- **Pistas:** VHS muito alta, **rouleaux**, proteínas totais altas com albumina normal/baixa (gap), dor lombar, fraturas patológicas, **infecções** (hipogamaglobulinemia funcional).
- **Tratamento:** quádruplos com **anti-CD38 (daratumumabe)** + inibidor de proteassoma (bortezomibe) + imunomodulador (lenalidomida) + dexametasona; **transplante autólogo** em elegíveis; bisfosfonato/denosumabe; profilaxia de TEV (imunomoduladores).
- **MGUS:** pico < 3 g/dL, plasmócitos < 10%, **sem CRAB** → só seguimento (risco de progressão ~1% ao ano).
- **Mieloma "smoldering":** pico ≥ 3 g/dL ou plasmócitos 10 a 59%, sem evento definidor.

## ⚠️ Pegadinhas
- **Fosfatase alcalina normal** no mieloma (lesões puramente líticas) → **cintilografia óssea não serve**.
- **Contraste iodado e AINE** pioram o rim do mieloma.
- **Linfonodomegalia:** biópsia excisional, não PAAF.

## 🎯 Como cai na prova
Idoso com dor lombar, anemia, creatinina 2,5, cálcio 12 e VHS 110. Hipótese: **mieloma múltiplo** → eletroforese e imunofixação, cadeias leves livres, mielograma, TC de baixa dose.

## 📚 Referências
- Rajkumar SV et al. International Myeloma Working Group updated criteria for the diagnosis of multiple myeloma. Lancet Oncol, 2014.
- Cheson BD et al. Recommendations for Initial Evaluation, Staging, and Response Assessment of Hodgkin and Non-Hodgkin Lymphoma: The Lugano Classification. J Clin Oncol, 2014.
- Alaggio R et al. The 5th edition of the WHO Classification of Haematolymphoid Tumours: Lymphoid Neoplasms. Leukemia, 2022.''',
flash=[('Sintomas B', 'Febre, sudorese noturna, perda de peso > 10% em 6 meses'), ('Exame diagnóstico do linfoma', 'Biópsia excisional de linfonodo'), ('Exame de estadiamento dos linfomas', 'PET-CT'),
 ('Célula do Hodgkin', 'Reed-Sternberg (CD15 e CD30)'), ('Esquema do Hodgkin', 'ABVD'), ('Linfoma não Hodgkin mais comum', 'Difuso de grandes células B (R-CHOP)'),
 ('Translocação do linfoma folicular', 't(14;18) BCL2'), ('Translocação do Burkitt', 't(8;14) MYC'), ('Linfoma curável com erradicação de H. pylori', 'MALT gástrico'), ('CRAB do mieloma', 'Hipercalcemia, insuficiência renal, anemia, lesões ósseas'),
 ('Critérios SLiM', 'Plasmócitos ≥ 60%, relação de cadeias leves ≥ 100, > 1 lesão focal na RM'), ('MGUS', 'Pico < 3 g/dL, plasmócitos < 10%, sem CRAB'), ('Cintilografia óssea no mieloma', 'Não serve (lesões líticas sem atividade osteoblástica)')],
quest='''1. Homem de 70 anos com dor lombar, Hb 9, creatinina 2,4, cálcio 12 mg/dL e VHS de 120 mm. Qual é o principal exame a solicitar?
*a) Eletroforese de proteínas com imunofixação e cadeias leves livres
b) PSA
c) Cintilografia óssea
d) Densitometria
e) Teste ergométrico
> Quadro CRAB sugere mieloma múltiplo.

2. Jovem de 22 anos com adenomegalia cervical indolor, massa mediastinal, sudorese noturna e prurido. Biópsia com células de Reed-Sternberg. Qual é o diagnóstico?
*a) Linfoma de Hodgkin
b) Linfoma de Burkitt
c) Tuberculose ganglionar
d) Leucemia linfoide crônica
e) Sarcoidose
> Reed-Sternberg (CD15/CD30) define o Hodgkin.

3. Idoso assintomático com pico monoclonal de 1,2 g/dL, plasmócitos 5% na medula, sem anemia, hipercalcemia, lesão renal ou óssea. Qual é a conduta?
a) Quimioterapia imediata
*b) Seguimento clínico-laboratorial (MGUS)
c) Transplante autólogo
d) Radioterapia
e) Bisfosfonato obrigatório
> MGUS não é tratada; acompanha-se pela chance de progressão.'''))

T.append(dict(
t='Trombocitopenias: PTI, PTT e SHU', m=HE, d='Abordagem da plaquetopenia, pseudoplaquetopenia, PTI, microangiopatias trombóticas, trombocitopenia induzida por heparina.',
cobre=[(HE, 'Trombocitopenias (PTI, PTT)')],
fig=('quadro', 'Plaquetopenias importantes', [
  ('PTI', 'sky', ['Destruição autoimune; exclusão', 'Plaquetopenia isolada, esfregaço normal', 'Criança pós-viral: geralmente observar', 'Adulto < 30 mil ou sangramento: corticoide/IgIV']),
  ('PTT', 'red', ['Deficiência de ADAMTS13', 'Anemia microangiopática + plaquetopenia', '± febre, neurológico, renal', 'PLASMAFÉRESE urgente + corticoide + caplacizumabe']),
  ('TIH', 'sun', ['5 a 10 dias após heparina', 'Queda > 50% + TROMBOSE', 'Escore 4T; anti-PF4', 'Suspender heparina → argatrobana/fondaparinux/DOAC'])], 'ASH 2019 (PTI); ISTH 2020 (PTT); ASH 2018 (TIH)'),
corpo='''## Abordagem inicial
- **Plaquetopenia:** < 150.000/mm³. Sangramento espontâneo grave em geral < 10 a 20 mil.
- **Primeiro passo:** **esfregaço de sangue periférico** — afastar **pseudoplaquetopenia** (agregação pelo EDTA → recoletar em **citrato**).
- **Padrão de sangramento plaquetário:** petéquias, equimoses, sangramento de mucosas (gengiva, epistaxe, menorragia).
- **Causas:** consumo (CIVD, microangiopatias), destruição imune (PTI, drogas, TIH), produção reduzida (medula, B12, álcool, quimioterapia), sequestro (hiperesplenismo), diluição, gestação (gestacional, HELLP).

{FIG}

## Púrpura trombocitopênica imune (PTI)
- **Diagnóstico de exclusão:** plaquetopenia isolada, esfregaço sem outras alterações; pesquisar **HIV, hepatite C, H. pylori**, lúpus, drogas.
- **Criança:** pós-infecção viral, autolimitada → **observação** na maioria, mesmo com plaquetas baixas, se sem sangramento importante.
- **Adulto:** tratar se **< 30.000** ou sangramento:
  - 1ª linha: **corticoide** (prednisona ou dexametasona); **imunoglobulina IV** se sangramento ou necessidade de subida rápida;
  - 2ª linha: **agonistas do receptor de trombopoetina** (eltrombopague, romiplostim), rituximabe, **esplenectomia**.
- **Sangramento grave:** IgIV + corticoide + transfusão de plaquetas.

## Púrpura trombocitopênica trombótica (PTT)
- **Deficiência grave de ADAMTS13** (< 10%) — geralmente autoanticorpo → multímeros grandes de von Willebrand → microtrombos.
- **Quadro:** **anemia hemolítica microangiopática (esquizócitos)** + **plaquetopenia** ± alterações neurológicas, febre, lesão renal (pêntade clássica rara completa).
- **Coagulograma normal** (diferente da CIVD).
- **Escore PLASMIC** estima probabilidade.
- **Emergência:** **plasmaférese** (troca plasmática) urgente + **corticoide** + **caplacizumabe** + rituximabe. **Sem tratamento, mortalidade ~90%**.
- **Evitar transfusão de plaquetas** (exceto sangramento com risco de vida).

## Síndrome hemolítico-urêmica (SHU)
- **Típica:** criança após **diarreia com sangue por E. coli produtora de Shiga-toxina (O157:H7)** → anemia microangiopática + plaquetopenia + **LRA**. Suporte (diálise se necessário); **evitar antibiótico e antidiarreico**.
- **Atípica:** desregulação do complemento → **eculizumabe**.

## Trombocitopenia induzida por heparina (TIH)
- **Anticorpos anti-PF4/heparina** → **ativação plaquetária e trombose** (venosa e arterial), não sangramento.
- **Típica 5 a 10 dias** após início da heparina (mais com HNF); queda > 50%.
- **Escore 4T** (Thrombocytopenia, Timing, Thrombosis, oTher causes); anticorpo anti-PF4 e teste funcional.
- **Conduta:** **suspender toda heparina** (inclusive flush) e iniciar **anticoagulante não heparínico** (argatrobana, fondaparinux, bivalirudina, DOAC); **não transfundir plaquetas** de rotina; varfarina só após recuperação plaquetária.

## ⚠️ Pegadinhas
- **Pseudoplaquetopenia:** recoletar em citrato antes de investigar.
- **PTT: plaquetas pioram o quadro.**
- **TIH:** o problema é trombose; manter heparina é erro grave.

## 🎯 Como cai na prova
Mulher jovem com confusão, febre, anemia com esquizócitos, plaquetas 15 mil, LDH alta, coagulograma normal. Diagnóstico: **PTT** → **plasmaférese urgente** + corticoide.

## 📚 Referências
- Neunert C et al. American Society of Hematology 2019 guidelines for immune thrombocytopenia. Blood Adv, 2019.
- Zheng XL et al. ISTH guidelines for the diagnosis and treatment of thrombotic thrombocytopenic purpura. J Thromb Haemost, 2020.
- Cuker A et al. American Society of Hematology 2018 guidelines for management of VTE: heparin-induced thrombocytopenia. Blood Adv, 2018.''',
flash=[('Primeiro passo na plaquetopenia', 'Esfregaço para afastar pseudoplaquetopenia (EDTA)'), ('Pseudoplaquetopenia', 'Recoletar em citrato'), ('PTI: diagnóstico', 'Exclusão; plaquetopenia isolada'),
 ('PTI na criança', 'Geralmente observação'), ('PTI no adulto: quando tratar', '< 30 mil ou sangramento'), ('1ª linha na PTI', 'Corticoide (IgIV se sangramento)'),
 ('Deficiência na PTT', 'ADAMTS13'), ('Tratamento da PTT', 'Plasmaférese urgente + corticoide + caplacizumabe'), ('Transfundir plaquetas na PTT?', 'Evitar'), ('SHU típica', 'E. coli Shiga-toxina; anemia microangiopática + plaquetopenia + LRA'),
 ('TIH: momento típico', '5 a 10 dias após iniciar heparina'), ('Complicação da TIH', 'Trombose'), ('Conduta na TIH', 'Suspender heparina e usar anticoagulante não heparínico')],
quest='''1. Criança de 5 anos, 2 semanas após infecção viral, com petéquias e plaquetas de 18.000, sem sangramento mucoso ativo; esfregaço sem outras alterações. Qual é a conduta mais adequada?
*a) Observação com orientação, na maioria dos casos
b) Esplenectomia
c) Transfusão de plaquetas de rotina
d) Plasmaférese
e) Mielograma obrigatório e quimioterapia
> PTI da infância costuma remitir espontaneamente.

2. Mulher com anemia, esquizócitos, plaquetas de 12.000, confusão mental, LDH alta e TP/TTPa normais. Qual é a conduta?
a) Transfusão de plaquetas
*b) Plasmaférese urgente e corticoide
c) Heparina
d) Apenas observação
e) Esplenectomia imediata
> PTT é emergência hematológica.

3. Paciente no 7º dia de heparina não fracionada apresenta queda de plaquetas de 250 mil para 90 mil e TVP nova. Qual é a conduta?
a) Aumentar a heparina
*b) Suspender a heparina e iniciar anticoagulante não heparínico (ex.: argatrobana ou fondaparinux)
c) Transfundir plaquetas
d) Trocar por enoxaparina
e) Iniciar varfarina isolada imediatamente
> Suspeita de TIH; enoxaparina também é contraindicada.'''))

T.append(dict(
t='Trombose venosa profunda e trombofilias', m=HE, d='Probabilidade pré-teste (Wells), D-dímero, duplex, anticoagulação, duração, trombofilias e profilaxia.',
cobre=[(HE, 'Trombofilias e TVP'), ('Cirurgia Vascular', 'Trombose venosa profunda')],
fig=('fluxo', 'Suspeita de TVP', [
  ('Escore de Wells: TVP provável × improvável', 'sky'),
  [('Improvável: D-dímero\n(normal → exclui)', 'mint'), ('Provável ou D-dímero alterado:\nultrassom com Doppler (compressão)', 'sun')],
  ('Confirmada: anticoagular (DOAC preferido: rivaroxabana/apixabana)', 'lilac'),
  ('Duração: provocada transitória 3 meses · não provocada/persistente: estender · câncer: HBPM ou DOAC', 'pink')], 'ASH 2020/2021; CHEST 2021; ESC 2019 (TEP)'),
corpo='''## Fatores de risco (tríade de Virchow)
- **Estase:** imobilização, cirurgia, viagem longa, IC.
- **Lesão endotelial:** trauma, cirurgia, cateter.
- **Hipercoagulabilidade:** **câncer**, gestação/puerpério, **estrogênio** (anticoncepcional, terapia hormonal), trombofilias, síndrome antifosfolípide, nefrótica, DII.

{FIG}

## Diagnóstico
- **Quadro:** edema unilateral, dor, empastamento da panturrilha, aumento de temperatura; sinal de Homans (pouco útil).
- **Wells** + **D-dímero** (alta sensibilidade, baixa especificidade; ajustado à idade > 50: idade × 10 µg/L).
- **Ultrassom com Doppler (compressão venosa):** exame de escolha.

## Tratamento
- **DOAC** (rivaroxabana, apixabana — início sem heparina; dabigatrana/edoxabana após 5 dias de heparina) são preferidos na maioria.
- **Heparina de baixo peso molecular** → varfarina (INR 2 a 3, sobreposição de ≥ 5 dias até INR no alvo por 24 h).
- **Evitar DOAC:** gestação (usar HBPM), **síndrome antifosfolípide triplo-positiva** (usar varfarina), TFG muito baixa, interações importantes.
- **Câncer:** HBPM ou DOAC (cuidado com tumores gastrointestinais/urológicos pelo sangramento).
- **Filtro de veia cava:** só se anticoagulação contraindicada.
- **Trombólise dirigida por cateter:** flegmasia cerúlea dolens/TVP iliofemoral extensa selecionada.
- **Deambulação precoce** é permitida.

## Duração
- **Provocada por fator transitório** (cirurgia, trauma): **3 meses**.
- **Não provocada** ou fator persistente: considerar **anticoagulação estendida** (pesar risco de sangramento; dose reduzida de DOAC após 6 meses é opção).
- **TVP distal isolada** de baixo risco: anticoagular 3 meses ou vigilância com ultrassom seriado.

## Trombofilias
- **Hereditárias:** **fator V de Leiden** (a mais comum em brancos), mutação da **protrombina G20210A**, deficiências de **antitrombina**, **proteína C** e **proteína S**.
- **Adquirida:** **síndrome antifosfolípide** (anticoagulante lúpico, anticardiolipina, anti-β2GP1; tromboses arteriais/venosas e perdas gestacionais).
- **Quando pesquisar:** trombose em jovem (< 45 a 50 anos) sem causa, local atípico (cerebral, mesentérica), recorrente, história familiar forte, perdas gestacionais (SAF). **Não pesquisar de rotina** nem na fase aguda/em uso de anticoagulante (proteínas C, S e antitrombina alteradas).
- **Necrose cutânea por varfarina:** deficiência de proteína C → iniciar com heparina.

## Profilaxia
- **Pacientes internados:** avaliar risco (Padua clínico; Caprini cirúrgico) × sangramento; **HBPM** (enoxaparina 40 mg/dia) ou HNF; mecânica se contraindicação.

## ⚠️ Pegadinhas
- **D-dímero só exclui** em baixa probabilidade.
- **Síndrome antifosfolípide:** varfarina, não DOAC (sobretudo triplo-positiva).
- **Gestante:** HBPM (varfarina é teratogênica; DOAC não recomendado).

## 🎯 Como cai na prova
Mulher com TVP após cirurgia ortopédica, sem outros fatores. Tratamento: **DOAC por 3 meses** (TVP provocada por fator transitório).

## 📚 Referências
- Ortel TL et al. American Society of Hematology 2020 guidelines for management of VTE: treatment of DVT and PE. Blood Adv, 2020.
- Stevens SM et al. Antithrombotic Therapy for VTE Disease: Second Update of the CHEST Guideline. Chest, 2021.
- Middeldorp S et al. ASH 2023 guidelines for management of VTE: thrombophilia testing. Blood Adv, 2023.''',
flash=[('Tríade de Virchow', 'Estase, lesão endotelial, hipercoagulabilidade'), ('Exame de escolha na TVP', 'Ultrassom com Doppler (compressão)'), ('D-dímero normal em baixa probabilidade', 'Exclui TVP'),
 ('D-dímero ajustado à idade', 'Idade × 10 µg/L (> 50 anos)'), ('Anticoagulantes preferidos', 'DOAC (rivaroxabana, apixabana)'), ('TVP na gestação', 'HBPM'),
 ('TVP provocada por fator transitório: duração', '3 meses'), ('SAF triplo-positiva: anticoagulante', 'Varfarina'), ('Trombofilia hereditária mais comum', 'Fator V de Leiden'), ('Quando não pesquisar trombofilia', 'Fase aguda e em uso de anticoagulante'),
 ('Necrose cutânea por varfarina', 'Deficiência de proteína C'), ('Filtro de veia cava: indicação', 'Contraindicação à anticoagulação')],
quest='''1. Homem de 45 anos com TVP femoral 3 semanas após artroplastia de joelho, sem outros fatores de risco. Qual é o tratamento e a duração?
*a) Anticoagulação (ex.: DOAC) por 3 meses
b) Anticoagulação por toda a vida
c) Filtro de veia cava isolado
d) AAS por 1 mês
e) Sem tratamento
> TVP provocada por fator transitório: 3 meses.

2. Gestante de 20 semanas com TVP confirmada. Qual é o anticoagulante indicado?
a) Varfarina
b) Rivaroxabana
*c) Heparina de baixo peso molecular
d) Dabigatrana
e) AAS
> Varfarina é teratogênica e DOAC não é recomendado na gestação.

3. Paciente com TVP e anticorpos antifosfolípides triplo-positivos. Qual anticoagulante de longo prazo é preferido?
a) Rivaroxabana
*b) Varfarina
c) Apixabana
d) AAS isolado
e) Clopidogrel
> DOAC tem mais eventos trombóticos na SAF de alto risco.'''))

T.append(dict(
t='Transfusão de hemocomponentes', m=HE, d='Indicações de concentrado de hemácias, plaquetas, plasma e crioprecipitado, gatilhos transfusionais e reações transfusionais.',
cobre=[(HE, 'Transfusão')],
fig=('quadro', 'Hemocomponentes: indicações', [
  ('Concentrado de hemácias', 'pink', ['Estratégia restritiva: Hb < 7 g/dL', 'Hb < 8 em cardiopatas/cirurgia ortopédica/cardíaca', '1 U eleva Hb ~1 g/dL']),
  ('Plaquetas', 'sun', ['Profilática < 10 mil (estável)', '< 50 mil com sangramento ou procedimento', '< 100 mil em neurocirurgia']),
  ('Plasma fresco', 'sky', ['Sangramento com coagulopatia (TP/TTPa > 1,5×)', 'Reposição de fatores; plasmaférese na PTT', 'Não usar só para corrigir INR sem sangramento']),
  ('Crioprecipitado', 'lilac', ['Fibrinogênio < 150 mg/dL com sangramento', 'CIVD, hemorragia obstétrica']) ], 'MS — Guia para uso de hemocomponentes 2015; AABB 2023; Portaria de Consolidação nº 5/2017'),
corpo='''## Princípios
- **Transfundir pelo quadro clínico, não só pelo número.**
- **Estratégia restritiva** é segura na maioria dos pacientes (menos transfusões sem piora de desfechos).
- **Consentimento**, identificação correta (dupla checagem) e **tipagem ABO/Rh + prova cruzada**.
- **Urgência extrema:** hemácias **O negativo** (mulheres em idade fértil) ou O positivo (homens) sem prova cruzada.

{FIG}

## Concentrado de hemácias
- **Hb < 7 g/dL** na maioria dos adultos estáveis (inclusive UTI e sangramento digestivo — TRICS/TRISS/Villanueva).
- **Hb < 8 g/dL** em cirurgia cardíaca/ortopédica e doença cardiovascular; **IAM**: estratégia mais liberal pode ser razoável (MINT sugeriu benefício com Hb < 10 — conferir).
- **Sangramento maciço:** protocolo de transfusão maciça (hemácias:plasma:plaquetas ~1:1:1), ácido tranexâmico, correção de hipotermia, acidose e cálcio.
- **Irradiados:** imunossupressão grave, transplante de medula, transfusão entre parentes (prevenir doença do enxerto contra hospedeiro).
- **Leucorreduzidos:** reduzem reações febris, aloimunização e CMV.

## Plaquetas
- **Profilática < 10.000** em pacientes estáveis (ex.: leucemia em quimioterapia); < 20.000 com febre/infecção.
- **Procedimentos:** < 50.000 (cirurgias, punção lombar ~40 a 50 mil); **< 100.000 em neurocirurgia/oftálmica**.
- **Contraindicação relativa:** PTT e TIH (pioram a trombose).
- **Dose:** 1 U de plaquetas randômicas por 10 kg ou 1 aférese.

## Plasma e crioprecipitado
- **Plasma fresco congelado:** sangramento com coagulopatia, reposição de fatores sem concentrado específico, **PTT** (plasmaférese); 10 a 20 mL/kg.
- **Reversão de varfarina com sangramento grave:** **complexo protrombínico** + **vitamina K IV** (preferível ao plasma).
- **Crioprecipitado:** fibrinogênio, fator VIII, von Willebrand, fator XIII — fibrinogênio < 150 mg/dL com sangramento (**hemorragia pós-parto**, CIVD).

## Reações transfusionais
| Reação | Pista | Conduta |
|---|---|---|
| **Hemolítica aguda** (ABO) | Febre, calafrios, dor lombar, hipotensão, hemoglobinúria, CIVD — minutos | **Parar a transfusão**, manter acesso com SF, diurese, notificar |
| **Febril não hemolítica** | Febre sem instabilidade | Parar, investigar, antitérmico |
| **Alérgica** | Urticária | Anti-histamínico; reiniciar se leve |
| **Anafilática** | Choque, broncoespasmo (deficiência de IgA) | Adrenalina; hemocomponentes lavados |
| **TRALI** | Edema pulmonar **não cardiogênico** até 6 h, febre, hipotensão | Suporte ventilatório; sem diurético |
| **TACO** | Sobrecarga de volume: HAS, turgência jugular, BNP alto | **Diurético**, reduzir velocidade |
| **Hemolítica tardia** | 3 a 14 dias; queda de Hb, icterícia, Coombs + | Identificar anticorpo |
| **Contaminação bacteriana** | Febre alta e choque (mais com plaquetas) | Culturas, antibiótico |

- **Toda reação:** parar a transfusão, manter acesso venoso, comunicar ao banco de sangue e **notificar à hemovigilância**.

## ⚠️ Pegadinhas
- **TRALI × TACO:** TRALI hipotensão e sem sobrecarga; TACO hipertensão e sobrecarga.
- **Plasma para corrigir INR sem sangramento** não é indicado.
- **Deficiência de IgA:** anafilaxia → componentes lavados.

## 🎯 Como cai na prova
Paciente estável na UTI, sem cardiopatia, com Hb 7,8. Conduta: **não transfundir** (estratégia restritiva; gatilho 7 g/dL).

## 📚 Referências
- Brasil. Ministério da Saúde. Guia para uso de hemocomponentes. 2ª ed., 2015; Portaria de Consolidação nº 5/2017 (regulamento técnico de procedimentos hemoterápicos).
- Carson JL et al. Red Blood Cell Transfusion: 2023 AABB International Guidelines. JAMA, 2023.
- Carson JL et al. Restrictive or Liberal Transfusion Strategy in Myocardial Infarction and Anemia (MINT). N Engl J Med, 2023.''',
flash=[('Gatilho restritivo de hemácias', 'Hb < 7 g/dL'), ('Gatilho em cirurgia cardíaca/ortopédica', 'Hb < 8 g/dL'), ('Quanto 1 U de hemácias eleva a Hb', '~1 g/dL'),
 ('Plaquetas profiláticas', '< 10.000 em paciente estável'), ('Plaquetas para neurocirurgia', '≥ 100.000'), ('Reversão de varfarina com sangramento grave', 'Complexo protrombínico + vitamina K IV'),
 ('Crioprecipitado: indicação', 'Fibrinogênio < 150 mg/dL com sangramento'), ('Sangue em urgência extrema sem tipagem', 'O negativo (mulheres em idade fértil)'), ('TRALI', 'Edema pulmonar não cardiogênico até 6 h, hipotensão'), ('TACO', 'Sobrecarga de volume com hipertensão → diurético'),
 ('Anafilaxia transfusional: causa clássica', 'Deficiência de IgA'), ('Prevenir doença do enxerto contra hospedeiro transfusional', 'Hemocomponentes irradiados'), ('Primeira medida em qualquer reação', 'Parar a transfusão e manter acesso')],
quest='''1. Paciente na UTI com sepse, estável, sem doença coronariana, com Hb de 7,6 g/dL. Qual é a conduta?
a) Transfundir 2 unidades de hemácias
*b) Não transfundir; manter estratégia restritiva
c) Transfundir plasma
d) Eritropoetina em dose alta
e) Transfundir até Hb 10
> O gatilho restritivo é Hb < 7 g/dL na maioria dos pacientes.

2. Durante a transfusão, o paciente apresenta febre, calafrios, dor lombar, hipotensão e urina escura. Qual é a primeira conduta?
*a) Interromper a transfusão, manter acesso com soro fisiológico e comunicar o banco de sangue
b) Reduzir a velocidade e continuar
c) Dar antitérmico e seguir a transfusão
d) Administrar furosemida e continuar
e) Trocar por outra bolsa imediatamente
> Suspeita de reação hemolítica aguda (incompatibilidade ABO).

3. Três horas após transfusão, paciente tem dispneia, hipoxemia, infiltrado bilateral, hipotensão e pressões de enchimento normais. Qual é o diagnóstico?
a) TACO
*b) TRALI
c) Reação alérgica leve
d) Reação febril não hemolítica
e) Hemólise tardia
> Edema pulmonar não cardiogênico com hipotensão.'''))
