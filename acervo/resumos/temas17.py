# Lote 12 — Geriatria, Alergia, Nutrologia, Cuidados Paliativos e Genética
T = []
G = 'Geriatria'; A = 'Alergia e Imunologia Clínica'; NU = 'Nutrologia'; CP = 'Cuidados Paliativos'; GM = 'Genética Médica'

T.append(dict(
t='Avaliação geriátrica ampla e síndrome de fragilidade', m=G, d='Domínios da AGA, instrumentos (Katz, Lawton, MEEM, GDS, TUG), síndromes geriátricas e fenótipo de fragilidade.',
cobre=[(G, 'Avaliação geriátrica ampla'), (G, 'Síndrome de fragilidade')],
fig=('quadro', 'AGA: domínios e instrumentos', [
  ('Funcionalidade', 'sky', ['AVD básicas: Katz', 'AVD instrumentais: Lawton', 'Mobilidade: TUG, velocidade de marcha']),
  ('Cognição e humor', 'lilac', ['MEEM, MoCA, relógio', 'Depressão: GDS-15', 'Delirium: CAM']),
  ('Outros domínios', 'sun', ['Nutrição (MAN), visão, audição', 'Continência, quedas, polifarmácia', 'Suporte social e ambiente']),
  ('Fragilidade (Fried)', 'red', ['Perda de peso, exaustão, baixa atividade', 'Marcha lenta, força de preensão baixa', '≥ 3 = frágil; 1 a 2 = pré-frágil'])], 'Ministério da Saúde. Caderneta da Pessoa Idosa; Fried LP 2001; SBGG; ICFSR 2017'),
corpo='''## Avaliação geriátrica ampla (AGA)
- **Avaliação multidimensional e interdisciplinar** que identifica problemas e orienta um **plano de cuidados**; reduz institucionalização e melhora funcionalidade.
- **Foco na funcionalidade**, não apenas em doenças.
- **Síndromes geriátricas ("gigantes da geriatria"):** **incapacidade cognitiva**, **instabilidade postural/quedas**, **imobilidade**, **incontinência**, **iatrogenia**, insuficiência familiar.

{FIG}

## Instrumentos principais
- **Katz (AVD básicas):** banho, vestir, higiene, transferência, continência, alimentação.
- **Lawton (AVD instrumentais):** telefone, compras, finanças, medicamentos, transporte, tarefas domésticas — **perdem-se antes** das básicas.
- **Cognição:** **MEEM** (ajustar à escolaridade), MoCA, teste do relógio, fluência verbal.
- **Humor:** **Escala de Depressão Geriátrica (GDS-15)**.
- **Mobilidade:** **Timed Up and Go (TUG)** > 12 a 14 s = risco de queda; velocidade de marcha < 0,8 m/s; teste de sentar-levantar.
- **Nutrição:** **Miniavaliação Nutricional (MAN)**, peso, circunferência da panturrilha (< 31 cm = baixa massa muscular).
- **Outros:** visão, audição (teste do sussurro), continência, **revisão de medicamentos**, suporte social, ambiente, **vacinação**, diretivas antecipadas.
- **IVCF-20** (Índice de Vulnerabilidade Clínico-Funcional): triagem rápida na APS.

## Síndrome de fragilidade
- **Estado de vulnerabilidade** com redução da reserva fisiológica → maior risco de quedas, hospitalização, incapacidade e morte diante de estressores.
- **Fenótipo de Fried (≥ 3 de 5 = frágil; 1 a 2 = pré-frágil):**
  1. perda de peso não intencional (≥ 4,5 kg ou 5% no último ano);
  2. exaustão autorrelatada;
  3. baixo nível de atividade física;
  4. **velocidade de marcha lenta**;
  5. **força de preensão reduzida** (dinamômetro).
- **Modelo de acúmulo de déficits** (índice de fragilidade, Rockwood); **escala clínica de fragilidade (CFS)** de 1 a 9.
- **Sarcopenia:** perda de massa e força muscular (EWGSOP2: força baixa → confirmar massa → gravidade pelo desempenho).

## Intervenções
- **Exercício multicomponente** (resistido + equilíbrio + aeróbico) — a mais eficaz.
- **Suplementação proteica** (1,0 a 1,2 g/kg/dia; mais na doença) e **vitamina D** se deficiente.
- **Desprescrição**, tratamento de causas reversíveis (depressão, anemia, hipotireoidismo, déficits sensoriais).
- **Planejamento de cuidados** conforme objetivos e prognóstico.

## ⚠️ Pegadinhas
- **AVD instrumentais** declinam primeiro.
- **Fragilidade ≠ incapacidade** (pode ser frágil e independente).
- **Exercício** é a principal intervenção para fragilidade e sarcopenia.

## 🎯 Como cai na prova
Idosa com perda de 6 kg no ano, cansaço, marcha lenta e preensão fraca. Classificação: **frágil (Fried ≥ 3)** → exercício multicomponente, proteína, revisão de medicamentos e AGA.

## 📚 Referências
- Fried LP et al. Frailty in older adults: evidence for a phenotype. J Gerontol A Biol Sci Med Sci, 2001.
- Dent E et al. Physical Frailty: ICFSR International Clinical Practice Guidelines for Identification and Management. J Nutr Health Aging, 2019.
- Cruz-Jentoft AJ et al. Sarcopenia: revised European consensus on definition and diagnosis (EWGSOP2). Age Ageing, 2019; Brasil. Ministério da Saúde. Caderneta de Saúde da Pessoa Idosa.''',
flash=[('Objetivo da AGA', 'Avaliação multidimensional com foco na funcionalidade'), ('Escala de AVD básicas', 'Katz'), ('Escala de AVD instrumentais', 'Lawton'),
 ('Quais AVD declinam primeiro', 'Instrumentais'), ('Escala de depressão geriátrica', 'GDS-15'), ('TUG alterado', '> 12 a 14 s (risco de quedas)'),
 ('Fenótipo de Fried', 'Perda de peso, exaustão, baixa atividade, marcha lenta, preensão fraca'), ('Frágil × pré-frágil', '≥ 3 × 1 a 2 critérios'), ('Intervenção mais eficaz na fragilidade', 'Exercício multicomponente'), ('Circunferência da panturrilha baixa', '< 31 cm'),
 ('Gigantes da geriatria', 'Incapacidade cognitiva, instabilidade, imobilidade, incontinência, iatrogenia'), ('Triagem rápida de vulnerabilidade na APS', 'IVCF-20')],
quest='''1. Idosa de 80 anos perdeu 5 kg sem intenção no último ano, refere cansaço, caminha lentamente e tem força de preensão reduzida. Como é classificada pelo fenótipo de Fried?
*a) Frágil
b) Pré-frágil
c) Robusta
d) Sarcopênica obrigatoriamente
e) Dependente total
> Três ou mais critérios definem fragilidade.

2. Qual intervenção tem maior evidência para reverter ou atenuar a fragilidade?
a) Repouso
*b) Exercício multicomponente com treino resistido
c) Suplemento vitamínico universal
d) Benzodiazepínico para sono
e) Hormônio do crescimento
> O exercício é a base do tratamento.

3. Na avaliação funcional do idoso, a incapacidade de administrar os próprios medicamentos e as finanças indica prejuízo em:
a) AVD básicas (Katz)
*b) AVD instrumentais (Lawton)
c) Mobilidade (TUG)
d) Humor (GDS)
e) Nutrição (MAN)
> Tarefas complexas de vida independente.'''))

T.append(dict(
t='Quedas no idoso', m=G, d='Epidemiologia, fatores de risco, avaliação após queda, prevenção multifatorial e medicamentos de risco.',
cobre=[(G, 'Quedas')],
fig=('fluxo', 'Idoso que caiu', [
  ('Perguntar a todos os idosos sobre quedas no último ano', 'sky'),
  ('Queda com lesão, ≥ 2 quedas, ou dificuldade de marcha/equilíbrio → avaliação multifatorial', 'sun'),
  ('Avaliar: marcha/equilíbrio (TUG), medicamentos, PA ortostática, visão, pés, cognição, ambiente, osteoporose', 'lilac'),
  ('Intervir: exercício de equilíbrio e força, desprescrição, ambiente, óculos, calçados, vitamina D se deficiente', 'mint')], 'World Guidelines for Falls Prevention 2022; AGS/BGS; Ministério da Saúde'),
corpo='''## Importância
- **~30% dos idosos > 65 anos caem por ano**; 50% acima de 80.
- **Consequências:** fraturas (**quadril** — alta mortalidade em 1 ano), TCE, **medo de cair** (síndrome pós-queda), imobilidade, institucionalização.
- **Idoso no chão por horas:** rabdomiólise, desidratação, hipotermia, úlceras de pressão.

{FIG}

## Fatores de risco
- **Intrínsecos:** **queda prévia** (o maior preditor), alteração de marcha e equilíbrio, **fraqueza muscular**, déficit visual, **demência**, delirium, **hipotensão ortostática**, incontinência/noctúria, depressão, Parkinson, AVC, neuropatia, artrose, dor nos pés, **sarcopenia/fragilidade**.
- **Medicamentos (FRIDs):** **benzodiazepínicos**, hipnóticos (zolpidem), **antipsicóticos**, **antidepressivos**, opioides, **anti-hipertensivos/diuréticos**, alfabloqueadores, hipoglicemiantes (sulfonilureias/insulina), anticolinérgicos; **polifarmácia** (≥ 4 a 5 drogas).
- **Extrínsecos:** tapetes soltos, iluminação ruim, escadas sem corrimão, banheiro sem barras, calçados inadequados, animais.

## Avaliação após queda
- **Circunstâncias:** atividade, pródromo (síncope?), perda de consciência, tempo no chão.
- **Exame:** **PA deitado e em pé**, ECG (arritmias), exame neurológico, marcha (**TUG**, Romberg), força, visão, pés e calçados, cognição.
- **Exames conforme o caso:** hemograma, eletrólitos, glicemia, B12, vitamina D, TSH; imagem se trauma.
- **Síncope** → avaliar como síncope (causa cardíaca?).

## Prevenção (multifatorial)
- **Exercício de equilíbrio e fortalecimento** (ex.: Otago, tai chi) — **intervenção isolada mais eficaz**.
- **Revisão e desprescrição** de medicamentos de risco (benzodiazepínicos!).
- **Tratar hipotensão ortostática**, catarata (cirurgia), problemas nos pés.
- **Adaptação do domicílio** (terapia ocupacional): iluminação, barras, retirar tapetes.
- **Vitamina D:** repor se deficiente (suplementação universal não reduz quedas).
- **Avaliar e tratar osteoporose** (reduz fraturas).
- **Dispositivos de auxílio** e alerta (teleassistência).

## ⚠️ Pegadinhas
- **Queda prévia** é o maior fator de risco.
- **Benzodiazepínicos** em idosos dobram o risco de queda e fratura de quadril.
- **Queda pode ser o primeiro sinal** de doença aguda (infecção, delirium, arritmia).

## 🎯 Como cai na prova
Idosa com 2 quedas no ano, em uso de clonazepam, anlodipino e furosemida; TUG 18 s. Conduta: **avaliação multifatorial**, **retirada gradual do clonazepam**, revisão de anti-hipertensivos/diurético, PA ortostática, **exercícios de equilíbrio**, adequação do domicílio.

## 📚 Referências
- Montero-Odasso M et al. World guidelines for falls prevention and management for older adults: a global initiative. Age Ageing, 2022.
- Sherrington C et al. Exercise for preventing falls in older people living in the community. Cochrane Database Syst Rev, 2019.
- Brasil. Ministério da Saúde. Caderneta de Saúde da Pessoa Idosa (avaliação de risco de quedas).''',
flash=[('Proporção de idosos > 65 anos que caem por ano', '~30%'), ('Maior preditor de queda', 'Queda prévia'), ('Classe de droga mais associada a quedas', 'Benzodiazepínicos (e psicotrópicos)'),
 ('Exame obrigatório após queda', 'PA deitado e em pé'), ('Teste de marcha', 'Timed Up and Go (TUG)'), ('Intervenção isolada mais eficaz', 'Exercício de equilíbrio e força'),
 ('Vitamina D universal previne quedas?', 'Não; repor se deficiente'), ('Síndrome pós-queda', 'Medo de cair com restrição de atividade'), ('Complicações de ficar horas no chão', 'Rabdomiólise, desidratação, hipotermia, úlceras'), ('Adaptação do domicílio', 'Barras, iluminação, retirar tapetes'),
 ('Fratura mais grave por queda', 'Quadril')],
quest='''1. Idosa de 79 anos com 2 quedas no último ano, em uso de lorazepam à noite. Qual medida tem impacto importante na prevenção de novas quedas?
*a) Retirada gradual do benzodiazepínico e programa de exercícios de equilíbrio e força
b) Aumentar a dose do lorazepam para melhorar o sono
c) Repouso no leito
d) Contenção física noturna
e) Suplementar vitamina D em dose alta sem dosagem
> Desprescrição e exercício são pilares.

2. Na avaliação de idoso que caiu, qual exame simples à beira do leito não pode faltar?
a) Densitometria
*b) Medida da pressão arterial deitado e em pé
c) EEG
d) Eletroneuromiografia
e) Espirometria
> Hipotensão ortostática é causa frequente e tratável.

3. Qual é o maior fator de risco isolado para uma nova queda?
a) Sexo masculino
*b) Queda prévia
c) Hipertensão controlada
d) Escolaridade
e) Uso de óculos
> História de queda é o principal preditor.'''))

