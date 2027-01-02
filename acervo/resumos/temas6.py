# Lote 1 — Cirurgia, Urgência, Psiquiatria, Neurocirurgia e Medicina Baseada em Evidências
T = []

T.append(dict(
t='Apendicite aguda', m='Cirurgia Geral', d='Quadro clínico, escore de Alvarado, exame de imagem por perfil e tratamento.',
fig=('fluxo', 'Suspeita de apendicite', [
  ('Dor periumbilical que migra para a fossa ilíaca direita,\nanorexia, náuseas, febre baixa, leucocitose', 'sky'),
  ('Escore de Alvarado (0 a 10): estratifica a probabilidade', 'white'),
  [('Criança e gestante:\nultrassom primeiro\n(RM na gestante se inconclusivo)', 'mint'), ('Adulto com dúvida:\ntomografia de abdome', 'sun')],
  [('Não complicada:\napendicectomia (de preferência laparoscópica)\nou antibiótico em casos selecionados', 'lime'), ('Abscesso/plastrão:\nantibiótico ± drenagem percutânea', 'lilac'), ('Peritonite difusa:\ncirurgia de urgência', 'red')]], 'WSES Jerusalem guidelines 2020; ATLS/cirurgia geral'),
corpo='''## Quadro clínico
- **Causa mais comum de abdome agudo cirúrgico**, com pico entre 10 e 30 anos.
- **Sequência típica:**
  1. dor **periumbilical** ou epigástrica;
  2. **migração** para a **fossa ilíaca direita** (ponto de McBurney);
  3. **anorexia** (muito comum), náuseas e vômitos depois da dor;
  4. febre baixa.

### Sinais
| Sinal | Como pesquisar |
|---|---|
| **Blumberg** | Dor à descompressão brusca em McBurney |
| **Rovsing** | Dor na FID ao comprimir a fossa ilíaca esquerda |
| **Psoas** | Dor à extensão passiva da coxa direita (apêndice retrocecal) |
| **Obturador** | Dor à rotação interna da coxa fletida (apêndice pélvico) |

## Escore de Alvarado (MANTRELS)
| Item | Pontos |
|---|---|
| Migração da dor para a FID | 1 |
| Anorexia | 1 |
| Náuseas ou vômitos | 1 |
| Dor (defesa) na FID | 2 |
| Descompressão dolorosa | 1 |
| Febre (≥ 37,3 °C) | 1 |
| Leucocitose | 2 |
| Desvio à esquerda | 1 |

- **Interpretação:** **≤ 4** torna a apendicite pouco provável; **≥ 7** torna muito provável; os valores intermediários pedem imagem.
- **Outros escores:** AIR e, em crianças, PAS.

{FIG}

## Tratamento
- **Apendicectomia**, de preferência **laparoscópica**, com antibiótico profilático.
  - Apendicite não complicada: profilaxia de dose única.
  - Complicada: antibiótico terapêutico por alguns dias.
- **Antibiótico sem cirurgia:**
  - opção em **casos selecionados** de apendicite não complicada confirmada por TC, sem apendicolito (estudo CODA);
  - risco de recorrência de cerca de 30 a 40% em alguns anos.
- **Plastrão ou abscesso localizado:** tratamento conservador com antibiótico ± **drenagem percutânea**.
- **Após tratamento conservador em maiores de 40 anos:** considerar **colonoscopia**, pelo risco de neoplasia.

## ⚠️ Pegadinhas
- **Idosos, gestantes e crianças pequenas:** quadro atípico e maior risco de perfuração.
- **Na gestante**, o apêndice sobe com o útero. A dor pode ficar no **flanco ou no hipocôndrio direito**.
- **Ultrassom normal não exclui** apendicite se a suspeita continua alta.
- **Dor na FID em mulher jovem:**
  - faça **β-hCG** (gravidez ectópica);
  - pense em doença inflamatória pélvica e torção ovariana.

## 🎯 Como cai na prova
Jovem com dor migratória para a FID, Blumberg positivo, febre de 37,8 °C e leucocitose (Alvarado de 8). Resposta: **apendicectomia**, sem necessidade de TC.

## 📚 Referências
- Di Saverio S et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg, 2020.
- CODA Collaborative. A Randomized Trial Comparing Antibiotics with Appendectomy for Appendicitis. N Engl J Med, 2020.''',
flash=[('Sequência clássica da dor na apendicite', 'Periumbilical que migra para a fossa ilíaca direita'), ('Sinal de Blumberg', 'Dor à descompressão brusca em McBurney'), ('Sinal de Rovsing', 'Dor na FID ao comprimir a FIE'),
 ('Sinal do psoas sugere apêndice', 'Retrocecal'), ('Sinal do obturador sugere apêndice', 'Pélvico'), ('Alvarado ≥ 7', 'Apendicite muito provável'),
 ('Exame de imagem inicial na criança e na gestante', 'Ultrassom'), ('Exame de imagem no adulto com dúvida', 'Tomografia de abdome'), ('Plastrão apendicular', 'Antibiótico ± drenagem percutânea'), ('Exame obrigatório em mulher jovem com dor na FID', 'β-hCG')],
quest='''1. Homem de 22 anos com dor periumbilical há 18 h que migrou para a FID, anorexia, febre de 37,9 °C, Blumberg positivo e leucocitose com desvio. Qual é a conduta?
*a) Apendicectomia, de preferência laparoscópica
b) TC obrigatória antes de qualquer decisão
c) Alta com analgésico
d) Colonoscopia
e) Observação por 72 h
> Com Alvarado alto e quadro típico, o diagnóstico é clínico e a conduta é cirúrgica.

2. Gestante de 26 semanas com dor abdominal à direita, febre e leucocitose. Qual exame de imagem deve ser solicitado primeiro?
*a) Ultrassom (RM se inconclusivo)
b) TC com contraste
c) Radiografia de abdome
d) Colonoscopia
e) Nenhum, operar sem imagem
> Na gestante, o ultrassom é o primeiro exame. A RM é a alternativa sem radiação.

3. Paciente com dor na FID há 6 dias e massa palpável. A TC mostra abscesso periapendicular de 5 cm. Qual é a conduta mais adequada?
a) Apendicectomia imediata em todos
*b) Antibiótico e drenagem percutânea do abscesso
c) Alta com analgésicos
d) Apenas dieta zero
e) Colectomia direita
> Abscesso apendicular bem localizado costuma ser tratado com antibiótico e drenagem percutânea.'''))

