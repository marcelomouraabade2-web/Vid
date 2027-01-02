# Lote 1 — Pediatria, Neonatologia, Ginecologia e Obstetrícia
T = []

T.append(dict(
t='Bronquiolite viral aguda', m='Pediatria', d='Diagnóstico clínico, tratamento de suporte, o que não fazer e prevenção do VSR.',
fig=('quadro', 'Bronquiolite: o que fazer e o que evitar', [
  ('Fazer', 'mint', ['Hidratação e alimentação fracionada', 'Lavagem e aspiração nasal', 'Oxigênio se SatO₂ < 90 a 92%', 'Observar sinais de gravidade']),
  ('Não fazer de rotina', 'red', ['Broncodilatador', 'Corticoide', 'Antibiótico', 'Fisioterapia respiratória', 'Radiografia e exames']),
  ('Internar se', 'sun', ['< 3 meses ou prematuro', 'Apneia', 'Desconforto importante ou SatO₂ baixa', 'Não consegue se alimentar ou hidratar'])], 'AAP 2014; SBP — conferir documentos vigentes'),
corpo='''## O que é
- **Definição:** primeiro episódio de sibilância em criança **menor de 2 anos** (sobretudo < 1 ano), por infecção viral das vias aéreas inferiores.
- **Agente principal:** **vírus sincicial respiratório (VSR)**, com pico no outono e no inverno.

## Quadro clínico
- **Pródromo** de 2 a 3 dias: coriza, tosse e febre baixa.
- **Depois:** taquipneia, tiragem, **sibilos** e **crepitações difusas**.
- **Pico:** 3º a 5º dia.
- **Sinal de alerta:** **apneia**, sobretudo em menores de 2 meses e prematuros.
- **O diagnóstico é clínico.** Exames e radiografia só em casos graves ou atípicos.

{FIG}

## Tratamento
- **É de suporte.**
- **Oxigênio:** quando a SatO₂ fica persistentemente abaixo de 90 a 92% (conforme o protocolo).
- **Casos graves:** cânula nasal de alto fluxo ou CPAP.
- **Solução salina hipertônica nebulizada:** pode ser considerada em internados (evidência limitada).
- **Sem benefício comprovado de rotina** (AAP):
  - broncodilatador (salbutamol ou adrenalina);
  - corticoide;
  - antibiótico (só se houver infecção bacteriana associada);
  - fisioterapia respiratória.

## Prevenção do VSR no Brasil
- **Vacina contra VSR para gestantes:** entrou no calendário do SUS.
- **Nirsevimabe** (anticorpo monoclonal de dose única): para prematuros e crianças de até 2 anos com comorbidades ou imunocomprometidas, conforme o protocolo do Ministério da Saúde de 2026.
- **Palivizumabe:** era o anticorpo usado antes, em grupos restritos.
- **Confira** o calendário e os critérios vigentes nas notas técnicas do PNI.
- **Medidas gerais:**
  - lavar as mãos;
  - aleitamento materno;
  - evitar fumaça de cigarro.

## ⚠️ Pegadinhas
- **Bronquiolite não é asma.** Corticoide e broncodilatador de rotina não ajudam.
- **Criança < 3 meses com apneia:** internar, mesmo com saturação boa.
- **Bronquiolite obliterante pós-infecciosa** (adenovírus) é outra doença: sibilância persistente após o quadro agudo.

## 🎯 Como cai na prova
Lactente de 4 meses com coriza, tosse, sibilos e crepitações, SatO₂ de 95% e mamando bem. Resposta:
- **tratamento domiciliar de suporte**;
- lavagem nasal;
- orientar sinais de alarme;
- **sem salbutamol, corticoide ou antibiótico**.

## 📚 Referências
- Ralston SL et al. Clinical Practice Guideline: The Diagnosis, Management, and Prevention of Bronchiolitis (AAP). Pediatrics, 2014.
- Sociedade Brasileira de Pediatria. Documentos científicos sobre bronquiolite e VSR (conferir versões vigentes).
- Brasil. Ministério da Saúde. Protocolo de uso do nirsevimabe (Portaria SCTIE/MS nº 14/2026) e notas técnicas do PNI sobre VSR.''',
flash=[('Agente principal da bronquiolite', 'Vírus sincicial respiratório (VSR)'), ('Faixa etária da bronquiolite', 'Menores de 2 anos (sobretudo < 1 ano)'), ('Diagnóstico da bronquiolite', 'Clínico'),
 ('Tratamento da bronquiolite', 'Suporte: hidratação, aspiração nasal e O₂ se necessário'), ('Broncodilatador de rotina na bronquiolite?', 'Não'), ('Corticoide na bronquiolite?', 'Não'),
 ('Sinal de alerta em menores de 2 meses', 'Apneia'), ('Anticorpo monoclonal de dose única contra VSR', 'Nirsevimabe'), ('Vacina contra VSR no SUS', 'Para gestantes'), ('Quando internar', '< 3 meses, prematuro, apneia, desconforto grave, SatO₂ baixa ou não se alimenta')],
quest='''1. Lactente de 5 meses com coriza há 3 dias, tosse e sibilância. FR 48, tiragem leve, SatO₂ 96% em ar ambiente, aceitando bem o peito. Qual é a conduta?
a) Salbutamol inalatório e prednisolona
b) Amoxicilina por 7 dias
*c) Tratamento de suporte em casa, lavagem nasal e orientação de sinais de alarme
d) Internação e radiografia de tórax
e) Fisioterapia respiratória diária
> Bronquiolite leve: suporte. Broncodilatador, corticoide, antibiótico e fisioterapia não são recomendados de rotina.

2. Qual destes achados indica internação na bronquiolite?
a) Coriza e febre baixa
b) Sibilos à ausculta
*c) Episódio de apneia em lactente de 6 semanas
d) Tosse seca
e) Idade de 11 meses
> Apneia, sobretudo em menores de 2 a 3 meses, é sinal de gravidade e indica internação.

3. Sobre a prevenção do VSR no Brasil, é correto afirmar:
a) Não existe nenhuma medida de prevenção
b) O antibiótico profilático é a principal estratégia
*c) Há vacina para gestantes e anticorpo monoclonal (nirsevimabe) para grupos de risco, conforme o protocolo do Ministério da Saúde
d) O corticoide inalatório previne a bronquiolite
e) A vacina BCG protege contra o VSR
> A vacina materna e o nirsevimabe foram incorporados ao SUS. Confira os critérios vigentes.'''))

