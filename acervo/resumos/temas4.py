# Lote 1 — Gastro, Hepato, Neuro, Hemato, Reumato
T = []

T.append(dict(
t='Hemorragia digestiva alta', m='Gastroenterologia', d='Estabilização, escores, endoscopia (Forrest) e diferenças na hemorragia varicosa.',
fig=('fluxo', 'Hemorragia digestiva alta', [
  ('Estabilizar: 2 acessos calibrosos, cristaloide,\ntransfusão restritiva (Hb < 7; < 8 se cardiopata)', 'red'),
  ('Estratificar: Glasgow-Blatchford\n(≤ 1 ponto: considerar manejo ambulatorial)', 'sky'),
  [('Suspeita não varicosa (úlcera)\nIBP IV → EDA em até 24 h', 'sun'), ('Suspeita varicosa (cirrose)\nterlipressina ou octreotida + ceftriaxona\n→ EDA em até 12 h com ligadura', 'pink')],
  ('Úlcera: tratar H. pylori e suspender AINE', 'lime')], 'ACG 2021; ESGE 2021; Baveno VII (2022)'),
corpo='''## Quadro clínico
- **Sinais:** **hematêmese** (vômito com sangue ou "borra de café") e **melena**.
- **Origem:** acima do ângulo de Treitz.
- **Causas principais:**
  - **úlcera péptica** (a mais comum);
  - varizes esofagogástricas;
  - Mallory-Weiss;
  - esofagite;
  - neoplasia.

{FIG}

## Endoscopia: classificação de Forrest (úlcera)
| Forrest | Achado | Risco de ressangramento | Conduta |
|---|---|---|---|
| Ia | Sangramento em jato | Altíssimo | Terapia endoscópica |
| Ib | Sangramento em "babação" | Alto | Terapia endoscópica |
| IIa | Vaso visível | Alto | Terapia endoscópica |
| IIb | Coágulo aderido | Intermediário | Remover coágulo e considerar terapia |
| IIc | Hematina (fundo escuro) | Baixo | IBP oral |
| III | Base limpa | Muito baixo | IBP oral, alta precoce |

- **Terapia endoscópica:** combinada (adrenalina + método térmico ou mecânico, como clipe). **Adrenalina isolada não basta.**
- **Após tratar a úlcera de alto risco:** IBP em dose alta por 72 h.
- **Pesquisa de *H. pylori*:** obrigatória. Erradique se positiva e confirme a cura.

## Hemorragia varicosa
- **Vasoativo antes da endoscopia:** **terlipressina**, octreotida ou somatostatina.
- **Antibiótico profilático:** **ceftriaxona** por até 7 dias. Reduz infecção, ressangramento e mortalidade.
- **Endoscopia em até 12 h**, com **ligadura elástica**.
- **Refratária:** balão de tamponamento como ponte, prótese esofágica ou **TIPS**.
- **TIPS preemptivo:** em pacientes de alto risco (Child C < 14 ou B com sangramento ativo), conforme Baveno VII.
- **Profilaxia secundária:** betabloqueador não seletivo (propranolol, carvedilol) + ligaduras seriadas.

## ⚠️ Pegadinhas
- **Transfusão liberal piora** o desfecho, sobretudo na hemorragia varicosa (aumenta a pressão portal).
- **Sonda nasogástrica não é obrigatória.** A lavagem não melhora o desfecho.
- **Hematoquezia volumosa com instabilidade** pode vir do trato alto. **Faça EDA primeiro.**
- **Ureia elevada desproporcional à creatinina** sugere sangramento alto (digestão do sangue).

## 🎯 Como cai na prova
Cirrótico com hematêmese volumosa. Resposta:
- **terlipressina + ceftriaxona**;
- transfusão restritiva;
- **EDA com ligadura em até 12 h**.

## 📚 Referências
- Laine L et al. ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding. Am J Gastroenterol, 2021.
- Gralnek IM et al. ESGE Guideline on non-variceal upper GI hemorrhage — update 2021. Endoscopy, 2021.
- de Franchis R et al. Baveno VII — Renewing consensus in portal hypertension. J Hepatol, 2022.''',
flash=[('Causa mais comum de HDA', 'Úlcera péptica'), ('Limiar de transfusão na HDA', 'Hb < 7 g/dL (< 8 em cardiopata)'), ('Escore para alta ambulatorial na HDA', 'Glasgow-Blatchford ≤ 1'),
 ('Forrest Ia', 'Sangramento em jato'), ('Forrest IIa', 'Vaso visível'), ('Forrest com indicação de terapia endoscópica', 'Ia, Ib e IIa (IIb: considerar)'),
 ('Adrenalina isolada na úlcera de alto risco?', 'Não; associar método térmico ou mecânico'), ('Vasoativo na hemorragia varicosa', 'Terlipressina (ou octreotida/somatostatina)'), ('Antibiótico na HDA do cirrótico', 'Ceftriaxona por até 7 dias'), ('Prazo da EDA na suspeita varicosa', 'Até 12 h')],
quest='''1. Homem de 55 anos com cirrose alcoólica chega com hematêmese volumosa, FC 118 e PA 92/60. Além da reposição volêmica cuidadosa, qual conduta deve ser iniciada antes da endoscopia?
a) Omeprazol isolado e endoscopia em 72 h
*b) Terlipressina e ceftriaxona, com endoscopia em até 12 h
c) Transfusão até Hb de 12 g/dL
d) Balão de tamponamento em todos
e) Cirurgia de urgência
> Na suspeita de hemorragia varicosa, o vasoativo e o antibiótico profilático reduzem mortalidade.
> A transfusão deve ser restritiva.

2. Na endoscopia, úlcera duodenal com vaso visível não sangrante. Qual é a classificação de Forrest e a conduta?
a) III: alta com IBP oral
b) IIc: IBP oral
*c) IIa: terapia endoscópica combinada e IBP em dose alta
d) Ia: cirurgia imediata
e) IIb: observação sem tratamento
> Vaso visível é Forrest IIa, de alto risco de ressangramento. Trata-se por endoscopia.

3. Após controle de sangramento por úlcera gástrica, qual medida reduz a recidiva?
*a) Pesquisar e erradicar o H. pylori, e suspender AINEs
b) Manter AINE e associar antiácido
c) Dieta zero por 7 dias
d) Cirurgia eletiva em todos
e) Nenhuma medida adicional
> A erradicação do H. pylori e a suspensão dos AINEs são as principais medidas contra a recidiva.'''))

