# Lote 9 — Oncologia e Reumatologia
T = []
O = 'Oncologia'; R = 'Reumatologia'

T.append(dict(
t='Emergências oncológicas e neutropenia febril', m=O, d='Neutropenia febril, síndrome de lise tumoral, compressão medular, síndrome da veia cava superior, hipercalcemia maligna.',
cobre=[(O, 'Emergências oncológicas'), (O, 'Neutropenia febril')],
fig=('quadro', 'Emergências oncológicas', [
  ('Neutropenia febril', 'red', ['Febre ≥ 38,3 °C (ou ≥ 38 por 1 h) + neutrófilos < 500', 'Culturas e antibiótico em até 60 min', 'Cefepima ou piperacilina-tazobactam']),
  ('Compressão medular', 'lilac', ['Dor nas costas + déficit motor/sensitivo/esfíncter', 'RM de toda a coluna', 'Dexametasona + radioterapia/cirurgia']),
  ('Veia cava superior', 'sky', ['Edema de face e braços, circulação colateral', 'Pulmão e linfoma', 'Biópsia antes de corticoide (linfoma); stent']),
  ('Hipercalcemia maligna', 'sun', ['PTHrP ou metástases ósseas', 'SF vigoroso + zoledronato', 'Calcitonina ponte; denosumabe'])], 'IDSA/ASCO 2018 (neutropenia febril); MASCC; NCCN'),
corpo='''## Neutropenia febril
- **Definição:** febre ≥ 38,3 °C (ou ≥ 38 °C sustentada por 1 h) com **neutrófilos < 500/mm³** (ou < 1.000 com queda prevista).
- **Emergência:** **hemoculturas (2 pares, incluindo cateter)** e **antibiótico em até 60 minutos**.
- **Empírico:** betalactâmico antipseudomonas — **cefepima**, **piperacilina-tazobactam** ou carbapenêmico.
- **Vancomicina** só se: instabilidade, infecção de cateter/pele, pneumonia, colonização por MRSA, mucosite grave com profilaxia por quinolona.
- **Antifúngico** empírico se febre persistente após 4 a 7 dias.
- **Escore MASCC ≥ 21:** baixo risco → tratamento oral (amoxicilina-clavulanato + ciprofloxacino) em ambulatório selecionado.
- **Sinais inflamatórios podem estar ausentes** (sem neutrófilos, sem pus).

{FIG}

## Síndrome de lise tumoral
- **Tumores de alta carga e rápida proliferação** (Burkitt, LLA, LMA com leucocitose) após quimioterapia.
- **Laboratório:** hiperuricemia, **hipercalemia**, **hiperfosfatemia**, **hipocalcemia**; LRA.
- **Prevenção:** hidratação vigorosa, **alopurinol**; **rasburicase** em alto risco (contraindicada na deficiência de G6PD).
- **Tratamento:** monitorização cardíaca, correção de K, diálise se necessário.

## Compressão medular metastática
- **Dor nas costas** (pior deitado/à noite) em paciente com câncer (**mama, próstata, pulmão**, rim, mieloma) + fraqueza, nível sensitivo, retenção urinária.
- **RM de toda a coluna** com urgência.
- **Dexametasona** (ex.: 10 mg IV e depois 4 mg 6/6 h — doses variam) + **radioterapia** ou **cirurgia descompressiva** (em selecionados).
- **Prognóstico funcional** depende do estado neurológico no início do tratamento.

## Síndrome da veia cava superior
- **Causas:** **câncer de pulmão** (pequenas células) e **linfoma**; trombose de cateter.
- **Quadro:** edema de face, pescoço e braços, pletora, circulação colateral no tórax, piora ao deitar; estridor e edema cerebral são graves.
- **Conduta:** **diagnóstico histológico antes** de corticoide/radioterapia (se estável); **stent endovascular** nos sintomáticos graves; tratar o tumor.

## Hipercalcemia maligna
- **Mecanismos:** **PTHrP** (escamosos — pulmão, cabeça e pescoço; mama, rim), metástases osteolíticas, calcitriol (linfomas).
- **Quadro:** poliúria, desidratação, constipação, confusão, encurtamento do QT.
- **Tratamento:** **soro fisiológico vigoroso** → **bisfosfonato IV (zoledronato)** (efeito em 2 a 4 dias); **calcitonina** (rápida, transitória); **denosumabe** (DRC ou refratária); diurético de alça só após volemia corrigida.

## Outras
- **Leucostase**, **hipertensão intracraniana** por metástases (dexametasona), **tamponamento** pericárdico maligno, **obstrução intestinal/ureteral**, SIADH.

## ⚠️ Pegadinhas
- **Neutropênico febril: não esperar o hemograma para dar antibiótico** se suspeita clínica forte.
- **Dor nas costas em paciente oncológico** = RM antes do déficit neurológico.
- **Corticoide antes da biópsia** pode impedir o diagnóstico de linfoma.

## 🎯 Como cai na prova
Paciente em quimioterapia com febre de 38,7 °C e neutrófilos 200. Conduta: **hemoculturas e cefepima (ou piperacilina-tazobactam) em até 1 hora**.

## 📚 Referências
- Taplitz RA et al. Outpatient Management of Fever and Neutropenia in Adults Treated for Malignancy: ASCO/IDSA Guideline Update. J Clin Oncol, 2018.
- Freifeld AG et al. Clinical Practice Guideline for the Use of Antimicrobial Agents in Neutropenic Patients with Cancer: 2010 Update by IDSA. Clin Infect Dis, 2011.
- Higdon ML, Atkinson CJ, Lawrence KV. Oncologic Emergencies: Recognition and Initial Management. Am Fam Physician, 2018.''',
flash=[('Neutropenia febril: definição', 'Febre ≥ 38,3 °C + neutrófilos < 500'), ('Tempo para antibiótico na neutropenia febril', 'Até 60 minutos'), ('Antibiótico empírico', 'Cefepima ou piperacilina-tazobactam'),
 ('Quando associar vancomicina', 'Instabilidade, cateter/pele, pneumonia, MRSA'), ('Baixo risco na neutropenia febril', 'MASCC ≥ 21'), ('Prevenção da lise tumoral em alto risco', 'Hidratação + rasburicase'),
 ('Compressão medular: exame', 'RM de toda a coluna'), ('Compressão medular: tratamento inicial', 'Dexametasona + radioterapia/cirurgia'), ('Causas de síndrome da veia cava superior', 'Câncer de pulmão e linfoma'), ('Tratamento da hipercalcemia maligna', 'Soro fisiológico + zoledronato (calcitonina como ponte)'),
 ('Mediador humoral da hipercalcemia maligna', 'PTHrP')],
quest='''1. Mulher em quimioterapia para câncer de mama com febre de 38,8 °C e neutrófilos de 300/mm³, PA normal. Qual é a conduta?
*a) Hemoculturas e antibiótico antipseudomonas (ex.: cefepima) em até 1 hora
b) Aguardar culturas por 48 h
c) Antitérmico e retorno em 24 h
d) Vancomicina isolada
e) Fator estimulador de colônias isolado
> Neutropenia febril é emergência.

2. Homem com câncer de próstata metastático refere dor lombar progressiva e, há 1 dia, fraqueza nas pernas e retenção urinária. Qual é a conduta?
a) Analgesia e reavaliação ambulatorial
*b) Dexametasona e RM de toda a coluna com urgência
c) Radiografia simples e alta
d) Punção lombar
e) Cintilografia óssea eletiva
> Compressão medular metastática.

3. Paciente com carcinoma escamoso de pulmão, confusão, poliúria e cálcio de 14,5 mg/dL. Qual é o tratamento inicial?
a) Furosemida isolada
*b) Hidratação vigorosa com soro fisiológico e bisfosfonato IV
c) Tiazídico
d) Suplemento de vitamina D
e) Restrição hídrica
> Hipercalcemia maligna (PTHrP).'''))