T.append(dict(
t='Diarreia aguda e desidratação na criança', m='Pediatria', d='Avaliação do estado de hidratação e planos A, B e C do Ministério da Saúde.',
fig=('quadro', 'Desidratação: planos do Ministério da Saúde', [
  ('Plano A (sem desidratação)', 'mint', ['Bem, alerta', 'Olhos normais; bebe normal', 'Sinal da prega desaparece rápido', 'Em casa: SRO após cada evacuação, zinco, manter alimentação']),
  ('Plano B (com desidratação)', 'sun', ['Irritado, com sede', 'Olhos fundos; bebe avidamente', 'Prega desaparece lentamente', 'Na unidade: SRO 50 a 100 mL/kg em 4 a 6 h']),
  ('Plano C (desidratação grave)', 'red', ['Letárgico ou inconsciente', 'Bebe mal ou não consegue', 'Prega muito lenta; pulso fraco', 'Hidratação venosa imediata'])], 'Ministério da Saúde. Manejo do paciente com diarreia (cartaz); OMS'),
corpo='''## Avaliação
- **Diarreia aguda:** 3 ou mais evacuações amolecidas por dia, com **menos de 14 dias** de duração.
- **Agentes:** a maioria é **viral** (rotavírus, norovírus).
- **Sinais de desidratação:** estado geral, olhos, sede, sinal da prega, pulso e enchimento capilar.

{FIG}

## Plano A (em casa)
- **Solução de reidratação oral (SRO)** após cada evacuação líquida:
  - menores de 1 ano: 50 a 100 mL;
  - de 1 a 10 anos: 100 a 200 mL;
  - acima de 10 anos: à vontade.
- **Zinco** por 10 a 14 dias:
  - 10 mg/dia em menores de 6 meses;
  - 20 mg/dia a partir de 6 meses.
- **Mantenha a alimentação** e o aleitamento. **Não suspenda.**
- **Volte se houver sinais de alarme:**
  - piora;
  - vômitos incoercíveis;
  - sangue nas fezes;
  - recusa de líquidos;
  - febre persistente.

## Plano B (na unidade)
- **SRO:** 50 a 100 mL/kg em 4 a 6 h, em pequenas quantidades frequentes.
- **Reavalie.** Quando estiver hidratado, siga com o plano A.
- **Se piorar ou falhar** (vômitos persistentes, perdas maiores que a ingestão): **gastróclise** ou plano C.

## Plano C (hidratação venosa)
- **Fase rápida (expansão):** com soro fisiológico ou Ringer lactato, em volumes por kg e tempo que variam com a idade. Confira o **cartaz oficial** do Ministério da Saúde.
  - Exemplo em menores de 5 anos: 20 mL/kg em 30 min, repetindo até melhora.
- **Depois:** fases de manutenção e reposição.
- **Inicie a SRO** assim que a criança conseguir beber.

## Quando usar antibiótico
- **Disenteria** (sangue nas fezes) com comprometimento do estado geral.
- **Suspeita de cólera** com desidratação grave.
- **Imunossupressão.**
- **Não use de rotina.** **Antidiarreicos** (loperamida) são contraindicados em crianças.
- **Ondansetrona:** pode ser usada em vômitos que impedem a reidratação oral, conforme o protocolo.

## ⚠️ Pegadinhas
- **Refrigerante, suco industrializado e soro caseiro mal preparado não substituem a SRO.**
- **Hipernatremia:** a reidratação deve ser **lenta**, pelo risco de edema cerebral.
- **Diarreia por mais de 14 dias** é persistente. Investigue e avalie o estado nutricional.

## 🎯 Como cai na prova
Criança irritada, com olhos fundos, bebendo avidamente e prega que desaparece lentamente. Resposta:
- **plano B**;
- SRO na unidade, 50 a 100 mL/kg em 4 a 6 h.

## 📚 Referências
- Brasil. Ministério da Saúde. Manejo do Paciente com Diarreia (cartaz e fluxograma oficiais, edição vigente).
- World Health Organization. The treatment of diarrhoea: a manual for physicians and other senior health workers. 4th rev., 2005.''',
flash=[('Definição de diarreia aguda', '≥ 3 evacuações amolecidas/dia por menos de 14 dias'), ('Plano A', 'Sem desidratação: SRO em casa, zinco e manter alimentação'), ('Plano B', 'Com desidratação: SRO 50 a 100 mL/kg em 4 a 6 h na unidade'),
 ('Plano C', 'Desidratação grave: hidratação venosa'), ('Dose de zinco a partir de 6 meses', '20 mg/dia por 10 a 14 dias'), ('SRO após cada evacuação em menores de 1 ano', '50 a 100 mL'),
 ('Suspender alimentação na diarreia?', 'Não'), ('Antibiótico na diarreia infantil: quando', 'Disenteria com comprometimento, cólera grave, imunossupressão'), ('Loperamida em crianças', 'Contraindicada'), ('Sinal de desidratação grave', 'Letargia, não consegue beber, prega muito lenta, pulso fraco')],
quest='''1. Criança de 2 anos com diarreia há 2 dias está irritada, com olhos fundos, bebe avidamente e o sinal da prega desaparece lentamente. Qual é o plano de hidratação?
a) Plano A
*b) Plano B
c) Plano C
d) Apenas zinco
e) Jejum por 12 h
> Irritabilidade, olhos fundos, sede e prega lenta indicam desidratação: plano B, com SRO na unidade.

2. Lactente com diarreia aguda, letárgico, que não consegue beber, com pulso fraco e prega que desaparece muito lentamente. Qual é a conduta?
a) SRO em casa
b) SRO na unidade por 4 h
*c) Hidratação venosa imediata (plano C)
d) Loperamida
e) Antibiótico oral e observação
> São sinais de desidratação grave: plano C, com expansão venosa imediata.

3. Sobre o plano A, é correto orientar:
a) Suspender o aleitamento materno
b) Usar refrigerante para repor líquidos
*c) Oferecer SRO após cada evacuação, manter a alimentação e dar zinco por 10 a 14 dias
d) Iniciar antibiótico em todos
e) Usar loperamida para reduzir as evacuações
> A base do plano A é SRO, alimentação mantida, zinco e orientação de sinais de alarme.'''))