T.append(dict(
t='Pancreatite aguda', m='Gastroenterologia', d='Critérios diagnósticos, gravidade de Atlanta, hidratação e dieta precoce.',
fig=('quadro', 'Pancreatite aguda: gravidade (Atlanta revisado)', [
  ('Leve', 'mint', ['Sem falência orgânica', 'Sem complicação local ou sistêmica', 'Resolve em poucos dias']),
  ('Moderadamente grave', 'sun', ['Falência orgânica transitória (< 48 h)', 'e/ou complicação local (coleção, necrose)']),
  ('Grave', 'red', ['Falência orgânica persistente (> 48 h)', 'Alta mortalidade', 'UTI'])], 'Banks PA et al. Atlanta revisado, Gut 2013; ACG 2024'),
corpo='''## Diagnóstico
**2 de 3 critérios:**
1. **Dor abdominal típica:** epigástrica, em faixa, irradiada para o dorso.
2. **Lipase ou amilase ≥ 3 vezes o limite superior.** A lipase é preferível.
3. **Imagem compatível:** TC, RM ou ultrassom.

> A **TC com contraste não é necessária na admissão** se o diagnóstico já está feito. Faça se houver dúvida diagnóstica ou se não houver melhora após 48 a 72 h (para avaliar necrose).

## Causas
- **Biliar:** a mais comum (cálculos).
- **Álcool.**
- **Hipertrigliceridemia:** em geral acima de 1.000 mg/dL.
- **Pós-CPRE.**
- **Drogas:** azatioprina, valproato, entre outras.
- **Hipercalcemia.**
- **Trauma.**
- **Idiopática.**

**Na admissão, peça:**
- **ultrassom de abdome** para pesquisar colelitíase;
- **triglicerídeos e cálcio**.

{FIG}

## Tratamento
- **Hidratação moderada:**
  - de preferência com **Ringer lactato**;
  - guiada por metas (diurese, FC, ureia e hematócrito);
  - a **hidratação agressiva** aumentou a sobrecarga de volume sem benefício (estudo WATERFALL, 2022).
- **Analgesia adequada.** Opioides podem ser usados.
- **Dieta oral precoce** (em 24 a 48 h) assim que tolerada.
  - Se não tolerar: **nutrição enteral** (sonda), preferida à parenteral.
- **Antibiótico profilático não é indicado**, nem na necrose estéril.
  - Use só na **necrose infectada** (gás na TC, piora após 7 a 10 dias) ou em outra infecção documentada.
- **Necrose infectada:** abordagem **escalonada** (*step-up*). Drenagem percutânea ou endoscópica primeiro; necrosectomia tardia, de preferência depois de 4 semanas (*walled-off*).

## Etiologia biliar
- **CPRE de urgência:** se houver **colangite** associada (ou obstrução biliar persistente).
- **Colecistectomia na mesma internação** na pancreatite biliar leve. Reduz a recorrência.

## ⚠️ Pegadinhas
- **O valor da lipase não mede gravidade.**
- **Escores de gravidade:** SIRS persistente, BISAP, Ranson e APACHE II. A gravidade definitiva vem da **falência orgânica**.
- **Pseudocisto:** coleção com parede, após 4 semanas. Só drene se houver sintomas ou complicação.

## 🎯 Como cai na prova
Mulher com pancreatite biliar leve que melhora em 3 dias. Resposta: **colecistectomia antes da alta**.

## 📚 Referências
- Banks PA et al. Classification of acute pancreatitis — 2012: revision of the Atlanta classification. Gut, 2013.
- Tenner S et al. ACG Guideline: Management of Acute Pancreatitis. Am J Gastroenterol, 2024.
- de-Madaria E et al. Aggressive or Moderate Fluid Resuscitation in Acute Pancreatitis (WATERFALL). N Engl J Med, 2022.''',
flash=[('Critérios diagnósticos de pancreatite (2 de 3)', 'Dor típica, lipase/amilase ≥ 3× o limite, imagem compatível'), ('Causa mais comum de pancreatite', 'Biliar'), ('Triglicerídeos que causam pancreatite', 'Em geral > 1.000 mg/dL'),
 ('TC com contraste na admissão?', 'Não de rotina; após 48 a 72 h se não melhorar ou se houver dúvida'), ('Pancreatite grave (Atlanta)', 'Falência orgânica persistente > 48 h'), ('Fluido preferido', 'Ringer lactato, em hidratação moderada'),
 ('Dieta na pancreatite leve', 'Oral precoce (24 a 48 h) assim que tolerar'), ('Antibiótico profilático na necrose estéril?', 'Não'), ('Pancreatite biliar leve: quando operar a vesícula', 'Na mesma internação'), ('Indicação de CPRE urgente', 'Colangite associada')],
quest='''1. Mulher de 45 anos com dor epigástrica em faixa, lipase 8 vezes o limite e ultrassom com colelitíase. Está estável, sem falência orgânica. Qual é a conduta mais adequada?
a) TC com contraste imediata e antibiótico profilático
*b) Hidratação moderada, analgesia, dieta oral precoce e colecistectomia na mesma internação após melhora
c) CPRE de urgência em todos
d) Dieta zero por 10 dias e nutrição parenteral
e) Cirurgia de urgência
> Na pancreatite biliar leve, o tratamento é de suporte, com realimentação precoce e colecistectomia antes da alta.

2. Sobre a gravidade da pancreatite aguda, segundo Atlanta revisado, é grave quando há:
a) Lipase acima de 10 vezes o limite
b) Coleção peripancreática aguda isolada
*c) Falência orgânica persistente por mais de 48 h
d) Dor intensa
e) Amilase elevada por 7 dias
> A classificação grave depende da falência orgânica persistente, não do valor das enzimas.

3. Paciente com pancreatite necrosante estéril no 5º dia, estável. Qual conduta é correta?
a) Iniciar meropeném profilático
b) Necrosectomia cirúrgica imediata
*c) Manter suporte, nutrição enteral e não usar antibiótico profilático
d) Dieta zero prolongada
e) Drenagem de toda coleção imediatamente
> Necrose estéril não recebe antibiótico profilático. Intervenção, se necessária, é tardia e escalonada.'''))