T.append(dict(
t='Síndromes paraneoplásicas e princípios de quimioterapia', m=O, d='Síndromes endócrinas, neurológicas, hematológicas e dermatológicas associadas ao câncer; classes de quimioterápicos, toxicidades e performance status.',
cobre=[(O, 'Síndromes paraneoplásicas'), (O, 'Princípios de quimioterapia')],
fig=('quadro', 'Paraneoplásicas clássicas', [
  ('Endócrinas', 'sun', ['SIADH, Cushing ectópico: pequenas células', 'Hipercalcemia (PTHrP): escamosos', 'Policitemia (EPO): rim, hepatocarcinoma']),
  ('Neurológicas', 'lilac', ['Lambert-Eaton: pequenas células', 'Degeneração cerebelar: ovário, mama', 'Encefalite límbica, opsoclonus-mioclonus']),
  ('Pele e outros', 'sky', ['Acantose nigricans maligna, Leser-Trélat: gástrico', 'Dermatomiosite: ovário, pulmão', 'Trousseau (tromboflebite migratória): pâncreas'])], 'Pelosof & Gerber, Mayo Clin Proc 2010; NCCN'),
corpo='''## Síndromes paraneoplásicas
- **Efeitos à distância** do tumor mediados por hormônios, citocinas ou **anticorpos** (não por invasão local/metástase).
- **Podem preceder** o diagnóstico do câncer → investigar neoplasia oculta.

{FIG}

## Destaques
- **SIADH:** hiponatremia euvolêmica — carcinoma de pequenas células.
- **Cushing ectópico:** hipocalemia, hiperglicemia, HAS, pouco fenótipo cushingoide — pequenas células, carcinoides.
- **Hipercalcemia humoral (PTHrP):** escamosos (pulmão, cabeça e pescoço), rim, mama.
- **Síndrome miastênica de Lambert-Eaton:** anticorpos contra canais de cálcio pré-sinápticos; fraqueza proximal que **melhora com esforço repetido**, hiporreflexia, sintomas autonômicos.
- **Dermatomiosite no adulto:** rastrear câncer (ovário, pulmão, gastrointestinal).
- **Síndrome de Trousseau:** tromboflebite migratória — adenocarcinomas (pâncreas).
- **Osteoartropatia hipertrófica (baqueteamento + periostite):** câncer de pulmão.
- **Febre tumoral:** linfoma de Hodgkin, carcinoma renal.

## Princípios de quimioterapia
- **Objetivos:**
  - **curativa** (linfomas, leucemias, tumores de células germinativas);
  - **neoadjuvante** (antes da cirurgia — reduzir tumor);
  - **adjuvante** (após cirurgia — erradicar micrometástases);
  - **paliativa** (controle de doença metastática e sintomas).
- **Performance status** (ECOG 0 a 4; Karnofsky): ECOG 3 a 4 geralmente não se beneficia de quimioterapia citotóxica.
- **Classes e toxicidades marcantes:**
| Classe/droga | Toxicidade marcante |
|---|---|
| **Antraciclinas** (doxorrubicina) | **Cardiotoxicidade** dose-cumulativa (eco antes) |
| **Cisplatina** | **Nefrotoxicidade**, ototoxicidade, neuropatia, vômitos intensos |
| **Ciclofosfamida/ifosfamida** | **Cistite hemorrágica** (mesna) |
| **Bleomicina** | **Fibrose pulmonar** |
| **Vincristina** | **Neuropatia periférica**, constipação |
| **Taxanos** | Neuropatia, hipersensibilidade |
| **Metotrexato** | Mucosite, mielotoxicidade (resgate com **ácido folínico**) |
| **5-FU/capecitabina** | Mucosite, síndrome mão-pé; toxicidade grave na deficiência de DPD |
| **Trastuzumabe** | Cardiotoxicidade (reversível) |
| **Imunoterapia (anti-PD-1/CTLA-4)** | **Eventos imunomediados**: colite, pneumonite, hepatite, tireoidite, hipofisite → corticoide |
- **Náuseas e vômitos:** antagonista 5-HT3 + dexametasona ± aprepitanto/olanzapina conforme o potencial emetogênico.
- **Nadir** de neutrófilos: 7 a 14 dias após o ciclo.
- **Extravasamento** de vesicantes (antraciclinas): parar a infusão; dexrazoxano para antraciclinas.

## ⚠️ Pegadinhas
- **Lambert-Eaton melhora com esforço**; miastenia piora.
- **Eventos imunomediados** podem surgir meses após a imunoterapia.
- **Metotrexato em dose alta** exige ácido folínico e hidratação com alcalinização.

## 🎯 Como cai na prova
Tabagista com fraqueza proximal que melhora após contrações repetidas, boca seca e hiporreflexia. Pensar em **Lambert-Eaton** → investigar **carcinoma de pequenas células** de pulmão.

## 📚 Referências
- Pelosof LC, Gerber DE. Paraneoplastic Syndromes: An Approach to Diagnosis and Treatment. Mayo Clin Proc, 2010.
- DeVita VT, Lawrence TS, Rosenberg SA. DeVita, Hellman, and Rosenberg's Cancer: Principles & Practice of Oncology. 12ª ed. Wolters Kluwer, 2022.
- Schneider BJ et al. Management of Immune-Related Adverse Events in Patients Treated With Immune Checkpoint Inhibitor Therapy: ASCO Guideline Update. J Clin Oncol, 2021.''',
flash=[('SIADH paraneoplásica', 'Carcinoma de pequenas células'), ('Lambert-Eaton', 'Anticorpo contra canal de cálcio; melhora com esforço'), ('Síndrome de Trousseau', 'Tromboflebite migratória (pâncreas)'),
 ('Dermatomiosite no adulto', 'Rastrear câncer (ovário, pulmão, GI)'), ('Leser-Trélat', 'Ceratoses seborreicas súbitas (adenocarcinoma gástrico)'), ('Quimioterapia adjuvante', 'Após cirurgia para micrometástases'),
 ('Quimioterapia neoadjuvante', 'Antes da cirurgia'), ('Cardiotoxicidade cumulativa', 'Antraciclinas (doxorrubicina)'), ('Cistite hemorrágica: prevenção', 'Mesna (ciclofosfamida/ifosfamida)'), ('Fibrose pulmonar por quimioterápico', 'Bleomicina'),
 ('Neuropatia e constipação', 'Vincristina'), ('Nefrotoxicidade e ototoxicidade', 'Cisplatina'), ('Tratamento de eventos imunomediados graves', 'Corticoide'), ('ECOG 3 a 4', 'Geralmente sem benefício de quimioterapia citotóxica')],
quest='''1. Paciente em tratamento com doxorrubicina desenvolve dispneia e edema. Qual é a toxicidade mais provável?
a) Fibrose pulmonar
*b) Cardiomiopatia por antraciclina
c) Nefrotoxicidade
d) Cistite hemorrágica
e) Neuropatia periférica
> Antraciclinas causam cardiotoxicidade dose-cumulativa.

2. Paciente em uso de anti-PD-1 apresenta diarreia volumosa com sangue e dor abdominal. Qual é a hipótese e conduta inicial?
*a) Colite imunomediada; suspender a imunoterapia e iniciar corticoide (após excluir infecção)
b) Efeito esperado; manter tudo
c) Colite por C. difficile obrigatoriamente
d) Aumentar a dose do anti-PD-1
e) Loperamida isolada
> Eventos imunomediados graves exigem corticoide.

3. Tabagista com hiponatremia euvolêmica, osmolaridade urinária alta e massa hilar. Qual é a síndrome paraneoplásica?
*a) SIADH por carcinoma de pequenas células
b) Hipercalcemia humoral
c) Cushing por adenoma hipofisário
d) Diabetes insípido
e) Insuficiência adrenal
> SIADH é típica do pequenas células.'''))