T.append(dict(
t='Queimaduras', m='Cirurgia Plástica e Queimados', d='Profundidade, superfície queimada (regra dos 9), reposição volêmica e via aérea.',
fig=('quadro', 'Regra dos 9 (adulto)', [
  ('Cabeça e membros superiores', 'sun', ['Cabeça e pescoço: 9%', 'Cada membro superior: 9%', 'Palma da mão do paciente: cerca de 1%']),
  ('Tronco', 'pink', ['Tronco anterior: 18%', 'Tronco posterior: 18%', 'Períneo: 1%']),
  ('Membros inferiores', 'sky', ['Cada membro inferior: 18%', 'Criança: cabeça proporcionalmente maior (usar Lund-Browder)'])], 'ATLS 10ª ed.; ABLS; Cartilha MS de queimados'),
corpo='''## Profundidade
| Grau | Camada | Aspecto | Dor |
|---|---|---|---|
| 1º (superficial) | Epiderme | Eritema, sem bolhas (ex.: sol) | Sim |
| 2º superficial | Derme superficial | **Bolhas**, leito rosado e úmido | **Muita** |
| 2º profundo | Derme profunda | Leito pálido, menos úmido | Menor |
| 3º (espessura total) | Toda a derme | **Branco nacarado ou marrom, seco, coriáceo** | **Indolor** |

- **Queimadura de 1º grau não entra no cálculo da superfície corporal queimada (SCQ).**

{FIG}

## Reposição volêmica
- **Indicação (em geral):** SCQ **> 20% em adultos** (ou > 10 a 15% em crianças) de 2º e 3º graus.
- **Fórmula de Parkland (clássica):** **4 mL × peso (kg) × %SCQ** de **Ringer lactato** em 24 h.
  - Metade nas **primeiras 8 h** (contadas **a partir da queimadura**, não da chegada).
  - Metade nas 16 h seguintes.
- **ATLS 10ª edição:** propõe começar com **2 mL/kg/%SCQ** no adulto com queimadura térmica, 3 mL em crianças e 4 mL na queimadura elétrica.
- **O que guia a reposição é a diurese:**
  - **0,5 mL/kg/h no adulto**;
  - **1 mL/kg/h em crianças** < 30 kg;
  - valores maiores na queimadura elétrica com mioglobinúria.

## Via aérea e inalação
- **Sinais de lesão inalatória:**
  - queimadura de face;
  - **vibrissas queimadas**;
  - **escarro carbonáceo**;
  - **rouquidão ou estridor**;
  - incêndio em ambiente fechado.
- **Conduta:** **intubação precoce**. O edema piora nas horas seguintes.
- **Intoxicação por monóxido de carbono:**
  - **oxigênio a 100%**;
  - o oxímetro de pulso pode mostrar saturação "normal".

## Outros cuidados
- **Interromper a queimadura:** retirar roupas e adornos e **resfriar com água corrente** nos primeiros minutos. **Sem gelo.**
- **Queimadura circunferencial** de membro ou tórax com comprometimento da circulação ou da ventilação: **escarotomia**.
- **Analgesia**, profilaxia de **tétano** e curativos.
- **Antibiótico sistêmico profilático não é indicado.**
- **Encaminhar ao centro de queimados:**
  - grandes queimados;
  - face, mãos, pés, genitais e articulações;
  - queimaduras elétricas ou químicas;
  - lesão inalatória;
  - extremos de idade;
  - comorbidades.

## ⚠️ Pegadinhas
- **Contar a queimadura de 1º grau** no %SCQ superestima o volume.
- **Contar o tempo de Parkland a partir da chegada** subestima o volume inicial.
- **Queimadura elétrica:** a lesão na pele engana. Pense em **arritmia**, rabdomiólise e síndrome compartimental.

## 🎯 Como cai na prova
Adulto de 70 kg com 30% de SCQ (2º e 3º graus), queimado há 2 h. Pela Parkland: 4 × 70 × 30 = **8.400 mL em 24 h**.
- 4.200 mL nas primeiras 8 h após a queimadura. Como já se passaram 2 h, esse volume entra nas próximas **6 h**.
- Os outros 4.200 mL entram nas 16 h seguintes.

## 📚 Referências
- American College of Surgeons. ATLS — Advanced Trauma Life Support, 10ª ed., 2018 (conferir edição vigente).
- Brasil. Ministério da Saúde. Cartilha para tratamento de emergência das queimaduras, 2012.''',
flash=[('Queimadura de 2º grau superficial', 'Bolhas, leito rosado, muita dor'), ('Queimadura de 3º grau', 'Branca ou marrom, seca, coriácea e indolor'), ('1º grau entra no %SCQ?', 'Não'),
 ('Regra dos 9: cada membro superior', '9%'), ('Regra dos 9: cada membro inferior', '18%'), ('Palma da mão do paciente', 'Cerca de 1% da superfície corporal'),
 ('Fórmula de Parkland', '4 mL × kg × %SCQ de Ringer lactato em 24 h'), ('Distribuição da Parkland', 'Metade nas 8 h após a queimadura, metade nas 16 h seguintes'), ('Meta de diurese no adulto queimado', '0,5 mL/kg/h'), ('Sinais de lesão inalatória', 'Vibrissas queimadas, escarro carbonáceo, rouquidão, queimadura de face'),
 ('Intoxicação por CO: tratamento', 'Oxigênio a 100%'), ('Queimadura circunferencial com isquemia', 'Escarotomia')],
quest='''1. Homem de 80 kg sofreu queimadura de 2º e 3º graus em 25% da superfície corporal. Pela fórmula de Parkland, qual é o volume total nas primeiras 24 h?
a) 2.000 mL
b) 4.000 mL
*c) 8.000 mL
d) 10.000 mL
e) 16.000 mL
> 4 × 80 × 25 = 8.000 mL de Ringer lactato, metade nas primeiras 8 h a partir da queimadura.

2. Vítima de incêndio em ambiente fechado tem queimaduras em face, vibrissas chamuscadas e rouquidão progressiva. Qual é a conduta prioritária?
a) Curativo com sulfadiazina
*b) Intubação orotraqueal precoce
c) Antibiótico profilático
d) Escarotomia de tórax
e) Aguardar broncoscopia ambulatorial
> São sinais de lesão inalatória com risco de obstrução por edema. A via aérea é prioridade.

3. Sobre o atendimento inicial do queimado, é correto:
a) Aplicar gelo diretamente na queimadura
b) Iniciar antibiótico sistêmico profilático em todos
*c) Resfriar com água corrente e considerar a queimadura de 1º grau fora do cálculo do %SCQ
d) Contar as horas da Parkland a partir da chegada ao hospital
e) Guiar a reposição pela PA apenas
> Água corrente (sem gelo) nos primeiros minutos. 1º grau não entra no %SCQ. O tempo conta a partir da queimadura, e a diurese guia a reposição.'''))