T.append(dict(
t='Polifarmácia e critérios de Beers', m=G, d='Iatrogenia no idoso, mudanças farmacocinéticas, medicamentos potencialmente inapropriados (Beers 2023, STOPP/START) e desprescrição.',
cobre=[(G, 'Polifarmácia e critérios de Beers')],
fig=('quadro', 'Beers 2023: exemplos a evitar', [
  ('Anticolinérgicos', 'red', ['Anti-histamínicos de 1ª geração (prometazina, hidroxizina)', 'Tricíclicos (amitriptilina)', 'Oxibutinina; relaxantes musculares']),
  ('Psicotrópicos', 'lilac', ['Benzodiazepínicos e "drogas Z"', 'Antipsicóticos na demência (salvo exceções)']),
  ('Outros', 'sun', ['Sulfonilureias (glibenclamida)', 'AINE crônico', 'IBP > 8 semanas sem indicação', 'Digoxina > 0,125 mg/dia; AAS em prevenção primária'])], 'AGS Beers Criteria 2023; STOPP/START v3 (2023); Critérios brasileiros (Oliveira MG 2016)'),
corpo='''## Conceitos
- **Polifarmácia:** uso de **≥ 5 medicamentos** (polifarmácia excessiva ≥ 10).
- **Riscos:** interações, **reações adversas** (quedas, delirium, sangramentos, hipoglicemia, IRA), não adesão, custo, **cascata de prescrição** (tratar efeito adverso como nova doença — ex.: anlodipino → edema → furosemida).
- **Iatrogenia** é uma das síndromes geriátricas.

{FIG}

## Alterações farmacológicas no idoso
- **Mais gordura e menos água corporal:** drogas lipossolúveis (benzodiazepínicos) com meia-vida prolongada; hidrossolúveis (lítio, digoxina) com concentração maior.
- **Redução da função renal** (creatinina "normal" engana — calcular TFG).
- **Redução do metabolismo hepático** de fase I.
- **Maior sensibilidade** do SNC (anticolinérgicos, sedativos) e menor reserva homeostática.
- **Regra:** **"start low, go slow"**.

## Critérios de Beers (AGS 2023) — destaques
- **Evitar:**
  - **anticolinérgicos fortes** (difenidramina, prometazina, hidroxizina, amitriptilina, oxibutinina) → delirium, constipação, retenção urinária, quedas;
  - **benzodiazepínicos e zolpidem** → quedas, fraturas, delirium;
  - **sulfonilureias** (glibenclamida, glimepirida) → hipoglicemia;
  - **AINE** de uso crônico (sangramento, IRA, IC);
  - **antipsicóticos** para sintomas comportamentais de demência (exceto situações específicas);
  - **IBP > 8 semanas** sem indicação clara;
  - **relaxantes musculares** (ciclobenzaprina, carisoprodol);
  - **AAS para prevenção primária**;
  - **varfarina como 1ª escolha** na FA/TEV (preferir DOAC, salvo contraindicação); rivaroxabana com cautela (sangramento) — apixabana preferida;
  - **insulina em escala móvel** isolada.
- **Usar com cautela:** diuréticos, ISRS (hiponatremia), tramadol, dabigatrana.
- **Ajustar à função renal:** DOAC, gabapentinoides, metformina, etc.

## STOPP/START
- **STOPP:** lista de prescrições potencialmente inapropriadas por situação clínica.
- **START:** **omissões** de tratamentos indicados (ex.: estatina, anticoagulação na FA, vitamina D/bisfosfonato na osteoporose, IECA na IC).

## Desprescrição
- **Revisão periódica** de toda a lista (inclusive fitoterápicos e automedicação).
- Priorizar: drogas sem indicação, com dano > benefício, duplicidades, interações, que não condizem com objetivos e expectativa de vida.
- **Retirada gradual** de benzodiazepínicos, antidepressivos, betabloqueadores, IBP, corticoides.
- Decisão compartilhada; monitorar sintomas de retirada.

## ⚠️ Pegadinhas
- **Cascata de prescrição:** novo sintoma → pensar primeiro em efeito de droga.
- **Creatinina normal no idoso** pode esconder TFG baixa.
- **Glibenclamida em idoso** = hipoglicemia grave.

## 🎯 Como cai na prova
Idosa em uso de amitriptilina para dormir evolui com confusão, constipação e retenção urinária. Conduta: reconhecer **efeito anticolinérgico (Beers)** e **desprescrever**.

## 📚 Referências
- 2023 American Geriatrics Society Beers Criteria Update Expert Panel. American Geriatrics Society 2023 updated AGS Beers Criteria®. J Am Geriatr Soc, 2023.
- O'Mahony D et al. STOPP/START criteria for potentially inappropriate prescribing in older people: version 3. Eur Geriatr Med, 2023.
- Oliveira MG et al. Consenso brasileiro de medicamentos potencialmente inapropriados para idosos. Geriatr Gerontol Aging, 2016.''',
flash=[('Polifarmácia', '≥ 5 medicamentos'), ('Cascata de prescrição', 'Efeito adverso tratado como nova doença'), ('Regra de prescrição no idoso', 'Start low, go slow'),
 ('Critérios de medicamentos inapropriados', 'Beers (AGS 2023), STOPP/START'), ('START', 'Omissões de tratamentos indicados'), ('Anticolinérgicos a evitar', 'Prometazina, hidroxizina, amitriptilina, oxibutinina'),
 ('Sulfonilureia em idoso', 'Evitar (hipoglicemia)'), ('Benzodiazepínico em idoso', 'Evitar (quedas, delirium)'), ('AAS em prevenção primária no idoso', 'Evitar'), ('IBP no idoso', 'Evitar > 8 semanas sem indicação'),
 ('Função renal do idoso', 'Calcular TFG; creatinina engana'), ('Retirada de BZD', 'Gradual')],
quest='''1. Idoso de 84 anos em uso de prometazina para dormir apresenta confusão, boca seca e retenção urinária. Qual é a explicação mais provável?
*a) Efeito anticolinérgico de medicamento potencialmente inapropriado (Beers)
b) Demência de Alzheimer de início súbito
c) AVC obrigatoriamente
d) Hipoglicemia
e) Depressão
> Anti-histamínicos de 1ª geração devem ser evitados em idosos.

2. Idosa em uso de anlodipino desenvolve edema de tornozelos e recebe furosemida, evoluindo com hiponatremia e quedas. O que aconteceu?
a) Insuficiência cardíaca nova
*b) Cascata de prescrição
c) Síndrome nefrótica
d) Efeito esperado sem relação
e) Hipotireoidismo
> O edema era efeito do anlodipino.

3. Qual antidiabético deve ser evitado em idosos por risco de hipoglicemia grave?
a) Metformina
*b) Glibenclamida
c) Inibidor de DPP-4
d) Inibidor de SGLT2
e) Agonista de GLP-1
> Sulfonilureias de longa ação causam hipoglicemia prolongada.'''))

T.append(dict(
t='Rinite alérgica', m=A, d='Classificação ARIA, diagnóstico (IgE específica, teste cutâneo), tratamento escalonado e imunoterapia.',
cobre=[(A, 'Rinite alérgica')],
fig=('fluxo', 'Rinite alérgica: tratamento (ARIA)', [
  ('Espirros, prurido, rinorreia aquosa, obstrução; ± conjuntivite · gatilhos: ácaros, pólen, fungos, epitélios', 'sky'),
  ('Controle ambiental (ácaros, tabaco) + lavagem nasal com soro', 'mint'),
  ('Leve/intermitente: anti-histamínico oral de 2ª geração ou intranasal', 'sun'),
  ('Moderada/grave ou persistente: CORTICOIDE INTRANASAL (mais eficaz) ± anti-histamínico intranasal', 'lilac'),
  ('Sem controle: imunoterapia alérgeno-específica · avaliar asma associada', 'pink')], 'ARIA 2019/2024; IV Consenso Brasileiro sobre Rinites 2017 (ASBAI/ABORL/SBP)'),
corpo='''## Conceito
- **Inflamação da mucosa nasal mediada por IgE** após exposição a alérgenos.
- **Muito prevalente** (20 a 30%); forte associação com **asma** ("via aérea única"), conjuntivite, dermatite atópica, rinossinusite.
- **Alérgenos no Brasil:** **ácaros da poeira** (Dermatophagoides, Blomia — os principais), baratas, epitélios de animais, fungos; pólen (Sul).

{FIG}

## Classificação ARIA
- **Intermitente** (< 4 dias/semana ou < 4 semanas) × **persistente**.
- **Leve** (sem impacto em sono, atividades, escola/trabalho) × **moderada-grave**.

## Quadro
- **Espirros em salva**, **prurido nasal** ("saudação alérgica", prega nasal transversa), **rinorreia aquosa**, **obstrução**; prurido ocular/palatal.
- **Exame:** mucosa **pálida e edemaciada** (cornetos), **olheiras alérgicas**, linhas de Dennie-Morgan; respirador oral.
- **Diagnóstico:** clínico + **teste cutâneo de leitura imediata (prick test)** ou **IgE sérica específica** para confirmar sensibilização (útil para imunoterapia/controle ambiental).

## Diagnóstico diferencial
- **Rinite não alérgica** (vasomotora, eosinofílica não alérgica — NARES), **infecciosa**, **medicamentosa** (**descongestionante tópico** — rebote; AAS/AINE; anti-hipertensivos), hormonal (**gestação**, hipotireoidismo), ocupacional, **desvio septal**, **pólipos** (AAS — doença respiratória exacerbada por AINE), corpo estranho (criança, unilateral fétida), fístula liquórica.

## Tratamento
- **Controle ambiental** (capas antiácaro, lavar roupa de cama a ≥ 55 °C, evitar tabagismo e irritantes) e **lavagem nasal com soro fisiológico**.
- **Anti-histamínicos de 2ª geração** (loratadina, desloratadina, fexofenadina, cetirizina, bilastina, rupatadina): espirros, prurido e rinorreia; pouca ação na obstrução. **Evitar 1ª geração** (sedação, anticolinérgicos).
- **Corticoide intranasal** (budesonida, mometasona, fluticasona): **tratamento mais eficaz**, inclusive para obstrução; uso contínuo nas persistentes; técnica correta (apontar para a lateral).
- **Anti-histamínico intranasal** (azelastina) e associações (azelastina + fluticasona).
- **Antileucotrieno** (montelucaste): se asma associada (alerta de efeitos neuropsiquiátricos).
- **Descongestionantes tópicos:** no máximo 3 a 5 dias (**rinite medicamentosa**); orais com cautela (HAS, arritmias).
- **Corticoide oral** só em curto prazo em crises graves (evitar depot).
- **Imunoterapia alérgeno-específica** (subcutânea ou sublingual): **única que modifica a história natural**; reduz sintomas, medicação e risco de asma em crianças; duração 3 a 5 anos.
- **Gestação:** corticoide intranasal (budesonida), loratadina/cetirizina.

## ⚠️ Pegadinhas
- **Corticoide intranasal** é o mais eficaz (não o anti-histamínico).
- **Descongestionante nasal prolongado** causa rebote.
- **Obstrução unilateral com secreção fétida em criança** = corpo estranho.

## 🎯 Como cai na prova
Jovem com espirros, prurido e obstrução nasal diários há 1 ano, piora com poeira, prejudicando o sono. Classificação: **persistente moderada-grave** → **corticoide intranasal** + controle ambiental + lavagem nasal.

## 📚 Referências
- Bousquet J et al. Next-generation ARIA care pathways for rhinitis and asthma. J Allergy Clin Immunol, 2020 (e atualização ARIA 2024).
- Sakano E et al. IV Consenso Brasileiro sobre Rinites — atualização em rinite alérgica. Braz J Otorhinolaryngol, 2018.
- Wise SK et al. International consensus statement on allergy and rhinology: Allergic rhinitis – 2023. Int Forum Allergy Rhinol, 2023.''',
flash=[('Alérgeno mais comum no Brasil', 'Ácaros da poeira'), ('Classificação ARIA', 'Intermitente/persistente e leve/moderada-grave'), ('Achado da mucosa', 'Pálida e edemaciada'),
 ('Exame para sensibilização', 'Prick test ou IgE específica'), ('Tratamento mais eficaz da rinite', 'Corticoide intranasal'), ('Anti-histamínico preferido', '2ª geração (loratadina, fexofenadina...)'),
 ('Limite do descongestionante tópico', '3 a 5 dias (rinite medicamentosa)'), ('Tratamento que modifica a história natural', 'Imunoterapia alérgeno-específica'), ('Comorbidade a investigar', 'Asma'), ('Obstrução unilateral fétida em criança', 'Corpo estranho'),
 ('Rinite com pólipos e asma piorando com AAS', 'Doença respiratória exacerbada por AINE'), ('Corticoide nasal na gestação', 'Budesonida')],
quest='''1. Adulto com espirros, prurido, rinorreia e obstrução nasal diários há meses, atrapalhando o sono. Qual é o tratamento farmacológico mais eficaz?
*a) Corticoide intranasal
b) Descongestionante nasal contínuo
c) Anti-histamínico de 1ª geração
d) Corticoide de depósito mensal
e) Antibiótico
> Rinite persistente moderada-grave.

2. Paciente usa oximetazolina nasal há 2 meses e tem obstrução nasal cada vez pior. Qual é o diagnóstico?
a) Rinite alérgica refratária
*b) Rinite medicamentosa (efeito rebote)
c) Sinusite bacteriana
d) Pólipo nasal obrigatoriamente
e) Desvio septal
> Vasoconstritor tópico prolongado causa rebote.

3. Qual tratamento da rinite alérgica pode modificar a história natural da doença?
a) Anti-histamínico oral
b) Corticoide intranasal
*c) Imunoterapia alérgeno-específica
d) Montelucaste
e) Lavagem nasal
> Induz tolerância ao alérgeno.'''))