T.append(dict(
t='Cirrose e suas complicações', m='Hepatologia', d='Ascite, peritonite bacteriana espontânea, encefalopatia, síndrome hepatorrenal e rastreios.',
fig=('quadro', 'Cirrose descompensada: complicações e condutas', [
  ('Ascite', 'sky', ['Paracentese diagnóstica (GASA ≥ 1,1 = hipertensão portal)', 'Restrição de sódio', 'Espironolactona ± furosemida', 'Alívio > 5 L: albumina']),
  ('PBE', 'red', ['PMN no líquido ≥ 250/mm³', 'Cefalosporina de 3ª geração', 'Albumina nos dias 1 e 3']),
  ('Encefalopatia', 'lilac', ['Procurar o fator precipitante', 'Lactulose', 'Rifaximina na recorrência']),
  ('Síndrome hepatorrenal', 'sun', ['LRA sem outra causa', 'Suspender diurético', 'Terlipressina + albumina'])], 'AASLD 2021; EASL 2018; Baveno VII'),
corpo='''## Avaliação de gravidade
- **Child-Pugh:**
  - bilirrubina;
  - albumina;
  - INR (ou tempo de protrombina);
  - ascite;
  - encefalopatia.
  Classes A, B e C.
- **MELD (ou MELD-Na / MELD 3.0):** bilirrubina, INR, creatinina e sódio. Prioriza a **fila de transplante**.

{FIG}

## Ascite
- **Paracentese diagnóstica:**
  - em toda ascite nova;
  - em toda internação;
  - em toda piora clínica.
- **GASA** (albumina sérica − albumina do líquido) **≥ 1,1 g/dL:** hipertensão portal.
- **Tratamento:**
  - dieta com **sódio de cerca de 2 g/dia** (cerca de 5 g de sal);
  - **espironolactona + furosemida** (proporção 100:40).
- **Paracentese de alívio acima de 5 L:** repor **albumina** (6 a 8 g por litro retirado).
- **Ascite refratária:** paracenteses seriadas, TIPS e avaliação para transplante.
- **Evite AINE e IECA/BRA** na ascite.

## Peritonite bacteriana espontânea (PBE)
- **Diagnóstico:** **PMN ≥ 250/mm³** no líquido ascítico.
- **Tratamento:**
  - **cefalosporina de 3ª geração** (cefotaxima ou ceftriaxona);
  - **albumina** 1,5 g/kg no dia 1 e 1 g/kg no dia 3 (reduz síndrome hepatorrenal e mortalidade).
- **Profilaxia:**
  - secundária, após um episódio;
  - na **HDA** (ceftriaxona);
  - primária em casos selecionados (proteína baixa no líquido com disfunção renal ou hepática).

## Encefalopatia hepática
- **Procure o gatilho:**
  - infecção;
  - HDA;
  - constipação;
  - distúrbio eletrolítico;
  - diurético em excesso;
  - benzodiazepínico.
- **Lactulose** até 2 a 3 evacuações pastosas por dia.
- **Rifaximina** associada na recorrência.

## Síndrome hepatorrenal (LRA)
- **Diagnóstico de exclusão:**
  - LRA sem resposta à suspensão de diuréticos e à expansão com albumina;
  - sem choque;
  - sem nefrotóxicos;
  - sem doença renal estrutural.
- **Tratamento:** **terlipressina + albumina**. Transplante.

## Rastreios no cirrótico
- **Carcinoma hepatocelular:** **ultrassom a cada 6 meses** (± alfafetoproteína).
- **Varizes:**
  - endoscopia;
  - ou elastografia e plaquetas, pelos critérios de Baveno VII, para evitar endoscopia desnecessária.
- **Profilaxia primária de sangramento:** betabloqueador não seletivo (**carvedilol** ou propranolol) ou ligadura.

## ⚠️ Pegadinhas
- **PBE pode ser oligossintomática.** Piora da encefalopatia ou da função renal pode ser o único sinal. **Puncione.**
- **Várias bactérias ou PMN muito alto** no líquido sugerem **peritonite secundária** (perfuração). Investigue com imagem.
- **INR alargado não protege contra trombose** e não contraindica paracentese.

## 🎯 Como cai na prova
Cirrótico com febre baixa, confusão e PMN de 380 no líquido ascítico. Resposta:
- **PBE**;
- ceftriaxona + albumina nos dias 1 e 3;
- depois, profilaxia secundária.

## 📚 Referências
- Biggins SW et al. Diagnosis, Evaluation, and Management of Ascites, SBP and Hepatorenal Syndrome: 2021 Practice Guidance (AASLD). Hepatology, 2021.
- EASL Clinical Practice Guidelines for the management of patients with decompensated cirrhosis. J Hepatol, 2018.
- de Franchis R et al. Baveno VII. J Hepatol, 2022.''',
flash=[('GASA que indica hipertensão portal', '≥ 1,1 g/dL'), ('Diagnóstico de PBE', 'PMN ≥ 250/mm³ no líquido ascítico'), ('Tratamento da PBE', 'Cefalosporina de 3ª geração + albumina nos dias 1 e 3'),
 ('Albumina na paracentese de alívio', 'Acima de 5 L: 6 a 8 g por litro retirado'), ('Diuréticos da ascite (proporção)', 'Espironolactona + furosemida (100:40)'), ('Tratamento da encefalopatia hepática', 'Corrigir o gatilho + lactulose (rifaximina na recorrência)'),
 ('Tratamento da síndrome hepatorrenal', 'Terlipressina + albumina'), ('Rastreio de CHC no cirrótico', 'Ultrassom a cada 6 meses (± alfafetoproteína)'), ('Escore da fila de transplante hepático', 'MELD (MELD-Na / MELD 3.0)'), ('Betabloqueador na profilaxia de varizes', 'Carvedilol ou propranolol')],
quest='''1. Cirrótico com ascite apresenta febre de 37,9 °C e discreta confusão. Paracentese: 420 PMN/mm³, proteína de 1,0 g/dL e Gram sem bactérias. Qual é a conduta?
a) Aguardar cultura antes de tratar
*b) Ceftriaxona e albumina (1,5 g/kg no dia 1 e 1 g/kg no dia 3)
c) Laparotomia exploradora
d) Paracentese de alívio de 10 L sem albumina
e) Apenas lactulose
> PMN ≥ 250 fecha o diagnóstico de PBE. A albumina reduz síndrome hepatorrenal e mortalidade.

2. Cirrótico internado com LRA que não melhora após suspender diuréticos e expandir com albumina por 48 h. Sem choque, sem nefrotóxicos, urina sem proteinúria nem hematúria. Qual é o tratamento?
a) Hemodiálise imediata
*b) Terlipressina associada à albumina
c) Furosemida em dose alta
d) IECA
e) Hidratação com 5 L de soro fisiológico
> É síndrome hepatorrenal: terlipressina + albumina, com avaliação para transplante.

3. Qual é o rastreio recomendado de carcinoma hepatocelular no paciente cirrótico?
a) TC anual
*b) Ultrassom a cada 6 meses (com ou sem alfafetoproteína)
c) Biópsia hepática anual
d) Alfafetoproteína isolada a cada 2 anos
e) Nenhum rastreio
> O rastreio semestral com ultrassom detecta tumores em fase tratável.'''))