T.append(dict(
t='Parada cardiorrespiratória no adulto', m='Urgência e Emergência', d='RCP de alta qualidade, ritmos chocáveis e não chocáveis, drogas e causas reversíveis.',
fig=('fluxo', 'PCR no adulto: algoritmo', [
  ('Não responde e não respira (ou só gasping): chamar ajuda,\niniciar compressões, pedir DEA/monitor', 'red'),
  ('RCP: 100 a 120/min, 5 a 6 cm, retorno total do tórax,\n30:2 sem via aérea avançada, pausas mínimas', 'sky'),
  [('Chocável (FV/TVsp)\nchoque → 2 min de RCP\nadrenalina após o 2º choque\namiodarona ou lidocaína após o 3º', 'sun'), ('Não chocável (AESP/assistolia)\nadrenalina 1 mg o quanto antes\n(repetir a cada 3 a 5 min)', 'lilac')],
  ('Tratar causas reversíveis (5H e 5T) · capnografia\nRCE → cuidados pós-PCR', 'lime')], 'AHA Guidelines for CPR and ECC 2025; Diretriz SBC de RCP — conferir versão vigente'),
corpo='''## Reconhecimento e SBV
- **Confirme:** não responde e não respira, ou **respiração agônica (gasping)**.
  - Cheque o pulso por **no máximo 10 s**. Na dúvida, comece as compressões.
- **Compressões de alta qualidade:**
  - **100 a 120 por minuto**;
  - **5 a 6 cm** de profundidade;
  - **retorno completo** do tórax;
  - **pausas mínimas** (fração de compressão > 80%).
- **Sem via aérea avançada:** **30:2**.
- **Com via aérea avançada:** compressões contínuas e **1 ventilação a cada 6 s** (10 por minuto).
- **Troque quem comprime a cada 2 min.**

{FIG}

## Drogas
| Droga | Dose no adulto | Quando |
|---|---|---|
| **Adrenalina** | 1 mg IV/IO a cada 3 a 5 min | Não chocável: o quanto antes. Chocável: após o 2º choque |
| **Amiodarona** | 300 mg em bolus e depois 150 mg | FV/TV refratária ao choque |
| **Lidocaína** | 1 a 1,5 mg/kg e depois 0,5 a 0,75 mg/kg | Alternativa à amiodarona |

- **Choque:** desfibrilador bifásico com a energia recomendada pelo fabricante (em geral 120 a 200 J) ou a máxima.
- **Acesso:** **IV ou intraósseo**. A via traqueal não é preferida.

## Causas reversíveis (5H e 5T)
| H | T |
|---|---|
| **H**ipovolemia | **T**ensão no tórax (pneumotórax hipertensivo) |
| **H**ipóxia | **T**amponamento cardíaco |
| **H**idrogênio (acidose) | **T**oxinas |
| **H**ipo ou **h**ipercalemia | **T**rombose pulmonar |
| **H**ipotermia | **T**rombose coronariana |

## Capnografia
- **EtCO₂ < 10 mmHg:** RCP de baixa qualidade ou prognóstico ruim.
- **Elevação súbita** (ex.: > 35 a 40 mmHg): sugere **retorno da circulação espontânea (RCE)**.

## Cuidados pós-PCR
- **Oxigenação:** SatO₂ de **92 a 98%**. Evite hiperóxia.
- **Pressão:** PAM ≥ 65 e PAS ≥ 90.
- **ECG de 12 derivações:**
  - **supra de ST:** cateterismo de urgência;
  - sem supra, com suspeita de causa cardíaca: individualize.
- **Controle direcionado de temperatura** e **prevenção de febre** no paciente comatoso. Confira a faixa e a duração na diretriz vigente.
- **Prognóstico neurológico:** não antes de 72 h, de forma multimodal.

## ⚠️ Pegadinhas
- **Assistolia e AESP não recebem choque.**
- **Bicarbonato e cálcio não são de rotina.** Só em situações específicas: hipercalemia, intoxicação por tricíclicos, hipocalcemia.
- **Na assistolia, confirme em mais de uma derivação** e cheque ganho e cabos (protocolo da linha reta).
- **Gestante em PCR:**
  - desloque o útero para a esquerda;
  - considere **cesárea perimortem** se não houver RCE em cerca de 4 a 5 min.

## 🎯 Como cai na prova
PCR em FV que persiste após o 2º choque. Resposta:
1. RCP;
2. **adrenalina 1 mg**;
3. 3º choque;
4. **amiodarona 300 mg**.

## 📚 Referências
- American Heart Association. 2025 Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation, 2025.
- Sociedade Brasileira de Cardiologia. Atualização da Diretriz de Ressuscitação Cardiopulmonar e Cuidados Cardiovasculares de Emergência (conferir versão vigente).''',
flash=[('Frequência das compressões', '100 a 120/min'), ('Profundidade das compressões no adulto', '5 a 6 cm'), ('Relação sem via aérea avançada', '30:2'),
 ('Ventilação com via aérea avançada', '1 a cada 6 s (10/min), compressões contínuas'), ('Ritmos chocáveis', 'Fibrilação ventricular e taquicardia ventricular sem pulso'), ('Adrenalina na PCR', '1 mg a cada 3 a 5 min'),
 ('Quando dar adrenalina no ritmo chocável', 'Após o 2º choque'), ('Dose de amiodarona na FV refratária', '300 mg, depois 150 mg'), ('EtCO₂ que sugere RCP ruim', '< 10 mmHg'), ('Os 5 T', 'Tensão no tórax, tamponamento, toxinas, trombose pulmonar, trombose coronariana'),
 ('Choque na assistolia?', 'Não')],
quest='''1. Paciente em PCR com ritmo de fibrilação ventricular recebeu o 1º choque e 2 minutos de RCP. O ritmo persiste. Qual é a sequência correta?
a) Amiodarona antes do 2º choque
*b) 2º choque, reiniciar RCP e administrar adrenalina 1 mg
c) Apenas adrenalina, sem choque
d) Bicarbonato de sódio
e) Interromper a RCP para intubar
> No ritmo chocável, a adrenalina entra após o 2º choque. A amiodarona, após o 3º.

2. Na PCR em assistolia, qual é a conduta farmacológica?
*a) Adrenalina 1 mg IV/IO o quanto antes, repetindo a cada 3 a 5 min
b) Amiodarona 300 mg
c) Choque de 200 J
d) Atropina 1 mg de rotina
e) Lidocaína
> Ritmos não chocáveis não recebem choque. A adrenalina deve ser dada o quanto antes.

3. Durante a RCP, a capnografia sobe abruptamente de 12 para 42 mmHg. O que isso sugere?
a) Intubação esofágica
*b) Provável retorno da circulação espontânea
c) Piora da qualidade da RCP
d) Hipoventilação
e) Erro do equipamento, ignorar
> Um aumento súbito e sustentado do EtCO₂ é um forte indicador de RCE. Cheque pulso e ritmo.'''))

