# Lote 11 — Neurologia e Psiquiatria
T = []
N = 'Neurologia'; P = 'Psiquiatria'

T.append(dict(
t='Cefaleias', m=N, d='Sinais de alarme (SNOOP), enxaqueca, cefaleia tensional e em salvas: diagnóstico, crise e profilaxia.',
cobre=[(N, 'Cefaleias')],
fig=('quadro', 'Cefaleias primárias', [
  ('Enxaqueca', 'lilac', ['Unilateral, pulsátil, moderada/forte, 4 a 72 h', 'Piora com esforço; náusea, foto/fonofobia', 'Aura em ~1/3', 'Crise: AINE, triptano; profilaxia se frequente']),
  ('Tensional', 'sky', ['Bilateral, em aperto, leve/moderada', 'Sem náusea; não piora com esforço', 'Analgésico simples; amitriptilina se crônica']),
  ('Em salvas', 'red', ['Homem; orbitária, excruciante, 15 a 180 min', 'Lacrimejamento, rinorreia, ptose, inquietude', 'Crise: O₂ 100% 12 a 15 L/min, sumatriptano SC', 'Profilaxia: verapamil'])], 'ICHD-3 (2018); SBCe 2022 (profilaxia da enxaqueca); AHS 2021/2024'),
corpo='''## Primeiro: primária ou secundária?
- **Sinais de alarme (SNOOP4):**
  - **S**istêmicos (febre, perda de peso, câncer, HIV, imunossupressão);
  - **N**eurológicos (déficit focal, confusão, crise convulsiva, papiledema);
  - **O**nset súbito — **"pior dor da vida", em trovoada** (HSA);
  - **O**lder — início após 50 anos (arterite temporal, tumor);
  - **P**adrão: mudança de padrão, progressiva, **piora com Valsalva/decúbito** (hipertensão intracraniana), posicional (hipotensão liquórica), gestação/puerpério (trombose venosa, pré-eclâmpsia), desencadeada por esforço.
- **Com alarme:** neuroimagem (TC; RM), punção lombar conforme o caso.

{FIG}

## Enxaqueca
- **Critérios (ICHD-3):** ≥ 5 crises de 4 a 72 h com 2 de: **unilateral, pulsátil, moderada/forte, piora com atividade**; e 1 de: **náusea/vômito** ou **foto e fonofobia**.
- **Aura:** sintomas visuais (escotomas cintilantes, espectros de fortificação), sensitivos ou de linguagem, **5 a 60 min**, reversíveis.
- **Enxaqueca com aura + estrogênio:** **contraindica anticoncepcional combinado** (risco de AVC).
- **Tratamento da crise:**
  - **AINE** (ibuprofeno, naproxeno), dipirona, paracetamol; antiemético (metoclopramida);
  - **triptanos** (sumatriptano) em crises moderadas/graves — **contraindicados** em doença coronariana/cerebrovascular e HAS não controlada;
  - **gepantes/ditanos** (alternativas sem vasoconstrição, conforme disponibilidade);
  - emergência: dipirona/AINE IV, metoclopramida/clorpromazina, dexametasona para prevenir recorrência.
- **Profilaxia (≥ 4 dias de crise/mês ou incapacidade):** **propranolol**, **amitriptilina**, **topiramato** (teratogênico), **valproato** (**evitar em mulheres em idade fértil**), flunarizina, candesartana; **toxina botulínica** (crônica); **anticorpos anti-CGRP** (erenumabe, galcanezumabe, fremanezumabe).
- **Cefaleia por uso excessivo de analgésicos:** ≥ 10 a 15 dias/mês de uso → retirada + profilaxia.

## Cefaleia do tipo tensional
- **A mais prevalente**; bilateral, em **pressão/aperto**, leve a moderada; sem náusea; pode ter foto **ou** fonofobia (não ambas).
- **Crise:** analgésico simples/AINE. **Crônica:** **amitriptilina**, manejo de estresse, exercício.

## Cefaleia em salvas
- **Homem 20 a 40 anos**; dor **orbitária/temporal unilateral excruciante**, 15 a 180 min, até 8×/dia, **padrão circadiano**, períodos de salvas por semanas.
- **Sintomas autonômicos ipsilaterais:** lacrimejamento, hiperemia conjuntival, rinorreia, ptose/miose, **inquietude** (anda pelo quarto).
- **Crise:** **oxigênio 100% (12 a 15 L/min por máscara não reinalante)**, **sumatriptano SC** ou spray nasal.
- **Profilaxia:** **verapamil** (ECG), corticoide como ponte; lítio.

## ⚠️ Pegadinhas
- **Cefaleia em trovoada** = TC sem contraste urgente (HSA); se normal e precoce, considerar punção lombar.
- **> 50 anos com cefaleia nova** = VHS/PCR (arterite temporal).
- **Valproato e topiramato:** teratogênicos.

## 🎯 Como cai na prova
Homem de 30 anos com dor orbitária direita excruciante, lacrimejamento e rinorreia ipsilaterais, inquieto, crises diárias de 45 min há 2 semanas. Diagnóstico: **cefaleia em salvas** → **O₂ 100%** e sumatriptano SC; profilaxia com **verapamil**.

## 📚 Referências
- Headache Classification Committee of the IHS. The International Classification of Headache Disorders, 3rd edition (ICHD-3). Cephalalgia, 2018.
- Sociedade Brasileira de Cefaleia. Consenso da SBCe sobre tratamento profilático da migrânea, 2022.
- Ailani J et al. The American Headache Society Consensus Statement: Update on integrating new migraine treatments into clinical practice. Headache, 2021 (e atualização 2024).''',
flash=[('Cefaleia em trovoada', 'HSA até prova em contrário → TC urgente'), ('Cefaleia nova > 50 anos', 'Investigar arterite temporal (VHS/PCR)'), ('Critérios da enxaqueca', 'Unilateral, pulsátil, moderada/forte, piora com esforço + náusea ou foto/fonofobia'),
 ('Duração da aura', '5 a 60 min'), ('Enxaqueca com aura', 'Contraindica anticoncepcional combinado'), ('Contraindicação dos triptanos', 'Doença coronariana/cerebrovascular, HAS não controlada'),
 ('Profiláticos da enxaqueca', 'Propranolol, amitriptilina, topiramato, anti-CGRP'), ('Cefaleia primária mais prevalente', 'Tensional'), ('Crise da cefaleia em salvas', 'O₂ 100% 12 a 15 L/min e sumatriptano SC'), ('Profilaxia da cefaleia em salvas', 'Verapamil'),
 ('Comportamento na salvas × enxaqueca', 'Inquieto × prefere repouso no escuro'), ('Cefaleia por uso excessivo de analgésico', '≥ 10 a 15 dias/mês de uso')],
quest='''1. Mulher de 28 anos com cefaleia unilateral pulsátil, fotofobia e náuseas, precedida por escotomas cintilantes. Quer iniciar contraceptivo. Qual é a orientação?
a) Anticoncepcional combinado é a melhor opção
*b) Evitar anticoncepcional combinado; preferir métodos sem estrogênio
c) Triptano profilático diário
d) Neuroimagem obrigatória
e) Iniciar valproato
> Enxaqueca com aura aumenta o risco de AVC com estrogênio.

2. Paciente com "a pior dor de cabeça da vida", de início súbito durante esforço. Qual é a conduta?
*a) TC de crânio sem contraste urgente (e punção lombar se TC normal, conforme o tempo)
b) Analgesia e alta
c) RM eletiva
d) Triptano
e) EEG
> Cefaleia em trovoada sugere HSA.

3. Homem com crises diárias de dor orbitária excruciante com lacrimejamento e rinorreia ipsilaterais. Qual é o tratamento da crise mais eficaz?
a) Paracetamol
*b) Oxigênio a 100% em alto fluxo
c) Propranolol
d) Amitriptilina
e) Dipirona oral
> Cefaleia em salvas responde a O₂ e sumatriptano SC.'''))

T.append(dict(
t='Coma e rebaixamento do nível de consciência', m=N, d='Avaliação inicial (ABC, glicemia), escalas de Glasgow e FOUR, causas estruturais × metabólicas, herniação e abordagem.',
cobre=[(N, 'Coma e rebaixamento de consciência')],
fig=('fluxo', 'Paciente em coma', [
  ('ABC: via aérea (Glasgow ≤ 8 → IOT), respiração, circulação · GLICEMIA CAPILAR imediata', 'red'),
  ('Tiamina 100 mg IV (etilista/desnutrido) antes da glicose · naloxona se suspeita de opioide', 'sun'),
  ('Exame: pupilas, reflexos de tronco, motricidade, sinais meníngeos, sinais de herniação', 'sky'),
  [('Focal/assimetria: estrutural\n→ TC de crânio urgente', 'lilac'), ('Simétrico, pupilas reativas:\nmetabólico/tóxico → exames,\ngasometria, toxicológico', 'mint')],
  ('Febre/meningismo: antibiótico empírico (não atrasar por TC/punção) · EEG se estado de mal não convulsivo', 'pink')], 'ATLS/ACLS; Posner & Plum 2019; Neurocritical Care Society (ENLS)'),
corpo='''## Conceitos
- **Coma:** ausência de abertura ocular e de resposta a estímulos — falência do **sistema reticular ativador ascendente** ou de **ambos os hemisférios**.
- **Escala de Coma de Glasgow** (3 a 15): abertura ocular (4), resposta verbal (5), motora (6); **≤ 8 = coma/proteger via aérea**. Versão com **reatividade pupilar** (GCS-P).
- **Escala FOUR:** avalia reflexos de tronco e respiração (útil em intubados).

{FIG}

## Causas
- **Estruturais:** AVC (hemorrágico, isquêmico de tronco/extenso), **TCE**, tumores, abscesso, hematoma subdural.
- **Metabólicas/tóxicas (mais comuns):** **hipoglicemia**, hipo/hipernatremia, hipercalcemia, uremia, **encefalopatia hepática**, hipercapnia, hipóxia, hipotermia, **intoxicações** (álcool, benzodiazepínicos, opioides, antidepressivos), **Wernicke**, sepse.
- **Infecciosas:** meningite, encefalite.
- **Crises:** **estado de mal não convulsivo**, pós-ictal.
- **Psiquiátrica/psicogênica:** pálpebras resistem à abertura, olhar desvia do examinador, nistagmo no teste calórico.

## Exame neurológico orientado
- **Pupilas:**
  - **midriática fixa unilateral** → herniação uncal (compressão do III nervo);
  - **puntiformes** → lesão pontina ou **opioides**;
  - médio-fixas → lesão mesencefálica;
  - **reativas e simétricas** → sugere causa metabólica.
- **Reflexos oculocefálicos ("olhos de boneca") e oculovestibulares** (calórico): tronco íntegro.
- **Postura:** **decorticação** (flexão de membros superiores — lesão acima do mesencéfalo), **descerebração** (extensão — lesão de tronco, pior).
- **Padrão respiratório:** Cheyne-Stokes (hemisférico/metabólico), hiperventilação neurogênica central (mesencéfalo), atáxica (bulbo — pré-parada).
- **Tríade de Cushing** (HAS, bradicardia, respiração irregular) = hipertensão intracraniana grave.

## Exames
- **Glicemia capilar** (primeiro), eletrólitos, função renal e hepática, **gasometria**, amônia, toxicológico, hemograma, culturas.
- **TC de crânio** sem contraste; **punção lombar** (após TC se houver sinais de HIC/focal); **EEG** (estado de mal não convulsivo); RM.

## Tratamento inicial
- **Proteção de via aérea**, oxigenação, estabilidade hemodinâmica.
- **Glicose IV** se hipoglicemia (**tiamina antes** em etilistas/desnutridos).
- **Naloxona** (opioide), flumazenil raramente (risco de convulsão em usuários crônicos).
- **Antibiótico/aciclovir empíricos** se suspeita de meningoencefalite.
- **Herniação:** cabeceira 30°, **manitol ou salina hipertônica**, hiperventilação breve como ponte, neurocirurgia.
- **Tratar a causa**; controlar temperatura e crises.

## Diferenciais importantes
- **Síndrome do encarceramento (locked-in):** lesão pontina ventral — consciente, move só olhos verticalmente.
- **Estado vegetativo/vigília sem resposta:** olhos abertos, ciclos sono-vigília, sem consciência.
- **Morte encefálica:** ver resumo próprio (Res. CFM 2.173/2017).

## ⚠️ Pegadinhas
- **Glicemia capilar é o primeiro exame** em todo rebaixamento.
- **Pupilas puntiformes + bradipneia** = opioide → naloxona.
- **Midríase unilateral fixa** = herniação uncal → medidas de HIC e neurocirurgia.

## 🎯 Como cai na prova
Etilista encontrado rebaixado, glicemia 40. Conduta: **tiamina IV seguida de glicose**, proteção de via aérea e investigação.

## 📚 Referências
- Posner JB et al. Plum and Posner's Diagnosis and Treatment of Stupor and Coma. 5ª ed. Oxford, 2019.
- Neurocritical Care Society. Emergency Neurological Life Support (ENLS): Coma, versão vigente.
- Teasdale G et al. The Glasgow Coma Scale at 40 years. Lancet Neurol, 2014.''',
flash=[('Primeiro exame no rebaixamento', 'Glicemia capilar'), ('Glasgow que indica IOT', '≤ 8'), ('Componentes de Glasgow', 'Ocular 4, verbal 5, motora 6'),
 ('Tiamina antes da glicose', 'Etilistas e desnutridos (prevenir Wernicke)'), ('Pupilas puntiformes', 'Opioide ou lesão pontina'), ('Midríase unilateral fixa', 'Herniação uncal (III nervo)'),
 ('Pupilas reativas e simétricas no coma', 'Sugere causa metabólica/tóxica'), ('Decorticação', 'Flexão de MMSS; lesão acima do mesencéfalo'), ('Descerebração', 'Extensão; lesão de tronco (pior)'), ('Tríade de Cushing', 'HAS, bradicardia, respiração irregular'),
 ('Síndrome locked-in', 'Lesão pontina ventral; consciente, só movimentos oculares verticais'), ('Coma sem causa aparente com EEG alterado', 'Estado de mal não convulsivo')],
quest='''1. Paciente encontrado inconsciente na rua, com pupilas puntiformes e frequência respiratória de 6 irpm. Qual é a conduta imediata, além do suporte ventilatório?
*a) Naloxona IV
b) Flumazenil
c) Manitol
d) Glicose hipertônica sem medir glicemia
e) Fenitoína
> Quadro sugestivo de intoxicação por opioide.

2. Em todo paciente com rebaixamento do nível de consciência, qual é o primeiro exame a ser realizado?
a) TC de crânio
*b) Glicemia capilar
c) EEG
d) Punção lombar
e) Gasometria
> Hipoglicemia é causa comum e rapidamente reversível.

3. Paciente com TCE evolui com queda do Glasgow e midríase fixa à direita. Qual é o mecanismo?
a) Lesão pontina
b) Intoxicação exógena
*c) Herniação uncal com compressão do III nervo
d) Encefalopatia metabólica
e) Crise epiléptica
> Sinal clássico de herniação transtentorial lateral.'''))