T.append(dict(
t='AVC isquêmico agudo', m='Neurologia', d='Tempo é cérebro: TC sem contraste, trombólise, trombectomia e controle da pressão.',
fig=('fluxo', 'AVC isquêmico: primeira hora', [
  ('Déficit neurológico súbito: hora do "último visto bem"\n+ glicemia capilar + escala NIHSS', 'sky'),
  ('TC de crânio sem contraste (afastar hemorragia)\n± angio-TC para oclusão de grande vaso', 'white'),
  [('Até 4,5 h e sem contraindicação:\ntrombólise IV (alteplase ou tenecteplase)\nPA < 185/110 antes', 'lime'), ('Oclusão de grande vaso:\ntrombectomia mecânica\n(até 6 h; até 24 h com seleção por imagem)', 'sun')],
  ('Sem trombólise: PA permissiva até 220/120\nAAS nas primeiras 24 a 48 h', 'mint')], 'AHA/ASA 2019 e atualizações; ESO; Diretrizes brasileiras de AVC — conferir versão vigente'),
corpo='''## Reconhecimento
- **Sinais:** déficit focal súbito, como hemiparesia, desvio de rima, afasia, hemianopsia e ataxia.
- **Escala SAMU/BE-FAST:** equilíbrio, olhos, face, braço, fala, tempo.
- **Defina a hora do "último momento visto bem".** Quem acorda com o déficit tem essa hora igual à de dormir.
- **Glicemia capilar:** sempre. A hipoglicemia imita AVC.

{FIG}

## Trombólise intravenosa
- **Janela:** até **4,5 h**. Casos selecionados por imagem além disso (ex.: AVC ao acordar com *mismatch* DWI/FLAIR na RM).
- **Drogas:**
  - **alteplase:** 0,9 mg/kg (máximo de 90 mg), com 10% em bolus e o resto em 1 h;
  - **tenecteplase:** 0,25 mg/kg em bolus único (máximo de 25 mg). Já é aceita como alternativa.
- **PA antes de trombolisar:** < 185/110. **Nas 24 h seguintes:** < 180/105.
- **Contraindicações principais:**
  - hemorragia na TC;
  - AVC ou TCE grave nos últimos 3 meses;
  - cirurgia intracraniana recente;
  - sangramento ativo;
  - plaquetas < 100.000;
  - anticoagulação efetiva (ex.: INR > 1,7 ou DOAC recente);
  - glicemia < 50 mg/dL (corrija e reavalie).
- **Nas 24 h após a trombólise:** sem antitrombóticos.

## Trombectomia mecânica
- **Indicação:** oclusão de **grande vaso da circulação anterior** (carótida interna, segmento M1 da cerebral média).
  - **Até 6 h.**
  - **Entre 6 e 24 h:** com seleção por imagem (estudos DAWN e DEFUSE-3).
- **Não substitui a trombólise** quando ambas são indicadas. Faça as duas.

## Cuidados gerais
- **PA:**
  - sem trombólise: tratar só se > 220/120;
  - com trombólise: as metas acima.
- **Antiagregante:**
  - **AAS** nas primeiras 24 a 48 h (ou 24 h após a trombólise);
  - AVC menor ou AIT de alto risco: **AAS + clopidogrel por 21 dias**, depois um só.
- **Metas gerais:**
  - glicemia de 140 a 180;
  - evitar febre;
  - cabeceira e deglutição avaliadas antes de dar dieta;
  - profilaxia de TVP.

## Prevenção secundária
- **Estatina de alta potência.**
- **FA:** anticoagulação. O início depende do tamanho do infarto, em geral nos primeiros dias.
- **Estenose carotídea sintomática de 70 a 99%:** **endarterectomia** precoce (em até 2 semanas). Considere também entre 50 e 69%.
- **Controle da PA, diabetes e tabagismo.**

## ⚠️ Pegadinhas
- **A TC nas primeiras horas costuma ser normal** no isquêmico. Ela serve para **excluir hemorragia**.
- **Não baixe a PA agressivamente** no AVC isquêmico sem trombólise.
- **AVC hemorrágico:**
  - meta de PAS em torno de 140 (evitar quedas bruscas);
  - **reverter anticoagulação**;
  - sem trombólise.

## 🎯 Como cai na prova
Paciente com hemiparesia iniciada há 2 h, TC sem sangramento e PA de 200/110. Resposta:
- **baixar a PA para < 185/110**;
- **trombolisar**;
- angio-TC para avaliar trombectomia.

## 📚 Referências
- Powers WJ et al. Guidelines for the Early Management of Patients With Acute Ischemic Stroke: 2019 Update (AHA/ASA). Stroke, 2019, e atualizações posteriores.
- European Stroke Organisation guidelines on intravenous thrombolysis (2021) e on tenecteplase (2023).
- Diretrizes brasileiras para tratamento do AVC isquêmico agudo (Academia Brasileira de Neurologia / SBDCV), conferir versão vigente.''',
flash=[('Exame inicial no AVC agudo', 'TC de crânio sem contraste (para excluir hemorragia)'), ('Janela da trombólise IV', 'Até 4,5 h'), ('Dose da alteplase no AVC', '0,9 mg/kg (máximo 90 mg), 10% em bolus'),
 ('PA máxima para trombolisar', '< 185/110 mmHg'), ('PA nas 24 h após a trombólise', '< 180/105 mmHg'), ('PA permissiva sem trombólise', 'Tratar só se > 220/120'),
 ('Janela da trombectomia', 'Até 6 h; até 24 h com seleção por imagem'), ('AVC menor ou AIT de alto risco', 'AAS + clopidogrel por 21 dias'), ('Estenose carotídea sintomática 70–99%', 'Endarterectomia precoce'), ('Exame obrigatório que pode imitar AVC', 'Glicemia capilar (hipoglicemia)')],
quest='''1. Homem de 66 anos com hemiparesia direita e afasia iniciadas há 1 h 40 min. Glicemia 124, TC sem hemorragia, PA 196/108. Qual é a conduta?
a) Trombolisar imediatamente, sem tratar a PA
*b) Reduzir a PA para < 185/110 e então realizar trombólise IV
c) Contraindicar a trombólise pela PA
d) AAS e observação
e) Aguardar RM antes de qualquer decisão
> A PA acima de 185/110 deve ser reduzida antes da trombólise, mas não a contraindica se for controlada.

2. Paciente com AVC isquêmico há 10 h, sem trombólise, tem oclusão de M1 e pequeno core de infarto na imagem de perfusão. Qual é a melhor conduta?
a) Trombólise IV
*b) Trombectomia mecânica
c) Apenas AAS
d) Anticoagulação plena imediata
e) Endarterectomia
> Entre 6 e 24 h, a trombectomia é indicada em oclusão de grande vaso com seleção por imagem favorável.

3. Paciente com AVC isquêmico extenso, fora da janela de reperfusão, com PA de 190/100 mmHg. Qual é a conduta pressórica?
*a) Não reduzir agressivamente; tratar apenas se > 220/120
b) Baixar para 120/80 em 1 h
c) Nitroprussiato para PA < 140/90
d) Betabloqueador IV para FC < 60
e) Hidralazina em bolus
> Sem trombólise, a PA é permissiva para preservar a perfusão da penumbra.'''))