T.append(dict(
t='Depressão e risco de suicídio', m='Psiquiatria', d='Critérios diagnósticos, tratamento com antidepressivos e avaliação do risco de suicídio.',
fig=('fluxo', 'Depressão: do rastreio ao tratamento', [
  ('Rastreio: PHQ-2 → PHQ-9 · sempre perguntar sobre ideação suicida', 'sky'),
  ('Critérios: ≥ 5 sintomas por ≥ 2 semanas, com humor deprimido\nou anedonia, e prejuízo funcional · excluir bipolaridade', 'white'),
  [('Leve\npsicoterapia\n(± antidepressivo)', 'mint'), ('Moderada a grave\nISRS + psicoterapia', 'sun'), ('Com psicose ou risco iminente\nurgência psiquiátrica\n(ECT é opção)', 'red')],
  ('Reavaliar em 2 a 4 semanas · manter 6 a 12 meses após a remissão', 'lime')], 'DSM-5-TR; CANMAT 2023; NICE 2022'),
corpo='''## Diagnóstico (DSM-5-TR)
- **Critério:** **≥ 5 sintomas** por **≥ 2 semanas**, com pelo menos um destes:
  - **humor deprimido**;
  - **anedonia** (perda de interesse ou prazer).
- **Sintomas possíveis:**
  - alteração do sono;
  - culpa ou desvalia;
  - perda de energia;
  - dificuldade de concentração;
  - alteração do apetite ou do peso;
  - lentificação ou agitação psicomotora;
  - pensamentos de morte ou ideação suicida.
- **Prejuízo funcional** e ausência de outra causa: drogas, hipotireoidismo, luto recente que explique o quadro.

{FIG}

## Tratamento
- **Leve:** psicoterapia (ex.: terapia cognitivo-comportamental), atividade física e acompanhamento.
- **Moderada a grave:** **antidepressivo + psicoterapia**.
- **ISRS são primeira linha:** sertralina, escitalopram, fluoxetina.
  - Efeitos adversos: gastrointestinais, disfunção sexual, insônia ou sonolência e hiponatremia em idosos.
- **Resposta:** começa em **2 a 4 semanas**. Avalie em 4 a 8 semanas na dose adequada antes de trocar.
- **Duração:**
  - **6 a 12 meses após a remissão** no primeiro episódio;
  - mais tempo (anos) nos recorrentes.
- **Alternativas:** IRSN (venlafaxina, duloxetina), bupropiona, mirtazapina, tricíclicos (cuidado na superdosagem).
- **ECT:** depressão grave com psicose, catatonia, risco iminente ou refratariedade.

## Risco de suicídio
- **Pergunte diretamente.** Perguntar **não aumenta** o risco.
- **Principais fatores de risco:**
  - **tentativa prévia** (o maior);
  - plano estruturado e acesso a meios;
  - transtorno mental;
  - uso de álcool e drogas;
  - isolamento;
  - doença crônica;
  - perdas recentes.
- **Risco alto:**
  - **não deixe o paciente sozinho**;
  - restrinja o acesso a meios;
  - encaminhe para avaliação psiquiátrica de urgência ou internação;
  - acione a rede (CAPS, família).
- **Tentativa ou violência autoprovocada:** **notificação compulsória** (imediata em até 24 h no município).
- **Centro de Valorização da Vida (CVV):** telefone **188**.

## ⚠️ Pegadinhas
- **Antes do antidepressivo, pergunte sobre mania ou hipomania.** Na bipolaridade, o antidepressivo isolado pode causar **virada maníaca**.
- **Menores de 25 anos:** alerta de aumento de ideação suicida no início do tratamento. Acompanhe de perto. Não é motivo para não tratar.
- **Síndrome serotoninérgica:** associação de serotoninérgicos (IMAO + ISRS, tramadol, linezolida) causa agitação, hipertermia, clônus e diarreia.
- **Suspensão abrupta** de ISRS de meia-vida curta (paroxetina) ou de IRSN causa síndrome de descontinuação.

## 🎯 Como cai na prova
Mulher com 3 semanas de tristeza, anedonia, insônia e culpa, sem história de mania e sem ideação. Resposta:
- **ISRS** (ex.: sertralina) + psicoterapia;
- reavaliar em 2 a 4 semanas.

## 📚 Referências
- American Psychiatric Association. DSM-5-TR, 2022.
- Lam RW et al. CANMAT 2023 Update on Clinical Guidelines for Management of Major Depressive Disorder in Adults. Can J Psychiatry, 2024.
- Brasil. Ministério da Saúde. Notificação de violência interpessoal e autoprovocada (instrutivo vigente).''',
flash=[('Critério temporal da depressão maior', '≥ 2 semanas'), ('Sintomas obrigatórios (pelo menos um)', 'Humor deprimido ou anedonia'), ('Número mínimo de sintomas', '5'),
 ('Primeira linha farmacológica', 'ISRS (sertralina, escitalopram, fluoxetina)'), ('Tempo para começar a resposta ao antidepressivo', '2 a 4 semanas'), ('Duração após a remissão no 1º episódio', '6 a 12 meses'),
 ('Maior fator de risco para suicídio', 'Tentativa prévia'), ('Perguntar sobre suicídio aumenta o risco?', 'Não'), ('O que investigar antes de iniciar antidepressivo', 'História de mania ou hipomania'), ('Telefone do CVV', '188'),
 ('Tentativa de suicídio é de notificação?', 'Sim, compulsória')],
quest='''1. Mulher de 35 anos com humor deprimido, anedonia, insônia, fadiga e culpa há 4 semanas, com prejuízo no trabalho. Nega episódios de euforia. Sem ideação suicida. Qual é a conduta?
*a) ISRS (ex.: sertralina) associado a psicoterapia, com reavaliação em 2 a 4 semanas
b) Benzodiazepínico isolado
c) Aguardar 6 meses sem tratamento
d) Lítio como primeira escolha
e) Internação psiquiátrica compulsória
> É episódio depressivo moderado. A primeira linha é ISRS com psicoterapia.

2. Homem de 50 anos deprimido relata plano de suicídio com arma que tem em casa e tentativa prévia há 1 ano. Qual é a conduta?
a) Prescrever ISRS e retorno em 30 dias
*b) Não deixá-lo sozinho, restringir o acesso aos meios e encaminhar para avaliação psiquiátrica de urgência
c) Evitar falar sobre o assunto para não induzir o ato
d) Alta com orientação
e) Apenas benzodiazepínico
> Plano estruturado, acesso a meios e tentativa prévia indicam risco alto: proteção imediata e avaliação de urgência.

3. Antes de iniciar um antidepressivo, qual informação é fundamental investigar?
a) Tipo sanguíneo
*b) História pessoal ou familiar de mania ou hipomania
c) Função pulmonar
d) Peso ao nascer
e) Vacinação
> Na depressão bipolar, antidepressivo isolado pode desencadear mania. Investigue sempre a bipolaridade.'''))