T.append(dict(
t='Demências', m=N, d='Comprometimento cognitivo, causas reversíveis, Alzheimer, vascular, corpos de Lewy, frontotemporal; diagnóstico e tratamento.',
cobre=[(N, 'Demências')],
fig=('quadro', 'Principais demências', [
  ('Alzheimer', 'lilac', ['A mais comum; memória episódica recente primeiro', 'Progressão insidiosa', 'Anticolinesterásicos; memantina (moderada/grave)']),
  ('Vascular', 'sky', ['Fatores de risco vasculares; piora em degraus', 'Sinais focais, alteração de marcha', 'Controle de fatores de risco']),
  ('Corpos de Lewy', 'sun', ['Flutuação cognitiva, alucinações visuais', 'Parkinsonismo, distúrbio do sono REM', 'Sensibilidade grave a antipsicóticos']),
  ('Frontotemporal', 'pink', ['< 65 anos; comportamento/linguagem', 'Desinibição, apatia, compulsões', 'Memória relativamente preservada'])], 'DSM-5-TR; ABN 2022 (Recomendações em demência); NIA-AA 2024'),
corpo='''## Conceitos
- **Demência (transtorno neurocognitivo maior):** declínio cognitivo em ≥ 1 domínio que **compromete a independência** nas atividades de vida diária.
- **Comprometimento cognitivo leve:** declínio objetivo sem perda funcional.
- **Diferenciar de delirium** (agudo, flutuante, atenção) e de **depressão** ("pseudodemência").

{FIG}

## Avaliação
- **História com informante**, funcionalidade (AVD básicas e instrumentais — Lawton, Katz).
- **Rastreio cognitivo:** **Miniexame do Estado Mental** (ajustado à escolaridade), **MoCA**, fluência verbal, teste do relógio.
- **Exames para causas reversíveis:** **B12**, **TSH**, **sorologia para sífilis (VDRL)**, **HIV** (conforme risco), hemograma, glicemia, função renal e hepática, eletrólitos, cálcio.
- **Neuroimagem (TC ou RM)** em todos: tumores, hematoma subdural, **hidrocefalia de pressão normal**, lesões vasculares, atrofia hipocampal.
- **Biomarcadores** (líquor, PET amiloide, plasmáticos p-tau217): centros especializados.

## Causas "reversíveis" (tratáveis)
- **Hipotireoidismo**, **deficiência de B12**, **neurossífilis**, **hidrocefalia de pressão normal** (tríade: **demência + alteração de marcha "magnética" + incontinência urinária** — punção de alívio/derivação), hematoma subdural crônico, **depressão**, **drogas anticolinérgicas/benzodiazepínicos**, álcool.

## Doença de Alzheimer
- **Mais comum**; idade é o principal fator de risco; ApoE ε4.
- **Início:** memória episódica recente, depois linguagem, visuoespacial, funções executivas, comportamento.
- **Tratamento:**
  - **anticolinesterásicos** (donepezila, rivastigmina, galantamina) nas fases leve a moderada — efeitos: náuseas, **bradicardia**, síncope;
  - **memantina** (antagonista NMDA) na moderada/grave;
  - **anticorpos antiamiloide** (lecanemabe, donanemabe) em fases iniciais com amiloide confirmado — efeitos ARIA; disponibilidade e aprovação no Brasil limitadas (conferir).
- **Sintomas comportamentais:** medidas não farmacológicas primeiro; antipsicótico com cautela (aumenta mortalidade em idosos com demência).

## Outras
- **Vascular:** piora em "degraus", sinais focais, lesões na imagem; tratar fatores de risco.
- **Corpos de Lewy:** **flutuação**, **alucinações visuais** bem formadas, **parkinsonismo**, transtorno comportamental do sono REM; **evitar antipsicóticos típicos** (reação grave); rivastigmina; quetiapina/clozapina se necessário.
- **Frontotemporal:** mais jovem (45 a 65 anos); **alteração comportamental** (desinibição, apatia, hiperoralidade) ou de linguagem (afasias progressivas primárias).
- **Doença de Parkinson com demência**, **Creutzfeldt-Jakob** (progressão rápida, mioclonias, EEG com complexos periódicos, RM em DWI).

## Cuidado integral
- Planejamento de cuidados avançados, **suporte ao cuidador**, segurança (direção, finanças), exercício, controle de fatores de risco (HAS, surdez, tabagismo — 14 fatores modificáveis da Lancet Commission 2024).

## ⚠️ Pegadinhas
- **Sempre pedir B12, TSH e VDRL** e neuroimagem.
- **Demência + marcha magnética + incontinência** = hidrocefalia de pressão normal.
- **Haloperidol na demência por corpos de Lewy** pode ser catastrófico.

## 🎯 Como cai na prova
Idoso de 74 anos com esquecimento progressivo há 2 anos, perda de autonomia financeira, exames e TC sem causa reversível, atrofia hipocampal. Diagnóstico: **doença de Alzheimer** → **donepezila**, suporte ao cuidador.

## 📚 Referências
- Academia Brasileira de Neurologia. Recomendações em demência (Dement Neuropsychol, 2022).
- Livingston G et al. Dementia prevention, intervention, and care: 2024 report of the Lancet standing Commission. Lancet, 2024.
- McKeith IG et al. Diagnosis and management of dementia with Lewy bodies: Fourth consensus report. Neurology, 2017.''',
flash=[('Demência × comprometimento leve', 'Demência compromete a independência'), ('Exames para causas reversíveis', 'B12, TSH, VDRL, neuroimagem'), ('Tríade da hidrocefalia de pressão normal', 'Demência, marcha magnética, incontinência urinária'),
 ('Demência mais comum', 'Alzheimer'), ('Sintoma inicial do Alzheimer', 'Memória episódica recente'), ('Anticolinesterásicos', 'Donepezila, rivastigmina, galantamina'),
 ('Efeito cardíaco dos anticolinesterásicos', 'Bradicardia/síncope'), ('Memantina', 'Antagonista NMDA; Alzheimer moderado/grave'), ('Demência com alucinações visuais e flutuação', 'Corpos de Lewy'), ('Corpos de Lewy: evitar', 'Antipsicóticos típicos'),
 ('Demência frontotemporal', 'Comportamento/linguagem, início < 65 anos'), ('Demência em degraus com sinais focais', 'Vascular'), ('Demência rápida com mioclonias', 'Creutzfeldt-Jakob')],
quest='''1. Idoso com declínio cognitivo progressivo há 6 meses, marcha com dificuldade em levantar os pés e incontinência urinária. TC: ventrículos dilatados desproporcionais à atrofia. Qual é o diagnóstico?
*a) Hidrocefalia de pressão normal
b) Alzheimer
c) Demência frontotemporal
d) Parkinson
e) Delirium
> Tríade de Hakim-Adams.

2. Idosa com flutuações cognitivas, alucinações visuais bem formadas e parkinsonismo leve. Ficou muito rígida e confusa após haloperidol. Qual é o diagnóstico?
a) Alzheimer
*b) Demência com corpos de Lewy
c) Demência vascular
d) Esquizofrenia tardia
e) Hidrocefalia
> Sensibilidade grave aos antipsicóticos é característica.

3. Na avaliação inicial de demência, quais exames devem ser solicitados para causas tratáveis?
a) Apenas EEG
*b) Vitamina B12, TSH, sorologia para sífilis e neuroimagem
c) PET amiloide em todos
d) Punção lombar em todos
e) Cariótipo
> Rastreiam-se deficiência de B12, hipotireoidismo, neurossífilis e lesões estruturais.'''))