T.append(dict(
t='Anemias: abordagem pelo VCM', m='Hematologia', d='Microcíticas, normocíticas e macrocíticas, ferropriva, doença crônica, B12 e hemólise.',
fig=('quadro', 'Anemia: comece pelo VCM', [
  ('Microcítica (VCM < 80)', 'sky', ['Ferropriva (ferritina baixa)', 'Talassemia (RDW normal, índice de Mentzer < 13)', 'Doença crônica (parte)', 'Sideroblástica']),
  ('Normocítica (80 a 100)', 'sun', ['Doença crônica e inflamação', 'Doença renal crônica', 'Sangramento agudo', 'Hemólise (reticulócitos altos)']),
  ('Macrocítica (VCM > 100)', 'pink', ['Deficiência de B12 ou folato', 'Álcool e hepatopatia', 'Hipotireoidismo', 'Drogas e mielodisplasia'])], 'Harrison; Diretrizes ABHH — conferir versão vigente'),
corpo='''## Primeiros exames
- Hemograma com **VCM, HCM e RDW**.
- **Reticulócitos:**
  - altos: hemólise ou sangramento;
  - baixos: problema de produção.
- **Ferritina**, ferro sérico, transferrina e saturação.
- **B12 e folato**, quando macrocítica.

{FIG}

## Anemia ferropriva
- **Laboratório:**
  - **ferritina baixa** (< 30 ng/mL sugere; < 15 confirma);
  - saturação de transferrina baixa;
  - transferrina (capacidade de ligação) alta;
  - **RDW alto**.
- **Causa:**
  - mulheres em idade fértil: sobretudo **perda menstrual** e gestação;
  - **homens e mulheres após a menopausa:** investigue **sangramento digestivo** (endoscopia e colonoscopia);
  - outras: má absorção (doença celíaca, gastrectomia, *H. pylori*).
- **Tratamento:**
  - ferro oral (ex.: 60 a 120 mg de ferro elementar por dia, **ou em dias alternados**, que melhora a absorção e a tolerância);
  - resposta: reticulócitos sobem em 7 a 10 dias;
  - mantenha por cerca de 3 meses após normalizar a Hb, para repor o estoque;
  - **ferro IV:** intolerância, má absorção, perda contínua, DRC ou necessidade de reposição rápida.

## Anemia de doença crônica
- **Mecanismo:** inflamação com **hepcidina alta**. O ferro fica "preso".
- **Laboratório:** **ferritina normal ou alta**, transferrina baixa e saturação baixa.
- **Tratamento:** trate a doença de base.

## Deficiência de B12 × folato
| | B12 | Folato |
|---|---|---|
| Causas | Anemia perniciosa (autoimune), gastrectomia, **metformina**, IBP prolongado, dieta vegana | Dieta pobre, álcool, gestação, drogas (metotrexato) |
| Sintomas neurológicos | **Sim**: degeneração combinada subaguda, parestesias, demência | Não |
| Marcadores | Ácido metilmalônico e homocisteína altos | Só homocisteína alta |

- **Nunca dê só folato** a quem pode ter falta de B12. Corrige a anemia, mas **deixa o dano neurológico progredir**.

## Hemólise
- **Laboratório:**
  - **DHL alto**;
  - bilirrubina indireta alta;
  - **haptoglobina baixa**;
  - reticulócitos altos.
- **Coombs direto:**
  - positivo: **hemólise autoimune**;
  - negativo: outras causas (microangiopatia com esquizócitos, deficiência de G6PD, esferocitose, falciforme).

## ⚠️ Pegadinhas
- **Ferritina é proteína de fase aguda.** Pode estar normal na ferropenia com inflamação. Na inflamação, valores até cerca de 100 ainda podem ser ferropenia.
- **Talassemia minor:** microcitose importante com Hb pouco baixa, RDW normal e **ferritina normal**. **Não dê ferro.**
- **Homem com anemia ferropriva:** câncer colorretal até prova em contrário.

## 🎯 Como cai na prova
Homem de 60 anos com Hb 9, VCM 72 e ferritina 8. Resposta:
- **endoscopia e colonoscopia**;
- repor ferro.

## 📚 Referências
- Camaschella C. Iron-Deficiency Anemia. N Engl J Med, 2015.
- Harrison's Principles of Internal Medicine, capítulos de anemias (edição mais recente).
- Stoffel NU et al. Iron absorption from supplements is greater with alternate day than with consecutive day dosing. Lancet Haematol, 2020.''',
flash=[('Primeiro parâmetro para classificar anemia', 'VCM'), ('Ferritina que confirma ferropenia', '< 15 ng/mL (< 30 sugere)'), ('RDW na ferropriva × talassemia', 'Alto na ferropriva, normal na talassemia'),
 ('Homem com anemia ferropriva: investigar', 'Sangramento digestivo (EDA e colonoscopia)'), ('Ferritina na anemia de doença crônica', 'Normal ou alta'), ('Deficiência que causa sintomas neurológicos', 'Vitamina B12'),
 ('Remédio para diabetes associado à falta de B12', 'Metformina'), ('Marcadores de hemólise', 'DHL alto, bilirrubina indireta alta, haptoglobina baixa, reticulócitos altos'), ('Coombs direto positivo indica', 'Hemólise autoimune'), ('Ferro oral em dias alternados', 'Melhora absorção e tolerância')],
quest='''1. Homem de 62 anos com fadiga, Hb 8,8 g/dL, VCM 70 fL, RDW alto e ferritina 6 ng/mL. Qual é a conduta mais importante além de repor ferro?
a) Repetir o hemograma em 6 meses
*b) Investigar sangramento digestivo com endoscopia e colonoscopia
c) Transfusão imediata
d) Dosar B12
e) Iniciar eritropoetina
> Anemia ferropriva no homem adulto exige investigação do trato digestivo para afastar neoplasia.

2. Mulher de 30 anos com Hb 11,5, VCM 64, RDW normal e ferritina 90. Qual é o diagnóstico mais provável?
a) Anemia ferropriva
*b) Traço talassêmico
c) Deficiência de B12
d) Anemia hemolítica autoimune
e) Anemia de doença renal crônica
> Microcitose acentuada com Hb pouco baixa, RDW normal e ferritina normal sugere talassemia minor.
> Ferro não está indicado.

3. Diabético em uso de metformina há 8 anos com anemia macrocítica e parestesias em pés. Qual é a principal hipótese?
*a) Deficiência de vitamina B12
b) Deficiência de folato isolada
c) Ferropenia
d) Hemólise
e) Hipotireoidismo
> A metformina reduz a absorção de B12. Os sintomas neurológicos falam a favor de B12, não de folato.'''))