T.append(dict(
t='Reanimação neonatal', m='Neonatologia', d='As três perguntas, o minuto de ouro, ventilação, massagem e adrenalina (SBP 2022).',
fig=('fluxo', 'Reanimação do RN ≥ 34 semanas (SBP)', [
  ('Nasceu: a termo? respira ou chora? tônus bom?', 'sky'),
  [('Sim: clampeamento ≥ 60 s, pele a pele\ne cuidados de rotina (não segue o fluxo)', 'mint'), ('Não: passos iniciais (30 s)\naquecer, posicionar, aspirar se necessário, secar', 'sun')],
  ('FC < 100 ou apneia/respiração irregular\n→ VPP com ar ambiente em até 60 s (minuto de ouro)', 'pink'),
  ('FC < 60 após 30 s de VPP efetiva\n→ intubar + massagem (3:1) com O₂ 100%', 'red'),
  ('FC < 60 após 60 s de massagem\n→ adrenalina IV pela veia umbilical', 'lilac')], 'Sociedade Brasileira de Pediatria. Reanimação do RN ≥ 34 semanas, 2022'),
corpo='''## Antes do parto
- **Equipe treinada** e **material testado.**
- **Sala aquecida** (23 a 26 °C).
- **Anamnese** materna e da gestação.

{FIG}

## Passos-chave
- **Avaliação da FC:**
  - inicialmente com **estetoscópio** no precórdio;
  - com monitor cardíaco de 3 derivações quando há necessidade de VPP (mais preciso).
- **Oxímetro de pulso:** sensor na **mão ou no pulso direito** (pré-ductal).
- **Ventilação com pressão positiva (VPP):**
  - é **o procedimento mais importante** da reanimação;
  - ≥ 34 semanas: comece com **ar ambiente** (FiO₂ 21%);
  - RN < 34 semanas: comece com FiO₂ de 30%;
  - frequência de 40 a 60 ventilações por minuto.
- **Ventilação ineficaz:** corrija a técnica (máscara, posição, aspiração, pressão) antes de avançar.
- **Massagem cardíaca:**
  - técnica dos **dois polegares** no terço inferior do esterno;
  - **3 compressões para 1 ventilação** (90 compressões e 30 ventilações por minuto);
  - sempre com **via aérea avançada e O₂ a 100%**.
- **Adrenalina:**
  - por via **intravenosa (veia umbilical)**, 0,02 mg/kg (faixa de 0,01 a 0,03);
  - a via **traqueal** (dose maior) só enquanto não há acesso venoso.
- **Expansão volêmica** com soro fisiológico (10 mL/kg): se houver suspeita de hipovolemia ou perda sanguínea.

## Líquido meconial
- **RN vigoroso:** conduta de rotina.
- **RN não vigoroso:** passos iniciais e VPP se indicada. A **aspiração traqueal de rotina não é recomendada**. Considere só se houver obstrução das vias aéreas.

## ⚠️ Pegadinhas
- **O minuto de ouro:** a VPP deve começar nos **primeiros 60 s** de vida quando indicada.
- **Oxigênio a 100% de início** no RN a termo é erro. Aumenta a mortalidade.
- **O principal indicador de resposta é a FC.** A cor da pele não é.
- **Clampeamento tardio** (≥ 60 s) no RN vigoroso. No RN que precisa de reanimação, clampeie logo.

## 🎯 Como cai na prova
RN a termo, hipotônico e em apneia. Após os passos iniciais, FC = 80. Resposta:
- **VPP com ar ambiente**;
- reavaliar em 30 s.

## 📚 Referências
- Sociedade Brasileira de Pediatria. Programa de Reanimação Neonatal. Diretrizes 2022: Reanimação do recém-nascido ≥ 34 semanas em sala de parto (e < 34 semanas).
- ILCOR. Consensus on Science with Treatment Recommendations, Neonatal Life Support (atualizações anuais).''',
flash=[('As 3 perguntas ao nascer', 'A termo? Respira ou chora? Tônus bom?'), ('O que é o minuto de ouro', 'Iniciar VPP nos primeiros 60 s quando indicada'), ('Indicação de VPP', 'FC < 100 bpm ou apneia/respiração irregular'),
 ('FiO₂ inicial da VPP no RN ≥ 34 semanas', '21% (ar ambiente)'), ('Indicação de massagem cardíaca', 'FC < 60 após 30 s de VPP efetiva'), ('Relação compressão:ventilação no RN', '3:1'),
 ('Dose de adrenalina IV no RN', '0,02 mg/kg (0,01 a 0,03)'), ('Via preferida para adrenalina', 'Veia umbilical'), ('Onde colocar o oxímetro', 'Mão ou pulso direito (pré-ductal)'), ('Aspiração traqueal de rotina no mecônio?', 'Não'), ('Principal indicador de resposta na reanimação', 'Frequência cardíaca')],
quest='''1. RN a termo nasce hipotônico e sem respirar. Após os passos iniciais, continua em apneia, com FC de 80 bpm. Qual é a conduta?
*a) Ventilação com pressão positiva com ar ambiente
b) Massagem cardíaca imediata
c) Adrenalina endotraqueal
d) Oxigênio inalatório a 100% em campânula
e) Aguardar mais 1 minuto
> Apneia ou FC < 100 indicam VPP, iniciada em ar ambiente no RN ≥ 34 semanas.

2. Após 30 s de VPP efetiva, a FC do RN é de 50 bpm. Qual é o próximo passo?
a) Manter VPP com ar ambiente
*b) Intubar (ou via aérea avançada) e iniciar massagem cardíaca 3:1 com O₂ a 100%
c) Adrenalina sem massagem
d) Expansão volêmica isolada
e) Suspender a reanimação
> FC < 60 após VPP efetiva: massagem cardíaca com via aérea avançada e oxigênio a 100%.

3. Sobre o RN com líquido meconial que nasce não vigoroso, é correto:
a) Aspirar a traqueia de rotina antes de qualquer ventilação
*b) Realizar os passos iniciais e VPP se indicada, sem aspiração traqueal de rotina
c) Fazer massagem cardíaca imediata
d) Aguardar 2 minutos antes de intervir
e) Administrar adrenalina
> As diretrizes atuais não recomendam aspiração traqueal de rotina. A prioridade é ventilar.'''))