T.append(dict(
t='Alergia alimentar', m=A, d='Mecanismos IgE e não IgE mediados, APLV, anafilaxia alimentar, diagnóstico (provocação oral) e introdução precoce de alérgenos.',
cobre=[(A, 'Alergia alimentar')],
fig=('quadro', 'Alergia alimentar: tipos', [
  ('IgE mediada', 'red', ['Minutos a 2 h após ingestão', 'Urticária, angioedema, vômitos, anafilaxia', 'Leite, ovo, amendoim, castanhas, peixe, crustáceos', 'Prick/IgE específica + provocação']),
  ('Não IgE mediada', 'sun', ['Horas a dias', 'Proctocolite (sangue nas fezes do lactente)', 'Enterocolite (FPIES): vômitos repetidos 1 a 4 h', 'Enteropatia']),
  ('Mista', 'sky', ['Esofagite eosinofílica', 'Dermatite atópica agravada por alimento'])], 'Consenso Brasileiro sobre Alergia Alimentar (SBP/ASBAI 2018/2024); EAACI 2023; DRACMA'),
corpo='''## Conceitos
- **Alergia alimentar:** reação imunológica reprodutível a um alimento. ≠ **intolerância** (não imunológica — ex.: **intolerância à lactose**).
- **Mais comuns em crianças:** **leite de vaca**, **ovo**, soja, trigo, **amendoim**, castanhas, peixe, **crustáceos**.
- **Leite e ovo:** a maioria desenvolve tolerância na infância; **amendoim, castanhas e crustáceos** tendem a persistir.

{FIG}

## Alergia à proteína do leite de vaca (APLV)
- **A mais comum no lactente.**
- **IgE mediada:** urticária, vômitos, anafilaxia logo após o leite.
- **Não IgE:** **proctocolite alérgica** (lactente bem, com **sangue e muco nas fezes**; pode ocorrer em aleitamento materno exclusivo), **FPIES** (vômitos intensos repetidos 1 a 4 h após, letargia, palidez — pode chocar), enteropatia (diarreia, déficit de crescimento).
- **Tratamento:**
  - **aleitamento materno**: manter, com **dieta de exclusão materna** de leite e derivados (suplementar cálcio);
  - em fórmula: **fórmula extensamente hidrolisada** (1ª escolha na maioria) ou **de aminoácidos** (formas graves, anafilaxia, FPIES grave, falha da extensamente hidrolisada);
  - **fórmula de soja:** opção > 6 meses em formas IgE mediadas sem alergia à soja;
  - **não usar** leite de cabra, fórmulas parcialmente hidrolisadas (HA) ou "sem lactose" para tratar APLV.
- **Reintrodução/provocação** periódica (6 a 12 meses) para verificar tolerância; escada do leite (baked milk).

## Diagnóstico
- **História clínica detalhada** (alimento, tempo, sintomas, reprodutibilidade).
- **IgE mediada:** prick test e **IgE sérica específica** (sensibilização ≠ alergia); componentes (ex.: Ara h 2 no amendoim).
- **Teste de provocação oral** (padrão-ouro; duplo-cego controlado por placebo), feito em ambiente preparado.
- **Não IgE:** diagnóstico por **exclusão e reintrodução**.
- **Não solicitar IgG para alimentos** (sem valor diagnóstico).

## Tratamento e prevenção
- **Dieta de exclusão** com orientação nutricional (ler rótulos — rotulagem de alergênicos obrigatória, RDC ANVISA 26/2015).
- **Plano de ação para anafilaxia** e **autoinjetor de adrenalina** quando indicado.
- **Imunoterapia oral** (amendoim, leite) em centros especializados; **omalizumabe** aprovado (EUA) para reduzir reações.
- **Prevenção:** **introdução precoce** (a partir de 4 a 6 meses) de amendoim e ovo em lactentes, inclusive de risco (estudo LEAP) — **não postergar** alérgenos; dietas maternas restritivas na gestação **não previnem**.

## ⚠️ Pegadinhas
- **Intolerância à lactose ≠ APLV.**
- **Proctocolite alérgica:** lactente em bom estado com sangue nas fezes; pode ocorrer no aleitamento materno.
- **Leite de cabra** não serve para APLV (reatividade cruzada).

## 🎯 Como cai na prova
Lactente de 2 meses em aleitamento materno exclusivo, ganhando peso, com fezes com estrias de sangue e muco. Hipótese: **proctocolite alérgica à proteína do leite de vaca** → manter aleitamento com **exclusão de leite da dieta materna**.

## 📚 Referências
- Solé D et al. Consenso Brasileiro sobre Alergia Alimentar: 2018 (SBP/ASBAI). Arq Asma Alerg Imunol, 2018.
- Santos AF et al. EAACI guidelines on the diagnosis of IgE-mediated food allergy. Allergy, 2023.
- Du Toit G et al. Randomized Trial of Peanut Consumption in Infants at Risk for Peanut Allergy (LEAP). N Engl J Med, 2015.''',
flash=[('Alergia × intolerância', 'Imunológica × não imunológica (ex.: lactose)'), ('Alergia alimentar mais comum no lactente', 'Proteína do leite de vaca'), ('Alergias que tendem a persistir', 'Amendoim, castanhas, crustáceos'),
 ('Proctocolite alérgica', 'Lactente bem, com sangue e muco nas fezes'), ('FPIES', 'Vômitos repetidos 1 a 4 h após, letargia, risco de choque'), ('APLV em aleitamento materno', 'Manter com exclusão de leite da dieta materna'),
 ('1ª escolha de fórmula na APLV', 'Extensamente hidrolisada'), ('Fórmula para casos graves', 'Aminoácidos'), ('Padrão-ouro diagnóstico', 'Teste de provocação oral'), ('IgG para alimentos', 'Sem valor diagnóstico'),
 ('Prevenção de alergia ao amendoim', 'Introdução precoce (estudo LEAP)'), ('Leite de cabra na APLV', 'Não usar')],
quest='''1. Lactente de 6 semanas em aleitamento materno exclusivo, ativo e ganhando peso, com estrias de sangue e muco nas fezes. Qual é a conduta?
*a) Manter o aleitamento materno com exclusão de leite e derivados da dieta materna
b) Suspender o aleitamento e iniciar fórmula de soja
c) Trocar para leite de cabra
d) Antibiótico
e) Colonoscopia imediata
> Proctocolite alérgica à proteína do leite de vaca.

2. Lactente de 5 meses com urticária e vômitos minutos após receber fórmula infantil padrão. Sem aleitamento materno. Qual fórmula é a primeira escolha?
a) Fórmula sem lactose
b) Fórmula parcialmente hidrolisada (HA)
*c) Fórmula extensamente hidrolisada
d) Leite de cabra
e) Leite integral diluído
> APLV IgE mediada sem anafilaxia: extensamente hidrolisada.

3. Qual é a recomendação atual para prevenir alergia ao amendoim em lactentes?
a) Evitar amendoim até os 3 anos
*b) Introduzir precocemente, a partir de 4 a 6 meses, em forma segura
c) Dieta sem amendoim na gestação
d) Usar apenas fórmulas de soja
e) Dosar IgG específica antes de oferecer
> Estudo LEAP.'''))