T.append(dict(
t='Artrite reumatoide', m=R, d='Critérios ACR/EULAR 2010, anti-CCP, manifestações extra-articulares, metotrexato como âncora e estratégia treat-to-target.',
cobre=[(R, 'Artrite reumatoide')],
fig=('fluxo', 'Artrite reumatoide: tratar para o alvo', [
  ('Poliartrite simétrica de pequenas articulações (mãos, punhos, pés), rigidez matinal > 1 h', 'sky'),
  ('Critérios ACR/EULAR 2010 ≥ 6/10: articulações + sorologia (FR/anti-CCP) + PCR/VHS + duração ≥ 6 semanas', 'sun'),
  ('METOTREXATO (âncora) + corticoide em ponte curta', 'mint'),
  ('Sem meta em 3 a 6 meses: associar DMARD (leflunomida, sulfassalazina, hidroxicloroquina)\nou biológico/JAK (anti-TNF, tocilizumabe, abatacepte, rituximabe, tofacitinibe)', 'lilac'),
  ('Alvo: remissão ou baixa atividade (DAS28, CDAI)', 'lime')], 'SBR 2024; EULAR 2022; ACR 2021; PCDT AR (MS)'),
corpo='''## Quadro
- **Mulher 30 a 50 anos**; **poliartrite simétrica** de pequenas articulações — **metacarpofalângicas**, **interfalângicas proximais**, punhos, metatarsofalângicas; **poupa interfalângicas distais**.
- **Rigidez matinal > 1 hora**, melhora com movimento.
- **Deformidades tardias:** desvio ulnar, **pescoço de cisne**, **botoeira**, "Z" do polegar.
- **Coluna cervical:** **instabilidade atlantoaxial** (cuidado na intubação).

{FIG}

## Manifestações extra-articulares
- **Nódulos reumatoides**, **doença pulmonar intersticial**, derrame pleural (glicose baixa), **síndrome de Sjögren** secundária, esclerite, vasculite, **síndrome de Felty** (AR + esplenomegalia + neutropenia), anemia de doença crônica, **aumento do risco cardiovascular**, amiloidose.

## Diagnóstico
- **Fator reumatoide** (sensível, pouco específico) e **anti-CCP** (**muito específico**; pior prognóstico e erosões).
- **PCR e VHS** elevados.
- **Radiografia:** osteopenia periarticular, **erosões marginais**, redução simétrica do espaço; **ultrassom/RM** detectam sinovite e erosões precoces.
- **Critérios ACR/EULAR 2010** (≥ 6 pontos) em paciente com ≥ 1 articulação com sinovite não explicada por outra doença.

## Tratamento
- **Início precoce ("janela de oportunidade")** com estratégia **treat-to-target**.
- **Metotrexato** (dose semanal, até 20 a 25 mg) com **ácido fólico** — a âncora; contraindicado na gestação (suspender 3 meses antes); monitorar hemograma, função hepática e renal.
- **Corticoide em dose baixa** como ponte, reduzindo em poucos meses.
- **DMARDs sintéticos convencionais:** leflunomida, sulfassalazina, hidroxicloroquina (terapia tripla).
- **Biológicos:** anti-TNF (adalimumabe, etanercepte, infliximabe, certolizumabe, golimumabe), **abatacepte**, **tocilizumabe**, **rituximabe**.
- **Inibidores de JAK** (tofacitinibe, baricitinibe, upadacitinibe): cautela em > 65 anos, tabagistas e risco cardiovascular/trombótico (ORAL Surveillance).
- **Antes de biológico/JAK:** rastrear **tuberculose latente** (PPD/IGRA + radiografia), hepatites B e C, HIV; atualizar vacinas (evitar vivas).
- **Gestação:** hidroxicloroquina, sulfassalazina, corticoide em dose baixa e certolizumabe são compatíveis.

## ⚠️ Pegadinhas
- **IFD acometidas** sugerem osteoartrite ou artrite psoriásica, não AR.
- **Anti-CCP** é o marcador mais específico.
- **Metotrexato é semanal** — erro de prescrição diária é grave.

## 🎯 Como cai na prova
Mulher de 40 anos com artrite simétrica de MCF e punhos há 3 meses, rigidez matinal de 2 h, anti-CCP positivo. Tratamento: **metotrexato semanal** + ácido fólico (± corticoide ponte), com metas de atividade.

## 📚 Referências
- Smolen JS et al. EULAR recommendations for the management of rheumatoid arthritis: 2022 update. Ann Rheum Dis, 2023.
- Fraenkel L et al. 2021 American College of Rheumatology Guideline for the Treatment of Rheumatoid Arthritis. Arthritis Care Res, 2021.
- Sociedade Brasileira de Reumatologia. Recomendações para o tratamento da artrite reumatoide (versão vigente); Brasil. PCDT Artrite Reumatoide.''',
flash=[('Articulações típicas da AR', 'MCF, IFP, punhos, MTF (poupa IFD)'), ('Rigidez matinal na AR', '> 1 hora'), ('Marcador mais específico da AR', 'Anti-CCP'),
 ('Critérios diagnósticos', 'ACR/EULAR 2010 (≥ 6 pontos)'), ('Droga âncora na AR', 'Metotrexato semanal + ácido fólico'), ('Estratégia de tratamento', 'Treat-to-target (remissão ou baixa atividade)'),
 ('Síndrome de Felty', 'AR + esplenomegalia + neutropenia'), ('Risco na intubação do paciente com AR', 'Instabilidade atlantoaxial'), ('Antes de biológico', 'Rastrear tuberculose latente e hepatites'), ('Cautela com inibidores de JAK', '> 65 anos, tabagismo, risco cardiovascular/trombótico'),
 ('Derrame pleural da AR', 'Exsudato com glicose muito baixa'), ('DMARDs compatíveis com gestação', 'Hidroxicloroquina, sulfassalazina')],
quest='''1. Mulher de 38 anos com dor e edema simétricos nas MCF, IFP e punhos há 4 meses, rigidez matinal de 90 minutos, anti-CCP positivo e PCR elevada. Qual é a conduta inicial?
*a) Metotrexato semanal com ácido fólico, com corticoide em dose baixa como ponte
b) AINE isolado por 1 ano
c) Anti-TNF como primeira escolha obrigatória
d) Alopurinol
e) Prednisona em dose alta por tempo indeterminado
> O metotrexato é a âncora do tratamento.

2. Antes de iniciar adalimumabe, qual rastreio é obrigatório?
a) Densitometria
*b) Tuberculose latente (PPD ou IGRA e radiografia de tórax) e hepatites B e C
c) Colonoscopia
d) Ecocardiograma de estresse
e) Eletroneuromiografia
> Anti-TNF reativa tuberculose latente.

3. Paciente com artrite nas interfalângicas distais, com nódulos de Heberden, rigidez matinal de 10 minutos e dor que piora com uso. Qual é o diagnóstico mais provável?
a) Artrite reumatoide
*b) Osteoartrite
c) Gota
d) Lúpus
e) Febre reumática
> AR poupa IFD; nódulos de Heberden indicam osteoartrite.'''))