T.append(dict(
t='Doença de Parkinson', m=N, d='Critérios clínicos, parkinsonismo secundário, tratamento dopaminérgico, complicações motoras e sintomas não motores.',
cobre=[(N, 'Doença de Parkinson')],
fig=('quadro', 'Parkinson: diagnóstico e tratamento', [
  ('Critérios (MDS)', 'sky', ['BRADICINESIA + tremor de repouso e/ou rigidez', 'Assimétrico no início', 'Boa resposta à levodopa']),
  ('Sinais de alerta (atípico)', 'red', ['Quedas precoces, paralisia do olhar vertical (PSP)', 'Disautonomia grave precoce (AMS)', 'Sem resposta à levodopa', 'Drogas: antipsicóticos, metoclopramida']),
  ('Tratamento', 'mint', ['Levodopa + inibidor da dopa-descarboxilase (mais eficaz)', 'Agonistas dopaminérgicos (pramipexol)', 'IMAO-B (rasagilina), amantadina', 'Exercício físico'])], 'MDS 2015 (critérios); MDS EBM 2018/2025; ABN'),
corpo='''## Conceito
- **Degeneração dos neurônios dopaminérgicos da substância negra** com corpos de Lewy (α-sinucleína).
- **Segunda doença neurodegenerativa mais comum**; idade média de início ~60 anos.

{FIG}

## Quadro motor
- **Bradicinesia** (obrigatória): lentidão e decremento em movimentos repetitivos.
- **Tremor de repouso** ("contar moedas", 4 a 6 Hz), **melhora com movimento**.
- **Rigidez em roda denteada.**
- **Instabilidade postural** (fase mais tardia); marcha em pequenos passos, festinação, **congelamento**, hipomimia, micrografia, hipofonia.
- **Início assimétrico.**

## Sintomas não motores (podem preceder)
- **Hiposmia**, **constipação**, **transtorno comportamental do sono REM**, depressão e ansiedade; posteriormente hipotensão ortostática, disfunção urinária, demência, alucinações (também por medicação).

## Diagnósticos diferenciais
- **Parkinsonismo induzido por drogas:** **antipsicóticos**, **metoclopramida**, **flunarizina/cinarizina**, valproato — simétrico; melhora ao suspender.
- **Tremor essencial:** **postural/de ação**, bilateral, melhora com álcool, história familiar; propranolol/primidona.
- **Parkinsonismos atípicos:** paralisia supranuclear progressiva (quedas precoces, **paralisia do olhar vertical**), atrofia de múltiplos sistemas (disautonomia, cerebelar), degeneração corticobasal; vascular (membros inferiores); corpos de Lewy (demência precoce).
- **Doença de Wilson** (jovem < 40 anos com parkinsonismo/tremor: ceruloplasmina).

## Tratamento
- **Levodopa + carbidopa/benserazida:** mais eficaz; náuseas, hipotensão, discinesias e flutuações com o tempo; **tomar longe das refeições proteicas**.
- **Agonistas dopaminérgicos (pramipexol, ropinirol, rotigotina):** jovens; efeitos: sonolência súbita, edema, alucinações, **transtornos do controle de impulsos** (jogo, compras, hipersexualidade).
- **IMAO-B** (rasagilina, selegilina, safinamida): leve efeito; **inibidores da COMT** (entacapona) para "wearing-off".
- **Amantadina:** discinesias.
- **Complicações motoras:** **wearing-off** (fim de dose), **on-off**, **discinesias** de pico de dose → fracionar doses, associar.
- **Estimulação cerebral profunda** (núcleo subtalâmico): flutuações refratárias com boa resposta à levodopa, sem demência significativa.
- **Exercício físico regular**, fisioterapia, fonoaudiologia.
- **Psicose:** reduzir drogas, **quetiapina, clozapina** ou pimavanserina (evitar típicos).
- **Nunca suspender levodopa abruptamente:** risco de **síndrome de hiperpirexia-parkinsonismo** (semelhante à SNM).

## ⚠️ Pegadinhas
- **Tremor de repouso** = Parkinson; **tremor de ação que melhora com álcool** = essencial.
- **Metoclopramida e haloperidol** em parkinsoniano: evitar (domperidona como antiemético).
- **Quedas precoces e olhar vertical** = PSP.

## 🎯 Como cai na prova
Homem de 62 anos com tremor de repouso na mão direita, bradicinesia e rigidez em roda denteada assimétricos. Diagnóstico: **Parkinson** → levodopa (ou agonista em jovens com sintomas leves) + exercício.

## 📚 Referências
- Postuma RB et al. MDS clinical diagnostic criteria for Parkinson's disease. Mov Disord, 2015.
- Fox SH et al. International Parkinson and Movement Disorder Society Evidence-Based Medicine Review: Update on Treatments for the Motor Symptoms of Parkinson's Disease. Mov Disord, 2018.
- Bloem BR, Okun MS, Klein C. Parkinson's disease. Lancet, 2021.''',
flash=[('Sinal obrigatório do parkinsonismo', 'Bradicinesia'), ('Tremor do Parkinson', 'De repouso, 4 a 6 Hz, "contar moedas"'), ('Rigidez do Parkinson', 'Roda denteada'),
 ('Sintomas não motores precoces', 'Hiposmia, constipação, distúrbio do sono REM, depressão'), ('Droga mais eficaz', 'Levodopa + inibidor da descarboxilase'), ('Efeito dos agonistas dopaminérgicos', 'Transtorno do controle de impulsos, sonolência súbita'),
 ('Droga para discinesias', 'Amantadina'), ('Tremor essencial', 'Postural/de ação, bilateral, melhora com álcool'), ('Drogas que causam parkinsonismo', 'Antipsicóticos, metoclopramida, flunarizina'), ('Quedas precoces + paralisia do olhar vertical', 'Paralisia supranuclear progressiva'),
 ('Antipsicótico na psicose do Parkinson', 'Quetiapina ou clozapina'), ('Suspensão abrupta da levodopa', 'Síndrome de hiperpirexia-parkinsonismo'), ('Antiemético seguro no Parkinson', 'Domperidona')],
quest='''1. Homem de 65 anos com tremor de repouso na mão esquerda, lentidão para abotoar roupas e rigidez em roda denteada à esquerda. Qual é o tratamento mais eficaz para os sintomas motores?
*a) Levodopa associada a carbidopa ou benserazida
b) Haloperidol
c) Propranolol
d) Biperideno em idosos como primeira escolha
e) Metoclopramida
> Levodopa é a droga mais eficaz.

2. Paciente com Parkinson em uso de pramipexol passa a gastar compulsivamente em apostas. Qual é a explicação?
a) Progressão da doença
*b) Transtorno do controle de impulsos induzido por agonista dopaminérgico
c) Demência frontotemporal
d) Efeito da levodopa isolada
e) Mania primária
> Efeito adverso clássico dos agonistas dopaminérgicos.

3. Paciente com tremor bilateral nas mãos ao segurar objetos, que melhora com álcool e tem história familiar. Qual é o diagnóstico?
a) Parkinson
*b) Tremor essencial
c) Tremor cerebelar
d) Doença de Wilson
e) Hipertireoidismo obrigatoriamente
> Tremor postural/cinético familiar que melhora com álcool.'''))

T.append(dict(
t='Síndrome de Guillain-Barré e miastenia gravis', m=N, d='Fraqueza neuromuscular aguda: GBS (arreflexia ascendente, líquor, IgIV/plasmaférese) e miastenia (fatigabilidade, crise miastênica).',
cobre=[(N, 'Síndrome de Guillain-Barré'), (N, 'Miastenia gravis')],
fig=('quadro', 'GBS × miastenia', [
  ('Guillain-Barré', 'sky', ['Fraqueza ascendente simétrica + ARREFLEXIA', '2 a 4 semanas após infecção (Campylobacter, vírus)', 'Líquor: dissociação proteíno-citológica', 'IgIV ou plasmaférese; monitorar CVF']),
  ('Miastenia gravis', 'lilac', ['Fraqueza FATIGÁVEL, piora ao longo do dia', 'Ptose e diplopia flutuantes', 'Anti-receptor de acetilcolina; timoma', 'Piridostigmina; imunossupressão; timectomia']),
  ('Alerta respiratório', 'red', ['CVF < 20 mL/kg', 'PImáx pior que −30 cmH₂O', 'PEmáx < 40 cmH₂O → UTI/IOT'])], 'Leonhard SE et al. Nat Rev Neurol 2019; EAN/PNS 2023 (GBS); MGFA/Consenso Internacional 2021 (miastenia)'),
corpo='''## Síndrome de Guillain-Barré (GBS)
- **Polirradiculoneuropatia inflamatória aguda** imunomediada; **2 a 4 semanas após infecção** (**Campylobacter jejuni**, CMV, EBV, **Zika**, influenza, covid) ou vacinação (raro).
- **Quadro:** **fraqueza simétrica ascendente**, **hiporreflexia/arreflexia**, parestesias distais, **dor lombar**; progressão até 4 semanas; **paralisia facial** bilateral; **disautonomia** (arritmias, labilidade pressórica); **insuficiência respiratória** em ~20 a 30%.
- **Variantes:** **Miller Fisher** (oftalmoplegia, ataxia, arreflexia — anti-GQ1b), axonal (AMAN — Campylobacter).
- **Diagnóstico:**
  - **líquor:** **dissociação proteíno-citológica** (proteína alta com células < 50; pode ser normal na 1ª semana);
  - **eletroneuromiografia:** desmielinizante ou axonal.
- **Tratamento:** **imunoglobulina IV (0,4 g/kg/dia por 5 dias)** ou **plasmaférese** (equivalentes; não associar); **corticoide não funciona**.
- **Monitorizar:** **capacidade vital forçada** (regra **20/30/40**: CVF < 20 mL/kg, PImáx > −30, PEmáx < 40 → IOT), disfagia, arritmias; profilaxia de TEV; dor neuropática.
- **Prognóstico:** maioria recupera; ~5% de mortalidade.

{FIG}

## Miastenia gravis
- **Autoanticorpos contra o receptor de acetilcolina** (~85%) ou **MuSK** na junção neuromuscular.
- **Quadro:** **fraqueza fatigável** que **piora com uso e ao longo do dia**, melhora com repouso; **ptose** e **diplopia** flutuantes (forma ocular — 50% iniciam assim); disfagia, disfonia, fraqueza proximal; **reflexos e sensibilidade normais**.
- **Diagnóstico:** anticorpos (anti-AChR, anti-MuSK), **teste do gelo** na ptose, **estimulação repetitiva** (decremento), **eletromiografia de fibra única** (mais sensível); **TC de tórax para timoma** (~10 a 15%).
- **Tratamento:**
  - sintomático: **piridostigmina** (anticolinesterásico);
  - imunossupressão: **corticoide** (pode piorar nas primeiras semanas), azatioprina, micofenolato; rituximabe (MuSK); **eculizumabe/ravulizumabe**, efgartigimode (formas refratárias);
  - **timectomia** em timoma e em generalizada anti-AChR de 18 a 65 anos (MGTX).
- **Crise miastênica:** insuficiência respiratória/bulbar → **UTI, IOT se necessário, IgIV ou plasmaférese**; suspender temporariamente a piridostigmina se intubado; procurar gatilho (infecção, drogas).
- **Drogas que pioram:** **aminoglicosídeos**, **fluoroquinolonas**, **macrolídeos**, **magnésio**, betabloqueadores, bloqueadores neuromusculares, **inibidores de checkpoint**, toxina botulínica.
- **Crise colinérgica** (excesso de piridostigmina): miose, sialorreia, fasciculações, diarreia.

## Diferenciais de fraqueza aguda
- **Botulismo** (descendente, pupilas dilatadas), **lesão medular** (nível sensitivo, esfíncteres), **hipocalemia**, **Lambert-Eaton** (melhora com esforço), miosites, polineuropatia do doente crítico.

## ⚠️ Pegadinhas
- **GBS:** corticoide não é tratamento.
- **Miastenia:** reflexos normais, sem alteração sensitiva.
- **Antibiótico em miastênico:** evitar aminoglicosídeos, quinolonas e macrolídeos.

## 🎯 Como cai na prova
Jovem com fraqueza ascendente e arreflexia 2 semanas após diarreia; líquor com proteína 180 e 3 células. Diagnóstico: **GBS** → **IgIV** e monitorização da CVF.

## 📚 Referências
- Leonhard SE et al. Diagnosis and management of Guillain-Barré syndrome in ten steps. Nat Rev Neurol, 2019.
- van Doorn PA et al. European Academy of Neurology/Peripheral Nerve Society Guideline on diagnosis and treatment of Guillain-Barré syndrome. Eur J Neurol, 2023.
- Narayanaswami P et al. International Consensus Guidance for Management of Myasthenia Gravis: 2020 Update. Neurology, 2021.''',
flash=[('GBS: quadro', 'Fraqueza ascendente simétrica + arreflexia'), ('Infecção clássica antes da GBS', 'Campylobacter jejuni'), ('Líquor na GBS', 'Dissociação proteíno-citológica'),
 ('Tratamento da GBS', 'Imunoglobulina IV ou plasmaférese'), ('Corticoide na GBS', 'Não funciona'), ('Regra 20/30/40', 'CVF < 20 mL/kg, PImáx > −30, PEmáx < 40 → IOT'),
 ('Miller Fisher', 'Oftalmoplegia, ataxia, arreflexia (anti-GQ1b)'), ('Miastenia: característica', 'Fraqueza fatigável, piora ao longo do dia'), ('Anticorpo da miastenia', 'Antirreceptor de acetilcolina (ou MuSK)'), ('Tumor associado à miastenia', 'Timoma'),
 ('Sintomático da miastenia', 'Piridostigmina'), ('Antibióticos que pioram miastenia', 'Aminoglicosídeos, fluoroquinolonas, macrolídeos'), ('Crise miastênica: tratamento', 'UTI, IgIV ou plasmaférese')],
quest='''1. Homem de 30 anos com fraqueza em pernas que ascendeu para braços em 5 dias, arreflexia global, 3 semanas após diarreia. Qual é o tratamento?
*a) Imunoglobulina IV ou plasmaférese, com monitorização da capacidade vital
b) Prednisona em dose alta
c) Piridostigmina
d) Antibiótico para Campylobacter isolado
e) Observação domiciliar
> Síndrome de Guillain-Barré.

2. Mulher de 28 anos com ptose e diplopia que pioram ao final do dia e melhoram após repouso; reflexos normais. Qual exame de imagem deve ser solicitado após confirmar a hipótese?
a) RM de coluna
*b) TC de tórax (timoma)
c) TC de abdome
d) Cintilografia óssea
e) RM de órbitas apenas
> Miastenia gravis associa-se a timoma.

3. Paciente com miastenia gravis e pneumonia. Qual antibiótico deve ser evitado?
a) Ceftriaxona
b) Amoxicilina
*c) Levofloxacino
d) Cefuroxima
e) Ampicilina
> Fluoroquinolonas podem precipitar crise miastênica.'''))