T.append(dict(
t='Imunodeficiências primárias (erros inatos da imunidade)', m=A, d='Sinais de alerta, classificação por tipo de defeito, exames iniciais e princípios de tratamento.',
cobre=[(A, 'Imunodeficiências primárias')],
fig=('quadro', 'Erros inatos da imunidade: pistas', [
  ('Anticorpos (humoral) — os mais comuns', 'sky', ['Infecções sinopulmonares por bactérias encapsuladas', 'Após 6 meses (queda da IgG materna)', 'Agamaglobulinemia ligada ao X, IDCV, deficiência de IgA']),
  ('Combinadas (celular)', 'red', ['Infecções oportunistas, diarreia, déficit de crescimento nos primeiros meses', 'SCID: emergência; evitar vacinas vivas (BCG)', 'Triagem neonatal com TREC']),
  ('Fagócitos e complemento', 'sun', ['Doença granulomatosa crônica: abscessos por catalase +', 'Atraso na queda do coto umbilical (LAD)', 'Complemento terminal: Neisseria de repetição'])], 'IUIS 2024; Fundação Jeffrey Modell / BRAGID (10 sinais de alerta); ASBAI'),
corpo='''## Quando suspeitar (10 sinais de alerta — adaptados)
- **≥ 2 pneumonias** no último ano; **≥ 4 otites novas** no ano (crianças); estomatites de repetição ou monilíase > 2 meses; **abscessos de repetição**; **1 episódio de infecção sistêmica grave** (meningite, sepse); infecções intestinais de repetição/diarreia crônica; **asma grave, doença autoimune ou do colágeno**; **efeito adverso ao BCG** e/ou infecção por micobactéria; fenótipo clínico sugestivo de síndrome associada; **história familiar** de imunodeficiência ou óbito precoce por infecção.
- **Regra:** infecções **graves, recorrentes, persistentes, por germes incomuns** ou que exigem antibiótico IV.

{FIG}

## Principais grupos
- **Deficiências predominantemente de anticorpos (~50 a 60%):**
  - **deficiência seletiva de IgA** — a mais comum, frequentemente assintomática; associação com autoimunes e celíaca; **risco de anafilaxia em transfusões**;
  - **agamaglobulinemia ligada ao X (Bruton, BTK):** meninos após 6 meses, **sem linfócitos B**, amígdalas e linfonodos ausentes;
  - **imunodeficiência comum variável (IDCV):** adolescentes/adultos; infecções sinopulmonares, bronquiectasias, autoimunidade, linfoma;
  - hipogamaglobulinemia transitória da infância.
- **Combinadas:** **SCID** (imunodeficiência combinada grave) — lactentes com infecções oportunistas (Pneumocystis, Candida persistente), diarreia, déficit de crescimento; **BCGíte disseminada**; **emergência** → transplante de células-tronco; **triagem neonatal (TREC)** incorporada ao teste do pezinho ampliado (Lei 14.154/2021 — implantação progressiva).
- **Síndromes:** **DiGeorge** (22q11: cardiopatia conotruncal, hipocalcemia, timo ausente, fácies), Wiskott-Aldrich (eczema + plaquetopenia com plaquetas pequenas + infecções), ataxia-telangiectasia, hiper-IgE (Job).
- **Fagócitos:** **doença granulomatosa crônica** (abscessos por **S. aureus, Aspergillus, Serratia, Burkholderia** — catalase-positivos; teste da **di-hidrorrodamina (DHR)**); defeito de adesão leucocitária (**queda tardia do coto umbilical**, leucocitose sem pus).
- **Complemento:** deficiência de C5-C9 → **Neisseria** recorrente; C1-C4 → lúpus-like; **angioedema hereditário** (deficiência de C1-inibidor — sem urticária, não responde a anti-histamínico/adrenalina da forma usual).

## Exames iniciais
- **Hemograma com contagem de linfócitos** (linfopenia em lactente = alerta para SCID), **imunoglobulinas séricas (IgG, IgA, IgM, IgE)** com valores para a idade, **resposta vacinal** (anticorpos antitetânicos e antipneumocócicos), **HIV** (imunodeficiência secundária).
- Conforme suspeita: subpopulações de linfócitos (CD3, CD4, CD8, CD19, NK), DHR, CH50/AH50, estudos genéticos.

## Tratamento (princípios)
- **Reposição de imunoglobulina** (IV ou SC) nas deficiências de anticorpos clinicamente significativas.
- **Profilaxia antimicrobiana** (SMX-TMP, antifúngicos conforme defeito).
- **Vacinas vivas contraindicadas** em defeitos celulares/combinados graves (incluindo **BCG** em suspeita de SCID).
- **Hemocomponentes irradiados** e CMV-negativos em defeitos celulares.
- **Transplante de células-tronco hematopoiéticas** (SCID, DGC, Wiskott-Aldrich); terapia gênica.
- **Seguimento em centro de referência.**

## ⚠️ Pegadinhas
- **Deficiência de IgA** é a mais comum e pode dar anafilaxia transfusional.
- **Linfopenia em lactente** não é normal: pensar em SCID.
- **Neisseria recorrente** = deficiência de complemento terminal.

## 🎯 Como cai na prova
Menino de 9 meses com pneumonias e otites de repetição, amígdalas ausentes e IgG, IgA e IgM muito baixas, sem linfócitos B. Diagnóstico: **agamaglobulinemia ligada ao X (Bruton)** → reposição de imunoglobulina.

## 📚 Referências
- Tangye SG et al. Human Inborn Errors of Immunity: 2022 Update on the Classification from the IUIS Expert Committee. J Clin Immunol, 2022 (atualização 2024).
- Grupo Brasileiro de Imunodeficiências (BRAGID). 10 sinais de alerta para imunodeficiência primária na criança e no adulto.
- Bonilla FA et al. Practice parameter for the diagnosis and management of primary immunodeficiency. J Allergy Clin Immunol, 2015.''',
flash=[('Grupo mais comum de erros inatos da imunidade', 'Deficiências de anticorpos'), ('Imunodeficiência primária mais comum', 'Deficiência seletiva de IgA'), ('Risco transfusional na deficiência de IgA', 'Anafilaxia'),
 ('Agamaglobulinemia de Bruton', 'Meninos, sem linfócitos B, amígdalas ausentes, após 6 meses'), ('SCID', 'Infecções oportunistas, diarreia, déficit de crescimento em lactente; emergência'), ('Triagem neonatal de SCID', 'TREC'),
 ('Vacina contraindicada na suspeita de SCID', 'BCG (e demais vivas)'), ('Doença granulomatosa crônica', 'Abscessos por germes catalase-positivos; teste DHR'), ('Queda tardia do coto umbilical', 'Defeito de adesão leucocitária'), ('Neisseria de repetição', 'Deficiência de complemento terminal (C5-C9)'),
 ('DiGeorge', '22q11: cardiopatia, hipocalcemia, timo ausente'), ('Tratamento das deficiências de anticorpos', 'Reposição de imunoglobulina'), ('Exames iniciais', 'Hemograma com linfócitos, imunoglobulinas, resposta vacinal, HIV')],
quest='''1. Menino de 10 meses com pneumonias e otites de repetição desde os 6 meses, amígdalas ausentes, imunoglobulinas muito baixas e ausência de linfócitos B. Qual é o tratamento?
*a) Reposição periódica de imunoglobulina
b) Corticoide
c) Vacinas vivas de reforço
d) Esplenectomia
e) Antifúngico isolado
> Agamaglobulinemia ligada ao X.

2. Lactente de 4 meses com candidíase oral persistente, diarreia crônica, pneumonia por Pneumocystis e linfopenia. Qual é a hipótese e o cuidado vacinal?
a) Deficiência de IgA; vacinar normalmente
*b) Imunodeficiência combinada grave; não aplicar vacinas vivas (como BCG) e encaminhar com urgência
c) Alergia alimentar; dieta de exclusão
d) Fibrose cística; teste do suor apenas
e) Refluxo; IBP
> SCID é emergência pediátrica.

3. Adulto jovem com dois episódios de meningite meningocócica. Qual defeito imunológico deve ser investigado?
a) Deficiência de IgA
b) Defeito de células T
*c) Deficiência de complemento terminal (C5-C9)
d) Doença granulomatosa crônica
e) Hiper-IgE
> Neisseria recorrente sugere deficiência do complexo de ataque à membrana.'''))

T.append(dict(
t='Avaliação nutricional e deficiências de vitaminas', m=NU, d='Triagem (NRS-2002, MAN), antropometria, critérios GLIM de desnutrição, e deficiências vitamínicas clássicas.',
cobre=[(NU, 'Avaliação nutricional'), (NU, 'Deficiências de vitaminas')],
fig=('quadro', 'Deficiências de vitaminas clássicas', [
  ('Tiamina (B1)', 'red', ['Wernicke-Korsakoff; beribéri (IC, neuropatia)', 'Etilistas, bariátrica, vômitos']),
  ('Niacina (B3) e C', 'sun', ['Pelagra: dermatite, diarreia, demência', 'Escorbuto: sangramento gengival, petéquias perifoliculares']),
  ('A e D', 'sky', ['A: cegueira noturna, xeroftalmia', 'D: raquitismo, osteomalácia']),
  ('B12, folato, K', 'lilac', ['B12: anemia megaloblástica + neurológico', 'Folato: megaloblástica, tubo neural', 'K: sangramento (TP alargado)'])], 'ASPEN/ESPEN; GLIM 2019; BRASPEN 2023'),
corpo='''## Triagem e avaliação nutricional
- **Triagem em até 48 h** da internação: **NRS-2002** (hospitalizados), **MUST**, **MAN** (idosos), **STRONGkids** (pediatria).
- **Avaliação:** história de ingestão e perda de peso, **exame físico** (perda de gordura e massa muscular, edema), **Avaliação Subjetiva Global (ASG)**.
- **Antropometria:** **IMC** (adulto: baixo peso < 18,5; idoso < 22 pela referência de Lipschitz), **perda de peso** (significativa: > 5% em 1 mês ou > 10% em 6 meses), circunferência do braço e da panturrilha, pregas cutâneas; bioimpedância, dinamometria.
- **Laboratório:** **albumina e pré-albumina são marcadores de inflamação/gravidade**, não de estado nutricional isolado (caem na fase aguda).

{FIG}

## Critérios GLIM para desnutrição
- **Fenotípico (≥ 1):** perda de peso não intencional, IMC baixo, massa muscular reduzida.
- **Etiológico (≥ 1):** redução da ingestão/absorção, **inflamação** (doença aguda ou crônica).
- **Diagnóstico:** 1 fenotípico + 1 etiológico; gravidade moderada ou grave.
- **Pediatria:** curvas da OMS — escore Z de peso/estatura, IMC/idade (marasmo × kwashiorkor).

## Necessidades (linhas gerais)
- **Energia:** 25 a 30 kcal/kg/dia (ajustar); calorimetria indireta é o padrão-ouro.
- **Proteína:** 0,8 g/kg (saudável); **1,2 a 2,0 g/kg** em doença grave/UTI, idosos, feridas.

## Deficiências vitamínicas
- **Tiamina (B1):** **etilismo**, desnutrição, **bariátrica**, hiperêmese → **Wernicke** (confusão, oftalmoparesia, ataxia), **beribéri seco** (neuropatia) e **úmido** (IC de alto débito). **Tiamina antes de glicose.**
- **Niacina (B3):** **pelagra — 3 D's: dermatite** (áreas expostas, colar de Casal), **diarreia, demência** (e morte); etilismo, síndrome carcinoide, isoniazida.
- **Piridoxina (B6):** neuropatia (isoniazida — suplementar), anemia sideroblástica.
- **B12 e folato:** anemia megaloblástica (ver resumo próprio); B12 com alterações neurológicas.
- **Vitamina C:** **escorbuto** — sangramento gengival, **petéquias perifoliculares**, pelos em saca-rolhas, má cicatrização.
- **Vitamina A:** **cegueira noturna**, xeroftalmia, **manchas de Bitot**, maior gravidade do sarampo (suplementar no sarampo).
- **Vitamina D:** **raquitismo** (criança), **osteomalácia** (adulto), hipocalcemia; fatores: pouca exposição solar, idosos, obesidade, má absorção, DRC.
- **Vitamina K:** sangramento com **TP/INR alargado** — RN (**vitamina K ao nascer**), má absorção, antibióticos, colestase.
- **Vitamina E:** neuropatia, ataxia, anemia hemolítica (má absorção de gordura).
- **Zinco:** acrodermatite (periorificial), diarreia, alopecia, má cicatrização.

## ⚠️ Pegadinhas
- **Albumina baixa ≠ desnutrição** (inflamação).
- **Tiamina antes da glicose** em etilistas.
- **Pelagra:** dermatite em áreas fotoexpostas + diarreia + demência.

## 🎯 Como cai na prova
Etilista com dermatite em áreas expostas ao sol (colar de Casal), diarreia e confusão. Diagnóstico: **pelagra (deficiência de niacina)** → niacinamida + tiamina e complexo B.

## 📚 Referências
- Cederholm T et al. GLIM criteria for the diagnosis of malnutrition. Clin Nutr, 2019.
- Kondrup J et al. ESPEN guidelines for nutrition screening 2002. Clin Nutr, 2003.
- Sociedade Brasileira de Nutrição Parenteral e Enteral (BRASPEN). Diretrizes BRASPEN de Terapia Nutricional, 2023 (conferir).''',
flash=[('Triagem nutricional hospitalar', 'NRS-2002 (em até 48 h)'), ('Triagem nutricional no idoso', 'MAN'), ('Perda de peso significativa', '> 5% em 1 mês ou > 10% em 6 meses'),
 ('Critérios de desnutrição', 'GLIM: 1 fenotípico + 1 etiológico'), ('Albumina baixa indica', 'Inflamação/gravidade (não só nutrição)'), ('Proteína no doente grave', '1,2 a 2,0 g/kg/dia'),
 ('Deficiência de tiamina', 'Wernicke e beribéri'), ('Pelagra', 'Niacina: dermatite, diarreia, demência'), ('Escorbuto', 'Vitamina C: sangramento gengival, petéquias perifoliculares'), ('Cegueira noturna', 'Vitamina A'),
 ('Raquitismo/osteomalácia', 'Vitamina D'), ('TP alargado por deficiência vitamínica', 'Vitamina K'), ('Isoniazida e vitamina', 'Piridoxina (B6)')],
quest='''1. Etilista crônico com lesões hiperpigmentadas descamativas em áreas expostas ao sol, diarreia e confusão mental. Qual deficiência é mais provável?
a) Vitamina C
*b) Niacina (pelagra)
c) Vitamina A
d) Vitamina K
e) Vitamina D
> Os 3 D's: dermatite, diarreia, demência.

2. Idoso institucionalizado com sangramento gengival, petéquias perifoliculares e má cicatrização. Qual é a deficiência?
*a) Vitamina C
b) Vitamina B12
c) Tiamina
d) Vitamina E
e) Zinco
> Escorbuto.

3. Sobre a albumina sérica na avaliação nutricional de paciente internado com sepse, é correto afirmar:
a) É o melhor marcador isolado de desnutrição
*b) Reflete principalmente inflamação e gravidade, não apenas o estado nutricional
c) Sobe rapidamente com a dieta
d) Dispensa avaliação clínica
e) Não tem relação com prognóstico
> É proteína de fase aguda negativa.'''))