T.append(dict(
t='Lúpus eritematoso sistêmico', m='Reumatologia', d='Critérios EULAR/ACR 2019, autoanticorpos e tratamento com hidroxicloroquina.',
fig=('fluxo', 'LES: critérios EULAR/ACR 2019', [
  ('Critério de entrada: FAN ≥ 1:80 (em algum momento)', 'sky'),
  ('Somar critérios ponderados (clínicos e imunológicos)\nconta o de maior peso em cada domínio', 'white'),
  [('Clínicos: febre, pele e mucosa,\nartrite, serosite, rim, sangue, neurológico', 'sun'), ('Imunológicos: anti-dsDNA ou anti-Sm,\ncomplemento baixo, antifosfolípides', 'lilac')],
  ('≥ 10 pontos (com ≥ 1 clínico) = classifica como LES', 'lime')], 'Aringer M et al. EULAR/ACR 2019; EULAR 2023 recommendations'),
corpo='''## Quem tem
- **Perfil típico:** mulheres jovens (cerca de 9 mulheres para cada homem).
- **Doença autoimune multissistêmica**, com surtos e remissões.

{FIG}

## Manifestações que caem
- **Pele:**
  - eritema malar (poupa o sulco nasolabial);
  - lúpus discoide;
  - fotossensibilidade;
  - úlceras orais indolores;
  - alopecia.
- **Articulações:** artrite **não erosiva**. A deformidade redutível é a artropatia de Jaccoud.
- **Serosas:** pleurite e pericardite.
- **Rim (nefrite lúpica):**
  - proteinúria e hematúria com cilindros;
  - é a **biópsia** que classifica e guia o tratamento.
- **Sangue:** anemia hemolítica, leucopenia ou linfopenia e plaquetopenia.
- **Sistema nervoso:** convulsão, psicose.

## Autoanticorpos
| Anticorpo | Significado |
|---|---|
| FAN | Muito sensível; negativo praticamente afasta LES |
| **Anti-Sm** | **Muito específico** |
| **Anti-dsDNA** | Específico; acompanha **atividade** e **nefrite** |
| Complemento (C3/C4) baixo | Atividade de doença |
| Anti-Ro (SSA) | **Lúpus neonatal** e **bloqueio cardíaco congênito** |
| Antifosfolípides | Trombose e perdas gestacionais (síndrome antifosfolípide) |
| **Anti-histona** | **Lúpus induzido por drogas** (hidralazina, procainamida, isoniazida) |

## Tratamento
- **Hidroxicloroquina para todos**, salvo contraindicação.
  - Reduz surtos, trombose e mortalidade.
  - Exige rastreio oftalmológico de retinopatia.
- **Corticoide:** na menor dose e pelo menor tempo possível. A EULAR sugere manter em ≤ 5 mg/dia de prednisona ou retirar.
- **Poupadores de corticoide e imunossupressores** conforme o órgão:
  - azatioprina, micofenolato, metotrexato;
  - **ciclofosfamida** ou **micofenolato** na nefrite;
  - biológicos (belimumabe, anifrolumabe).
- **Fotoproteção, vacinas e controle cardiovascular.**
- **Gestação:**
  - planejar com a doença **inativa por pelo menos 6 meses**;
  - manter hidroxicloroquina;
  - **micofenolato e ciclofosfamida são teratogênicos**.

## ⚠️ Pegadinhas
- **FAN positivo isolado não é lúpus.** Aparece em pessoas saudáveis e em outras doenças.
- **Febre no lúpus:** pense primeiro em **infecção**. O paciente é imunossuprimido.
- **Lúpus induzido por drogas:** raramente acomete rim e SNC. Melhora ao suspender a droga.

## 🎯 Como cai na prova
Mulher de 25 anos com artrite, eritema malar, proteinúria de 1,5 g/dia e anti-dsDNA positivo. Resposta:
- **biópsia renal**;
- hidroxicloroquina;
- corticoide;
- imunossupressor (micofenolato ou ciclofosfamida) conforme a classe.

## 📚 Referências
- Aringer M et al. 2019 EULAR/ACR classification criteria for systemic lupus erythematosus. Arthritis Rheumatol, 2019.
- Fanouriakis A et al. EULAR recommendations for the management of systemic lupus erythematosus: 2023 update. Ann Rheum Dis, 2024.''',
flash=[('Critério de entrada EULAR/ACR 2019', 'FAN ≥ 1:80'), ('Pontuação para classificar LES', '≥ 10 pontos, com ao menos 1 critério clínico'), ('Anticorpo mais específico do LES', 'Anti-Sm'),
 ('Anticorpo que acompanha atividade e nefrite', 'Anti-dsDNA'), ('Anticorpo do lúpus neonatal e BAV congênito', 'Anti-Ro (SSA)'), ('Anticorpo do lúpus induzido por drogas', 'Anti-histona'),
 ('Droga indicada para quase todos com LES', 'Hidroxicloroquina'), ('Exame que classifica a nefrite lúpica', 'Biópsia renal'), ('Drogas teratogênicas no LES', 'Micofenolato e ciclofosfamida'), ('Artrite do LES é erosiva?', 'Não (deformidade redutível: Jaccoud)')],
quest='''1. Mulher de 24 anos com artralgia, eritema malar, úlceras orais, FAN 1:640 e anti-dsDNA positivo. Qual medicamento deve fazer parte do tratamento de base, salvo contraindicação?
a) Metotrexato isolado
*b) Hidroxicloroquina
c) AINE contínuo
d) Colchicina
e) Alopurinol
> A hidroxicloroquina é recomendada para praticamente todos os pacientes com LES: reduz surtos e mortalidade.

2. Recém-nascido com bloqueio atrioventricular total. A mãe tem LES. Qual anticorpo materno está associado?
a) Anti-Sm
b) Anti-dsDNA
*c) Anti-Ro (SSA)
d) Anti-histona
e) Anticardiolipina
> O anti-Ro atravessa a placenta e pode causar lúpus neonatal e bloqueio cardíaco congênito.

3. Homem de 60 anos em uso de hidralazina apresenta artralgia, serosite, FAN positivo e anti-histona positivo, sem nefrite. Qual é a conduta principal?
*a) Suspender a hidralazina
b) Iniciar ciclofosfamida
c) Biópsia renal urgente
d) Pulsoterapia com metilprednisolona
e) Manter a droga e associar micofenolato
> É lúpus induzido por drogas. Costuma melhorar com a suspensão do medicamento.'''))