T.append(dict(
t='Gota', m=R, d='Crise aguda, diagnóstico por cristais, tratamento da crise e terapia redutora de urato com meta < 6 mg/dL.',
cobre=[(R, 'Gota')],
fig=('quadro', 'Gota: crise × prevenção', [
  ('Crise aguda', 'red', ['Monoartrite súbita, 1ª MTF (podagra)', 'Cristais em agulha, birrefringência NEGATIVA', 'AINE, colchicina ou corticoide (início precoce)', 'NÃO suspender alopurinol em uso']),
  ('Terapia redutora de urato', 'mint', ['Indicação: ≥ 2 crises/ano, tofo, artropatia, litíase', 'Alopurinol (iniciar baixo, titular); febuxostate', 'Meta: ácido úrico < 6 (< 5 se tofos)', 'Profilaxia com colchicina 3 a 6 meses']),
  ('Fatores', 'sun', ['Álcool (cerveja), carnes, frutose', 'Diuréticos (tiazídicos, alça), AAS baixa dose', 'DRC, obesidade, síndrome metabólica'])], 'ACR 2020; EULAR 2016; SBR 2024'),
corpo='''## Conceito
- **Depósito de cristais de urato monossódico** por **hiperuricemia** crônica (> 6,8 mg/dL = ponto de saturação).
- **Hiperuricemia assintomática** é muito mais comum que gota e, em geral, **não se trata**.

{FIG}

## Crise aguda
- **Monoartrite súbita e intensa**, frequentemente noturna, com eritema e edema; **podagra** (1ª metatarsofalângica) é a clássica; tornozelo, joelho.
- **Gatilhos:** álcool, refeição rica em purinas, desidratação, cirurgia, **início ou ajuste** de hipouricemiante, diuréticos.
- **Ácido úrico sérico pode estar normal na crise.**
- **Diagnóstico:** **artrocentese** — cristais em **agulha** com **birrefringência negativa** na luz polarizada; sempre considerar **artrite séptica** (Gram e cultura).
- **Pseudogota (pirofosfato de cálcio):** cristais romboides com **birrefringência positiva**; joelho/punho de idosos; condrocalcinose.
- **Imagem:** ultrassom com **sinal do duplo contorno**; DECT.

## Tratamento da crise
- **Iniciar o mais cedo possível:**
  - **AINE** em dose plena (evitar em DRC, úlcera, IC);
  - **colchicina em dose baixa** (1 mg + 0,5 mg após 1 h no 1º dia, depois 0,5 mg 1 a 2×/dia) — ajustar na DRC; interações (claritromicina, ciclosporina);
  - **corticoide** oral ou intra-articular (boa opção na DRC).
- **Não iniciar nem suspender** hipouricemiante durante a crise por rotina (o ACR 2020 permite iniciar durante a crise com profilaxia; se já em uso, **manter**).
- **Gelo e repouso** articular.

## Terapia redutora de urato
- **Indicações:** **≥ 2 crises/ano**, **tofos**, **dano articular radiográfico**; considerar após 1ª crise com DRC ≥ 3, ácido úrico > 9 ou litíase.
- **Alopurinol:** 1ª linha; iniciar **baixo (≤ 100 mg/dia; menos na DRC)** e titular até a meta; pesquisar **HLA-B*58:01** em populações de risco (asiáticos, afrodescendentes) — risco de **SSJ/NET e DRESS**.
- **Febuxostate:** alternativa (alerta cardiovascular em doença cardiovascular estabelecida — estudo CARES).
- **Uricosúricos** (probenecida, benzbromarona): hipoexcretores sem litíase.
- **Meta:** **ácido úrico < 6 mg/dL** (< 5 se tofos) — "treat-to-target".
- **Profilaxia de crises** ao iniciar: colchicina 0,5 mg/dia (ou AINE em dose baixa) por **3 a 6 meses**.
- **Medidas gerais:** reduzir álcool (cerveja, destilados), carnes vermelhas e frutos do mar, refrigerantes com frutose; perder peso; **losartana** e **fenofibrato** têm efeito uricosúrico (úteis se há indicação para eles); trocar tiazídico se possível.

## ⚠️ Pegadinhas
- **Ácido úrico normal não exclui gota** na crise.
- **Alopurinol + azatioprina:** interação grave (mielotoxicidade).
- **Monoartrite com febre:** puncionar para excluir séptica.

## 🎯 Como cai na prova
Homem de 50 anos com dor súbita e vermelhidão no hálux após churrasco com cerveja. Punção: cristais em agulha com birrefringência negativa. Tratamento: **AINE, colchicina ou corticoide**.

## 📚 Referências
- FitzGerald JD et al. 2020 American College of Rheumatology Guideline for the Management of Gout. Arthritis Care Res, 2020.
- Richette P et al. 2016 updated EULAR evidence-based recommendations for the management of gout. Ann Rheum Dis, 2017.
- White WB et al. Cardiovascular Safety of Febuxostat or Allopurinol in Patients with Gout (CARES). N Engl J Med, 2018.''',
flash=[('Articulação clássica da gota', '1ª metatarsofalângica (podagra)'), ('Cristal da gota', 'Urato monossódico: agulha, birrefringência negativa'), ('Cristal da pseudogota', 'Pirofosfato de cálcio: romboide, birrefringência positiva'),
 ('Ácido úrico na crise', 'Pode estar normal'), ('Tratamento da crise', 'AINE, colchicina em dose baixa ou corticoide'), ('Alopurinol em uso durante a crise', 'Manter'),
 ('Indicações de hipouricemiante', '≥ 2 crises/ano, tofos, dano articular'), ('Meta de ácido úrico', '< 6 mg/dL (< 5 com tofos)'), ('Como iniciar alopurinol', 'Dose baixa e titular'), ('Alelo de risco para reação grave ao alopurinol', 'HLA-B*58:01'),
 ('Profilaxia ao iniciar hipouricemiante', 'Colchicina por 3 a 6 meses'), ('Interação grave do alopurinol', 'Azatioprina'), ('Sinal ultrassonográfico da gota', 'Duplo contorno')],
quest='''1. Homem de 52 anos com dor súbita, edema e rubor na 1ª metatarsofalângica, sem febre. Artrocentese: cristais em agulha com birrefringência negativa. Qual é o tratamento da crise?
*a) AINE, colchicina em dose baixa ou corticoide
b) Iniciar alopurinol em dose plena isoladamente
c) Antibiótico IV
d) Probenecida
e) Repouso apenas
> Tratamento anti-inflamatório precoce.

2. Paciente com 4 crises de gota no último ano e tofos. Qual é a meta de ácido úrico com o tratamento?
a) < 8 mg/dL
b) < 7 mg/dL
*c) < 5 mg/dL
d) Normal para o laboratório
e) Não há meta
> Com tofos, a meta é < 5 mg/dL (< 6 sem tofos).

3. Paciente em uso de alopurinol há 1 ano tem nova crise de gota. Qual é a conduta em relação ao alopurinol?
a) Suspender até a crise passar
*b) Manter o alopurinol e tratar a crise
c) Dobrar a dose imediatamente
d) Trocar por febuxostate obrigatoriamente
e) Associar azatioprina
> Suspender causa flutuação do urato e piora.'''))