T.append(dict(
t='Pré-eclâmpsia e eclâmpsia', m='Obstetrícia', d='Critérios, sinais de gravidade, sulfato de magnésio, anti-hipertensivos e momento do parto.',
fig=('fluxo', 'Pré-eclâmpsia com sinais de gravidade', [
  ('PA ≥ 160/110, sintomas (cefaleia, escotomas, epigastralgia),\nHELLP, plaquetas < 100 mil, creatinina alta, edema pulmonar', 'red'),
  [('Sulfato de magnésio\n(Zuspan ou Pritchard)\naté 24 h após o parto', 'lilac'), ('Anti-hipertensivo de ação rápida\nse PA ≥ 160/110\n(hidralazina IV ou nifedipino oral)', 'sun')],
  ('Estabilizar a mãe e avaliar o feto', 'sky'),
  [('≥ 34 semanas: parto', 'lime'), ('< 34 semanas: corticoide para maturação pulmonar;\nparto se houver piora materna ou fetal', 'mint')]], 'FEBRASGO; Ministério da Saúde; ISSHP 2021/2022'),
corpo='''## Definições
- **Hipertensão gestacional:** PA ≥ 140/90 após 20 semanas, sem proteinúria nem disfunção orgânica.
- **Pré-eclâmpsia:** hipertensão após **20 semanas** com **proteinúria** ou com **disfunção de órgão**, mesmo sem proteinúria.
  - Proteinúria: ≥ 300 mg em 24 h, relação proteína/creatinina ≥ 0,3 ou fita ++.
  - Disfunção de órgão: renal, hepática, neurológica, hematológica ou uteroplacentária.
- **Eclâmpsia:** convulsão tônico-clônica em gestante com pré-eclâmpsia, sem outra causa.
- **Síndrome HELLP:**
  - **H**emólise;
  - **E**nzimas hepáticas **E**levadas;
  - p**L**aquetas baixas (*Low Platelets*).

{FIG}

## Sulfato de magnésio
- **Função:** prevenir e tratar a eclâmpsia.
- **Esquema de Zuspan:** 4 g IV em 20 min e depois 1 g/h em bomba.
- **Esquema de Pritchard:** 4 g IV + 10 g IM (5 g em cada glúteo) e depois 5 g IM a cada 4 h.
- **Duração:** até **24 h após o parto** (ou após a última convulsão).
- **Vigilância (risco de intoxicação):**
  - **reflexo patelar presente**;
  - **FR ≥ 16 ipm**;
  - **diurese ≥ 25 a 30 mL/h**.
- **Antídoto: gluconato de cálcio 10%**, 1 g IV lento.

## Anti-hipertensivos
- **Crise (PA ≥ 160/110):**
  - **hidralazina IV** (ex.: 5 mg, repetindo);
  - **nifedipino oral** de liberação rápida;
  - labetalol onde houver.
- **Meta:** reduzir com cuidado, sem hipotensão, que compromete a perfusão placentária.
- **Manutenção:** metildopa, nifedipino de liberação prolongada, hidralazina oral, conforme o protocolo.
- **Contraindicados na gestação:** **IECA e BRA**.

## Momento do parto
- **Pré-eclâmpsia sem sinais de gravidade:** parto com **37 semanas**.
- **Com sinais de gravidade:** parto a partir de **34 semanas**, ou antes se houver instabilidade materna ou fetal.
- **Antes de 34 semanas:** corticoide antenatal para maturação pulmonar.
- **Eclâmpsia e HELLP:** estabilize e faça o parto. A **via de parto** segue a indicação obstétrica.

## Prevenção
- **AAS em baixa dose** (100 a 150 mg à noite) em gestantes de **alto risco**:
  - início entre 12 e 16 semanas (idealmente antes de 16);
  - até cerca de 36 semanas.
- **Cálcio** em populações com baixa ingestão.

## ⚠️ Pegadinhas
- **Convulsão na gestante:** o primeiro passo é **sulfato de magnésio**, não diazepam.
- **A cura é o parto** (retirada da placenta). O magnésio não trata a hipertensão.
- **Pré-eclâmpsia pode surgir no puerpério**, até 6 semanas.

## 🎯 Como cai na prova
Gestante de 35 semanas com PA 170/115, cefaleia e escotomas. Resposta:
- **sulfato de magnésio**;
- anti-hipertensivo;
- estabilizar;
- **parto**.

## 📚 Referências
- FEBRASGO. Protocolos sobre pré-eclâmpsia (Série Orientações e Recomendações; conferir versão vigente).
- Brasil. Ministério da Saúde. Manual de Gestação de Alto Risco, 2022.
- Magee LA et al. The 2021 ISSHP classification, diagnosis & management recommendations. Pregnancy Hypertens, 2022.''',
flash=[('Quando surge a pré-eclâmpsia', 'Após 20 semanas de gestação'), ('Pré-eclâmpsia sem proteinúria existe?', 'Sim, se houver disfunção de órgão'), ('PA que define gravidade', '≥ 160/110 mmHg'),
 ('Droga para prevenir e tratar eclâmpsia', 'Sulfato de magnésio'), ('Esquema de Zuspan', '4 g IV em 20 min + 1 g/h'), ('Sinais de intoxicação por magnésio', 'Reflexo patelar abolido, FR < 16, diurese < 25 mL/h'),
 ('Antídoto do sulfato de magnésio', 'Gluconato de cálcio 10%, 1 g IV'), ('Anti-hipertensivos na crise hipertensiva da gestante', 'Hidralazina IV ou nifedipino oral'), ('Parto na pré-eclâmpsia grave', 'A partir de 34 semanas (ou antes se instável)'), ('Prevenção em gestante de alto risco', 'AAS 100 a 150 mg/noite a partir de 12 a 16 semanas'),
 ('O que é HELLP', 'Hemólise, enzimas hepáticas elevadas e plaquetas baixas')],
quest='''1. Gestante de 36 semanas com PA 172/114 mmHg, cefaleia intensa e escotomas. Qual é a conduta inicial?
a) Diazepam e observação
*b) Sulfato de magnésio, anti-hipertensivo de ação rápida e preparo para o parto
c) Enalapril oral
d) Alta com metildopa
e) Aguardar 40 semanas
> É pré-eclâmpsia com sinais de gravidade: magnésio para prevenir eclâmpsia, controle pressórico e parto (≥ 34 semanas).

2. Puérpera em uso de sulfato de magnésio apresenta FR de 10 ipm e reflexo patelar abolido. Qual é a conduta?
a) Aumentar a infusão
*b) Suspender o magnésio e administrar gluconato de cálcio
c) Dar diazepam
d) Manter e observar
e) Iniciar furosemida isolada
> São sinais de intoxicação por magnésio. Suspenda e use o antídoto, gluconato de cálcio 10%.

3. Gestante com pré-eclâmpsia prévia grave, atualmente com 12 semanas. Qual medida reduz o risco de recorrência?
*a) AAS em baixa dose à noite, iniciado antes de 16 semanas
b) Repouso absoluto
c) Diurético diário
d) Restrição de sal rigorosa
e) Enalapril
> O AAS em baixa dose, iniciado precocemente em gestantes de alto risco, reduz a incidência de pré-eclâmpsia.'''))