T.append(dict(
t='Terapia nutricional enteral e parenteral e síndrome de realimentação', m=NU, d='Indicações, vias e complicações da nutrição enteral e parenteral; prevenção e manejo da síndrome de realimentação.',
cobre=[(NU, 'Terapia nutricional enteral e parenteral'), (NU, 'Síndrome de realimentação')],
fig=('fluxo', 'Escolha da via de nutrição', [
  ('Ingestão oral insuficiente (< 60% das necessidades) por > 5 a 7 dias?', 'sky'),
  ('TGI funcionante? → ENTERAL (preferida): sonda nasogástrica/nasoentérica; gastrostomia se > 4 a 6 semanas', 'mint'),
  ('TGI não funcionante ou enteral insuficiente → PARENTERAL (central; periférica por curto prazo)', 'sun'),
  ('Risco de realimentação? → iniciar devagar (10 a 20 kcal/kg), TIAMINA, repor P, K, Mg', 'red')], 'ESPEN 2019/2023 (UTI); ASPEN/SCCM 2016/2022; NICE CG32; BRASPEN'),
corpo='''## Princípios
- **"Se o intestino funciona, use-o":** a **nutrição enteral** é preferível (mais fisiológica, mantém a barreira intestinal, menos infecções e mais barata).
- **Indicação:** risco nutricional com ingestão insuficiente; na **UTI**, iniciar **enteral precoce (24 a 48 h)** após estabilização hemodinâmica.

{FIG}

## Nutrição enteral
- **Vias:** **sonda nasogástrica/nasoenteral** (curto prazo, < 4 a 6 semanas); **gastrostomia** (endoscópica — PEG) ou jejunostomia (longo prazo).
- **Pós-pilórica:** risco alto de aspiração, gastroparesia, pancreatite grave.
- **Confirmar posição** da sonda por **radiografia** antes de iniciar.
- **Complicações:**
  - **aspiração/pneumonia** → cabeceira 30 a 45°;
  - **diarreia** (medicamentos — antibióticos, sorbitol; C. difficile; osmolaridade) — não suspender a dieta sem investigar;
  - obstrução/deslocamento da sonda;
  - distúrbios metabólicos e realimentação.
- **Volume residual gástrico** isolado não deve interromper a dieta rotineiramente (limites altos, ex.: > 500 mL).
- **Demência avançada:** gastrostomia **não** melhora sobrevida nem previne aspiração → preferir alimentação de conforto.

## Nutrição parenteral (NP)
- **Indicações:** TGI não funcionante (obstrução, íleo prolongado, **síndrome do intestino curto**, fístula de alto débito, isquemia) ou enteral insuficiente após 5 a 7 dias (UTI: após ~1 semana em bem nutridos; mais precoce se desnutrição grave).
- **Via central** (osmolaridade alta; PICC/CVC); periférica só soluções de baixa osmolaridade por poucos dias.
- **Complicações:**
  - **infecção de cateter** (Candida, estafilococos);
  - **hiperglicemia**, hipertrigliceridemia, distúrbios eletrolíticos;
  - **disfunção hepática** (esteatose, colestase — doença hepática associada à falência intestinal);
  - **síndrome de realimentação**;
  - trombose.

## Síndrome de realimentação
- **Fisiopatologia:** após jejum, a reintrodução de carboidrato eleva a **insulina** → entrada de **fósforo**, **potássio** e **magnésio** nas células + consumo de **tiamina** → **hipofosfatemia** (marcador principal), hipocalemia, hipomagnesemia, retenção de sódio e água.
- **Manifestações:** fraqueza, **insuficiência respiratória** (diafragma), **arritmias**, **insuficiência cardíaca**, confusão, convulsões, rabdomiólise, hemólise, **Wernicke**; maior risco nos primeiros 2 a 5 dias.
- **Grupos de risco (NICE):** IMC < 16, perda > 15% em 3 a 6 meses, pouca/nenhuma ingestão > 10 dias, eletrólitos baixos antes; **anorexia nervosa**, **etilismo**, câncer, idosos, pós-bariátrica, jejum prolongado.
- **Prevenção:**
  - **começar devagar** (~10 a 20 kcal/kg/dia; 5 a 10 nos de risco extremo) e progredir em 4 a 7 dias;
  - **tiamina** antes e nos primeiros dias (com complexo B);
  - **repor e monitorar** P, K, Mg (diariamente na 1ª semana), glicemia, volume e sódio;
  - monitorização cardíaca nos graves.
- **Se ocorrer:** reduzir aporte, repor eletrólitos IV, suporte.

## ⚠️ Pegadinhas
- **Enteral é preferida** sempre que o intestino funciona.
- **Fósforo** é o eletrólito-chave da realimentação.
- **Radiografia confirma a sonda** antes de infundir.

## 🎯 Como cai na prova
Paciente etilista desnutrido (IMC 15) inicia nutrição enteral plena e, no 3º dia, apresenta fraqueza, dispneia e arritmia; fósforo 0,9 mg/dL. Diagnóstico: **síndrome de realimentação** → reduzir aporte, repor fósforo, K, Mg e tiamina.

## 📚 Referências
- Singer P et al. ESPEN practical and partially revised guideline: Clinical nutrition in the intensive care unit. Clin Nutr, 2023.
- da Silva JSV et al. ASPEN Consensus Recommendations for Refeeding Syndrome. Nutr Clin Pract, 2020.
- National Institute for Health and Care Excellence. Nutrition support for adults (CG32), atualizado 2017.''',
flash=[('Via de nutrição preferida', 'Enteral (se o TGI funciona)'), ('Nutrição enteral na UTI', 'Precoce, em 24 a 48 h após estabilização'), ('Via enteral de longo prazo', 'Gastrostomia (> 4 a 6 semanas)'),
 ('Confirmar posição da sonda', 'Radiografia'), ('Prevenção de aspiração', 'Cabeceira 30 a 45°'), ('Indicações de parenteral', 'TGI não funcionante (obstrução, intestino curto, fístula alta, íleo)'),
 ('Complicação infecciosa da NP', 'Infecção de cateter (Candida, estafilococos)'), ('Eletrólito-chave da realimentação', 'Fósforo'), ('Vitamina na prevenção da realimentação', 'Tiamina'), ('Aporte inicial no risco de realimentação', '~10 a 20 kcal/kg/dia'),
 ('Gastrostomia na demência avançada', 'Não melhora sobrevida nem evita aspiração'), ('Período de maior risco de realimentação', 'Primeiros 2 a 5 dias')],
quest='''1. Paciente com AVC e disfagia grave, TGI funcionante, com previsão de dieta por via alternativa por 2 semanas. Qual é a via de escolha?
*a) Nutrição enteral por sonda nasoenteral
b) Nutrição parenteral central
c) Gastrostomia cirúrgica imediata
d) Dieta oral líquida
e) Soro glicosado isolado
> Intestino funcionante: enteral; curto prazo: sonda.

2. Paciente com síndrome do intestino curto após ressecção extensa, sem absorção adequada. Qual terapia nutricional é indicada?
a) Apenas enteral
*b) Nutrição parenteral
c) Suplemento oral
d) Jejum prolongado
e) Soro fisiológico
> TGI não funcionante para absorção plena.

3. Mulher com anorexia nervosa grave inicia dieta e, no 2º dia, tem fraqueza, confusão e fósforo de 1,0 mg/dL. Qual é a conduta?
a) Aumentar as calorias
*b) Reduzir o aporte calórico, repor fósforo, potássio, magnésio e tiamina e monitorar
c) Suspender toda nutrição por 1 semana
d) Insulina em bomba
e) Diurético
> Síndrome de realimentação.'''))

T.append(dict(
t='Cuidados paliativos: princípios e comunicação de más notícias', m=CP, d='Definição, indicação precoce, escalas de funcionalidade (PPS, KPS), protocolo SPIKES e diretivas antecipadas.',
cobre=[(CP, 'Princípios e comunicação de más notícias (SPIKES)')],
fig=('quadro', 'Protocolo SPIKES', [
  ('S — Setting', 'sky', ['Ambiente privado, sentado, sem interrupções', 'Acompanhante se o paciente desejar']),
  ('P — Perception / I — Invitation', 'mint', ['O que o paciente já sabe?', 'Quanto quer saber?']),
  ('K — Knowledge', 'sun', ['Aviso prévio ("infelizmente...")', 'Linguagem simples, em partes, sem jargão']),
  ('E — Emotions / S — Strategy', 'lilac', ['Acolher a emoção (silêncio, validar)', 'Resumir e planejar próximos passos'])], 'Baile WF et al. The Oncologist 2000; OMS 2020; ANCP; Res. CFM 1.805/2006 e 1.995/2012'),
corpo='''## Conceito (OMS)
- **Abordagem que melhora a qualidade de vida** de pacientes e familiares diante de **doença que ameaça a vida**, pela **prevenção e alívio do sofrimento** físico, psicossocial e espiritual.
- **Não é só para fim de vida:** deve começar **precocemente**, junto com tratamentos modificadores da doença (estudo de Temel 2010: paliativo precoce no câncer de pulmão melhorou qualidade de vida e humor).
- **Indicações:** câncer avançado, IC, DPOC, DRC, demência, doenças neurológicas progressivas (ELA), cirrose, fragilidade.
- **Pergunta-surpresa:** "Você se surpreenderia se este paciente morresse nos próximos 12 meses?" — se não, considerar paliativos.

{FIG}

## Princípios
- **Controle de sintomas**, comunicação honesta, **autonomia**, cuidado à família (inclusive no luto), **equipe multiprofissional**.
- **Não acelera nem adia a morte** (não é eutanásia).
- **Ortotanásia** (não prolongar artificialmente o processo de morrer) é ética e legal no Brasil — **Res. CFM 1.805/2006**; **eutanásia e suicídio assistido são proibidos**.
- **Diretivas antecipadas de vontade** (**Res. CFM 1.995/2012**): registradas em prontuário; prevalecem sobre desejos de familiares.

## Escalas de funcionalidade e prognóstico
- **PPS (Palliative Performance Scale)** 0 a 100%; **KPS** (Karnofsky); **ECOG**.
- **PPS ≤ 30 a 40%** e declínio funcional sugerem prognóstico curto.
- **Escalas de sintomas:** ESAS (Edmonton).

## Comunicação de más notícias — SPIKES
1. **S**etting: preparar o ambiente.
2. **P**erception: avaliar o que o paciente sabe ("o que entendeu até agora?").
3. **I**nvitation: quanto deseja saber.
4. **K**nowledge: dar a informação com **aviso prévio**, linguagem simples, pausas.
5. **E**motions: **acolher** a reação com empatia (silêncio, validação).
6. **S**trategy and Summary: resumir e combinar o plano (cuidado não será abandonado).
- **Evitar:** "não há mais nada a fazer" (sempre há cuidado), falsas esperanças, jargão, comunicar em corredor.
- **Conspiração do silêncio:** família pede para não contar → explorar os medos; o direito à informação é do paciente (que pode escolher não saber).

## Planejamento de cuidados
- **Conversas sobre valores e objetivos** ("o que é mais importante para você?"), preferências de local de morte, **decisões sobre reanimação** (ordem de não reanimar), suporte avançado, nutrição e hidratação artificiais.
- **Tratamentos fúteis** (que não atingem objetivos) podem ser não iniciados ou retirados, com decisão compartilhada.

## ⚠️ Pegadinhas
- **Paliativo não é sinônimo de terminalidade.**
- **Ortotanásia é permitida; eutanásia não.**
- **SPIKES começa perguntando**, não informando.

## 🎯 Como cai na prova
Médico vai comunicar diagnóstico de câncer metastático. Primeiro passo após preparar o ambiente: **perguntar o que o paciente já sabe** sobre sua doença (Perception).

## 📚 Referências
- Baile WF et al. SPIKES — A six-step protocol for delivering bad news. Oncologist, 2000.
- Temel JS et al. Early Palliative Care for Patients with Metastatic Non-Small-Cell Lung Cancer. N Engl J Med, 2010.
- Conselho Federal de Medicina. Resolução 1.805/2006 (ortotanásia) e Resolução 1.995/2012 (diretivas antecipadas de vontade); Academia Nacional de Cuidados Paliativos. Manual de Cuidados Paliativos, 2ª ed., 2012.''',
flash=[('Quando iniciar cuidados paliativos', 'Precocemente, junto ao tratamento da doença'), ('Pergunta-surpresa', 'Você se surpreenderia se morresse em 12 meses?'), ('Estudo do paliativo precoce', 'Temel 2010 (câncer de pulmão)'),
 ('Ortotanásia no Brasil', 'Permitida (Res. CFM 1.805/2006)'), ('Eutanásia no Brasil', 'Proibida'), ('Diretivas antecipadas de vontade', 'Res. CFM 1.995/2012'),
 ('SPIKES', 'Setting, Perception, Invitation, Knowledge, Emotions, Strategy'), ('Primeiro passo após preparar o ambiente', 'Perguntar o que o paciente já sabe'), ('Escala de funcionalidade paliativa', 'PPS (Palliative Performance Scale)'), ('Escala de sintomas', 'ESAS (Edmonton)'),
 ('Frase a evitar', '"Não há mais nada a fazer"'), ('Conspiração do silêncio', 'Família pede para ocultar; direito à informação é do paciente')],
quest='''1. Ao comunicar um diagnóstico grave segundo o protocolo SPIKES, após preparar o ambiente, qual é o próximo passo?
*a) Perguntar o que o paciente já sabe sobre sua condição
b) Informar imediatamente o prognóstico em meses
c) Comunicar primeiro à família sem o paciente
d) Entregar o laudo por escrito
e) Oferecer tratamento experimental
> Perception: avaliar a percepção do paciente.

2. Paciente com DPOC muito grave, com múltiplas internações, pergunta se cuidados paliativos significam que vai morrer logo. Qual é a resposta adequada?
a) Sim, paliativo é apenas para os últimos dias
*b) Não; cuidados paliativos visam qualidade de vida e podem ocorrer junto ao tratamento da doença
c) Paliativo significa suspender todos os tratamentos
d) Só se aplica ao câncer
e) Paliativo é sinônimo de eutanásia
> A indicação é pela necessidade, não pela proximidade da morte.

3. Sobre a ortotanásia no Brasil, é correto afirmar:
a) É proibida pelo CFM
*b) É permitida: o médico pode limitar tratamentos que prolonguem a vida do paciente em fase terminal, garantindo cuidados paliativos, respeitando a vontade do paciente
c) Equivale à eutanásia
d) Exige autorização judicial em todos os casos
e) Permite a administração de droga letal
> Res. CFM 1.805/2006.'''))