T.append(dict(
t='Espondiloartrites', m=R, d='Lombalgia inflamatória, critérios ASAS, espondilite anquilosante, artrite psoriásica, reativa e enteropática; tratamento.',
cobre=[(R, 'Espondiloartrites')],
fig=('quadro', 'Espondiloartrites', [
  ('Espondiloartrite axial', 'sky', ['Homem jovem (< 45 anos)', 'Lombalgia inflamatória, sacroiliíte', 'HLA-B27; uveíte anterior', 'Coluna em "bambu"']),
  ('Artrite psoriásica', 'pink', ['IFD, dactilite ("dedo em salsicha")', 'Alteração ungueal (pitting)', 'Lápis na xícara (radiografia)']),
  ('Reativa', 'sun', ['1 a 4 semanas após uretrite (Chlamydia) ou diarreia', 'Artrite + uretrite + conjuntivite', 'Oligoartrite de membros inferiores']),
  ('Enteropática', 'mint', ['Associada à DII', 'Periférica acompanha atividade intestinal', 'Axial independe'])], 'ASAS 2009; ASAS-EULAR 2022; GRAPPA 2021; SBR'),
corpo='''## Características comuns
- **Seronegativas** (FR negativo), associação com **HLA-B27**.
- **Entesite** (calcâneo — fáscia plantar, tendão de Aquiles), **dactilite**, **uveíte anterior aguda**, oligoartrite assimétrica de membros inferiores, **sacroiliíte**.

{FIG}

## Lombalgia inflamatória (ASAS)
- **Idade de início < 40 anos**, **início insidioso**, **melhora com exercício**, **não melhora com repouso**, **dor noturna** (melhora ao levantar). ≥ 4 de 5 sugerem.
- **Rigidez matinal** prolongada; boa resposta a AINE.

## Espondiloartrite axial / espondilite anquilosante
- **Critérios ASAS:** lombalgia ≥ 3 meses com início < 45 anos + **sacroiliíte na imagem** (RM com edema ósseo ou radiografia) + ≥ 1 característica; ou **HLA-B27** + ≥ 2 características.
- **Exame:** teste de Schober reduzido, expansibilidade torácica reduzida, hipercifose.
- **Radiografia tardia:** sindesmófitos, **coluna em bambu**, anquilose.
- **Complicações:** uveíte, insuficiência aórtica, fibrose apical, **fraturas vertebrais** com trauma mínimo.

## Artrite psoriásica
- **Até 30%** dos pacientes com psoríase; pode preceder a pele.
- **Padrões:** oligoartrite assimétrica, IFD, poliartrite, **artrite mutilante**, axial.
- **Pistas:** **dactilite**, **onicodistrofia (pitting, onicólise)**, entesite; radiografia com **"lápis na xícara"**.

## Artrite reativa
- **1 a 4 semanas** após infecção **urogenital (Chlamydia)** ou **entérica** (Salmonella, Shigella, Campylobacter, Yersinia).
- **Tríade clássica:** artrite + uretrite + conjuntivite; ceratodermia blenorrágica, balanite circinada.
- **Tratamento:** AINE; tratar a Chlamydia se presente; geralmente autolimitada.

## Tratamento
- **Exercício e fisioterapia** para todos; cessar tabagismo.
- **AINE em dose plena** (1ª linha axial).
- **Axial refratária:** **anti-TNF** ou **anti-IL-17** (secuquinumabe, ixequizumabe); inibidores de JAK. **DMARDs convencionais não funcionam na forma axial.**
- **Periférica:** metotrexato/sulfassalazina/leflunomida; biológicos (anti-TNF, anti-IL-17, anti-IL-23, anti-IL-12/23); apremilaste.
- **Uveíte anterior:** oftalmologia; corticoide tópico; anti-TNF monoclonal reduz recorrências.
- **Anti-IL-17** pode piorar DII.

## ⚠️ Pegadinhas
- **Lombalgia que melhora com exercício e piora em repouso** = inflamatória.
- **Metotrexato não trata a doença axial.**
- **Olho vermelho doloroso com fotofobia em espondiloartrite** = uveíte anterior.

## 🎯 Como cai na prova
Homem de 25 anos com lombalgia há 6 meses, pior pela manhã, que melhora com exercício; RM com sacroiliíte e HLA-B27 positivo. Diagnóstico: **espondiloartrite axial**; tratar com **AINE + exercício**, biológico se refratário.

## 📚 Referências
- Rudwaleit M et al. The development of ASAS classification criteria for axial spondyloarthritis. Ann Rheum Dis, 2009.
- Ramiro S et al. ASAS-EULAR recommendations for the management of axial spondyloarthritis: 2022 update. Ann Rheum Dis, 2023.
- Coates LC et al. Group for Research and Assessment of Psoriasis and Psoriatic Arthritis (GRAPPA): updated treatment recommendations 2021. Nat Rev Rheumatol, 2022.''',
flash=[('Marcador genético das espondiloartrites', 'HLA-B27'), ('Características da lombalgia inflamatória', 'Início < 40 anos, insidioso, melhora com exercício, dor noturna'), ('Manifestação ocular típica', 'Uveíte anterior aguda'),
 ('Achado radiológico tardio da espondilite', 'Coluna em bambu (sindesmófitos)'), ('Teste de mobilidade lombar', 'Schober'), ('Dedo em salsicha', 'Dactilite (artrite psoriásica, espondiloartrites)'),
 ('Lápis na xícara', 'Artrite psoriásica'), ('Artrite reativa: gatilhos', 'Chlamydia ou infecção entérica'), ('1ª linha na forma axial', 'AINE + exercício'), ('Axial refratária', 'Anti-TNF ou anti-IL-17'),
 ('Metotrexato na forma axial?', 'Não funciona'), ('Anti-IL-17 e DII', 'Pode piorar a DII')],
quest='''1. Homem de 24 anos com lombalgia há 8 meses, rigidez matinal de 1 hora, melhora com exercício e piora em repouso. RM: edema ósseo em sacroilíacas. Qual é o tratamento inicial?
*a) AINE em dose plena e exercício supervisionado
b) Metotrexato
c) Repouso absoluto
d) Corticoide sistêmico prolongado
e) Cirurgia de coluna
> AINE é a primeira linha na espondiloartrite axial.

2. Homem jovem com artrite de joelho e tornozelo, uretrite e conjuntivite, 3 semanas após relação sexual desprotegida. Qual é o diagnóstico?
a) Artrite gonocócica
*b) Artrite reativa
c) Gota
d) Febre reumática
e) Artrite reumatoide
> Tríade artrite-uretrite-conjuntivite após infecção por Chlamydia.

3. Paciente com psoríase e dactilite, pitting ungueal e artrite de IFD. Qual é o diagnóstico?
a) Osteoartrite
*b) Artrite psoriásica
c) Artrite reumatoide
d) Gota tofácea
e) Lúpus
> Achados clássicos da artrite psoriásica.'''))

T.append(dict(
t='Vasculites', m=R, d='Classificação por tamanho de vaso (Chapel Hill), arterite de células gigantes, Takayasu, poliarterite nodosa, ANCA-associadas, IgA, Kawasaki e Behçet.',
cobre=[(R, 'Vasculites')],
fig=('quadro', 'Vasculites por tamanho de vaso', [
  ('Grandes vasos', 'lilac', ['Arterite de células gigantes: > 50 anos, cefaleia, claudicação de mandíbula, perda visual', 'Takayasu: mulher jovem, assimetria de pulsos/PA']),
  ('Médios vasos', 'sun', ['Poliarterite nodosa: hepatite B, mononeurite, HAS, poupa pulmão', 'Kawasaki: criança, aneurisma coronário']),
  ('Pequenos vasos', 'pink', ['ANCA: granulomatose com poliangiite (c-ANCA/PR3), poliangiite microscópica e EGPA (p-ANCA/MPO)', 'IgA (Henoch-Schönlein): púrpura palpável, dor abdominal, artrite, nefrite']),
  ('Vaso variável', 'sky', ['Behçet: aftas orais e genitais, uveíte, patergia'])], 'Chapel Hill 2012; ACR/EULAR 2022 (classificação); EULAR 2022 (AAV)'),
corpo='''## Princípios
- **Inflamação da parede vascular** → isquemia, aneurisma ou sangramento.
- **Sinais de alerta:** febre/constitucionais + acometimento de múltiplos órgãos, **púrpura palpável**, **mononeurite múltipla**, glomerulonefrite, hemorragia alveolar.
- **Biópsia** do órgão acometido confirma; angiografia nas de médios/grandes vasos.

{FIG}

## Arterite de células gigantes (temporal)
- **> 50 anos**, **cefaleia nova**, **claudicação de mandíbula**, artéria temporal espessada/dolorosa, **VHS/PCR muito altos**; associação com **polimialgia reumática**.
- **Risco de cegueira** (neuropatia óptica isquêmica) → **iniciar corticoide imediatamente** (prednisona 40 a 60 mg; pulso IV se perda visual), **sem esperar a biópsia** (que continua útil até ~2 semanas).
- **Diagnóstico:** ultrassom das temporais (sinal do halo) ou biópsia; **tocilizumabe** poupador de corticoide.

## Takayasu
- **Mulher jovem** (< 40 anos); aorta e ramos; **diminuição de pulsos**, **diferença de PA entre braços > 10 mmHg**, sopros, claudicação de membros superiores, HAS renovascular.

## Poliarterite nodosa
- **Médios vasos**, associação com **hepatite B**; **mononeurite múltipla**, livedo, úlceras, HAS, dor abdominal (isquemia mesentérica), orquite; **poupa pulmão** e é **ANCA negativa**.
- **Angiografia:** microaneurismas.

## Vasculites associadas ao ANCA
- **Granulomatose com poliangiite (Wegener):** **vias aéreas superiores** (sinusite, nariz em sela, otite), **nódulos pulmonares cavitados**, glomerulonefrite; **c-ANCA/anti-PR3**.
- **Poliangiite microscópica:** **glomerulonefrite** e **hemorragia alveolar**; **p-ANCA/anti-MPO**; sem granulomas.
- **Granulomatose eosinofílica com poliangiite (Churg-Strauss):** **asma** + **eosinofilia** + neuropatia; p-ANCA em ~40%.
- **Tratamento grave:** **corticoide + rituximabe** (ou ciclofosfamida); **avacopan** para poupar corticoide; plasmaférese em casos selecionados; manutenção com rituximabe.
- **Síndrome pulmão-rim:** ANCA ou **anti-MBG (Goodpasture)**.

## Vasculite por IgA (Henoch-Schönlein)
- **Criança** após infecção respiratória: **púrpura palpável em membros inferiores e nádegas**, **dor abdominal** (invaginação intestinal), **artralgia**, **nefrite** (hematúria).
- **Plaquetas normais**; geralmente autolimitada; acompanhar urina/PA; corticoide em quadros abdominais graves; nefrite grave → nefrologia.

## Kawasaki e Behçet
- **Kawasaki:** criança < 5 anos, febre ≥ 5 dias + conjuntivite não purulenta, alterações de lábios/língua (morango), exantema, alterações de extremidades, linfonodo cervical → **imunoglobulina IV + AAS**; eco pelo risco de **aneurisma coronário** (ver Pediatria).
- **Behçet:** **aftas orais recorrentes** + úlceras genitais + uveíte + lesões cutâneas; **teste de patergia**; tromboses; mais na rota da seda.

## ⚠️ Pegadinhas
- **ACG com sintoma visual:** corticoide antes da biópsia.
- **PAN poupa o pulmão**; GPA acomete vias aéreas superiores e pulmão.
- **Púrpura palpável com plaquetas normais** = vasculite, não plaquetopenia.

## 🎯 Como cai na prova
Idosa de 72 anos com cefaleia temporal nova, claudicação de mandíbula, VHS 95 e borramento visual. Conduta: **corticoide em dose alta imediatamente** e, depois, biópsia/ultrassom da temporal.

## 📚 Referências
- Jennette JC et al. 2012 Revised International Chapel Hill Consensus Conference Nomenclature of Vasculitides. Arthritis Rheum, 2013.
- Hellmich B et al. EULAR recommendations for the management of ANCA-associated vasculitis: 2022 update. Ann Rheum Dis, 2024.
- Hellmich B et al. 2018 Update of the EULAR recommendations for the management of large vessel vasculitis. Ann Rheum Dis, 2020.''',
flash=[('Classificação das vasculites', 'Chapel Hill 2012 (tamanho do vaso)'), ('Arterite de células gigantes: quadro', '> 50 anos, cefaleia nova, claudicação de mandíbula, VHS alta'), ('ACG: complicação temida', 'Cegueira'),
 ('ACG: quando iniciar corticoide', 'Imediatamente, antes da biópsia'), ('Takayasu', 'Mulher jovem, pulsos reduzidos, diferença de PA entre braços'), ('PAN: associação viral', 'Hepatite B'),
 ('PAN poupa qual órgão', 'Pulmão (e é ANCA negativa)'), ('c-ANCA/anti-PR3', 'Granulomatose com poliangiite'), ('p-ANCA/anti-MPO', 'Poliangiite microscópica (e EGPA)'), ('Asma + eosinofilia + vasculite', 'Granulomatose eosinofílica com poliangiite'),
 ('Vasculite por IgA', 'Púrpura palpável, dor abdominal, artrite, nefrite em criança'), ('Tratamento da vasculite ANCA grave', 'Corticoide + rituximabe ou ciclofosfamida'), ('Behçet', 'Aftas orais e genitais, uveíte, patergia')],
quest='''1. Mulher de 74 anos com cefaleia temporal nova, claudicação mandibular, VHS de 100 mm/h e visão turva no olho direito. Qual é a conduta?
*a) Iniciar corticoide em dose alta imediatamente e programar biópsia/ultrassom da temporal
b) Aguardar o resultado da biópsia para iniciar tratamento
c) AINE e reavaliar em 2 semanas
d) Triptano
e) TC de crânio e alta
> Risco de cegueira: tratamento imediato.

2. Homem com sinusite crônica, nariz em sela, nódulos pulmonares cavitados e hematúria com cilindros hemáticos. Qual anticorpo é esperado?
*a) c-ANCA (anti-PR3)
b) Anti-DNA
c) Anti-CCP
d) Anti-MBG isolado
e) FAN padrão centromérico
> Granulomatose com poliangiite.

3. Criança de 6 anos com púrpura palpável em nádegas e membros inferiores, dor abdominal, artralgia e hematúria, plaquetas normais. Qual é o diagnóstico?
a) PTI
*b) Vasculite por IgA (Henoch-Schönlein)
c) Meningococcemia obrigatoriamente
d) Leucemia
e) Kawasaki
> Tétrade clássica com plaquetas normais.'''))