T.append(dict(
t='Esclerose múltipla', m=N, d='Doença desmielinizante do SNC: surtos, critérios de McDonald 2017, RM, tratamento do surto e modificadores de doença.',
cobre=[(N, 'Esclerose múltipla')],
fig=('fluxo', 'Esclerose múltipla', [
  ('Adulto jovem (mulher 20 a 40 anos) com déficit neurológico subagudo ≥ 24 h', 'sky'),
  ('Neurite óptica, mielite parcial, síndrome de tronco (oftalmoplegia internuclear)', 'lilac'),
  ('RM: lesões periventriculares, justacorticais, infratentoriais, medulares (disseminação no espaço e no tempo)', 'sun'),
  ('Líquor: bandas oligoclonais (substituem disseminação no tempo — McDonald 2017)', 'white'),
  [('Surto: metilprednisolona\n1 g/dia IV por 3 a 5 dias', 'pink'), ('Modificadores de doença:\ninterferon, glatirâmer, fingolimode,\nnatalizumabe, ocrelizumabe...', 'mint')]], 'McDonald 2017 (revisão 2024); PCDT Esclerose Múltipla (MS); ECTRIMS/EAN 2018'),
corpo='''## Conceito
- **Doença inflamatória desmielinizante e neurodegenerativa do SNC**, autoimune; **mulheres jovens**; fatores: baixa vitamina D, EBV, tabagismo, obesidade na adolescência, latitude.
- **Formas:** **remitente-recorrente** (85% no início), secundariamente progressiva, primariamente progressiva.

{FIG}

## Quadro (surto: ≥ 24 h, sem febre/infecção)
- **Neurite óptica:** perda visual monocular subaguda com **dor à movimentação ocular**, defeito pupilar aferente.
- **Mielite parcial:** parestesias, fraqueza, nível sensitivo, **sinal de Lhermitte** (choque ao fletir o pescoço).
- **Tronco/cerebelo:** **oftalmoplegia internuclear** (bilateral em jovem = EM), diplopia, vertigem, ataxia, neuralgia do trigêmeo em jovem.
- **Fenômeno de Uhthoff:** piora transitória com calor/exercício.
- **Outros:** fadiga, disfunção vesical, depressão, alterações cognitivas.

## Diagnóstico (McDonald 2017)
- **Disseminação no espaço** (≥ 2 de 4 áreas na RM: periventricular, justacortical/cortical, infratentorial, medula) **e no tempo** (lesões com e sem realce simultâneas, nova lesão em RM de seguimento, novo surto ou **bandas oligoclonais no líquor**).
- **Excluir diferenciais:** **neuromielite óptica** (anti-aquaporina-4: mielite longitudinalmente extensa ≥ 3 segmentos, neurite óptica grave — alguns tratamentos da EM pioram), MOGAD (anti-MOG), vasculites, lúpus, sarcoidose, deficiência de B12, infecções (HIV, sífilis, HTLV).
- **Síndrome clinicamente isolada:** 1º evento; risco de conversão alto se RM com lesões.

## Tratamento
- **Surto:** **metilprednisolona 1 g/dia IV por 3 a 5 dias** (acelera recuperação, não muda prognóstico); plasmaférese se refratário grave.
- **Modificadores de doença (reduzem surtos e progressão):**
  - plataforma/moderada eficácia: **interferon-β**, **acetato de glatirâmer**, teriflunomida, fumaratos;
  - alta eficácia: **fingolimode** (bradicardia no início), **natalizumabe** (risco de **leucoencefalopatia multifocal progressiva — LEMP**, pesquisar anticorpos anti-JCV), **ocrelizumabe**/ofatumumabe (anti-CD20 — também na primariamente progressiva), alentuzumabe, cladribina.
  - Tendência atual: iniciar alta eficácia precoce em doença ativa.
  - No SUS, o acesso segue o **PCDT** (escalonamento por linhas — conferir).
- **Sintomáticos:** espasticidade (baclofeno), fadiga, bexiga, dor neuropática, depressão; reabilitação; vitamina D.
- **Gestação:** surtos diminuem na gravidez e aumentam no puerpério; planejar drogas.

## ⚠️ Pegadinhas
- **Oftalmoplegia internuclear bilateral em jovem** = EM.
- **Mielite extensa (≥ 3 segmentos) + neurite óptica grave** = neuromielite óptica (anti-AQP4).
- **Natalizumabe + JCV positivo** = risco de LEMP.

## 🎯 Como cai na prova
Mulher de 27 anos com perda visual dolorosa no olho direito há 3 dias e, há 1 ano, parestesias em pernas que melhoraram. RM com lesões periventriculares ovoides e justacorticais. Diagnóstico: **esclerose múltipla** → pulso de metilprednisolona e modificador de doença.

## 📚 Referências
- Thompson AJ et al. Diagnosis of multiple sclerosis: 2017 revisions of the McDonald criteria. Lancet Neurol, 2018 (revisão 2024 — conferir).
- Montalban X et al. ECTRIMS/EAN Guideline on the pharmacological treatment of people with multiple sclerosis. Mult Scler, 2018.
- Brasil. Ministério da Saúde. PCDT Esclerose Múltipla (versão vigente).''',
flash=[('Perfil típico da EM', 'Mulher jovem (20 a 40 anos)'), ('Forma mais comum no início', 'Remitente-recorrente'), ('Neurite óptica: dor', 'À movimentação ocular'),
 ('Sinal de Lhermitte', 'Choque ao fletir o pescoço'), ('Fenômeno de Uhthoff', 'Piora com calor/exercício'), ('Oftalmoplegia internuclear bilateral em jovem', 'Esclerose múltipla'),
 ('Critérios diagnósticos', 'McDonald 2017: disseminação no espaço e no tempo'), ('Líquor na EM', 'Bandas oligoclonais'), ('Tratamento do surto', 'Metilprednisolona 1 g/dia IV por 3 a 5 dias'), ('Risco do natalizumabe', 'LEMP (vírus JC)'),
 ('Anti-CD20 aprovado na forma primariamente progressiva', 'Ocrelizumabe'), ('Mielite extensa ≥ 3 segmentos + neurite óptica grave', 'Neuromielite óptica (anti-AQP4)')],
quest='''1. Mulher de 26 anos com perda visual subaguda no olho esquerdo e dor ao movimentar o olho. RM com lesões periventriculares e infratentoriais, algumas com realce. Qual é o tratamento do episódio agudo?
*a) Metilprednisolona IV em pulso
b) Antibiótico
c) Anticoagulação
d) Aciclovir
e) Apenas observação obrigatória
> Surto de EM (neurite óptica): pulso de corticoide.

2. Qual achado do líquor pode substituir a disseminação no tempo pelos critérios de McDonald 2017?
a) Pleocitose neutrofílica
*b) Bandas oligoclonais
c) Glicose baixa
d) Hemácias
e) Proteína normal
> Bandas oligoclonais específicas do líquor.

3. Paciente com EM em uso de natalizumabe, anti-JCV positivo, desenvolve alterações cognitivas progressivas. Qual complicação deve ser suspeitada?
a) Novo surto de EM apenas
*b) Leucoencefalopatia multifocal progressiva
c) AVC isquêmico
d) Encefalite herpética obrigatoriamente
e) Hidrocefalia
> LEMP é a principal complicação do natalizumabe.'''))