T.append(dict(
t='Controle da dor em cuidados paliativos', m=CP, d='Avaliação da dor, escada analgésica da OMS, opioides (equivalência, rotação, efeitos adversos) e adjuvantes.',
cobre=[(CP, 'Controle da dor (escada analgésica)')],
fig=('fluxo', 'Escada analgésica da OMS', [
  ('Degrau 1 (dor leve): analgésico não opioide (dipirona, paracetamol, AINE) ± adjuvante', 'mint'),
  ('Degrau 2 (dor moderada): opioide fraco (codeína, tramadol) ou morfina em dose baixa + degrau 1', 'sun'),
  ('Degrau 3 (dor intensa): opioide forte (morfina, oxicodona, metadona, fentanil) + degrau 1', 'red'),
  ('Sempre: horário fixo + resgate (~10 a 15% da dose diária) · laxante profilático · adjuvantes', 'sky')], 'OMS 2018/2019 (dor oncológica); ESMO 2018; NCCN Adult Cancer Pain'),
corpo='''## Avaliação
- **Dor total** (física, emocional, social, espiritual).
- **Intensidade:** escala numérica (0 a 10), visual analógica, de faces; **PAINAD** em demência.
- **Tipo:**
  - **nociceptiva somática** (localizada, óssea);
  - **visceral** (mal localizada, cólica);
  - **neuropática** (queimação, choque, alodinia — exige **adjuvantes**).
- **Dor irruptiva (breakthrough):** exacerbações transitórias sobre dor controlada.

{FIG}

## Princípios da OMS
- **Pela boca** (via oral sempre que possível), **pelo relógio** (horário fixo), **pela escada**, **individualizado**, **com atenção aos detalhes**.
- Na dor moderada/intensa oncológica, pode-se iniciar diretamente com **opioide forte em dose baixa**.

## Opioides
- **Morfina** (padrão): oral de liberação imediata a cada 4 h; doses de resgate ~10 a 15% da dose total diária; ajustar pela soma dos resgates.
- **Equivalências aproximadas (conferir tabelas):** morfina oral : **morfina parenteral = 3 : 1**; **oxicodona oral** ~1,5 a 2× mais potente que morfina oral; **fentanil transdérmico 25 µg/h ≈ 60 a 90 mg/dia de morfina oral**; metadona com conversão não linear (especialista).
- **Insuficiência renal:** **evitar morfina e codeína** (metabólitos acumulam — neurotoxicidade); preferir **metadona, fentanil**, oxicodona/hidromorfona com ajuste.
- **Rotação de opioides:** efeito adverso intolerável ou dor refratária → trocar, **reduzindo 25 a 50%** da dose equianalgésica (tolerância cruzada incompleta).
- **Fentanil transdérmico:** só em dor **estável**, não em pacientes virgens de opioide; efeito demora 12 a 24 h.

## Efeitos adversos
- **Constipação** (não há tolerância) → **laxante profilático sempre** (estimulante ± osmótico; metilnaltrexona/naloxegol se refratária).
- **Náuseas** (transitórias) → antiemético (metoclopramida, haloperidol).
- **Sonolência** e **neurotoxicidade** (mioclonias, delirium, hiperalgesia) → reduzir/rodar, hidratar.
- **Depressão respiratória:** rara com titulação adequada; precedida por sedação. **Naloxona diluída** em doses pequenas (evitar reverter toda a analgesia).
- **Medo de dependência** não deve impedir o tratamento adequado na dor oncológica.

## Adjuvantes
- **Dor neuropática:** **gabapentina/pregabalina**, **amitriptilina/nortriptilina**, **duloxetina**.
- **Dor óssea metastática:** AINE, **corticoide**, **radioterapia** (dose única eficaz), bisfosfonato/denosumabe.
- **Compressão nervosa/edema, hipertensão intracraniana, obstrução:** **dexametasona**.
- **Cólica:** escopolamina (hioscina).
- **Procedimentos:** bloqueios (plexo celíaco no câncer de pâncreas), analgesia neuroaxial.

## ⚠️ Pegadinhas
- **Laxante junto com opioide**, sempre.
- **Morfina na DRC:** evitar.
- **Tramadol + ISRS:** risco serotoninérgico e de convulsões; teto de dose.

## 🎯 Como cai na prova
Paciente com câncer metastático em morfina oral 60 mg/dia, usando 4 resgates de 10 mg por dia com boa resposta. Conduta: **ajustar a dose fixa para ~100 mg/dia** (soma da fixa + resgates), resgate de ~15 mg, **laxante** mantido.

## 📚 Referências
- World Health Organization. WHO guidelines for the pharmacological and radiotherapeutic management of cancer pain in adults and adolescents, 2018.
- Fallon M et al. Management of cancer pain in adult patients: ESMO Clinical Practice Guidelines. Ann Oncol, 2018.
- Academia Nacional de Cuidados Paliativos. Manual de Cuidados Paliativos, 2ª ed., 2012.''',
flash=[('Degrau 1 da escada', 'Não opioide (dipirona, paracetamol, AINE)'), ('Degrau 2', 'Opioide fraco (codeína, tramadol) ou morfina em dose baixa'), ('Degrau 3', 'Opioide forte (morfina, oxicodona, metadona, fentanil)'),
 ('Princípio do horário', 'Pelo relógio (dose fixa) + resgate'), ('Dose de resgate', '~10 a 15% da dose diária'), ('Efeito adverso sem tolerância', 'Constipação (laxante sempre)'),
 ('Morfina oral : parenteral', '3 : 1'), ('Opioides seguros na DRC', 'Metadona e fentanil'), ('Rotação de opioide', 'Reduzir 25 a 50% da dose equianalgésica'), ('Fentanil transdérmico', 'Só em dor estável e paciente não virgem de opioide'),
 ('Adjuvantes na dor neuropática', 'Gabapentinoides, tricíclicos, duloxetina'), ('Dor óssea metastática localizada', 'Radioterapia (dose única eficaz)'), ('Neurotoxicidade por opioide', 'Mioclonias, delirium, hiperalgesia')],
quest='''1. Paciente com câncer avançado inicia morfina oral em horário fixo. Qual medida deve ser prescrita junto?
*a) Laxante profilático
b) Naloxona em horário fixo
c) Benzodiazepínico
d) Antibiótico
e) Suspender a dipirona
> A constipação por opioide não desenvolve tolerância.

2. Paciente com câncer e TFG de 15 mL/min tem dor intensa. Qual opioide é mais adequado?
a) Morfina
b) Codeína
*c) Metadona ou fentanil
d) Meperidina
e) Tramadol em dose máxima
> Metabólitos da morfina e codeína acumulam na DRC.

3. Paciente com câncer de mama e dor em queimação com choques no braço por infiltração do plexo braquial, apesar de morfina. Qual adjuvante é indicado?
a) Dipirona isolada
*b) Gabapentina/pregabalina ou antidepressivo tricíclico
c) Antibiótico
d) Diurético
e) Paracetamol em dose dobrada
> Dor neuropática exige adjuvantes.'''))

T.append(dict(
t='Controle de sintomas e últimos dias de vida', m=CP, d='Dispneia, náuseas, constipação, delirium e hipersecreção; reconhecimento da fase final, prescrição antecipada e sedação paliativa.',
cobre=[(CP, 'Controle de sintomas'), (CP, 'Últimos dias de vida')],
fig=('quadro', 'Sintomas comuns e manejo', [
  ('Dispneia', 'sky', ['Tratar causa reversível', 'Opioide em dose baixa (morfina)', 'Ventilador no rosto; O₂ só se hipoxemia']),
  ('Náuseas/vômitos', 'sun', ['Por causa: metoclopramida (gástrica), haloperidol (química)', 'Dexametasona (HIC/obstrução)', 'Ondansetrona (quimioterapia)']),
  ('Últimos dias', 'lilac', ['Suspender o que não traz conforto', 'Prescrição antecipada (SC)', 'Hipersecreção: escopolamina', 'Sedação paliativa para sintoma refratário'])], 'NICE NG31 (cuidados nos últimos dias); ANCP; EAPC 2009 (sedação paliativa); Res. CFM 1.805/2006'),
corpo='''## Dispneia
- **Tratar causas reversíveis:** derrame pleural (toracocentese/cateter), anemia, broncoespasmo, infecção, congestão.
- **Opioides em dose baixa** (morfina oral 2,5 a 5 mg ou SC) são os **mais eficazes** para a sensação de dispneia.
- **Medidas não farmacológicas:** **ventilador direcionado ao rosto**, posicionamento, ambiente calmo.
- **Oxigênio:** benefício principalmente se **hipoxemia**.
- **Ansiedade associada:** benzodiazepínico (midazolam, lorazepam) como adjuvante.

{FIG}

## Náuseas e vômitos
- **Tratar pela causa:**
  - **estase gástrica** → **metoclopramida** (procinético; evitar na obstrução completa);
  - **químicas** (opioides, uremia, hipercalcemia) → **haloperidol**;
  - **hipertensão intracraniana** → **dexametasona**;
  - **obstrução intestinal maligna** → **octreotida**, **escopolamina (hioscina)**, dexametasona, haloperidol, descompressão;
  - quimioterapia → ondansetrona; vestibular → anti-histamínico.

## Outros sintomas
- **Constipação:** laxantes estimulantes + osmóticos; induzida por opioide refratária → metilnaltrexona.
- **Anorexia/caquexia:** foco no conforto; corticoide (curto prazo) ou acetato de megestrol; **hidratação e nutrição artificiais** geralmente **não** trazem benefício na fase final.
- **Delirium:** causas reversíveis (drogas, retenção, fecaloma, hipercalcemia); **haloperidol**; na agitação terminal, midazolam.
- **Fadiga, insônia, depressão e ansiedade:** abordagem combinada.
- **Via subcutânea (hipodermóclise):** alternativa simples e confortável para medicamentos e hidratação.

## Últimos dias de vida
- **Sinais de fase final:** **PPS ≤ 20 a 30%**, acamado, sonolência crescente, **ingestão mínima**, dificuldade de deglutir, alterações respiratórias (**Cheyne-Stokes**, apneias), **ruído de secreção ("sororoca")**, extremidades frias e **livedo**, oligúria.
- **Condutas:**
  - **suspender** exames e medicamentos sem benefício de conforto (ex.: estatina, anti-hipertensivo, glicemias frequentes);
  - **prescrição antecipada** para dor, dispneia, náusea, agitação e secreção (via SC);
  - **hipersecreção respiratória:** reposicionamento; **escopolamina (butilbrometo)** — reduzir aspiração traqueal;
  - cuidados com boca (hidratação labial), pele, olhos; posicionamento;
  - **comunicação com a família** (o que esperar, que o paciente não está "morrendo de fome/sede"), suporte espiritual, **luto**;
  - **ordem de não reanimação** registrada.
- **Sedação paliativa:** redução **proporcional** da consciência para aliviar **sintoma refratário** (delirium agitado, dispneia, dor) nas últimas horas/dias, com **consentimento** (paciente/família) e registro; **midazolam** é a droga de escolha. **Não é eutanásia** (intenção e proporcionalidade).

## ⚠️ Pegadinhas
- **Opioide é o tratamento da dispneia** refratária em paliativos.
- **Hidratação artificial** no fim de vida pode piorar edema e secreções.
- **Sedação paliativa ≠ eutanásia.**

## 🎯 Como cai na prova
Paciente em fase final com respiração ruidosa por secreção em vias aéreas, sem consciência. Conduta: **reposicionar e escopolamina SC**, orientar a família; evitar aspiração traqueal repetida.

## 📚 Referências
- National Institute for Health and Care Excellence. Care of dying adults in the last days of life (NG31), 2015.
- Cherny NI, Radbruch L. European Association for Palliative Care (EAPC) recommended framework for the use of sedation in palliative care. Palliat Med, 2009.
- Academia Nacional de Cuidados Paliativos. Manual de Cuidados Paliativos, 2ª ed., 2012.''',
flash=[('Droga mais eficaz para dispneia refratária em paliativos', 'Opioide em dose baixa (morfina)'), ('Medida não farmacológica na dispneia', 'Ventilador direcionado ao rosto'), ('Oxigênio na dispneia paliativa', 'Benefício principalmente se hipoxemia'),
 ('Náusea por estase gástrica', 'Metoclopramida'), ('Náusea por causa química (opioide, uremia)', 'Haloperidol'), ('Obstrução intestinal maligna', 'Octreotida, escopolamina, dexametasona'),
 ('Sinais de fase final', 'Acamado, sonolento, ingestão mínima, Cheyne-Stokes, livedo'), ('Secreção terminal ("sororoca")', 'Reposicionar + escopolamina'), ('Via prática no fim de vida', 'Subcutânea (hipodermóclise)'), ('Droga de escolha na sedação paliativa', 'Midazolam'),
 ('Sedação paliativa × eutanásia', 'Intenção de aliviar sintoma refratário, proporcional'), ('Hidratação artificial na fase final', 'Geralmente sem benefício; pode piorar secreções')],
quest='''1. Paciente com câncer de pulmão avançado e dispneia em repouso, SatO₂ 95%, sem derrame ou broncoespasmo. Qual é a medida farmacológica mais eficaz?
*a) Morfina em dose baixa
b) Oxigênio em alto fluxo
c) Antibiótico
d) Furosemida
e) Corticoide inalatório
> Opioides reduzem a sensação de dispneia.

2. Paciente em fase final de vida, inconsciente, com respiração ruidosa por secreções. Qual é a conduta?
a) Aspiração traqueal a cada hora
*b) Reposicionamento, butilbrometo de escopolamina e orientação à família
c) Intubação
d) Antibiótico IV
e) Hidratação venosa vigorosa
> Hipersecreção terminal.

3. Sobre a sedação paliativa, é correto afirmar:
a) É sinônimo de eutanásia
*b) É a redução proporcional da consciência para aliviar sintoma refratário, com consentimento e registro
c) Deve ser usada para qualquer desconforto leve
d) Utiliza preferencialmente haloperidol em dose letal
e) É proibida pelo CFM
> Intenção e proporcionalidade a diferenciam da eutanásia.'''))