T.append(dict(
t='Trauma cranioencefálico', m='Neurocirurgia', d='Glasgow, indicação de tomografia, hematomas extra e subdural e medidas contra lesão secundária.',
fig=('quadro', 'Hematoma extradural × subdural', [
  ('Extradural (epidural)', 'sun', ['Artéria meníngea média (fratura temporal)', 'Intervalo lúcido', 'Lente biconvexa na TC', 'Não cruza suturas']),
  ('Subdural agudo', 'lilac', ['Veias ponte', 'Idosos, alcoolistas, anticoagulados', 'Crescente (côncavo-convexo)', 'Cruza suturas; pior prognóstico']),
  ('Medidas gerais', 'lime', ['Evitar hipóxia e hipotensão', 'Cabeceira a 30°', 'Tratar hipertensão intracraniana', 'Neurocirurgia conforme volume e desvio'])], 'Brain Trauma Foundation 2016; ATLS 10ª ed.'),
corpo='''## Classificação pela escala de coma de Glasgow
| Gravidade | Glasgow |
|---|---|
| Leve | 13 a 15 |
| Moderado | 9 a 12 |
| Grave | **3 a 8**: proteger a via aérea (intubação) |

- **Componentes:** abertura ocular (1 a 4), resposta verbal (1 a 5) e resposta motora (1 a 6).
- **Glasgow-P:** subtrai a reatividade pupilar (0 a 2). Use a melhor resposta motora.

{FIG}

## TC de crânio no TCE leve (Canadian CT Head Rule, resumo)
- **Alto risco (neurocirúrgico):**
  - Glasgow < 15 após 2 h;
  - suspeita de fratura aberta ou com afundamento;
  - sinais de fratura de base (olhos de guaxinim, sinal de Battle, otorreia ou rinorreia de líquor, hemotímpano);
  - 2 ou mais episódios de vômito;
  - idade ≥ 65 anos.
- **Risco médio:**
  - amnésia anterógrada > 30 min;
  - mecanismo perigoso (atropelamento, ejeção, queda > 1 m ou 5 degraus).
- **Anticoagulados:** baixo limiar para TC.

## Evitar a lesão cerebral secundária
- **Evite hipóxia:** SatO₂ > 94%.
- **Evite hipotensão:**
  - PAS ≥ 100 mmHg entre 50 e 69 anos;
  - ≥ 110 mmHg nas demais idades adultas.
- **Normocapnia:** PaCO₂ de 35 a 45.
- **Hiperventilação:** só **transitória** na herniação iminente.
- **Outras medidas:**
  - cabeceira a 30°;
  - normoglicemia;
  - normotermia;
  - sedação e analgesia.
- **Hipertensão intracraniana:**
  - **manitol** ou **salina hipertônica**;
  - monitorização da PIC nos casos graves conforme o protocolo.
- **Tríade de Cushing:** **hipertensão, bradicardia e respiração irregular**. Sinal tardio de herniação.

## Hematomas
- **Extradural:** clássico o **intervalo lúcido**. Com volume ou desvio significativo, **drenagem cirúrgica de urgência**. Tem bom prognóstico se tratado a tempo.
- **Subdural agudo:** associado a lesão parenquimatosa. Cirurgia conforme espessura, desvio da linha média e clínica.
- **Subdural crônico:** idoso com quedas, anticoagulado, com **declínio cognitivo e cefaleia** ao longo de semanas.
- **Lesão axonal difusa:** coma com TC pouco alterada após desaceleração.

## ⚠️ Pegadinhas
- **Corticoide no TCE:** contraindicado (aumentou a mortalidade no estudo CRASH).
- **Anisocoria com midríase unilateral:** herniação uncal do mesmo lado da lesão (compressão do III nervo).
- **TCE com colar cervical:** sempre considere lesão de coluna associada.

## 🎯 Como cai na prova
Jovem com trauma temporal que perdeu a consciência, acordou bem e, 2 h depois, tem Glasgow de 9 e midríase à direita. Resposta:
- **hematoma extradural**;
- TC;
- **drenagem cirúrgica de urgência**.

## 📚 Referências
- Carney N et al. Guidelines for the Management of Severe Traumatic Brain Injury, 4th Edition (Brain Trauma Foundation). Neurosurgery, 2017.
- Stiell IG et al. The Canadian CT Head Rule for patients with minor head injury. Lancet, 2001.
- American College of Surgeons. ATLS, 10ª ed.''',
flash=[('TCE grave pelo Glasgow', '3 a 8'), ('Conduta no TCE com Glasgow ≤ 8', 'Via aérea definitiva (intubação)'), ('Hematoma com intervalo lúcido', 'Extradural'),
 ('Vaso do hematoma extradural', 'Artéria meníngea média'), ('Imagem do hematoma extradural', 'Lente biconvexa que não cruza suturas'), ('Imagem do hematoma subdural', 'Crescente côncavo-convexo que cruza suturas'),
 ('Tríade de Cushing', 'Hipertensão, bradicardia e respiração irregular'), ('Corticoide no TCE?', 'Contraindicado'), ('Midríase unilateral no TCE', 'Herniação uncal (III nervo) do mesmo lado'), ('Hiperventilação no TCE', 'Só transitória na herniação iminente'),
 ('Sinais de fratura de base do crânio', 'Olhos de guaxinim, sinal de Battle, rinorreia ou otorreia de líquor')],
quest='''1. Motociclista com trauma na região temporal perde a consciência, recupera-se e conversa normalmente. Duas horas depois, apresenta rebaixamento e midríase à direita. Qual é o diagnóstico mais provável?
*a) Hematoma extradural
b) Concussão simples
c) Hematoma subdural crônico
d) Lesão axonal difusa
e) Hemorragia subaracnóidea aneurismática
> Intervalo lúcido após trauma temporal é clássico do hematoma extradural por lesão da artéria meníngea média.

2. Vítima de TCE com abertura ocular à dor, sons incompreensíveis e flexão anormal (decorticação). Qual é o Glasgow e a conduta?
a) 10; observação
*b) 7; intubação orotraqueal
c) 12; alta com orientação
d) 5; apenas oxigênio
e) 9; manitol e alta
> Olhos 2 + verbal 2 + motor 3 = 7. É TCE grave (≤ 8), com indicação de via aérea definitiva.

3. No manejo do TCE grave, qual medida está contraindicada?
a) Manter PAS adequada
b) Evitar hipóxia
*c) Corticoide em altas doses
d) Cabeceira a 30°
e) Salina hipertônica na hipertensão intracraniana
> O corticoide aumentou a mortalidade no TCE (estudo CRASH) e está contraindicado.'''))