T.append(dict(
t='Transtornos de ansiedade', m=P, d='Transtorno de ansiedade generalizada, pânico, fobias e TOC: critérios, diferenciais orgânicos e tratamento (ISRS + TCC).',
cobre=[(P, 'Transtornos de ansiedade')],
fig=('quadro', 'Transtornos de ansiedade', [
  ('TAG', 'sky', ['Preocupação excessiva ≥ 6 meses', 'Tensão, insônia, irritabilidade, fadiga', 'ISRS/IRSN + TCC']),
  ('Pânico', 'pink', ['Ataques súbitos, pico em 10 min', 'Medo de novos ataques, evitação', 'ISRS + TCC; BZD só curto prazo']),
  ('Fobias', 'sun', ['Específica: exposição (TCC)', 'Social: ISRS + TCC']),
  ('TOC (classificado à parte no DSM-5)', 'lilac', ['Obsessões + compulsões', 'ISRS em dose alta; clomipramina', 'TCC com exposição e prevenção de resposta'])], 'DSM-5-TR; NICE CG113/CG159; ABP; APA'),
corpo='''## Avaliação inicial
- **Excluir causas orgânicas e substâncias:** **hipertireoidismo**, hipoglicemia, arritmias, asma/DPOC, **feocromocitoma**, cafeína, **abstinência** (álcool, benzodiazepínicos), estimulantes, corticoides, broncodilatadores.
- **Avaliar comorbidades:** depressão (muito frequente), uso de álcool, **risco de suicídio**.
- **Escalas:** GAD-7, PHQ-9.

{FIG}

## Transtorno de ansiedade generalizada (TAG)
- **Preocupação excessiva e difícil de controlar** sobre vários temas, **na maioria dos dias por ≥ 6 meses**, com ≥ 3 sintomas: inquietação, fadiga, dificuldade de concentração, irritabilidade, **tensão muscular**, **alteração do sono**.

## Transtorno de pânico
- **Ataques de pânico recorrentes e inesperados:** início súbito, **pico em minutos**; palpitações, sudorese, tremor, dispneia, dor torácica, náusea, tontura, despersonalização, **medo de morrer/enlouquecer**.
- **≥ 1 mês de preocupação** com novos ataques ou mudança de comportamento; associação com **agorafobia**.
- **Primeiro ataque no pronto-socorro:** afastar IAM, TEP, arritmias, hipoglicemia conforme o quadro.

## Fobias
- **Específica** (animais, altura, sangue — esta com resposta vasovagal): **terapia de exposição**.
- **Ansiedade social:** medo de avaliação negativa; ISRS/IRSN + TCC; propranolol só para ansiedade de desempenho pontual.

## TOC
- **Obsessões** (pensamentos intrusivos) e/ou **compulsões** (rituais) que consomem > 1 h/dia ou causam sofrimento.
- **ISRS em doses altas** (resposta mais lenta, 8 a 12 semanas), **clomipramina**; **TCC com exposição e prevenção de resposta**.

## Tratamento geral
- **Psicoterapia (TCC)** tem eficácia comparável aos fármacos; combinar em quadros moderados a graves.
- **1ª linha farmacológica:** **ISRS** (sertralina, escitalopram, paroxetina, fluoxetina) ou **IRSN** (venlafaxina, duloxetina).
  - Iniciar com **dose baixa** (piora inicial de ansiedade), aumentar gradualmente; efeito em **4 a 6 semanas**; manter **6 a 12 meses após remissão**.
  - **< 25 anos:** monitorar ideação suicida no início.
- **Benzodiazepínicos:** **somente curto prazo** (2 a 4 semanas) enquanto o antidepressivo faz efeito; risco de dependência, quedas, sedação (**evitar em idosos e com álcool**).
- **Outros:** pregabalina (TAG), buspirona (TAG), hidroxizina.
- **Hábitos:** exercício, sono, reduzir cafeína e álcool.

## ⚠️ Pegadinhas
- **Primeiro ataque de pânico:** excluir causas cardíacas/endócrinas.
- **Benzodiazepínico não é tratamento de manutenção.**
- **Dose inicial alta de ISRS** pode piorar o pânico.

## 🎯 Como cai na prova
Mulher com episódios súbitos de palpitação, falta de ar e medo de morrer, pico em 10 min, exames cardíacos normais, evita sair sozinha. Diagnóstico: **transtorno de pânico com agorafobia** → **ISRS + TCC** (BZD só por curto prazo).

## 📚 Referências
- American Psychiatric Association. DSM-5-TR, 2022.
- National Institute for Health and Care Excellence. Generalised anxiety disorder and panic disorder in adults: management (CG113, atualizado 2019).
- Bandelow B et al. World Federation of Societies of Biological Psychiatry guidelines for anxiety, obsessive-compulsive and posttraumatic stress disorders. Int J Psychiatry Clin Pract, 2023.''',
flash=[('Duração mínima do TAG', '6 meses'), ('Ataque de pânico: pico', 'Em minutos (~10 min)'), ('Causas orgânicas a excluir na ansiedade', 'Hipertireoidismo, arritmias, hipoglicemia, feocromocitoma, substâncias'),
 ('1ª linha farmacológica na ansiedade', 'ISRS ou IRSN'), ('Tempo para efeito do ISRS', '4 a 6 semanas'), ('Duração do tratamento após remissão', '6 a 12 meses'),
 ('Papel do benzodiazepínico', 'Curto prazo (2 a 4 semanas)'), ('Psicoterapia de escolha', 'Terapia cognitivo-comportamental'), ('Fobia específica: tratamento', 'Terapia de exposição'), ('TOC: farmacoterapia', 'ISRS em doses altas ou clomipramina'),
 ('Escala de rastreio de ansiedade', 'GAD-7'), ('Antidepressivo em < 25 anos', 'Monitorar ideação suicida no início')],
quest='''1. Mulher de 32 anos com preocupação excessiva com trabalho, saúde e família há 1 ano, tensão muscular, insônia e irritabilidade. TSH normal. Qual é o tratamento de primeira linha?
*a) ISRS (ex.: sertralina ou escitalopram) associado a TCC
b) Benzodiazepínico contínuo por tempo indeterminado
c) Antipsicótico típico
d) Lítio
e) Betabloqueador diário como monoterapia
> TAG: ISRS/IRSN e psicoterapia.

2. Homem de 25 anos no PS com palpitação, sudorese, dispneia e medo de morrer de início súbito. Qual é o primeiro passo?
a) Diagnosticar pânico e dar alta com BZD
*b) Excluir causas orgânicas (ECG, glicemia, avaliação clínica) antes de atribuir ao pânico
c) Iniciar antipsicótico
d) Internar em psiquiatria
e) Prescrever ISRS em dose máxima
> O diagnóstico de pânico exige exclusão de causas orgânicas.

3. Qual é o papel dos benzodiazepínicos no transtorno de pânico?
a) Tratamento de manutenção de escolha
*b) Uso por curto prazo enquanto o antidepressivo não faz efeito
c) Contraindicados em qualquer situação
d) Preferidos em idosos
e) Associados ao álcool para potencializar
> Risco de dependência e tolerância.'''))

T.append(dict(
t='Dependência química e síndrome de abstinência alcoólica', m=P, d='Transtorno por uso de álcool e outras substâncias, AUDIT, abstinência (CIWA-Ar), delirium tremens, Wernicke e tratamento.',
cobre=[(P, 'Dependência química e abstinência alcoólica')],
fig=('fluxo', 'Abstinência alcoólica', [
  ('6 a 24 h: tremor, ansiedade, sudorese, taquicardia, insônia', 'sun'),
  ('12 a 48 h: crises convulsivas · alucinose alcoólica (consciência preservada)', 'pink'),
  ('48 a 96 h: DELIRIUM TREMENS — confusão, alucinações, hipertermia, instabilidade autonômica', 'red'),
  ('Benzodiazepínico (diazepam; lorazepam se hepatopatia/idoso) guiado por CIWA-Ar', 'mint'),
  ('TIAMINA antes da glicose · hidratação, eletrólitos (Mg, K, P) · investigar outras causas', 'sky')], 'ASAM 2020 (abstinência alcoólica); ABEAD; Diretrizes AMB; NICE CG100/CG115'),
corpo='''## Transtorno por uso de substâncias
- **DSM-5:** padrão problemático com ≥ 2 de 11 critérios em 12 meses (perda de controle, fissura, prejuízo social, uso arriscado, **tolerância**, **abstinência**). Gravidade: leve (2 a 3), moderado (4 a 5), grave (≥ 6).
- **Rastreio de álcool:** **AUDIT** ou AUDIT-C; **CAGE** (Cut down, Annoyed, Guilty, Eye-opener).
- **Intervenção breve** na APS (modelo FRAMES) e **entrevista motivacional**; estágios de mudança (pré-contemplação → manutenção).
- **Rede de atenção:** **CAPS AD**, grupos de mútua ajuda, redução de danos.

{FIG}

## Síndrome de abstinência alcoólica (SAA)
- **Escala CIWA-Ar** (≥ 8 a 10: tratar; > 15 a 20: grave).
- **Benzodiazepínicos** são o tratamento:
  - **diazepam** (meia-vida longa) — esquema guiado por sintomas ou dose de ataque;
  - **lorazepam ou oxazepam** em **hepatopatas graves e idosos** (metabolização por conjugação).
- **Tiamina 100 a 500 mg IV antes de glicose** (prevenir/tratar **encefalopatia de Wernicke**); reposição de **magnésio**, potássio, fósforo (cuidado com realimentação).
- **Crises convulsivas** da abstinência: benzodiazepínico (**fenitoína não funciona**).
- **Delirium tremens:** UTI, benzodiazepínico em doses altas (fenobarbital/dexmedetomidina em refratários), suporte; mortalidade sem tratamento alta.
- **Antipsicóticos** só como adjuvantes para agitação/alucinações (baixam limiar convulsivo).

## Encefalopatia de Wernicke e Korsakoff
- **Tríade de Wernicke:** **confusão mental, oftalmoparesia/nistagmo, ataxia** (completa em minoria).
- **Tratamento:** **tiamina IV em dose alta** (ex.: 500 mg 8/8 h por 3 dias — esquemas variam).
- **Korsakoff:** amnésia anterógrada com **confabulação** (sequela).

## Tratamento de manutenção do transtorno por uso de álcool
- **Naltrexona** (reduz fissura; evitar em hepatopatia grave e uso de opioides), **acamprosato** (ajustar na DRC), **dissulfiram** (aversivo — só com consentimento e supervisão; reação com álcool), **topiramato**, **baclofeno** (hepatopatas), gabapentina.
- **Psicoterapias** (TCC, entrevista motivacional), grupos (AA).

## Outras substâncias (pontos-chave)
- **Tabaco:** abordagem intensiva + **TRN (adesivo + goma/pastilha)**, **bupropiona**, **vareniclina** (PCDT do tabagismo no SUS).
- **Opioides:** intoxicação → **naloxona**; dependência → **metadona/buprenorfina**.
- **Cocaína/crack:** intoxicação simpaticomimética (dor torácica → **benzodiazepínico**, evitar betabloqueador isolado); sem farmacoterapia aprovada para dependência.
- **Cannabis:** psicose em vulneráveis; síndrome de hiperêmese canabinoide (banhos quentes).

## ⚠️ Pegadinhas
- **Tiamina antes da glicose** no etilista.
- **Convulsão por abstinência** não se trata com fenitoína.
- **Lorazepam/oxazepam** na hepatopatia grave.

## 🎯 Como cai na prova
Etilista internado há 3 dias para cirurgia evolui com desorientação, alucinações visuais, febre, taquicardia e sudorese. Diagnóstico: **delirium tremens** → benzodiazepínico em dose alta, tiamina, UTI.

## 📚 Referências
- American Society of Addiction Medicine. The ASAM Clinical Practice Guideline on Alcohol Withdrawal Management, 2020.
- National Institute for Health and Care Excellence. Alcohol-use disorders: diagnosis and management (CG115) e physical complications (CG100).
- Brasil. Ministério da Saúde. PCDT do Tabagismo (2020) e Guia de cuidado em álcool e outras drogas (CAPS AD).''',
flash=[('Rastreio do uso de álcool', 'AUDIT/AUDIT-C; CAGE'), ('Escala de gravidade da abstinência', 'CIWA-Ar'), ('Tratamento da abstinência alcoólica', 'Benzodiazepínico'),
 ('BZD na hepatopatia grave/idoso', 'Lorazepam ou oxazepam'), ('Janela do delirium tremens', '48 a 96 h após a última dose'), ('Tríade de Wernicke', 'Confusão, oftalmoparesia/nistagmo, ataxia'),
 ('Tiamina e glicose', 'Tiamina antes da glicose'), ('Korsakoff', 'Amnésia anterógrada com confabulação'), ('Convulsão por abstinência: tratar com', 'Benzodiazepínico (não fenitoína)'), ('Fármacos para manter abstinência de álcool', 'Naltrexona, acamprosato, dissulfiram, topiramato'),
 ('Dissulfiram', 'Aversivo; só com consentimento'), ('Fármacos para cessar tabagismo', 'TRN, bupropiona, vareniclina'), ('Serviço de referência no SUS', 'CAPS AD')],
quest='''1. Etilista internado há 2 dias apresenta tremor, sudorese, taquicardia, ansiedade e CIWA-Ar de 18. Qual é o tratamento?
*a) Benzodiazepínico (ex.: diazepam) e tiamina
b) Haloperidol isolado
c) Fenitoína
d) Naltrexona
e) Observação sem medicação
> SAA moderada a grave.

2. Etilista desnutrido chega confuso, com nistagmo e marcha atáxica. Qual é a conduta imediata?
a) Glicose hipertônica isolada
*b) Tiamina IV em dose alta (antes da glicose)
c) Haloperidol
d) TC e aguardar
e) Vitamina B12 IM
> Encefalopatia de Wernicke.

3. Paciente com cirrose avançada e síndrome de abstinência alcoólica. Qual benzodiazepínico é preferível?
a) Diazepam
b) Clordiazepóxido
*c) Lorazepam
d) Flurazepam
e) Clonazepam em dose alta
> Metabolizado por conjugação, sem metabólitos ativos.'''))