T.append(dict(
t='Padrões de herança e aconselhamento genético', m=GM, d='Herança autossômica dominante e recessiva, ligada ao X, mitocondrial, multifatorial; heredograma, conceitos e aconselhamento.',
cobre=[(GM, 'Padrões de herança'), (GM, 'Aconselhamento genético')],
fig=('quadro', 'Padrões de herança mendeliana', [
  ('Autossômica dominante', 'red', ['Afeta ambos os sexos; várias gerações (vertical)', 'Risco de 50% por filho', 'Ex.: Huntington, Marfan, NF1, HF, polipose (APC)']),
  ('Autossômica recessiva', 'sky', ['Pais portadores; "pula" gerações (horizontal)', 'Risco de 25% por filho; consanguinidade', 'Ex.: fibrose cística, falciforme, fenilcetonúria']),
  ('Ligada ao X recessiva', 'sun', ['Homens afetados; mães portadoras', 'Sem transmissão pai → filho', 'Ex.: hemofilias, Duchenne, G6PD']),
  ('Mitocondrial', 'lilac', ['Transmissão só pela mãe', 'Heteroplasmia', 'Ex.: MELAS, neuropatia óptica de Leber'])], 'Thompson & Thompson Genetics in Medicine 9ª ed.; ACMG; SBGM'),
corpo='''## Conceitos
- **Penetrância:** proporção de portadores do genótipo que manifestam o fenótipo (incompleta → "pula" geração em dominantes).
- **Expressividade variável:** gravidade diferente entre afetados (ex.: NF1).
- **Antecipação:** doença mais precoce/grave nas gerações seguintes — **expansão de trinucleotídeos** (Huntington — via paterna; distrofia miotônica, X frágil — via materna).
- **Mosaicismo**, **imprinting genômico** (Prader-Willi — deleção paterna 15q11-13; Angelman — materna), **dissomia uniparental**.
- **Heterogeneidade genética:** mesmo fenótipo por genes diferentes.

{FIG}

## Destaques por padrão
- **Autossômica dominante:** 50% de risco a cada gestação se um genitor afetado; **mutações novas** (de novo) — acondroplasia (idade paterna).
- **Autossômica recessiva:** pais portadores → **25% afetado, 50% portador, 25% normal**; **consanguinidade** aumenta o risco; irmão não afetado de afetado tem **2/3 de chance** de ser portador.
- **Ligada ao X recessiva:** filho de mãe portadora tem 50% de ser afetado; filha, 50% de ser portadora; **pai afetado → todas as filhas portadoras, nenhum filho afetado**.
- **Ligada ao X dominante:** raríssima (raquitismo hipofosfatêmico, síndrome de Rett — letal em homens).
- **Multifatorial:** doenças comuns (DM2, HAS, fendas labiopalatinas, defeitos do tubo neural, estenose pilórica) — risco de recorrência empírico baixo (2 a 5%), maior com mais afetados e formas graves.
- **Cromossômicas:** aneuploidias (Down, Edwards, Patau, Turner, Klinefelter), deleções (22q11, cri-du-chat), translocações.

## Heredograma
- **Quadrado** = homem; **círculo** = mulher; **preenchido** = afetado; ponto central = portador; linha dupla = consanguinidade; seta = probando.
- Construir ao menos **3 gerações**.

## Aconselhamento genético
- **Processo de comunicação** sobre diagnóstico, padrão de herança, **riscos de recorrência**, opções reprodutivas e de manejo, **de forma não diretiva**, respeitando autonomia.
- **Etapas:** história e heredograma, confirmação diagnóstica (exames genéticos), cálculo de risco, comunicação, suporte psicológico e seguimento.
- **Indicações:** doença genética na família, **consanguinidade**, perdas gestacionais recorrentes, idade materna avançada, exposição teratogênica, achados pré-natais, **câncer hereditário** (BRCA1/2, Lynch), atraso do desenvolvimento/malformações.
- **Testes:** cariótipo, **microarray (CMA)** — 1ª linha em deficiência intelectual/autismo/malformações múltiplas, painéis, **exoma/genoma**; variantes de significado incerto (VUS) não devem guiar conduta.
- **Aspectos éticos:** consentimento, confidencialidade, testes preditivos em menores (em geral adiar se não houver benefício na infância), direito de não saber.

## ⚠️ Pegadinhas
- **Pai afetado por doença ligada ao X** não transmite aos filhos homens.
- **Consanguinidade** → pensar em autossômica recessiva.
- **Mitocondrial:** só a mãe transmite.

## 🎯 Como cai na prova
Casal saudável tem filho com fibrose cística. Risco de recorrência em nova gestação: **25%** (ambos portadores, herança autossômica recessiva).

## 📚 Referências
- Nussbaum RL, McInnes RR, Willard HF. Thompson & Thompson Genetics and Genomics in Medicine. 9ª ed. Elsevier, 2023.
- Resta R et al. A new definition of Genetic Counseling: National Society of Genetic Counselors' Task Force report. J Genet Couns, 2006.
- Miller DT et al. Consensus statement: chromosomal microarray is a first-tier clinical diagnostic test for individuals with developmental disabilities or congenital anomalies. Am J Hum Genet, 2010.''',
flash=[('Risco de filho afetado na autossômica dominante', '50%'), ('Risco na autossômica recessiva com pais portadores', '25%'), ('Irmão não afetado de afetado (AR): chance de portador', '2/3'),
 ('Pai afetado por doença ligada ao X recessiva', 'Filhas portadoras; filhos não afetados'), ('Herança mitocondrial', 'Só pela mãe'), ('Antecipação', 'Expansão de trinucleotídeos (Huntington, distrofia miotônica, X frágil)'),
 ('Prader-Willi × Angelman', 'Deleção 15q11-13 paterna × materna (imprinting)'), ('Consanguinidade aumenta risco de', 'Doenças autossômicas recessivas'), ('Exemplos de AD', 'Huntington, Marfan, NF1, hipercolesterolemia familiar'), ('Exemplos ligados ao X', 'Hemofilias, Duchenne, G6PD'),
 ('Aconselhamento genético', 'Não diretivo, respeitando autonomia'), ('1ª linha em deficiência intelectual/malformações', 'Microarray cromossômico'), ('Herança multifatorial', 'Fendas, defeitos do tubo neural, estenose pilórica')],
quest='''1. Casal saudável tem um filho com fibrose cística. Qual é o risco de um próximo filho ser afetado?
a) 0%
*b) 25%
c) 50%
d) 75%
e) 100%
> Ambos os pais são portadores (autossômica recessiva).

2. Homem com hemofilia A e mulher não portadora têm filhos. Qual é o risco para a prole?
a) Todos os filhos homens afetados
*b) Todas as filhas portadoras e nenhum filho afetado
c) 50% dos filhos afetados
d) 25% de afetados em ambos os sexos
e) Nenhum risco para qualquer filho
> O pai transmite o X às filhas e o Y aos filhos.

3. Doença transmitida apenas pela mãe a filhos de ambos os sexos, com gravidade variável, sugere herança:
a) Autossômica dominante
b) Ligada ao X recessiva
*c) Mitocondrial
d) Autossômica recessiva
e) Ligada ao Y
> DNA mitocondrial é herdado do óvulo.'''))