T.append(dict(
t='Testes diagnósticos: sensibilidade, especificidade e valores preditivos', m='Medicina Baseada em Evidências', d='Tabela 2×2, razões de verossimilhança e efeito da prevalência, com exemplos numéricos.',
fig=('quadro', 'Tabela 2 × 2', [
  ('Doentes', 'pink', ['Teste + : verdadeiro-positivo (VP)', 'Teste − : falso-negativo (FN)', 'Sensibilidade = VP ÷ (VP + FN)']),
  ('Não doentes', 'sky', ['Teste + : falso-positivo (FP)', 'Teste − : verdadeiro-negativo (VN)', 'Especificidade = VN ÷ (VN + FP)']),
  ('Pelo resultado', 'sun', ['VPP = VP ÷ (VP + FP)', 'VPN = VN ÷ (VN + FN)', 'Variam com a prevalência'])], 'Epidemiologia clínica — Fletcher; Medronho'),
corpo='''## Definições
- **Sensibilidade:** probabilidade de o teste ser **positivo nos doentes**. Teste sensível **negativo afasta** a doença (**SnNout**).
- **Especificidade:** probabilidade de o teste ser **negativo nos não doentes**. Teste específico **positivo confirma** (**SpPin**).
- **Valor preditivo positivo (VPP):** dado um teste positivo, a chance de ter a doença.
- **Valor preditivo negativo (VPN):** dado um teste negativo, a chance de não ter a doença.

{FIG}

## Exemplo numérico
- **Cenário:** 1.000 pessoas, prevalência de 10% (100 doentes). Teste com sensibilidade de 90% e especificidade de 80%.
- **Doentes:** VP = 90 e FN = 10.
- **Não doentes (900):** VN = 720 e FP = 180.
- **VPP** = 90 ÷ (90 + 180) = **33%**.
- **VPN** = 720 ÷ (720 + 10) = **98,6%**.
- **Mesmo teste com prevalência de 50%:** o VPP sobe para cerca de **82%**.
- **Conclusão:** **a prevalência muda os valores preditivos**, não a sensibilidade nem a especificidade.

## Razão de verossimilhança (RV)
- **RV+ = sensibilidade ÷ (1 − especificidade).**
  - RV+ > 10 aumenta muito a probabilidade.
- **RV− = (1 − sensibilidade) ÷ especificidade.**
  - RV− < 0,1 reduz muito a probabilidade.
- **Vantagem:** **não depende da prevalência**. Aplica-se à probabilidade pré-teste (nomograma de Fagan).

## Testes combinados
- **Em paralelo** (positivo se qualquer um for positivo): **aumenta a sensibilidade**. Útil em emergência e para não perder casos.
- **Em série** (positivo só se todos forem positivos): **aumenta a especificidade**. Útil para confirmar antes de tratamento caro ou arriscado.

## Curva ROC e ponto de corte
- **O que mostra:** sensibilidade × (1 − especificidade) em vários pontos de corte.
- **Área sob a curva:** quanto mais perto de 1, melhor o teste.
- **Baixar o ponto de corte** (ex.: glicemia): aumenta a sensibilidade e reduz a especificidade.
- **Para rastreamento**, prefira testes sensíveis. **Para confirmação**, prefira específicos.

## ⚠️ Pegadinhas
- **"Sensibilidade e especificidade mudam com a prevalência":** falso. O que muda são VPP e VPN.
- **Doença rara:** mesmo um teste bom tem **VPP baixo**. A maioria dos positivos será falso-positiva.
- **Acurácia** = (VP + VN) ÷ total. Pode enganar quando a prevalência é extrema.

## 🎯 Como cai na prova
A questão troca a população: o mesmo teste é aplicado num ambulatório geral (baixa prevalência) e num serviço de referência (alta prevalência). Resposta: **o VPP aumenta com a prevalência**, e a sensibilidade e a especificidade ficam iguais.

## 📚 Referências
- Fletcher RH, Fletcher SW, Fletcher GS. Epidemiologia Clínica: Elementos Essenciais. 5ª ed. Artmed, 2014.
- Medronho RA et al. Epidemiologia. 2ª ed. Atheneu, 2009.''',
flash=[('Fórmula da sensibilidade', 'VP ÷ (VP + FN)'), ('Fórmula da especificidade', 'VN ÷ (VN + FP)'), ('Fórmula do VPP', 'VP ÷ (VP + FP)'),
 ('O que significa SnNout', 'Teste muito sensível, quando negativo, afasta a doença'), ('O que significa SpPin', 'Teste muito específico, quando positivo, confirma a doença'), ('O que varia com a prevalência', 'VPP e VPN'),
 ('Fórmula da RV+', 'Sensibilidade ÷ (1 − especificidade)'), ('Testes em paralelo aumentam', 'A sensibilidade'), ('Testes em série aumentam', 'A especificidade'), ('Teste ideal para rastreamento', 'Alta sensibilidade'),
 ('Doença rara: o VPP tende a ser', 'Baixo')],
quest='''1. Um teste tem sensibilidade de 90% e especificidade de 90%. Aplicado em população com prevalência de 1%, qual é o comportamento esperado do VPP?
a) Alto, acima de 90%
*b) Baixo: a maioria dos positivos será falso-positiva
c) Igual à sensibilidade
d) Igual à especificidade
e) Não depende da prevalência
> Com prevalência de 1% (em 1.000: 10 doentes), VP = 9 e FP = 99. VPP = 9 ÷ 108 ≈ 8%.

2. Em 200 doentes, um teste foi positivo em 160. Em 800 não doentes, foi negativo em 720. Quais são a sensibilidade e a especificidade?
*a) 80% e 90%
b) 90% e 80%
c) 80% e 80%
d) 66% e 90%
e) 90% e 90%
> Sensibilidade = 160 ÷ 200 = 80%. Especificidade = 720 ÷ 800 = 90%.

3. Para confirmar um diagnóstico antes de iniciar um tratamento de alto risco, qual estratégia de testes é mais adequada?
a) Testes em paralelo
*b) Testes em série
c) Apenas o teste mais sensível
d) Repetir o mesmo teste sensível
e) Não testar
> Testes em série aumentam a especificidade, reduzindo falso-positivos antes de uma decisão arriscada.'''))