T.append(dict(
t='Delirium', m=P, d='Síndrome confusional aguda no adulto e no idoso: CAM, causas, prevenção não farmacológica e uso criterioso de antipsicóticos.',
cobre=[(P, 'Delirium'), ('Geriatria', 'Delirium no idoso')],
fig=('quadro', 'Delirium (CAM)', [
  ('CAM: 1 + 2 + (3 ou 4)', 'sky', ['1. Início agudo e curso flutuante', '2. Desatenção', '3. Pensamento desorganizado', '4. Alteração do nível de consciência']),
  ('Causas (pense em tudo)', 'sun', ['Infecção (ITU, pneumonia), drogas (anticolinérgicos, BZD, opioides)', 'Distúrbios metabólicos, hipóxia, dor, retenção urinária, fecaloma', 'Abstinência, AVC, pós-operatório']),
  ('Manejo', 'mint', ['Tratar a causa', 'Medidas não farmacológicas (HELP)', 'Antipsicótico em dose baixa só se agitação com risco', 'Evitar BZD (exceto abstinência)'])], 'NICE CG103 (2023); AGS 2015; Inouye SK, NEJM/Lancet'),
corpo='''## Conceito
- **Distúrbio agudo da atenção e da consciência**, **flutuante**, causado por condição médica, substância ou abstinência.
- **Muito comum** em idosos internados, UTI e pós-operatório; associado a **maior mortalidade**, institucionalização e declínio cognitivo.
- **Subtipos:** **hiperativo** (agitado), **hipoativo** (o mais comum em idosos e o mais subdiagnosticado — quieto, sonolento), misto.

{FIG}

## Fatores de risco
- **Predisponentes:** **idade avançada**, **demência**, déficit visual/auditivo, fragilidade, comorbidades, delirium prévio, etilismo.
- **Precipitantes:** **infecções**, **drogas** (anticolinérgicos, benzodiazepínicos, opioides, anti-histamínicos, corticoides), cirurgia, **dor**, desidratação, distúrbios eletrolíticos (Na, Ca), hipoglicemia, hipóxia, **retenção urinária**, **constipação**, contenção física, sonda vesical, privação de sono, abstinência.

## Diagnóstico
- **CAM (Confusion Assessment Method):** início agudo/flutuação + desatenção + (pensamento desorganizado **ou** alteração de consciência). **CAM-ICU** em pacientes ventilados; **4AT** como rastreio rápido.
- **Investigar a causa:** exame físico completo, revisão de medicamentos, glicemia, eletrólitos, função renal e hepática, hemograma, urina, radiografia de tórax, gasometria, ECG; TC de crânio se sinais focais, queda/trauma ou sem causa aparente.

## Prevenção e tratamento não farmacológico (HELP)
- **Reorientação** (relógio, calendário, família), **óculos e aparelho auditivo**, **mobilização precoce**, **hidratação e nutrição**, **higiene do sono** (reduzir ruído/luz à noite), evitar contenção e sondas desnecessárias, controle da dor, **revisar medicações**.
- **Previne até 30 a 40%** dos casos.

## Farmacológico
- **Não há droga que trate o delirium em si.**
- **Antipsicótico em dose baixa e por tempo curto** (haloperidol 0,5 a 1 mg; quetiapina) **apenas** se agitação com risco para o paciente/terceiros ou sofrimento intenso.
- **Evitar benzodiazepínicos** (pioram), **exceto** na abstinência alcoólica/benzodiazepínica.
- **Parkinson/corpos de Lewy:** evitar haloperidol (quetiapina em dose baixa).
- **Dexmedetomidina** na UTI pode reduzir delirium em pacientes sedados.

## Delirium × demência
| | Delirium | Demência |
|---|---|---|
| Início | Agudo (horas a dias) | Insidioso (meses a anos) |
| Curso | Flutuante | Progressivo |
| Atenção | **Muito alterada** | Preservada no início |
| Consciência | Alterada | Normal |
| Reversível | Frequentemente | Geralmente não |

## ⚠️ Pegadinhas
- **Delirium hipoativo** é confundido com depressão ou "idoso quietinho".
- **Benzodiazepínico em idoso com delirium** piora o quadro.
- **Retenção urinária e fecaloma** são causas simples e esquecidas.

## 🎯 Como cai na prova
Idosa de 85 anos com demência leve, internada por pneumonia, fica sonolenta e desatenta à tarde e agitada à noite. Diagnóstico: **delirium** → tratar a pneumonia, medidas não farmacológicas, revisar drogas; haloperidol em dose baixa só se agitação perigosa.

## 📚 Referências
- National Institute for Health and Care Excellence. Delirium: prevention, diagnosis and management in hospital and long-term care (CG103, atualização 2023).
- American Geriatrics Society. Postoperative Delirium in Older Adults: Best Practice Statement. J Am Coll Surg, 2015.
- Inouye SK, Westendorp RGJ, Saczynski JS. Delirium in elderly people. Lancet, 2014.''',
flash=[('Definição de delirium', 'Distúrbio agudo e flutuante da atenção e da consciência'), ('Critérios da CAM', 'Início agudo/flutuação + desatenção + (desorganização ou alteração de consciência)'), ('Subtipo mais comum em idosos', 'Hipoativo'),
 ('Principal fator predisponente', 'Demência/idade avançada'), ('Drogas que precipitam delirium', 'Anticolinérgicos, benzodiazepínicos, opioides, anti-histamínicos'), ('Causas esquecidas', 'Retenção urinária e fecaloma'),
 ('Base do tratamento', 'Tratar a causa + medidas não farmacológicas'), ('Antipsicótico no delirium', 'Dose baixa, curto prazo, só com agitação de risco'), ('Benzodiazepínico no delirium', 'Evitar, exceto abstinência'), ('Escala para UTI', 'CAM-ICU'),
 ('Delirium × demência', 'Delirium: agudo, flutuante, desatenção'), ('Programa de prevenção', 'HELP (reorientação, óculos, mobilização, sono)')],
quest='''1. Idoso de 82 anos internado por ITU torna-se desatento, com fala desorganizada e sonolência que flutua ao longo do dia. Qual é o diagnóstico?
*a) Delirium
b) Demência de Alzheimer
c) Depressão maior
d) Esquizofrenia tardia
e) AVC obrigatoriamente
> Critérios da CAM preenchidos.

2. Qual é a medida com maior evidência para prevenir delirium em idosos internados?
a) Haloperidol profilático
b) Benzodiazepínico noturno
*c) Intervenções não farmacológicas multicomponentes (reorientação, sono, mobilização, óculos/aparelho auditivo)
d) Contenção física
e) Sonda vesical de rotina
> Programas como o HELP reduzem incidência.

3. Idosa com delirium hiperativo agitada, arrancando acessos, com risco de queda. Qual é a conduta farmacológica mais adequada, após medidas não farmacológicas?
a) Diazepam IV em dose alta
*b) Haloperidol em dose baixa, por tempo curto
c) Prometazina
d) Fenobarbital
e) Amitriptilina
> Antipsicótico em dose baixa quando há risco; evitar BZD.'''))

T.append(dict(
t='Transtorno bipolar', m=P, d='Episódios maníacos, hipomaníacos e depressivos, diagnóstico diferencial, estabilizadores de humor e cuidados com lítio e valproato.',
cobre=[(P, 'Transtorno bipolar')],
fig=('quadro', 'Transtorno bipolar', [
  ('Mania (tipo I)', 'red', ['≥ 7 dias (ou internação)', 'Euforia/irritabilidade, ↓ necessidade de sono', 'Grandiosidade, fuga de ideias, gastos', 'Prejuízo grave; pode ter psicose']),
  ('Hipomania (tipo II)', 'sun', ['≥ 4 dias', 'Sem prejuízo grave, sem psicose', 'Tipo II = hipomania + depressão maior']),
  ('Tratamento', 'mint', ['Mania: lítio/valproato + antipsicótico atípico', 'Depressão bipolar: quetiapina, lurasidona, lamotrigina', 'EVITAR antidepressivo em monoterapia'])], 'CANMAT/ISBD 2018; DSM-5-TR; ABP'),
corpo='''## Conceitos
- **Tipo I:** pelo menos **1 episódio maníaco** (depressão frequente, mas não obrigatória).
- **Tipo II:** **hipomania + depressão maior** (sem mania).
- **Ciclotimia:** oscilações sub-limiares por ≥ 2 anos.
- **Início:** adulto jovem; forte componente genético; **alto risco de suicídio**.

{FIG}

## Episódio maníaco (DSM-5)
- **Humor elevado/expansivo ou irritável + energia aumentada**, ≥ 7 dias (ou qualquer duração se internação), com ≥ 3 (4 se só irritável): **grandiosidade**, **redução da necessidade de sono**, **logorreia**, **fuga de ideias**, distratibilidade, aumento de atividades, **comportamento de risco** (gastos, sexo).
- **Excluir:** drogas (**corticoide**, estimulantes, cocaína, **antidepressivos**), hipertireoidismo, lesões frontais.
- **Virada maníaca** induzida por antidepressivo sugere bipolaridade.

## Depressão bipolar × unipolar
- Pistas de bipolaridade: **início precoce**, história familiar de bipolar, **sintomas atípicos** (hipersonia, hiperfagia), depressão pós-parto, psicose, **virada com antidepressivo**, múltiplos episódios → **perguntar sobre hipomania** em toda depressão.

## Tratamento
- **Mania aguda:** **lítio** ou **valproato** e/ou **antipsicótico atípico** (quetiapina, olanzapina, risperidona, aripiprazol); combinação em casos graves; **suspender antidepressivo**; ECT em refratários/gestação.
- **Depressão bipolar:** **quetiapina**, **lurasidona**, lamotrigina, lítio, cariprazina; **antidepressivo nunca em monoterapia** (risco de virada e ciclagem rápida).
- **Manutenção:** **lítio** (padrão-ouro; **reduz suicídio**), valproato, lamotrigina (previne depressão), quetiapina, aripiprazol.
- **Psicoeducação**, regularidade do sono, evitar álcool/drogas.

## Lítio
- **Janela terapêutica estreita:** litemia **0,6 a 1,2 mEq/L** (manutenção 0,6 a 0,8); dosar 12 h após a dose.
- **Efeitos:** tremor fino, poliúria (**diabetes insípido nefrogênico**), **hipotireoidismo**, hipercalcemia, ganho de peso, acne, DRC com uso prolongado; **teratogênico (anomalia de Ebstein)**.
- **Monitorizar:** litemia, **creatinina**, **TSH**, cálcio.
- **Intoxicação:** tremor grosseiro, ataxia, disartria, confusão, vômitos, diarreia, convulsões, arritmias → suspender, hidratação, **hemodiálise** nos graves.
- **Interações que elevam o lítio:** **tiazídicos**, **IECA/BRA**, **AINE**, desidratação.

## Valproato e outros
- **Valproato:** hepatotoxicidade, pancreatite, trombocitopenia, ganho de peso, SOP; **altamente teratogênico (defeitos do tubo neural, autismo)** — **evitar em mulheres em idade fértil**.
- **Lamotrigina:** titulação lenta pelo risco de **SSJ** (mais com valproato associado).
- **Carbamazepina:** indutor enzimático, hiponatremia, agranulocitose, SSJ (HLA-B*15:02).

## ⚠️ Pegadinhas
- **Antidepressivo isolado no bipolar** = risco de virada maníaca.
- **Lítio + tiazídico/AINE/IECA** = intoxicação.
- **Valproato na mulher em idade fértil** = evitar.

## 🎯 Como cai na prova
Jovem há 10 dias sem dormir, eufórico, fazendo compras enormes, falando sem parar e com ideias de grandeza. Diagnóstico: **episódio maníaco (bipolar tipo I)** → **lítio ou valproato + antipsicótico atípico**; internação se risco.

## 📚 Referências
- Yatham LN et al. Canadian Network for Mood and Anxiety Treatments (CANMAT) and International Society for Bipolar Disorders (ISBD) 2018 guidelines for the management of patients with bipolar disorder. Bipolar Disord, 2018.
- American Psychiatric Association. DSM-5-TR, 2022.
- Malhi GS et al. The 2020 Royal Australian and New Zealand College of Psychiatrists clinical practice guidelines for mood disorders. Aust N Z J Psychiatry, 2021.''',
flash=[('Bipolar tipo I', '≥ 1 episódio maníaco'), ('Bipolar tipo II', 'Hipomania + depressão maior'), ('Duração mínima da mania', '7 dias (ou internação)'),
 ('Duração mínima da hipomania', '4 dias'), ('Antidepressivo em monoterapia no bipolar', 'Evitar (virada maníaca)'), ('Padrão-ouro na manutenção', 'Lítio (reduz suicídio)'),
 ('Litemia terapêutica', '0,6 a 1,2 mEq/L'), ('Efeitos do lítio', 'Tremor, diabetes insípido nefrogênico, hipotireoidismo, hipercalcemia'), ('Drogas que elevam o lítio', 'Tiazídicos, IECA/BRA, AINE'), ('Teratogenicidade do lítio', 'Anomalia de Ebstein'),
 ('Valproato na mulher em idade fértil', 'Evitar (teratogênico)'), ('Depressão bipolar: opções', 'Quetiapina, lurasidona, lamotrigina'), ('Risco da lamotrigina', 'SSJ (titular lentamente)')],
quest='''1. Jovem de 23 anos há 10 dias dormindo 2 horas por noite, eufórico, com gastos excessivos, fala acelerada e ideias de grandeza. Qual é o tratamento?
*a) Estabilizador de humor (lítio ou valproato) e/ou antipsicótico atípico
b) ISRS em dose alta
c) Benzodiazepínico isolado por meses
d) Psicoterapia isolada
e) Bupropiona
> Episódio maníaco: estabilizador e/ou antipsicótico.

2. Paciente em uso de lítio inicia hidroclorotiazida e desenvolve tremor grosseiro, ataxia, diarreia e confusão. Qual é a hipótese?
a) Progressão da doença
*b) Intoxicação por lítio por redução da excreção renal
c) Hipotireoidismo
d) AVC
e) Síndrome serotoninérgica
> Tiazídicos elevam a litemia.

3. Paciente com depressão e história de episódio de hipomania. Qual conduta deve ser evitada?
a) Quetiapina
b) Lamotrigina
*c) Antidepressivo em monoterapia
d) Psicoeducação
e) Lurasidona
> Risco de virada maníaca e ciclagem rápida.'''))