T.append(dict(
t='Osteoartrite e fibromialgia', m=R, d='Osteoartrite: quadro, radiografia e tratamento escalonado; fibromialgia: critérios ACR 2016 e tratamento multimodal.',
cobre=[(R, 'Osteoartrite'), (R, 'Fibromialgia')],
fig=('quadro', 'Dor crônica musculoesquelética', [
  ('Osteoartrite', 'sun', ['> 50 anos; joelho, quadril, mãos (IFD, rizartrose)', 'Dor mecânica; rigidez < 30 min', 'Nódulos de Heberden (IFD) e Bouchard (IFP)', 'Rx: osteófitos, redução assimétrica do espaço']),
  ('Tratamento da OA', 'mint', ['Exercício + perda de peso (base)', 'AINE tópico (joelho/mãos), oral em ciclos curtos', 'Infiltração com corticoide', 'Artroplastia se refratária']),
  ('Fibromialgia', 'lilac', ['Dor difusa ≥ 3 meses + fadiga, sono não reparador, cognição', 'Exames normais', 'Exercício aeróbico + educação + TCC', 'Amitriptilina, duloxetina, pregabalina'])], 'OARSI 2019; ACR 2019 (OA); ACR 2016 e EULAR 2017 (fibromialgia); SBR'),
corpo='''## Osteoartrite (OA)
- **Doença da articulação inteira** (cartilagem, osso subcondral, sinóvia); a doença articular mais comum.
- **Fatores de risco:** idade, **obesidade**, sexo feminino, trauma/lesão prévia (menisco, LCA), sobrecarga ocupacional, desalinhamento, genética.
- **Quadro:** **dor mecânica** (piora com uso, melhora com repouso), **rigidez matinal < 30 minutos**, crepitação, aumento ósseo, limitação.
- **Mãos:** **IFD (nódulos de Heberden)**, IFP (Bouchard), base do polegar (rizartrose); **poupa MCF e punho** (se acometidos, pensar em hemocromatose/pirofosfato).
- **Radiografia:** **redução assimétrica do espaço articular, osteófitos, esclerose subcondral, cistos**; não correlaciona bem com dor.
- **Exames laboratoriais normais** (PCR/VHS normais; líquido sinovial não inflamatório < 2.000 leucócitos).

{FIG}

## Tratamento da OA
- **Núcleo para todos:** **educação**, **exercício** (fortalecimento de quadríceps, aeróbico, aquático), **perda de peso** (≥ 5 a 10% reduz dor no joelho).
- **Farmacológico:**
  - **AINE tópico** (diclofenaco gel) — 1ª linha para joelho e mãos, especialmente idosos;
  - **AINE oral** na menor dose e pelo menor tempo (com gastroproteção se indicado);
  - **duloxetina**; paracetamol tem efeito pequeno;
  - **infiltração intra-articular de corticoide** (alívio de semanas);
  - **opioides fortes não recomendados**; glucosamina/condroitina e ácido hialurônico com evidência fraca/controversa.
- **Órteses, bengala** (mão contralateral ao joelho/quadril doente).
- **Cirurgia:** **artroplastia** total em dor e limitação refratárias; artroscopia não é indicada para OA degenerativa.

## Fibromialgia
- **Síndrome de dor crônica difusa** por **sensibilização central**; mulheres 30 a 60 anos.
- **Critérios ACR 2016:** índice de dor generalizada (WPI) + escala de gravidade de sintomas (SSS), dor em ≥ 4 de 5 regiões, sintomas ≥ **3 meses**; **não exige** contagem de tender points; pode coexistir com outras doenças.
- **Associados:** fadiga, **sono não reparador**, alterações cognitivas ("fibro fog"), cefaleia, SII, ansiedade e depressão.
- **Exames normais:** pedir hemograma, VHS/PCR, TSH, CK e outros conforme quadro para excluir diferenciais (hipotireoidismo, polimialgia, miopatias, AR/lúpus).
- **Tratamento (EULAR):**
  - **exercício aeróbico e de fortalecimento progressivo** (maior evidência);
  - **educação**, higiene do sono, **terapia cognitivo-comportamental**, mindfulness, tai chi/ioga;
  - fármacos: **amitriptilina** (dose baixa à noite), **duloxetina/milnaciprano**, **pregabalina**, ciclobenzaprina;
  - **evitar opioides fortes e corticoides**.

## ⚠️ Pegadinhas
- **OA em MCF/punhos** sugere causa secundária (hemocromatose, pirofosfato).
- **Rigidez > 1 h + PCR alta** → inflamatória (não OA).
- **Fibromialgia** é diagnóstico clínico positivo, não apenas de exclusão, e exames são normais.

## 🎯 Como cai na prova
Mulher de 45 anos com dor difusa há 1 ano, cansaço, sono não reparador, exames normais. Diagnóstico: **fibromialgia** → exercício aeróbico gradual + educação + amitriptilina/duloxetina.

## 📚 Referências
- Bannuru RR et al. OARSI guidelines for the non-surgical management of knee, hip, and polyarticular osteoarthritis. Osteoarthritis Cartilage, 2019.
- Kolasinski SL et al. 2019 ACR/Arthritis Foundation Guideline for the Management of Osteoarthritis of the Hand, Hip, and Knee. Arthritis Care Res, 2020.
- Wolfe F et al. 2016 Revisions to the 2010/2011 fibromyalgia diagnostic criteria. Semin Arthritis Rheum, 2016; Macfarlane GJ et al. EULAR revised recommendations for the management of fibromyalgia. Ann Rheum Dis, 2017.''',
flash=[('Dor da osteoartrite', 'Mecânica: piora com uso, melhora com repouso'), ('Rigidez matinal na OA', '< 30 minutos'), ('Nódulos de Heberden', 'IFD (osteoartrite)'),
 ('Nódulos de Bouchard', 'IFP (osteoartrite)'), ('Achados radiográficos da OA', 'Osteófitos, redução assimétrica do espaço, esclerose, cistos'), ('Base do tratamento da OA', 'Exercício, perda de peso, educação'),
 ('1ª linha farmacológica na OA de joelho/mãos', 'AINE tópico'), ('Opioide forte na OA', 'Não recomendado'), ('Critérios da fibromialgia', 'ACR 2016 (WPI + SSS, ≥ 3 meses)'), ('Tratamento com maior evidência na fibromialgia', 'Exercício aeróbico'),
 ('Fármacos na fibromialgia', 'Amitriptilina, duloxetina, pregabalina'), ('OA em MCF: pensar em', 'Hemocromatose ou doença por pirofosfato')],
quest='''1. Mulher de 65 anos, IMC 32, com dor no joelho que piora ao subir escadas, rigidez matinal de 15 minutos e osteófitos na radiografia. Qual é a medida inicial com maior benefício?
*a) Exercício de fortalecimento e perda de peso
b) Opioide forte contínuo
c) Artroscopia com desbridamento
d) Corticoide oral crônico
e) Repouso absoluto
> Exercício e perda ponderal são a base do tratamento.

2. Mulher de 42 anos com dor difusa há 1 ano, fadiga, sono não reparador e dificuldade de concentração. Hemograma, VHS, PCR, TSH e CK normais. Qual é o tratamento mais indicado?
a) Prednisona
b) Opioide forte
*c) Exercício aeróbico progressivo, educação e, se necessário, amitriptilina ou duloxetina
d) Metotrexato
e) Repouso no leito
> Fibromialgia: tratamento multimodal centrado em exercício.

3. Qual achado sugere artrite inflamatória e não osteoartrite?
a) Rigidez matinal de 10 minutos
b) Osteófitos
*c) Rigidez matinal superior a 1 hora com PCR elevada
d) Dor que piora com uso
e) Nódulos de Heberden
> Rigidez prolongada e marcadores inflamatórios sugerem artrite inflamatória.'''))