T.append(dict(
t='Hemorragia pós-parto', m='Obstetrícia', d='Os 4 Ts, prevenção com ocitocina, ácido tranexâmico e sequência de tratamento.',
fig=('fluxo', 'Hemorragia pós-parto: sequência', [
  ('Perda ≥ 500 mL (vaginal) ou ≥ 1.000 mL (cesárea),\nou qualquer perda com instabilidade · índice de choque ≥ 0,9', 'red'),
  ('Chamar ajuda, 2 acessos, cristaloide aquecido, sondagem vesical,\nmassagem uterina bimanual', 'sky'),
  ('Uterotônicos: ocitocina → metilergometrina (se sem HAS)\n→ misoprostol  +  ácido tranexâmico 1 g IV (até 3 h)', 'sun'),
  ('Sem resposta: balão de tamponamento intrauterino', 'lilac'),
  ('Cirurgia: suturas compressivas (B-Lynch), ligaduras,\nhisterectomia · hemotransfusão conforme protocolo', 'pink')], 'OPAS/OMS (Zero Morte Materna por Hemorragia); FIGO; FEBRASGO'),
corpo='''## Definição
- **Perda sanguínea ≥ 500 mL no parto vaginal** ou **≥ 1.000 mL na cesárea**, nas primeiras 24 h.
- **Ou:** qualquer perda que cause instabilidade hemodinâmica.
- **É a principal causa evitável de morte materna.**

## Causas: os 4 Ts
1. **Tônus (atonia uterina):** cerca de 70% dos casos.
2. **Trauma:** lacerações, hematomas, rotura e inversão uterina.
3. **Tecido:** restos placentários, acretismo.
4. **Trombina:** coagulopatias.

## Prevenção
- **Ocitocina 10 UI IM** logo após o nascimento, em **todos os partos**.
- **Manejo ativo do 3º período:**
  - ocitocina;
  - tração controlada do cordão;
  - vigilância do tônus uterino.

{FIG}

## Tratamento
- **Reconhecimento precoce:**
  - meça a perda, de preferência pesando compressas;
  - use o **índice de choque** (FC ÷ PAS): ≥ 0,9 sugere perda importante e indica maior vigilância e transfusão.
- **"Hora de ouro":** controle o sangramento em até 60 min do diagnóstico.
- **Uterotônicos (exemplos de doses; confira o protocolo):**
  - **ocitocina IV** em infusão;
  - **metilergometrina** 0,2 mg IM, **contraindicada na hipertensão e na pré-eclâmpsia**;
  - **misoprostol** 800 µg via retal.
- **Ácido tranexâmico:**
  - 1 g IV em 10 min;
  - **o quanto antes e até 3 h do parto**;
  - repetir 1 g se o sangramento persistir após 30 min.
- **Procedimentos:**
  - balão de tamponamento;
  - traje antichoque não pneumático;
  - cirurgia conservadora ou histerectomia.
- **Trauma:** revise o canal de parto e suture.
- **Restos placentários:** curagem ou curetagem.

## ⚠️ Pegadinhas
- **Metilergometrina em pré-eclâmpsia** é erro clássico.
- **Ácido tranexâmico depois de 3 h** perde o benefício.
- **Inversão uterina:**
  - reposicione o útero imediatamente;
  - **não retire a placenta antes** de reposicionar.

## 🎯 Como cai na prova
Puérpera hipertensa com atonia uterina que não responde à ocitocina. A pergunta é qual uterotônico evitar. Resposta: **metilergometrina**. Use **misoprostol**.

## 📚 Referências
- OPAS/OMS. Recomendações assistenciais para prevenção, diagnóstico e tratamento da hemorragia obstétrica (Estratégia Zero Morte Materna por Hemorragia), 2018.
- WOMAN Trial Collaborators. Tranexamic acid in post-partum haemorrhage. Lancet, 2017.
- FIGO. Recommendations for the prevention and treatment of postpartum haemorrhage (atualizações 2022/2023).''',
flash=[('Definição de HPP no parto vaginal', 'Perda ≥ 500 mL em 24 h'), ('Definição de HPP na cesárea', 'Perda ≥ 1.000 mL'), ('Causa mais comum de HPP', 'Atonia uterina (tônus)'),
 ('Os 4 Ts da HPP', 'Tônus, trauma, tecido, trombina'), ('Prevenção universal da HPP', 'Ocitocina 10 UI IM após o nascimento'), ('Índice de choque de alerta', '≥ 0,9'),
 ('Prazo do ácido tranexâmico', 'Até 3 h do parto, o quanto antes'), ('Uterotônico contraindicado na hipertensão', 'Metilergometrina'), ('Dose de misoprostol na HPP', '800 µg via retal'), ('Procedimento após falha dos uterotônicos', 'Balão de tamponamento intrauterino')],
quest='''1. Puérpera com 20 minutos de pós-parto vaginal apresenta sangramento volumoso e útero amolecido acima da cicatriz umbilical. Qual é a causa mais provável e a primeira conduta?
*a) Atonia uterina: massagem uterina e uterotônicos (ocitocina), com ácido tranexâmico
b) Coagulopatia: plasma fresco isolado
c) Laceração: sutura sem avaliar o útero
d) Inversão uterina: histerectomia imediata
e) Restos placentários: aguardar 24 h
> Útero amolecido indica atonia, causa de cerca de 70% das HPP.

2. Puérpera com pré-eclâmpsia apresenta atonia uterina sem resposta à ocitocina. Qual uterotônico deve ser evitado?
a) Misoprostol
*b) Metilergometrina
c) Ocitocina em infusão
d) Carbetocina
e) Ácido tranexâmico
> A metilergometrina causa vasoconstrição e é contraindicada em hipertensão e pré-eclâmpsia.

3. Sobre o ácido tranexâmico na HPP, é correto:
a) Deve ser usado apenas após a histerectomia
*b) Deve ser administrado o quanto antes, até 3 h após o parto
c) Só tem benefício após 6 h
d) Substitui os uterotônicos
e) É contraindicado na HPP
> O estudo WOMAN mostrou redução de morte por sangramento quando dado precocemente, até 3 h.'''))