T.append(dict(
t='Esquizofrenia e psicoses', m=P, d='Sintomas positivos e negativos, primeiro episódio psicótico, causas secundárias, antipsicóticos e clozapina.',
cobre=[(P, 'Esquizofrenia e psicoses')],
fig=('quadro', 'Esquizofrenia', [
  ('Sintomas positivos', 'red', ['Delírios (persecutórios, referência)', 'Alucinações auditivas (vozes comentando)', 'Discurso e comportamento desorganizados']),
  ('Sintomas negativos e cognitivos', 'sky', ['Embotamento afetivo, alogia, avolição', 'Isolamento social', 'Déficit de atenção e memória de trabalho']),
  ('Diagnóstico (DSM-5)', 'sun', ['≥ 2 sintomas (1 positivo) por ≥ 1 mês', 'Sinais contínuos ≥ 6 meses', '< 1 mês: psicótico breve; 1 a 6 meses: esquizofreniforme'])], 'DSM-5-TR; APA 2020; NICE CG178; ABP'),
corpo='''## Epidemiologia
- ~**1%** da população; início no fim da adolescência/início da vida adulta (homens mais cedo).
- **Fatores:** genética, complicações obstétricas, **uso de cannabis** na adolescência, urbanicidade, migração.
- **Suicídio** (5 a 10%) e **mortalidade cardiovascular** elevados.

{FIG}

## Primeiro episódio psicótico
- **Excluir causas secundárias:**
  - **substâncias** (cannabis, cocaína, anfetaminas, alucinógenos, álcool, corticoide, levodopa);
  - **médicas**: delirium, encefalites (anti-NMDA em jovens), epilepsia do lobo temporal, tumores, hipertireoidismo, lúpus, **HIV, sífilis**, deficiência de B12, Wilson.
- **Exames:** hemograma, glicemia, eletrólitos, função renal/hepática/tireoidiana, **toxicológico**, VDRL, HIV, B12; neuroimagem e EEG conforme quadro.
- **Avaliar risco** de suicídio/agressividade.

## Tratamento
- **Antipsicótico** (atípicos de 1ª escolha pelo perfil; escolha guiada por efeitos adversos):
  - **risperidona**, **olanzapina**, quetiapina, **aripiprazol**, ziprasidona, paliperidona; típicos: haloperidol, clorpromazina;
  - **dose mínima eficaz**; avaliar resposta em 2 a 6 semanas;
  - **manutenção prolongada** (ao menos 1 a 2 anos após o 1º episódio; recaídas frequentes sem tratamento);
  - **injetáveis de longa ação** (haloperidol decanoato, paliperidona, aripiprazol) se má adesão.
- **Esquizofrenia resistente** (falha de 2 antipsicóticos em dose e tempo adequados): **clozapina** — única com superioridade comprovada e **reduz suicídio**; risco de **agranulocitose** (hemograma periódico), miocardite, convulsões, sialorreia, constipação grave, síndrome metabólica.
- **Psicossociais:** psicoeducação familiar, TCC para psicose, reabilitação, **CAPS**, emprego apoiado.

## Efeitos adversos dos antipsicóticos
- **Extrapiramidais (típicos, risperidona em dose alta):** distonia aguda (**biperideno**), acatisia (propranolol), parkinsonismo, **discinesia tardia** (movimentos orofaciais — valbenazina/tetrabenazina; trocar para clozapina/quetiapina).
- **Metabólicos (olanzapina, clozapina, quetiapina):** ganho de peso, diabetes, dislipidemia → monitorar.
- **Hiperprolactinemia** (risperidona, típicos), **QT longo** (ziprasidona, haloperidol IV), sedação, hipotensão ortostática.
- **Síndrome neuroléptica maligna:** **febre, rigidez "em cano de chumbo", alteração mental, instabilidade autonômica, CPK muito alta** → suspender antipsicótico, suporte, resfriamento, **dantroleno/bromocriptina**.

## ⚠️ Pegadinhas
- **Primeiro surto psicótico:** excluir causas orgânicas e drogas.
- **Clozapina** só após falha de 2 antipsicóticos; hemograma obrigatório.
- **SNM × síndrome serotoninérgica:** SNM tem rigidez em cano de chumbo e início lento; serotoninérgica tem clônus e hiper-reflexia, início rápido.

## 🎯 Como cai na prova
Paciente com esquizofrenia em uso de haloperidol há 2 semanas com febre de 40 °C, rigidez generalizada, confusão, PA lábil e CPK 12.000. Diagnóstico: **síndrome neuroléptica maligna** → suspender haloperidol, suporte intensivo, dantroleno/bromocriptina.

## 📚 Referências
- American Psychiatric Association. Practice Guideline for the Treatment of Patients With Schizophrenia. 3rd ed., 2020.
- National Institute for Health and Care Excellence. Psychosis and schizophrenia in adults: prevention and management (CG178).
- Howes OD et al. Treatment-Resistant Schizophrenia: TRRIP Working Group Consensus Guidelines. Am J Psychiatry, 2017.''',
flash=[('Sintomas positivos', 'Delírios, alucinações, desorganização'), ('Sintomas negativos', 'Embotamento, alogia, avolição, isolamento'), ('Duração para esquizofrenia', '≥ 6 meses de sinais contínuos'),
 ('Psicótico breve × esquizofreniforme', '< 1 mês × 1 a 6 meses'), ('Droga associada a psicose em jovens', 'Cannabis'), ('Esquizofrenia resistente', 'Clozapina'),
 ('Risco da clozapina', 'Agranulocitose (hemograma periódico)'), ('Distonia aguda: tratamento', 'Biperideno'), ('Discinesia tardia', 'Movimentos orofaciais involuntários com uso crônico'), ('SNM: quadro', 'Febre, rigidez em cano de chumbo, confusão, disautonomia, CPK alta'),
 ('SNM: tratamento', 'Suspender antipsicótico, suporte, dantroleno/bromocriptina'), ('Antipsicóticos com mais efeito metabólico', 'Olanzapina e clozapina'), ('Antipsicótico injetável de longa ação', 'Para má adesão')],
quest='''1. Jovem de 20 anos com alucinações auditivas, delírios persecutórios e isolamento social há 8 meses. Antes de confirmar esquizofrenia, o que deve ser feito?
*a) Excluir causas orgânicas e uso de substâncias (toxicológico, exames laboratoriais, avaliação neurológica)
b) Iniciar clozapina imediatamente
c) Eletroconvulsoterapia
d) Internação obrigatória por 6 meses
e) Nada, o diagnóstico é clínico e dispensa exames
> Psicoses secundárias precisam ser excluídas no primeiro episódio.

2. Paciente com esquizofrenia sem resposta a risperidona e olanzapina em doses e tempos adequados. Qual é a conduta?
a) Associar três antipsicóticos
*b) Iniciar clozapina com monitorização do hemograma
c) Suspender todos os antipsicóticos
d) Benzodiazepínico isolado
e) Lítio isolado
> Esquizofrenia resistente.

3. Após dose de haloperidol, jovem apresenta contração sustentada do pescoço e desvio ocular para cima. Qual é o tratamento?
a) Dantroleno
*b) Biperideno (anticolinérgico)
c) Propranolol
d) Mais haloperidol
e) Bromocriptina
> Distonia aguda.'''))