T.append(dict(
t='Síndrome de Down', m=GM, d='Trissomia 21: mecanismos, fenótipo, rastreio pré-natal, comorbidades e cuidados de saúde ao longo da vida.',
cobre=[(GM, 'Síndrome de Down')],
fig=('quadro', 'Síndrome de Down: comorbidades a rastrear', [
  ('Ao nascer', 'pink', ['Ecocardiograma (DSAV ~40 a 50% das cardiopatias)', 'Teste da orelhinha e do olhinho', 'Hemograma (reação leucemoide)', 'TSH (teste do pezinho)']),
  ('Ao longo da infância', 'sky', ['TSH anual (hipotireoidismo)', 'Audição e visão periódicas', 'Doença celíaca', 'Apneia do sono']),
  ('Outros', 'sun', ['Instabilidade atlantoaxial (sintomas)', 'Leucemias (LMA megacarioblástica, LLA)', 'Atresia duodenal, Hirschsprung', 'Alzheimer precoce no adulto'])], 'Ministério da Saúde. Diretrizes de Atenção à Pessoa com Síndrome de Down, 2013; AAP 2022 (Bull MJ)'),
corpo='''## Genética
- **Trissomia do cromossomo 21** — a cromossomopatia viável mais comum (~1:700 nascidos vivos).
- **Mecanismos:**
  - **trissomia livre (~95%)** — **não disjunção meiótica materna**; risco aumenta com **idade materna**;
  - **translocação robertsoniana (~3 a 4%)** — investigar cariótipo dos pais (risco de recorrência maior se um genitor é portador);
  - **mosaicismo (~1 a 2%)** — fenótipo mais leve.
- **Cariótipo** confirma e define o mecanismo (importante para o aconselhamento).

{FIG}

## Fenótipo
- **Hipotonia** (muito comum no RN), **fendas palpebrais oblíquas para cima**, **epicanto**, perfil facial achatado, **braquicefalia**, orelhas pequenas e de implantação baixa, **língua protrusa**, **prega palmar única**, **afastamento entre o 1º e o 2º pododáctilos** ("sandal gap"), clinodactilia do 5º dedo, pele redundante na nuca, manchas de Brushfield na íris.
- **Deficiência intelectual** de grau variável.

## Comorbidades
- **Cardiopatias congênitas (~40 a 50%):** **defeito do septo atrioventricular (DSAV)** — o mais característico —, CIV, CIA, PCA, tetralogia → **ecocardiograma em todos ao nascer**.
- **Gastrointestinais:** **atresia duodenal** (sinal da **dupla bolha**), doença de Hirschsprung, ânus imperfurado, **doença celíaca**, DRGE.
- **Endócrinas:** **hipotireoidismo** (congênito e adquirido), diabetes, obesidade.
- **Hematológicas:** reação leucemoide/**mielopoese anormal transitória** no RN; **leucemias** (risco 10 a 20×; LMA megacarioblástica < 4 anos, LLA).
- **Sensoriais:** perda auditiva, otites serosas, catarata congênita, erros de refração, ceratocone.
- **Outras:** **apneia obstrutiva do sono**, **instabilidade atlantoaxial** (investigar se sintomas neurológicos), imunodeficiência relativa, **Alzheimer precoce** (após 40 anos — gene APP no 21), epilepsia, transtornos psiquiátricos.

## Cuidado
- **Puericultura com curvas específicas** para síndrome de Down.
- **Estimulação precoce** (fisioterapia, fonoaudiologia, terapia ocupacional), inclusão escolar, vacinação completa (incluindo pneumocócica e influenza).
- **Seguimento:** TSH (ao nascer, 6 meses, 12 meses e depois anual), audição e visão periódicas, hemograma, rastreio de celíaca, polissonografia conforme sintomas.
- **Comunicação do diagnóstico:** com empatia, em ambiente adequado, com os pais juntos, informações atualizadas e encaminhamento a redes de apoio.

## Rastreio pré-natal
- **Rastreio combinado do 1º trimestre:** idade materna + **translucência nucal** + **β-hCG livre (aumentado)** e **PAPP-A (diminuída)**; osso nasal ausente.
- **DNA fetal livre no sangue materno (NIPT):** alta sensibilidade (rastreio, não diagnóstico).
- **Diagnóstico:** **biópsia de vilo corial** (10 a 14 semanas) ou **amniocentese** (≥ 15 semanas) com cariótipo/microarray.

## ⚠️ Pegadinhas
- **DSAV** é a cardiopatia mais característica.
- **Dupla bolha** no RN com Down = atresia duodenal.
- **Translocação:** pedir cariótipo dos pais.

## 🎯 Como cai na prova
RN com hipotonia, fendas palpebrais oblíquas, prega palmar única e vômitos biliosos com "dupla bolha" na radiografia. Diagnósticos: **síndrome de Down com atresia duodenal** → cirurgia, **ecocardiograma** e cariótipo.

## 📚 Referências
- Brasil. Ministério da Saúde. Diretrizes de Atenção à Pessoa com Síndrome de Down. Brasília, 2013.
- Bull MJ, Trotter T, Santoro SL, Christensen C, Grout RW; Council on Genetics. Health Supervision for Children and Adolescents With Down Syndrome. Pediatrics, 2022.
- Antonarakis SE et al. Down syndrome. Nat Rev Dis Primers, 2020.''',
flash=[('Causa mais comum da síndrome de Down', 'Trissomia livre por não disjunção meiótica materna'), ('Fator de risco principal', 'Idade materna avançada'), ('Quando pedir cariótipo dos pais', 'Translocação robertsoniana'),
 ('Cardiopatia mais característica', 'Defeito do septo atrioventricular'), ('Exame cardíaco obrigatório ao nascer', 'Ecocardiograma'), ('Dupla bolha', 'Atresia duodenal'),
 ('Endocrinopatia a rastrear', 'Hipotireoidismo (TSH periódico)'), ('Leucemia típica < 4 anos', 'LMA megacarioblástica'), ('Demência associada', 'Alzheimer precoce (gene APP no cromossomo 21)'), ('Rastreio combinado do 1º trimestre', 'TN + β-hCG livre ↑ + PAPP-A ↓'),
 ('Exames diagnósticos pré-natais', 'Biópsia de vilo corial ou amniocentese'), ('Sinal nos pés', 'Afastamento entre 1º e 2º pododáctilos')],
quest='''1. RN com síndrome de Down. Qual exame deve ser realizado em todos, mesmo sem sopro?
*a) Ecocardiograma
b) TC de crânio
c) Radiografia de coluna cervical
d) EEG
e) Cintilografia renal
> Cardiopatia congênita em ~40 a 50%.

2. RN com fenótipo de síndrome de Down apresenta vômitos biliosos nas primeiras horas e radiografia com "dupla bolha". Qual é o diagnóstico?
a) Estenose hipertrófica de piloro
*b) Atresia duodenal
c) Doença de Hirschsprung
d) Má rotação sem obstrução
e) Íleo meconial
> Associação clássica com trissomia 21.

3. Criança com síndrome de Down por translocação robertsoniana. Qual é a conduta de aconselhamento?
a) Nenhuma, pois é sempre esporádica
*b) Solicitar cariótipo dos pais
c) Repetir o cariótipo da criança anualmente
d) Microarray apenas da criança
e) Pedir exoma dos avós
> Se um genitor for portador balanceado, o risco de recorrência é maior.'''))

T.append(dict(
t='Triagem neonatal (teste do pezinho e demais testes)', m=GM, d='Teste do pezinho (PNTN e ampliação pela Lei 14.154/2021), coleta, doenças triadas e condutas; testes do coraçãozinho, olhinho, orelhinha e linguinha.',
cobre=[(GM, 'Triagem neonatal'), ('Neonatologia', 'Triagem neonatal')],
fig=('quadro', 'Triagem neonatal no Brasil', [
  ('Teste do pezinho', 'pink', ['Coleta entre o 3º e o 5º dia de vida', 'Fenilcetonúria, hipotireoidismo congênito, hemoglobinopatias', 'Fibrose cística, hiperplasia adrenal congênita, deficiência de biotinidase', 'Ampliação por etapas (Lei 14.154/2021)']),
  ('Coraçãozinho', 'red', ['Oximetria 24 a 48 h de vida', 'MSD e pé: ≥ 95% e diferença ≤ 3%', 'Alterado → eco (cardiopatia crítica)']),
  ('Orelhinha, olhinho e linguinha', 'sky', ['EOA/PEATE (risco: PEATE)', 'Reflexo vermelho', 'Protocolo de Bristol (frênulo)'])], 'Ministério da Saúde. Programa Nacional de Triagem Neonatal; Lei 14.154/2021; SBP'),
corpo='''## Teste do pezinho (PNTN)
- **Coleta ideal: entre o 3º e o 5º dia de vida** (após 48 h de alimentação proteica, para a fenilcetonúria); não após o 7º dia sem justificativa.
- **Prematuros/transfundidos/em NPT:** protocolos de recoleta (transfusão interfere nas hemoglobinopatias — colher antes se possível).
- **Doenças do painel básico do SUS:**
  1. **Fenilcetonúria** — dieta restrita em fenilalanina desde cedo (deficiência intelectual se não tratada).
  2. **Hipotireoidismo congênito** — **levotiroxina** iniciada o quanto antes (idealmente nas primeiras 2 semanas); causa mais comum: disgenesia tireoidiana.
  3. **Doença falciforme e outras hemoglobinopatias** — penicilina profilática, vacinas, ácido fólico.
  4. **Fibrose cística** — tripsinogênio imunorreativo (IRT) × 2 → **teste do suor** (cloro ≥ 60 mmol/L).
  5. **Hiperplasia adrenal congênita** (deficiência de 21-hidroxilase) — **17-OH-progesterona**; forma perdedora de sal (crise na 2ª semana: hiponatremia, hipercalemia, choque); genitália ambígua em meninas.
  6. **Deficiência de biotinidase** — biotina oral.
  + **Toxoplasmose congênita** incluída em etapa de ampliação.
- **Lei 14.154/2021:** amplia por **etapas** para até ~50 doenças (galactosemias, aminoacidopatias, distúrbios da β-oxidação, doenças lisossômicas, **imunodeficiências primárias (TREC)**, **atrofia muscular espinhal**) — implantação progressiva pelos estados (conferir situação local).

{FIG}

## Teste do coraçãozinho (oximetria)
- **Entre 24 e 48 h de vida**, antes da alta, em RN ≥ 35 semanas.
- **Membro superior direito (pré-ductal) e um pé (pós-ductal).**
- **Normal:** SatO₂ **≥ 95%** em ambos e **diferença ≤ 3%**.
- **Alterado:** repetir em 1 h; persistindo → **ecocardiograma** (cardiopatias críticas dependentes do canal).

## Teste da orelhinha (triagem auditiva)
- **Emissões otoacústicas (EOA)** ou **PEATE**, idealmente nas primeiras 48 h e até 1 mês.
- **RN com fatores de risco** (UTI > 5 dias, hiperbilirrubinemia com exsanguineotransfusão, infecções congênitas, ototóxicos, malformações craniofaciais, história familiar): **PEATE** (avalia via retrococlear).
- Meta **1-3-6**: triar até 1 mês, diagnosticar até 3 meses, intervir até 6 meses.

## Teste do olhinho (reflexo vermelho)
- **Na maternidade** e nas consultas (ao menos 2 a 3×/ano até 3 anos).
- **Reflexo ausente, assimétrico ou branco (leucocoria)** → oftalmologista com urgência: **retinoblastoma**, **catarata congênita**, glaucoma, retinopatia da prematuridade.

## Teste da linguinha
- **Protocolo de Bristol** para avaliar anquiloglossia que interfira na amamentação (Lei 13.002/2014); frenotomia quando indicada.

## ⚠️ Pegadinhas
- **Pezinho: 3º ao 5º dia.**
- **Leucocoria** = urgência (retinoblastoma).
- **Coraçãozinho:** mão direita e pé; ≥ 95% e diferença ≤ 3%.

## 🎯 Como cai na prova
RN de 36 h com SatO₂ 97% na mão direita e 92% no pé. Conduta: **repetir em 1 hora; se persistir, ecocardiograma** (suspeita de cardiopatia crítica dependente do canal).

## 📚 Referências
- Brasil. Ministério da Saúde. Triagem neonatal biológica: manual técnico. Brasília, 2016; Lei nº 14.154/2021.
- Sociedade Brasileira de Pediatria. Departamentos de Cardiologia e Neonatologia. Teste do coraçãozinho (oximetria de pulso), 2011/2022.
- Brasil. Ministério da Saúde. Diretrizes de Atenção da Triagem Auditiva Neonatal, 2012; Lei nº 13.002/2014 (teste da linguinha).''',
flash=[('Período ideal do teste do pezinho', 'Do 3º ao 5º dia de vida'), ('Doenças do painel básico', 'Fenilcetonúria, hipotireoidismo, hemoglobinopatias, fibrose cística, HAC, biotinidase'), ('Lei que amplia o pezinho', 'Lei 14.154/2021'),
 ('Tratamento do hipotireoidismo congênito', 'Levotiroxina o quanto antes (primeiras 2 semanas)'), ('Marcador da HAC', '17-OH-progesterona'), ('Confirmação da fibrose cística', 'Teste do suor (cloro ≥ 60)'),
 ('Teste do coraçãozinho: quando', '24 a 48 h de vida'), ('Coraçãozinho normal', '≥ 95% em MSD e pé com diferença ≤ 3%'), ('Triagem auditiva em RN de risco', 'PEATE'), ('Meta da triagem auditiva', '1-3-6 meses'),
 ('Reflexo vermelho alterado', 'Oftalmologista com urgência (retinoblastoma, catarata)'), ('Teste da linguinha', 'Protocolo de Bristol (Lei 13.002/2014)'), ('Triagem de imunodeficiência grave', 'TREC')],
quest='''1. Qual é o período ideal para a coleta do teste do pezinho?
a) Nas primeiras 24 horas
*b) Entre o 3º e o 5º dia de vida
c) Com 30 dias
d) Após a primeira vacina de rotina aos 2 meses
e) Na alta, independentemente do tempo
> Após 48 h de alimentação e o mais precoce possível para tratar.

2. RN de 30 horas: SatO₂ 98% na mão direita e 93% no pé, repetida 1 hora depois com o mesmo resultado. Qual é a conduta?
*a) Ecocardiograma antes da alta
b) Alta e retorno em 30 dias
c) Repetir apenas na consulta de 1 mês
d) Oxigênio e alta
e) Radiografia de tórax isolada
> Diferença > 3% sugere cardiopatia crítica dependente do canal.

3. No exame do reflexo vermelho, lactente apresenta pupila esbranquiçada à direita. Qual é a conduta?
a) Repetir em 1 ano
*b) Encaminhar com urgência ao oftalmologista
c) Colírio antibiótico
d) Observação
e) Óculos
> Leucocoria: retinoblastoma e catarata devem ser descartados.'''))