T.append(dict(
t='Rastreamento do câncer do colo do útero', m='Ginecologia', d='Nova diretriz brasileira com teste de DNA-HPV (INCA 2025) e citologia onde ainda não há o teste.',
fig=('fluxo', 'Rastreio com DNA-HPV (INCA 2025)', [
  ('Pessoas com útero de 25 a 64 anos: teste de DNA-HPV oncogênico', 'sky'),
  [('Negativo\n→ repetir em 5 anos', 'mint'), ('HPV 16 e/ou 18\n→ colposcopia', 'red'), ('Outros tipos oncogênicos\n→ citologia reflexa (mesma amostra)', 'sun')],
  ('Citologia alterada → colposcopia · citologia normal → repetir\no teste de DNA-HPV em 1 ano (conferir Parte II da diretriz)', 'lilac')], 'INCA. Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero, 3ª ed., 2025'),
corpo='''## Base
- **Causa:** infecção **persistente** por **HPV oncogênico**, sobretudo os tipos 16 e 18 (cerca de 70% dos casos).
- **Prevenção primária:** **vacina contra HPV**, conforme o calendário do PNI.

## O que mudou no Brasil (INCA 2025)
- **Teste de DNA-HPV oncogênico** como método **primário** de rastreamento organizado:
  - faixa etária: **25 a 64 anos**;
  - intervalo: **a cada 5 anos** se negativo.
- **Implantação gradual.** Onde o teste ainda não está disponível, segue a **citologia (Papanicolau)**.
- **Condutas para resultados positivos:** estão na **Parte II** das diretrizes (2025). O fluxograma ao lado resume a lógica geral. Confira os detalhes no documento oficial.

{FIG}

## Onde ainda se usa citologia
- **Faixa etária:** 25 a 64 anos.
- **Intervalo:** os **dois primeiros exames anuais**; se normais, a **cada 3 anos**.
- **Quando parar:** aos 64 anos, se houver pelo menos 2 exames negativos consecutivos nos últimos 5 anos.
- **Condutas na citologia alterada (linhas gerais):**
  - **ASC-US:** repetir (o intervalo depende da idade) ou seguir o fluxo da diretriz;
  - **LSIL:** repetir a citologia;
  - **ASC-H, HSIL, AGC ou suspeita de carcinoma:** **colposcopia**.

## Situações especiais
- **Menores de 25 anos:** **não** fazer rastreio. As lesões costumam regredir, e o rastreio leva a tratamento excessivo.
- **Histerectomia total por doença benigna:** suspender o rastreio.
- **Imunossuprimidas** (HIV, transplante): o rastreio começa após o início da atividade sexual e tem intervalos menores. Siga a diretriz.
- **Gestantes:** seguem o rastreio habitual.

## ⚠️ Pegadinhas
- **Rastreio anual em mulher de 20 anos:** errado.
- **HPV negativo dá segurança para repetir em 5 anos.** É por isso que o intervalo aumentou.
- **Vacinada também rastreia.** A vacina não cobre todos os tipos oncogênicos.

## 🎯 Como cai na prova
Mulher de 30 anos com teste de DNA-HPV positivo para o tipo 16. Resposta: **colposcopia**.

## 📚 Referências
- Instituto Nacional de Câncer (INCA). Diretrizes Brasileiras para o Rastreamento do Câncer do Colo do Útero, 3ª ed. Volume 1 (DNA-HPV, 2025) e Parte II (condutas, 2025).
- Conitec. Relatório de Recomendação nº 977, 2025.
- INCA. Diretrizes brasileiras para o rastreamento do câncer do colo do útero, 2ª ed., 2016 (citologia).''',
flash=[('Método primário de rastreio no Brasil (INCA 2025)', 'Teste de DNA-HPV oncogênico'), ('Faixa etária do rastreio', '25 a 64 anos'), ('Intervalo após DNA-HPV negativo', '5 anos'),
 ('DNA-HPV positivo para 16/18', 'Colposcopia'), ('DNA-HPV positivo para outros tipos', 'Citologia reflexa'), ('Intervalo da citologia', 'Dois primeiros anuais; depois a cada 3 anos se normais'),
 ('Rastreio em menores de 25 anos?', 'Não'), ('Tipos de HPV mais oncogênicos', '16 e 18'), ('Citologia HSIL: conduta', 'Colposcopia'), ('Mulher vacinada contra HPV deve rastrear?', 'Sim')],
quest='''1. Mulher de 32 anos realiza teste de DNA-HPV no rastreamento, com resultado positivo para HPV 16. Qual é a conduta?
a) Repetir o teste em 5 anos
b) Tratar com antiviral
*c) Encaminhar para colposcopia
d) Histerectomia
e) Repetir a citologia em 3 anos
> Pela diretriz do INCA, HPV 16 e/ou 18 positivo indica colposcopia direta.

2. Jovem de 21 anos, com vida sexual ativa desde os 16, pergunta quando começar o rastreio do câncer do colo do útero. Qual é a orientação?
a) Imediatamente, com citologia anual
*b) A partir dos 25 anos
c) Aos 30 anos, com colposcopia
d) Após a primeira gestação
e) Nunca, se for vacinada
> O rastreio começa aos 25 anos. Antes disso, as lesões tendem a regredir, e o rastreio aumenta o sobretratamento.

3. Mulher de 40 anos com teste de DNA-HPV negativo. Quando repetir?
a) Em 1 ano
b) Em 3 anos
*c) Em 5 anos
d) Não precisa mais repetir
e) Em 6 meses
> O alto valor preditivo negativo do teste de HPV permite o intervalo de 5 anos.'''))