T.append(dict(
t='Febre reumática', m=R, d='Critérios de Jones revisados (2015), cardite, coreia, tratamento e profilaxia secundária com penicilina benzatina.',
cobre=[(R, 'Febre reumática')],
fig=('quadro', 'Critérios de Jones (revisão AHA 2015)', [
  ('Maiores', 'red', ['Cardite (clínica ou subclínica no eco)', 'Artrite (poliartrite migratória; monoartrite em alto risco)', 'Coreia de Sydenham', 'Eritema marginado, nódulos subcutâneos']),
  ('Menores', 'sun', ['Febre', 'Artralgia', 'VHS/PCR elevados', 'PR prolongado']),
  ('Diagnóstico', 'sky', ['Evidência de estreptococo (ASLO, cultura, teste rápido)', '+ 2 maiores, ou 1 maior + 2 menores', 'Recorrência: também 3 menores'])], 'Gewitz MH et al. AHA 2015; Diretrizes Brasileiras para Febre Reumática (SBC/SBP/SBR 2009)'),
corpo='''## Conceito
- **Complicação não supurativa** da **faringoamigdalite por Streptococcus pyogenes (grupo A)**, 2 a 4 semanas depois; reação cruzada (mimetismo molecular).
- **5 a 15 anos**; ainda relevante no Brasil — principal causa de **valvopatia** em jovens.

{FIG}

## Manifestações
- **Artrite:** **poliartrite migratória** de grandes articulações, **muito dolorosa**, **resposta dramática a AINE/AAS**, sem sequela.
- **Cardite:** **pancardite**; a **valvulite mitral** (insuficiência mitral) é a mais típica; aórtica em seguida; pode haver IC, pericardite. Única manifestação com **sequela crônica**.
- **Coreia de Sydenham:** movimentos involuntários, labilidade emocional; **tardia** (1 a 6 meses) — pode ser manifestação isolada (dispensa outros critérios).
- **Eritema marginado** (tronco, não pruriginoso) e **nódulos subcutâneos** (indolores, superfícies extensoras) — raros e associados à cardite.

## Diagnóstico
- **Critérios de Jones (AHA 2015):** evidência de infecção estreptocócica recente (**ASLO**/anti-DNase B, cultura ou teste rápido) + **2 maiores** ou **1 maior + 2 menores**.
- **Populações de moderado/alto risco (como o Brasil em várias regiões):** monoartrite ou poliartralgia podem contar como maior; febre ≥ 38 °C e VHS ≥ 30 mm como menores.
- **Ecocardiograma com Doppler em todos** (cardite subclínica conta como critério maior).

## Tratamento do surto
- **Erradicar o estreptococo:** **penicilina benzatina** (dose única) ou amoxicilina 10 dias.
- **Artrite:** **AAS** ou naproxeno (outros AINEs).
- **Cardite moderada/grave:** **corticoide** (prednisona) + tratamento de IC; repouso.
- **Coreia:** haloperidol, valproato, carbamazepina; corticoide em casos graves.

## Profilaxia
- **Primária:** tratar faringoamigdalite estreptocócica com **penicilina benzatina** ou amoxicilina (até 9 dias do início previne FR).
- **Secundária (evitar recorrências):** **penicilina benzatina a cada 21 dias** (1.200.000 UI; 600.000 UI se < 20 kg); alergia: sulfadiazina ou eritromicina.
- **Duração (diretriz brasileira):**
  - **sem cardite:** até 21 anos ou 5 anos após o surto (o que for mais longo);
  - **cardite sem sequela/lesão residual leve:** até 25 anos ou 10 anos após o surto;
  - **lesão valvar moderada/grave ou cirurgia valvar:** até 40 anos ou por toda a vida.

## ⚠️ Pegadinhas
- **Coreia isolada** já permite o diagnóstico.
- **Artrite que não responde ao AAS em 48 h** → repensar diagnóstico.
- **Profilaxia secundária** é a medida mais custo-efetiva contra valvopatia.

## 🎯 Como cai na prova
Criança de 9 anos, 3 semanas após amigdalite, com poliartrite migratória, febre, sopro de insuficiência mitral e ASLO alta. Diagnóstico: **febre reumática com cardite** → penicilina benzatina, AAS, corticoide se cardite moderada/grave e **profilaxia a cada 21 dias**.

## 📚 Referências
- Gewitz MH et al. Revision of the Jones Criteria for the Diagnosis of Acute Rheumatic Fever in the Era of Doppler Echocardiography: AHA Scientific Statement. Circulation, 2015.
- Barbosa PJB et al. Diretrizes Brasileiras para o Diagnóstico, Tratamento e Prevenção da Febre Reumática. Arq Bras Cardiol, 2009.
- World Heart Federation. Guidelines for the echocardiographic diagnosis of rheumatic heart disease, 2012/2023.''',
flash=[('Agente da febre reumática', 'Streptococcus pyogenes (grupo A)'), ('Intervalo após faringite', '2 a 4 semanas'), ('Critérios maiores de Jones', 'Cardite, artrite, coreia, eritema marginado, nódulos subcutâneos'),
 ('Manifestação com sequela crônica', 'Cardite'), ('Valva mais acometida', 'Mitral (insuficiência na fase aguda)'), ('Artrite da febre reumática', 'Poliartrite migratória de grandes articulações, responde ao AAS'),
 ('Manifestação que sozinha permite diagnóstico', 'Coreia de Sydenham'), ('Evidência de estreptococo', 'ASLO, anti-DNase B, cultura ou teste rápido'), ('Profilaxia secundária', 'Penicilina benzatina a cada 21 dias'), ('Duração da profilaxia sem cardite', 'Até 21 anos ou 5 anos após o surto'),
 ('Duração com lesão valvar moderada/grave', 'Até 40 anos ou por toda a vida'), ('Cardite moderada/grave', 'Corticoide')],
quest='''1. Criança de 10 anos com poliartrite migratória de joelhos e tornozelos, febre, sopro sistólico apical novo e ASLO elevada, 3 semanas após faringite. Qual é o diagnóstico?
*a) Febre reumática com cardite
b) Artrite reumatoide juvenil
c) Artrite séptica
d) Lúpus
e) Endocardite bacteriana obrigatoriamente
> Dois critérios maiores com evidência de infecção estreptocócica.

2. Qual é a profilaxia secundária recomendada para febre reumática?
a) Amoxicilina nas crises
*b) Penicilina benzatina a cada 21 dias
c) Azitromicina mensal
d) Vacina contra estreptococo
e) AAS contínuo
> Reduz recorrências e progressão da cardiopatia.

3. Menina de 11 anos com movimentos involuntários, labilidade emocional e sem outras manifestações; teve amigdalite há 3 meses. Qual é o diagnóstico?
a) Tique transitório
*b) Coreia de Sydenham (febre reumática)
c) Epilepsia
d) Doença de Wilson obrigatoriamente
e) Transtorno conversivo
> A coreia pode aparecer isolada e tardiamente.'''))