T.append(dict(
t='Psicofármacos: antidepressivos, ansiolíticos e estabilizadores', m=P, d='Classes, escolha e efeitos adversos de antidepressivos, benzodiazepínicos e estabilizadores; síndrome serotoninérgica e interações.',
cobre=[(P, 'Psicofármacos')],
fig=('quadro', 'Antidepressivos: perfis', [
  ('ISRS', 'mint', ['Sertralina, escitalopram, fluoxetina, paroxetina', '1ª linha; disfunção sexual, náusea, hiponatremia', 'Sangramento com AINE/anticoagulante']),
  ('IRSN e atípicos', 'sky', ['Venlafaxina/duloxetina (dor), HAS', 'Bupropiona: sem disfunção sexual; baixa limiar convulsivo', 'Mirtazapina: sono e apetite']),
  ('Tricíclicos', 'sun', ['Amitriptilina, nortriptilina, clomipramina', 'Anticolinérgicos, hipotensão, QRS largo', 'Letais na overdose (bicarbonato)']),
  ('IMAO', 'red', ['Tranilcipromina', 'Crise hipertensiva com tiramina', 'Intervalo de washout com ISRS'])], 'CANMAT 2023 (depressão); Stahl; Maudsley Prescribing Guidelines 15ª ed.'),
corpo='''## Antidepressivos — princípios
- **Eficácia semelhante** entre classes; escolha por **perfil de efeitos**, comorbidades, interações, custo, resposta prévia.
- **Latência de 2 a 4 semanas** (resposta plena em 6 a 8); **adequar dose antes de trocar**.
- **Duração:** 6 a 12 meses após remissão no 1º episódio; prolongada se recorrente.
- **Suspensão gradual** (síndrome de descontinuação — paroxetina e venlafaxina principalmente).
- **< 25 anos:** alerta de ideação suicida no início.

{FIG}

## Efeitos adversos relevantes
- **ISRS:** náuseas, **disfunção sexual**, insônia ou sonolência, **hiponatremia (SIADH — idosos)**, **risco de sangramento** (com AINE/anticoagulantes), **QT longo** (citalopram/escitalopram em doses altas), acatisia.
- **Venlafaxina:** **HAS** em doses altas. **Duloxetina:** útil em dor neuropática/fibromialgia.
- **Bupropiona:** **sem disfunção sexual ou ganho de peso**; ajuda a parar de fumar; **contraindicada** em epilepsia e **transtornos alimentares** (convulsões).
- **Mirtazapina:** sedação e **aumento do apetite** (útil em idosos com insônia/anorexia).
- **Tricíclicos:** anticolinérgicos (boca seca, constipação, retenção urinária, confusão), **hipotensão ortostática**, **arritmias/QRS largo**; **overdose letal** → **bicarbonato de sódio**; evitar em idosos (Beers).
- **IMAO:** **crise hipertensiva** com alimentos ricos em **tiramina** (queijos curados, embutidos, vinho); interações graves.

## Síndrome serotoninérgica
- **Combinação de serotoninérgicos** (ISRS + tramadol, triptanos, linezolida, IMAO, ondansetrona, metadona, fentanil, lítio).
- **Início rápido (horas):** **agitação**, **hipertermia**, diaforese, taquicardia, **clônus** (induzível/ocular), **hiper-reflexia**, midríase, diarreia.
- **Critérios de Hunter** (clônus é central).
- **Tratamento:** suspender as drogas, **benzodiazepínico**, resfriamento, **ciproeptadina**; UTI nos graves.

## Benzodiazepínicos e hipnóticos
- **Usos:** ansiedade aguda, crise convulsiva, abstinência alcoólica, sedação.
- **Riscos:** dependência, tolerância, **quedas e fraturas em idosos**, prejuízo cognitivo, **depressão respiratória** (com opioides/álcool).
- **Retirada gradual** (convulsões e abstinência se abrupta).
- **Intoxicação:** suporte; **flumazenil** com cautela (convulsões em usuários crônicos).
- **Insônia crônica:** **TCC para insônia** é 1ª linha; hipnóticos (zolpidem) por curto prazo.

## Estabilizadores e antipsicóticos
- **Lítio, valproato, lamotrigina, carbamazepina** (ver transtorno bipolar).
- **Antipsicóticos** (ver esquizofrenia): extrapiramidais, metabólicos, SNM.

## Gestação e lactação (linhas gerais)
- **Sertralina** é das mais estudadas na gestação e lactação; **paroxetina** evitada no 1º trimestre (cardiopatia); **valproato** contraindicado; lítio com monitorização especializada. Sempre pesar risco da doença não tratada.

## ⚠️ Pegadinhas
- **ISRS + tramadol** = risco de síndrome serotoninérgica.
- **Bupropiona em bulímica** = convulsão.
- **Tricíclico em overdose:** QRS > 100 ms → bicarbonato.

## 🎯 Como cai na prova
Paciente em uso de fluoxetina recebe tramadol e evolui com agitação, febre, sudorese, clônus e hiper-reflexia. Diagnóstico: **síndrome serotoninérgica** → suspender, benzodiazepínico, ciproeptadina.

## 📚 Referências
- Lam RW et al. Canadian Network for Mood and Anxiety Treatments (CANMAT) 2023 Update on Clinical Guidelines for Management of Major Depressive Disorder in Adults. Can J Psychiatry, 2024.
- Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry. 15ª ed. Wiley, 2025.
- Boyer EW, Shannon M. The Serotonin Syndrome. N Engl J Med, 2005.''',
flash=[('Latência dos antidepressivos', '2 a 4 semanas (pleno em 6 a 8)'), ('1ª linha na depressão/ansiedade', 'ISRS'), ('ISRS em idoso: eletrólito', 'Hiponatremia (SIADH)'),
 ('Antidepressivo sem disfunção sexual', 'Bupropiona'), ('Contraindicação da bupropiona', 'Epilepsia e transtornos alimentares'), ('Antidepressivo que aumenta sono e apetite', 'Mirtazapina'),
 ('IRSN útil em dor neuropática', 'Duloxetina'), ('Overdose de tricíclico', 'QRS largo → bicarbonato de sódio'), ('IMAO + tiramina', 'Crise hipertensiva'), ('Síndrome serotoninérgica: achado central', 'Clônus e hiper-reflexia'),
 ('Tratamento da síndrome serotoninérgica', 'Suspender, benzodiazepínico, ciproeptadina'), ('Insônia crônica: 1ª linha', 'TCC para insônia'), ('Antidepressivo preferido na lactação', 'Sertralina')],
quest='''1. Paciente em uso de sertralina recebe tramadol para dor e evolui com agitação, febre de 39 °C, sudorese, clônus e hiper-reflexia. Qual é o diagnóstico?
*a) Síndrome serotoninérgica
b) Síndrome neuroléptica maligna
c) Hipertermia maligna
d) Intoxicação anticolinérgica
e) Abstinência alcoólica
> Clônus e hiper-reflexia após combinação serotoninérgica.

2. Paciente com depressão e bulimia nervosa. Qual antidepressivo está contraindicado?
a) Fluoxetina
b) Sertralina
*c) Bupropiona
d) Escitalopram
e) Mirtazapina
> Risco aumentado de convulsões.

3. Paciente chega após ingestão de grande quantidade de amitriptilina, com QRS de 140 ms e hipotensão. Qual é o tratamento específico?
a) Flumazenil
*b) Bicarbonato de sódio IV
c) Naloxona
d) Fisostigmina de rotina
e) Amiodarona
> Bloqueio de canais de sódio na intoxicação por tricíclicos.'''))

T.append(dict(
t='Transtornos alimentares', m=P, d='Anorexia nervosa, bulimia e compulsão alimentar: critérios, complicações clínicas, critérios de internação e síndrome de realimentação.',
cobre=[(P, 'Transtornos alimentares')],
fig=('quadro', 'Transtornos alimentares', [
  ('Anorexia nervosa', 'red', ['Restrição com peso muito baixo', 'Medo intenso de engordar, distorção de imagem', 'Bradicardia, hipotensão, amenorreia, osteopenia', 'Maior mortalidade entre os transtornos psiquiátricos']),
  ('Bulimia nervosa', 'sun', ['Compulsão + compensação (vômitos, laxantes)', 'Peso normal ou sobrepeso', 'Hipocalemia, alcalose, sinal de Russell, parotidomegalia', 'TCC + fluoxetina']),
  ('Compulsão alimentar', 'sky', ['Compulsão sem compensação', 'Associada à obesidade', 'TCC; lisdexanfetamina, topiramato'])], 'DSM-5-TR; APA 2023; NICE NG69 (2017/2020)'),
corpo='''## Anorexia nervosa
- **Restrição alimentar** com **peso significativamente baixo**, **medo intenso de ganhar peso**, **distorção da imagem corporal**; subtipos **restritivo** e **compulsão/purgação**.
- **Gravidade (adultos, IMC):** leve ≥ 17; moderada 16 a 16,99; grave 15 a 15,99; extrema < 15.
- **Complicações:** **bradicardia**, hipotensão, **QT longo/arritmias**, hipotermia, **amenorreia** (hipogonadismo hipotalâmico), **osteopenia/osteoporose**, lanugo, pele seca, anemia/leucopenia, hipoglicemia, elevação de transaminases, constipação; **mortalidade mais alta** entre transtornos psiquiátricos (inanição e suicídio).

{FIG}

## Bulimia nervosa
- **Episódios de compulsão** + **comportamentos compensatórios** (vômitos, laxantes, diuréticos, jejum, exercício) ≥ 1×/semana por 3 meses; autoavaliação muito influenciada pelo peso.
- **Peso geralmente normal.**
- **Sinais:** **sinal de Russell** (calosidade no dorso das mãos), **hipertrofia de parótidas**, **erosão dentária**, lesões orais.
- **Laboratório:** **hipocalemia**, **alcalose metabólica hipoclorêmica** (vômitos), amilase elevada (salivar).

## Transtorno de compulsão alimentar
- Compulsões recorrentes **sem comportamento compensatório**, com sofrimento; **o mais prevalente**; associado a obesidade.

## Tratamento
- **Equipe multiprofissional** (psiquiatria, psicologia, nutrição, clínica).
- **Anorexia:** **reabilitação nutricional** e restauração do peso; psicoterapia (**terapia familiar — modelo Maudsley** em adolescentes; TCC-E em adultos); **sem fármaco com eficácia robusta** (olanzapina em dose baixa em casos selecionados).
- **Bulimia:** **TCC** (1ª linha) + **fluoxetina 60 mg/dia** (aprovada); corrigir eletrólitos.
- **Compulsão alimentar:** TCC; **lisdexanfetamina** (aprovada nos EUA), topiramato.
- **Evitar bupropiona** (convulsões).

## Critérios de internação (anorexia — linhas gerais)
- **IMC < 15** (ou < 75% do peso esperado), **FC < 40 a 50 bpm**, PA < 90/60, **hipotermia**, **distúrbios eletrolíticos** (K < 3, P baixo), **síncope**, arritmias, recusa alimentar completa, **risco de suicídio**, falha ambulatorial.

## Síndrome de realimentação
- Ao reintroduzir nutrição em desnutridos graves: insulina → entrada intracelular de **fósforo**, potássio e magnésio → **hipofosfatemia** (principal), arritmias, IC, insuficiência respiratória, convulsões.
- **Prevenção:** iniciar com **calorias moderadas e progressão cuidadosa**, **tiamina**, monitorar e repor **fósforo, K, Mg** diariamente na 1ª semana (ver Nutrologia).

## ⚠️ Pegadinhas
- **Bulímica com peso normal** e hipocalemia: pensar em vômitos autoinduzidos.
- **Realimentação rápida** de anoréxica grave = hipofosfatemia potencialmente fatal.
- **Bupropiona contraindicada.**

## 🎯 Como cai na prova
Adolescente de 16 anos com IMC 14,5, amenorreia, bradicardia de 38 bpm e medo intenso de engordar. Conduta: **internação**, realimentação cuidadosa com monitorização de fósforo/K/Mg e tiamina, terapia familiar.

## 📚 Referências
- American Psychiatric Association. Practice Guideline for the Treatment of Patients With Eating Disorders. 4th ed., 2023.
- National Institute for Health and Care Excellence. Eating disorders: recognition and treatment (NG69), 2017/2020.
- Treasure J, Duarte TA, Schmidt U. Eating disorders. Lancet, 2020.''',
flash=[('Anorexia nervosa: critérios', 'Restrição com peso baixo, medo de engordar, distorção de imagem'), ('Gravidade extrema da anorexia', 'IMC < 15'), ('Transtorno psiquiátrico com maior mortalidade', 'Anorexia nervosa'),
 ('Bulimia: peso', 'Geralmente normal'), ('Sinal de Russell', 'Calosidade no dorso das mãos (vômitos)'), ('Distúrbio ácido-base da bulimia', 'Alcalose metabólica hipoclorêmica com hipocalemia'),
 ('Transtorno alimentar mais prevalente', 'Compulsão alimentar'), ('Fármaco aprovado na bulimia', 'Fluoxetina 60 mg/dia'), ('Terapia na anorexia do adolescente', 'Terapia familiar (Maudsley)'), ('Eletrólito chave da realimentação', 'Fósforo (hipofosfatemia)'),
 ('Antidepressivo contraindicado', 'Bupropiona'), ('Critérios de internação', 'IMC < 15, FC < 40 a 50, hipotensão, hipotermia, eletrólitos, risco de suicídio')],
quest='''1. Jovem de 19 anos com peso normal, episódios de compulsão seguidos de vômitos autoinduzidos, calosidades no dorso das mãos e K 2,9. Qual é o tratamento de primeira linha?
*a) TCC associada a fluoxetina, com correção do potássio
b) Bupropiona
c) Internação compulsória e dieta zero
d) Antipsicótico típico
e) Laxantes para controle de peso
> Bulimia nervosa.

2. Adolescente com anorexia grave (IMC 13) é internada para realimentação. Qual é o principal distúrbio a monitorar nos primeiros dias?
a) Hipernatremia
*b) Hipofosfatemia (síndrome de realimentação)
c) Hipercalemia
d) Hipercalcemia
e) Hiperglicemia isolada
> A insulina leva o fósforo para dentro das células.

3. Qual achado é indicação de internação em paciente com anorexia nervosa?
a) IMC 18
*b) Frequência cardíaca de 38 bpm com hipotensão
c) Amenorreia isolada
d) Medo de engordar
e) Prática de exercícios
> Instabilidade hemodinâmica indica internação.'''))