T.append(dict(
t='Artrite séptica e osteomielite', m=R, d='Monoartrite aguda: punção obrigatória, agentes por idade, antibiótico e drenagem; osteomielite aguda e crônica.',
cobre=[(R, 'Artrite séptica'), ('Ortopedia e Traumatologia', 'Osteomielite')],
fig=('fluxo', 'Monoartrite aguda', [
  ('Monoartrite quente e dolorosa ± febre → ARTROCENTESE antes do antibiótico', 'red'),
  ('Líquido: leucócitos > 50.000 (PMN > 90%) sugere séptica · Gram, cultura, cristais', 'sun'),
  ('Hemoculturas · antibiótico IV empírico (oxacilina/cefazolina; vancomicina se MRSA; ceftriaxona se gonococo)', 'sky'),
  ('Drenagem articular (punções seriadas, artroscopia ou artrotomia)', 'lilac')], 'BSR 2006; IDSA 2012 (osteomielite vertebral); Sociedade Brasileira de Ortopedia'),
corpo='''## Artrite séptica
- **Emergência:** destruição da cartilagem em dias.
- **Fatores de risco:** idade, AR, prótese articular, DM, imunossupressão, uso de drogas IV, infiltração recente, **gota** (podem coexistir).
- **Agentes:**
  - **S. aureus** (o mais comum em todas as idades);
  - **Neisseria gonorrhoeae:** adulto jovem sexualmente ativo — tenossinovite, lesões pustulares na pele, poliartralgia migratória;
  - **Kingella kingae:** crianças < 4 anos;
  - **Salmonella:** falciformes (osteomielite);
  - gram-negativos: idosos, imunossuprimidos, usuários de drogas (Pseudomonas).
- **Quadro:** monoartrite aguda (**joelho** o mais comum; quadril em crianças), dor intensa à mobilização, febre (nem sempre).

{FIG}

## Diagnóstico
- **Artrocentese obrigatória** (antes do antibiótico): **leucócitos > 50.000/mm³** com predomínio de neutrófilos (valores menores não excluem), **Gram**, **cultura**, pesquisa de cristais; hemoculturas.
- **Criança com quadril doloroso:** **critérios de Kocher** (febre > 38,5, recusa a apoiar, VHS > 40, leucócitos > 12.000) para diferenciar de sinovite transitória; ultrassom com derrame → punção.

## Tratamento
- **Antibiótico IV empírico:** oxacilina ou cefazolina; **vancomicina** se risco de MRSA; **ceftriaxona** se suspeita de gonococo ou gram-negativo; ajustar pela cultura; duração total 3 a 6 semanas (menos em crianças com boa evolução).
- **Drenagem:** punções seriadas, **artroscopia** ou **artrotomia** (quadril na criança = drenagem cirúrgica urgente).
- **Prótese infectada:** ortopedia (desbridamento, troca em um ou dois tempos).

## Osteomielite
- **Hematogênica aguda:** **crianças**, **metáfise de ossos longos** (fêmur, tíbia); S. aureus; em adultos, **vertebral** (espondilodiscite).
- **Contígua:** pé diabético, fratura exposta, cirurgia.
- **Quadro:** dor localizada, febre, recusa a mover/apoiar; na vertebral, dor lombar com febre e PCR alta.
- **Exames:** PCR/VHS, hemoculturas; **radiografia** (alterações só após 10 a 14 dias); **RM** (exame mais sensível precoce); **biópsia óssea com cultura** (padrão-ouro, antes do antibiótico se estável).
- **Pé diabético:** **probe-to-bone** positivo sugere osteomielite.
- **Tratamento:** antibiótico prolongado (**4 a 6 semanas**; transição oral possível — estudo OVIVA) + **desbridamento** de tecido necrótico/sequestro na crônica.
- **Crônica:** **sequestro** (osso necrótico) e **invólucro**; fístula; carcinoma espinocelular na fístula (úlcera de Marjolin).

## ⚠️ Pegadinhas
- **Não iniciar antibiótico antes de puncionar** a articulação (se estável).
- **Cristais no líquido não excluem infecção** concomitante.
- **Radiografia normal não exclui osteomielite** precoce.

## 🎯 Como cai na prova
Idoso com joelho quente, edemaciado e febre; punção com 85.000 leucócitos (95% PMN) e cocos gram-positivos em cachos. Conduta: **antibiótico IV (oxacilina ou vancomicina) + drenagem articular**.

## 📚 Referências
- Coakley G et al. BSR & BHPR, BOA, RCGP and BSAC guidelines for management of the hot swollen joint in adults. Rheumatology, 2006.
- Berbari EF et al. 2015 IDSA Clinical Practice Guidelines for the Diagnosis and Treatment of Native Vertebral Osteomyelitis in Adults. Clin Infect Dis, 2015.
- Li HK et al. Oral versus Intravenous Antibiotics for Bone and Joint Infection (OVIVA). N Engl J Med, 2019.''',
flash=[('Agente mais comum de artrite séptica', 'Staphylococcus aureus'), ('Artrite séptica no jovem sexualmente ativo', 'Gonococo (tenossinovite, pústulas)'), ('Agente em criança < 4 anos', 'Kingella kingae'),
 ('Osteomielite em falciforme', 'Salmonella (também S. aureus)'), ('Exame obrigatório na monoartrite aguda', 'Artrocentese antes do antibiótico'), ('Celularidade sugestiva de séptica', '> 50.000 leucócitos, > 90% PMN'),
 ('Articulação mais acometida', 'Joelho'), ('Critérios de Kocher', 'Febre, recusa a apoiar, VHS > 40, leucócitos > 12.000'), ('Local da osteomielite hematogênica na criança', 'Metáfise de ossos longos'), ('Exame de imagem mais sensível precoce', 'RM'),
 ('Padrão-ouro na osteomielite', 'Biópsia óssea com cultura'), ('Osso necrótico na osteomielite crônica', 'Sequestro'), ('Duração do antibiótico na osteomielite', '4 a 6 semanas')],
quest='''1. Paciente de 68 anos com joelho quente, edemaciado, dor intensa à mobilização e febre de 38,5 °C. Qual é o primeiro passo?
*a) Artrocentese com Gram, cultura, celularidade e cristais, antes do antibiótico
b) Antibiótico oral e alta
c) Corticoide intra-articular
d) Radiografia e AINE
e) Aguardar 48 h
> Monoartrite aguda: puncionar para excluir artrite séptica.

2. Jovem de 22 anos, sexualmente ativa, com poliartralgia migratória, tenossinovite no punho e lesões pustulares nas extremidades. Qual é o agente provável?
a) S. aureus
*b) Neisseria gonorrhoeae
c) Streptococcus pyogenes
d) Kingella kingae
e) Borrelia
> Síndrome artrite-dermatite gonocócica.

3. Criança de 7 anos com dor na tíbia, febre e recusa a apoiar há 3 dias; radiografia normal. Qual exame é mais sensível para osteomielite precoce?
a) Repetir radiografia em 24 h
*b) Ressonância magnética
c) Densitometria
d) TC sem contraste
e) Cintilografia com gálio obrigatória
> A radiografia só se altera após 10 a 14 dias.'''))
