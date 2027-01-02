# Lote 1 — Infectologia
T = []

T.append(dict(
t='Sepse e choque séptico', m='Infectologia', d='Sepse-3, pacote da primeira hora e o que mudou na Surviving Sepsis 2026.',
fig=('fluxo', 'Sepse: primeiras horas (adulto)', [
  ('Suspeita de infecção + disfunção orgânica\n(triagem: NEWS, MEWS ou SIRS, melhor que qSOFA isolado)', 'sky'),
  [('Lactato', 'white'), ('Hemoculturas\n(antes do antibiótico)', 'white'), ('Antibiótico:\nideal ≤ 1 h se provável', 'red')],
  ('Hipoperfusão ou choque:\ncristaloide (≥ 30 mL/kg nas 3 primeiras horas)', 'sun'),
  ('PAM < 65 apesar do volume: noradrenalina\n(pode começar em acesso periférico)', 'pink'),
  ('Controle do foco (ideal ≤ 6 h) e reavaliação seriada', 'lime')], 'Surviving Sepsis Campaign 2026 (Crit Care Med)'),
corpo='''## Definições (Sepse-3)
- **Sepse:** disfunção orgânica ameaçadora à vida causada por resposta desregulada à infecção. Operacionalmente, **aumento ≥ 2 pontos no SOFA**.
- **Choque séptico:** sepse que precisa de **vasopressor para manter PAM ≥ 65 mmHg**, com **lactato > 2 mmol/L** apesar de volume adequado.
- **qSOFA (FR ≥ 22, confusão, PAS ≤ 100):** prevê pior desfecho. A Surviving Sepsis **não recomenda usá-lo isolado como triagem**.

{FIG}

## O que a Surviving Sepsis 2026 reforçou ou mudou
- **Triagem:** prefira **NEWS/NEWS2, MEWS ou SIRS** ao qSOFA isolado.
- **Antibiótico:**
  - **imediato** (ideal ≤ 1 h) quando a sepse é provável ou definida, ou quando há choque;
  - na sepse **possível sem choque**, faça uma investigação rápida e dê o antibiótico em **até 3 h** se a suspeita persistir.
- **Volume:** pelo menos **30 mL/kg de cristaloide nas 3 primeiras horas** na hipoperfusão. Prefira **soluções balanceadas** e reavalie a resposta a volume.
- **Vasopressor:**
  - **noradrenalina** é a primeira escolha;
  - pode começar por **acesso periférico**, sem esperar o acesso central;
  - vasopressina é a segunda droga associada.
- **Meta de PAM:**
  - **65 mmHg**;
  - em **≥ 65 anos**, a diretriz sugere **60 a 65 mmHg**.
- **Controle do foco:** idealmente em **até 6 h** (drenar abscesso, retirar cateter infectado, operar).
- **Antifúngico empírico:** **não de rotina**. Só com fatores de risco.
- **Corticoide (hidrocortisona):** no choque com necessidade persistente de vasopressor (confira o critério exato no texto da diretriz).

## Antibiótico empírico
- **Cubra o foco provável** seguindo a **epidemiologia local**.
- **Cobertura de MRSA ou de germe multirresistente:** só se houver risco.
- **Descalone** com a cultura e reavalie a duração todos os dias.
- **Procalcitonina:** pode ajudar a **suspender**, não a iniciar.

## ⚠️ Pegadinhas
- **Lactato alto sem hipotensão** também indica hipoperfusão e pede volume e reavaliação.
- **A cultura não pode atrasar o antibiótico** no choque.
- **Dopamina não é primeira escolha** (mais arritmias).
- Sepse é **emergência tempo-dependente**, como infarto e AVC.

## 🎯 Como cai na prova
Idosa com pielonefrite, PA 80/40 e lactato 4,5. A prova pede a ordem:
1. culturas;
2. **antibiótico na 1ª hora**;
3. cristaloide 30 mL/kg;
4. noradrenalina se a PAM seguir < 65;
5. ultrassom para afastar obstrução (foco).

## 📚 Referências
- Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2026. Crit Care Med, 2026 (sccm.org).
- Singer M et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA, 2016.''',
flash=[('Definição operacional de sepse (Sepse-3)', 'Infecção com aumento ≥ 2 pontos no SOFA'), ('Definição de choque séptico', 'Vasopressor para PAM ≥ 65 e lactato > 2 apesar de volume'), ('Triagem preferida pela SSC 2026', 'NEWS/NEWS2, MEWS ou SIRS, não o qSOFA isolado'),
 ('Tempo do antibiótico na sepse provável ou choque', 'Imediato, idealmente ≤ 1 h'), ('Volume inicial na hipoperfusão', '≥ 30 mL/kg de cristaloide nas 3 primeiras horas'), ('Vasopressor de primeira escolha', 'Noradrenalina'),
 ('Pode iniciar noradrenalina em acesso periférico?', 'Sim, sem atrasar por falta de acesso central'), ('Meta de PAM em ≥ 65 anos (SSC 2026)', '60 a 65 mmHg'), ('Prazo ideal para controle do foco', 'Até 6 h'), ('Antifúngico empírico de rotina na sepse?', 'Não')],
quest='''1. Homem de 67 anos com pneumonia, PA 78/42 mmHg e lactato 5 mmol/L. Após 30 mL/kg de cristaloide, mantém PAM de 55 mmHg. O acesso central só ficará pronto em 1 h. Qual é a conduta?
a) Esperar o acesso central para iniciar vasopressor
*b) Iniciar noradrenalina por acesso periférico calibroso
c) Mais 60 mL/kg de volume antes de qualquer vasopressor
d) Dopamina como primeira escolha
e) Apenas corticoide
> A SSC 2026 sugere iniciar o vasopressor perifericamente, sem atrasar a restauração da PAM.

2. Segundo a Surviving Sepsis 2026, qual é a melhor estratégia de triagem em adultos internados?
a) qSOFA isolado
*b) NEWS/NEWS2, MEWS ou SIRS, em vez do qSOFA isolado
c) Procalcitonina em todos
d) Apenas lactato
e) Hemocultura de rotina diária
> O qSOFA é pouco sensível para triagem. Escores como NEWS, MEWS ou SIRS são preferidos.

3. No choque séptico, qual é a meta inicial de PAM em adulto de 50 anos?
*a) 65 mmHg
b) 85 mmHg
c) 50 mmHg
d) 100 mmHg
e) PAS de 140 mmHg
> A meta inicial é PAM de 65 mmHg. Nos idosos (≥ 65 anos), a diretriz sugere uma faixa de 60 a 65.'''))

T.append(dict(
t='Dengue', m='Infectologia', d='Classificação em grupos A a D e hidratação pelo guia do Ministério da Saúde.',
fig=('quadro', 'Dengue: grupos do Ministério da Saúde', [
  ('Grupo A', 'mint', ['Sem sinais de alarme', 'Sem condição especial ou risco social', 'Hidratação oral, ambulatorial']),
  ('Grupo B', 'sun', ['Sem alarme, mas com condição especial, comorbidade, risco social ou sangramento de pele', 'Hemograma; hidratação oral; observação']),
  ('Grupo C', 'pink', ['Com sinal de alarme', 'Hidratação venosa', 'Internação']),
  ('Grupo D', 'red', ['Dengue grave: choque, sangramento grave, disfunção de órgão', 'Expansão volêmica rápida', 'UTI'])], 'Ministério da Saúde. Dengue: diagnóstico e manejo clínico, 6ª ed., 2024'),
corpo='''## Fases
1. **Febril (2 a 7 dias):** febre alta, cefaleia, dor retro-orbitária, mialgia, artralgia e exantema.
2. **Crítica (na defervescência, por volta do 3º ao 7º dia):**
   - **risco de extravasamento de plasma**;
   - é quando aparecem os **sinais de alarme** e o choque.
3. **Recuperação:** reabsorção de líquidos. Pode haver prurido e bradicardia.

## Sinais de alarme
- Dor abdominal **intensa e contínua**.
- **Vômitos persistentes.**
- **Acúmulo de líquidos:** ascite, derrame pleural ou pericárdico.
- **Hipotensão postural** ou lipotimia.
- **Hepatomegalia** > 2 cm.
- **Sangramento de mucosa.**
- **Letargia** ou irritabilidade.
- **Aumento progressivo do hematócrito.**

## Dengue grave
- **Choque por extravasamento:**
  - pulso fraco e PA convergente (diferencial ≤ 20 mmHg);
  - extremidades frias;
  - enchimento capilar lento.
- **Sangramento grave.**
- **Disfunção grave de órgão:** fígado, SNC, coração.

{FIG}

## Condições especiais (entram pelo menos no grupo B)
- **Gestantes.**
- **Idade:** menores de 2 anos e maiores de 65.
- **Comorbidades:** HAS, diabetes, DPOC, doença renal, hematológica, hepática ou autoimune.
- **Risco social.**

## Hidratação (linhas gerais)
- **Grupos A e B:** hidratação **oral** (no adulto, cerca de **60 mL/kg/dia**, com 1/3 de solução de reidratação oral).
- **Grupo C:** **soro fisiológico IV** na fase de expansão (ex.: 10 mL/kg na 1ª hora) e reavaliação clínica e do hematócrito.
- **Grupo D:** **expansão rápida** (ex.: 20 mL/kg em 20 min, repetindo até 3 vezes) e UTI.
- **Confira os volumes e os tempos exatos** no fluxograma oficial do Ministério da Saúde, inclusive para crianças.

## O que evitar
- **AAS e AINEs:** aumentam o risco de sangramento.
- **Sintomáticos:** dipirona ou paracetamol.
- **Notificação compulsória.** Óbito e casos graves: notificação imediata.

## Diagnóstico
- **Até o 5º dia:** **NS1** ou RT-PCR.
- **A partir do 6º dia:** **sorologia IgM**.
- **A conduta não espera exame:** classifique e trate pelo grupo.

## ⚠️ Pegadinhas
- **A queda da febre não é melhora.** É a **fase crítica**.
- **Plaquetas baixas isoladas** não indicam transfusão de rotina.
- A **prova do laço** positiva entra na avaliação, mas **não classifica gravidade sozinha**.

## 🎯 Como cai na prova
Paciente no 5º dia, sem febre, com dor abdominal intensa e vômitos. Resposta:
- **sinais de alarme: grupo C**;
- hidratação venosa;
- internação.

## 📚 Referências
- Brasil. Ministério da Saúde. Dengue: diagnóstico e manejo clínico — adulto e criança. 6ª ed. Brasília, 2024, e fluxograma oficial de manejo clínico (conferir atualizações).''',
flash=[('Fase de maior risco na dengue', 'Fase crítica, na defervescência (3º ao 7º dia)'), ('Grupo com sinal de alarme', 'Grupo C'), ('Grupo da dengue grave', 'Grupo D'),
 ('Gestante com dengue sem alarme entra em qual grupo?', 'No mínimo grupo B'), ('Hidratação dos grupos A e B', 'Oral (adulto: cerca de 60 mL/kg/dia)'), ('Medicamentos proibidos na dengue', 'AAS e anti-inflamatórios (AINEs)'),
 ('Exame até o 5º dia de sintomas', 'NS1 ou RT-PCR'), ('Sorologia IgM na dengue', 'A partir do 6º dia'), ('Cite 4 sinais de alarme', 'Dor abdominal intensa, vômitos persistentes, sangramento de mucosa, hematócrito subindo'), ('Sinal de choque: PA diferencial', '≤ 20 mmHg (PA convergente)')],
quest='''1. Homem de 30 anos no 5º dia de febre, que cessou ontem, com dor abdominal intensa e contínua e dois episódios de vômito na última hora. PA 110/80 sem hipotensão postural. Em qual grupo ele se classifica?
a) A
b) B
*c) C
d) D
e) Não é dengue, pois a febre passou
> Dor abdominal intensa e vômitos persistentes são sinais de alarme: grupo C, com hidratação venosa e internação.

2. Gestante de 24 semanas com febre há 2 dias, mialgia e sem sinais de alarme. Qual é a classificação mínima?
a) A
*b) B
c) C
d) D
e) Sem classificação
> Gestantes são condição especial e entram pelo menos no grupo B.

3. Qual analgésico e antitérmico deve ser evitado na suspeita de dengue?
a) Dipirona
b) Paracetamol
*c) Ibuprofeno
d) Compressas frias
e) Hidratação
> AINEs e AAS aumentam o risco de sangramento. Use dipirona ou paracetamol.'''))

T.append(dict(
t='Sífilis', m='Infectologia', d='Fases, testes treponêmicos e não treponêmicos, penicilina e seguimento.',
fig=('quadro', 'Sífilis: fase e tratamento (PCDT IST)', [
  ('Recente (< 1 ano)', 'sun', ['Primária: cancro duro indolor', 'Secundária: roséola, lesões palmoplantares, condiloma plano', 'Latente recente', 'Benzatina 2,4 milhões UI IM, dose única']),
  ('Tardia (≥ 1 ano ou indeterminada)', 'pink', ['Latente tardia', 'Terciária: gomas, cardiovascular', 'Benzatina 2,4 milhões UI IM semanal, 3 semanas (7,2 milhões)']),
  ('Neurossífilis', 'lilac', ['Qualquer fase', 'Penicilina cristalina IV por 14 dias', 'Punção lombar para diagnóstico'])], 'Ministério da Saúde. PCDT para Atenção Integral às Pessoas com IST — conferir versão vigente'),
corpo='''## Agente e transmissão
- **Agente:** *Treponema pallidum*.
- **Transmissão:** sexual, vertical e transfusional (rara).
- **Notificação compulsória:** sífilis adquirida, em gestante e congênita.

{FIG}

## Diagnóstico
- **Teste treponêmico** (teste rápido, FTA-Abs, ELISA, TPHA):
  - confirma que houve contato;
  - costuma ficar **positivo para sempre** (cicatriz sorológica).
- **Teste não treponêmico** (VDRL, RPR):
  - é **quantitativo** (titulação);
  - serve para **acompanhar o tratamento** e detectar reinfecção.
- **Fluxo na atenção primária:**
  - **teste rápido** positivo: trate a gestante na hora e colete VDRL;
  - em não gestantes, siga o fluxo do PCDT.

## Tratamento
- **Droga de escolha:** **penicilina G benzatina**.
- **Alergia em não gestante:** doxiciclina (esquema do PCDT).
- **Alergia em gestante:** **dessensibilização à penicilina**. É a **única que trata o feto** de forma adequada.
- **Parcerias sexuais:** trate sempre (inclusive de forma presuntiva, conforme o PCDT).
- **Reação de Jarisch-Herxheimer:** febre e mal-estar nas primeiras 24 h após a penicilina.
  - É esperada e **não é alergia**.
  - **Não suspenda** o tratamento.

## Seguimento
- **VDRL:**
  - trimestral em não gestantes;
  - **mensal em gestantes**.
- **Resposta adequada:** queda de **2 diluições** (ex.: de 1:32 para 1:8) em até 6 meses na sífilis recente, ou 12 meses na tardia.
- **Reinfecção ou falha:** aumento de 2 diluições ou mais.

## Sífilis na gestação e congênita
- **Triagem:**
  - 1ª consulta;
  - 3º trimestre;
  - parto ou aborto;
  - exposição de risco.
- **Tratamento adequado da gestante:**
  - penicilina benzatina;
  - esquema completo para a fase;
  - **iniciado até 30 dias antes do parto**.
- **Intervalo entre as doses semanais:** na gestante, **não pode passar de 7 dias**. Se passar, reinicie o esquema.
- **Criança exposta:** conduta conforme a classificação (VDRL do RN comparado ao materno, exame físico, líquor, radiografia de ossos longos).

## ⚠️ Pegadinhas
- **Treponêmico positivo e VDRL negativo:**
  - cicatriz sorológica;
  - sífilis muito recente;
  - ou falso positivo do treponêmico.
  Avalie a história de tratamento.
- **Efeito prozona:** VDRL falso negativo com títulos muito altos. Peça a diluição.
- **Azitromicina e ceftriaxona não são tratamento adequado na gestante** para fins de prevenção da sífilis congênita.

## 🎯 Como cai na prova
Gestante com teste rápido positivo na 1ª consulta. Resposta:
- **penicilina benzatina na mesma hora**, sem esperar o VDRL;
- tratar a parceria;
- VDRL mensal.

## 📚 Referências
- Brasil. Ministério da Saúde. Protocolo Clínico e Diretrizes Terapêuticas para Atenção Integral às Pessoas com Infecções Sexualmente Transmissíveis (PCDT IST), edição vigente (2022 e atualizações).
- Brasil. Ministério da Saúde. PCDT para Prevenção da Transmissão Vertical de HIV, Sífilis e Hepatites Virais (edição vigente).''',
flash=[('Tratamento da sífilis recente', 'Penicilina G benzatina 2,4 milhões UI IM, dose única'), ('Tratamento da sífilis tardia ou de duração indeterminada', 'Benzatina 2,4 milhões UI IM semanal por 3 semanas'), ('Tratamento da neurossífilis', 'Penicilina cristalina IV por 14 dias'),
 ('Teste usado para seguimento', 'Não treponêmico (VDRL/RPR)'), ('Resposta adequada ao tratamento', 'Queda de 2 diluições do VDRL'), ('Gestante alérgica à penicilina', 'Dessensibilização e tratar com penicilina'),
 ('Intervalo máximo entre doses na gestante', '7 dias (se passar, reiniciar)'), ('Febre nas primeiras 24 h após penicilina', 'Reação de Jarisch-Herxheimer (não é alergia)'), ('VDRL falso negativo com títulos altos', 'Efeito prozona'), ('Lesão da sífilis primária', 'Cancro duro: úlcera única, indolor, de base endurecida'),
 ('Seguimento do VDRL na gestante', 'Mensal')],
quest='''1. Gestante de 14 semanas com teste rápido para sífilis positivo na 1ª consulta, sem história de tratamento. Qual é a conduta?
a) Aguardar o VDRL para decidir
*b) Iniciar penicilina benzatina imediatamente, coletar VDRL e tratar a parceria
c) Tratar com azitromicina
d) Repetir o teste rápido em 30 dias
e) Tratar apenas se houver lesão
> Na gestante, o teste rápido positivo autoriza o tratamento imediato, sem esperar o VDRL, pela gravidade da sífilis congênita.

2. Homem com úlcera genital indolor há 10 dias, de base endurecida, com VDRL 1:16 e teste treponêmico positivo. Qual é o tratamento?
*a) Penicilina G benzatina 2,4 milhões UI IM, dose única
b) Benzatina 2,4 milhões UI semanal por 3 semanas
c) Penicilina cristalina por 14 dias
d) Aciclovir
e) Ceftriaxona dose única
> É sífilis primária (recente). Uma dose de benzatina 2,4 milhões UI é o tratamento.

3. Após tratamento de sífilis recente, o VDRL passou de 1:64 para 1:16 em 6 meses. Como interpretar?
*a) Resposta adequada: queda de 2 diluições
b) Falha terapêutica
c) Reinfecção
d) Neurossífilis
e) Necessidade de retratamento imediato
> De 1:64 para 1:16 são duas diluições: é a resposta esperada. Mantenha o seguimento.'''))

T.append(dict(
t='Meningites bacterianas', m='Infectologia', d='Quando fazer tomografia, líquor, antibiótico empírico, corticoide e quimioprofilaxia.',
fig=('fluxo', 'Suspeita de meningite bacteriana (adulto)', [
  ('Febre + cefaleia + rigidez de nuca ± alteração mental', 'sky'),
  ('Hemoculturas imediatamente', 'white'),
  [('Precisa de TC antes?\n(imunossupressão, convulsão nova, papiledema,\ndéficit focal, rebaixamento, lesão prévia do SNC)\n→ dexametasona + antibiótico ANTES da TC', 'red'), ('Sem indicação de TC\n→ punção lombar e, logo depois,\ndexametasona + antibiótico', 'lime')],
  ('Empírico: ceftriaxona (+ vancomicina se houver risco de pneumococo resistente)\n+ ampicilina se > 50 anos, imunossupressão ou gestante', 'sun')], 'IDSA 2004; ESCMID 2016; Guia de Vigilância em Saúde (MS)'),
corpo='''## Quadro clínico
- **Tríade clássica:** febre, rigidez de nuca e alteração do estado mental. Está presente em menos da metade dos casos, mas quase todos têm pelo menos dois de quatro: **cefaleia**, febre, rigidez de nuca e alteração mental.
- **Sinais de irritação meníngea:** Kernig e Brudzinski.
- **Meningococcemia:** petéquias e púrpura, com risco de choque fulminante.

{FIG}

## Líquor
| | Bacteriana | Viral | Tuberculosa / fúngica |
|---|---|---|---|
| Aspecto | Turvo | Límpido | Límpido ou opalescente |
| Células | Centenas a milhares, **neutrófilos** | Dezenas a centenas, **linfócitos** | Linfócitos |
| Glicose | **Baixa** (< 40 ou relação < 0,4) | Normal | Baixa |
| Proteína | Alta | Normal ou discretamente alta | Muito alta |

## Agentes mais prováveis por idade (adulto)
- **18 a 50 anos:** *S. pneumoniae* e *N. meningitidis*.
- **Acima de 50 anos, imunossuprimidos, alcoolistas e gestantes:** os anteriores **+ *Listeria monocytogenes*** (por isso a ampicilina).
- **Pós-neurocirurgia ou derivação:** estafilococos e gram-negativos. Vancomicina + cefalosporina antipseudomonas ou meropeném.

## Corticoide
- **Dexametasona:** 0,15 mg/kg de 6/6 h por 2 a 4 dias, iniciada **antes ou junto** da 1ª dose de antibiótico.
- **Benefício maior na pneumocócica:** reduz sequelas neurológicas e surdez.

## Quimioprofilaxia (contatos próximos)
- **Meningococo:** rifampicina por 2 dias. Alternativas: ceftriaxona IM ou ciprofloxacino em dose única. **Gestante:** ceftriaxona.
- ***Haemophilus influenzae* tipo b:** rifampicina por 4 dias, conforme os critérios de contato do Ministério da Saúde.
- **Pneumococo:** **não** há quimioprofilaxia.
- **Notificação compulsória imediata** (em até 24 h).

## ⚠️ Pegadinhas
- **O antibiótico nunca espera a tomografia nem a punção.** No máximo 1 h após a chegada.
- **Alérgico grave a β-lactâmico:** alternativas como cloranfenicol ou meropeném (reação cruzada menor), conforme o protocolo.
- **Precaução por gotículas** nas primeiras 24 h de antibiótico (meningococo e Hib).

## 🎯 Como cai na prova
Idoso de 70 anos com febre, rigidez de nuca e confusão. Resposta:
- hemoculturas;
- **dexametasona + ceftriaxona + vancomicina + ampicilina**;
- TC antes da punção (rebaixamento);
- não atrasar o antibiótico.

## 📚 Referências
- Tunkel AR et al. Practice Guidelines for the Management of Bacterial Meningitis (IDSA). Clin Infect Dis, 2004.
- van de Beek D et al. ESCMID guideline: diagnosis and treatment of acute bacterial meningitis. Clin Microbiol Infect, 2016.
- Brasil. Ministério da Saúde. Guia de Vigilância em Saúde (edição vigente), capítulo de meningites.''',
flash=[('Líquor da meningite bacteriana', 'Turvo, neutrófilos, glicose baixa e proteína alta'), ('Líquor da meningite viral', 'Límpido, linfócitos, glicose normal'), ('Quando adicionar ampicilina', '> 50 anos, imunossupressão, alcoolismo ou gestação (Listeria)'),
 ('Quando fazer TC antes da punção', 'Imunossupressão, convulsão nova, papiledema, déficit focal, rebaixamento, lesão prévia do SNC'), ('O antibiótico pode esperar a TC?', 'Não'), ('Dexametasona: quando iniciar', 'Antes ou junto da 1ª dose de antibiótico'),
 ('Maior benefício da dexametasona', 'Meningite pneumocócica'), ('Quimioprofilaxia de contatos no meningococo', 'Rifampicina por 2 dias (ou ceftriaxona ou ciprofloxacino em dose única)'), ('Pneumococo tem quimioprofilaxia de contatos?', 'Não'), ('Notificação da meningite', 'Compulsória e imediata')],
quest='''1. Homem de 35 anos com febre, cefaleia intensa, rigidez de nuca e confusão, com escala de Glasgow de 12. Qual é a sequência correta?
a) TC, punção lombar e, depois do resultado do líquor, antibiótico
*b) Hemoculturas, dexametasona e antibiótico imediatamente; depois TC e punção
c) Punção lombar imediata sem TC e antibiótico só após o Gram
d) Apenas antibiótico oral e observação
e) Aciclovir isolado
> Com rebaixamento, a TC é indicada antes da punção, mas o antibiótico (com dexametasona) não pode esperar.

2. Mulher de 68 anos com meningite bacteriana. Qual esquema empírico é adequado?
a) Ceftriaxona isolada
*b) Ceftriaxona + vancomicina + ampicilina
c) Ampicilina isolada
d) Aciclovir
e) Fluconazol
> Acima de 50 anos, a Listeria passa a ser possível: acrescenta-se ampicilina à ceftriaxona (± vancomicina).

3. Um estudante dividiu o quarto com um colega que teve doença meningocócica. Qual é a conduta com o contato?
*a) Quimioprofilaxia com rifampicina (ou alternativa)
b) Vacina apenas, sem profilaxia
c) Nenhuma conduta
d) Ceftriaxona por 14 dias
e) Punção lombar
> Contatos íntimos de doença meningocócica recebem quimioprofilaxia o quanto antes.'''))

T.append(dict(
t='Tuberculose', m='Infectologia', d='Busca do sintomático respiratório, teste rápido molecular, RIPE e infecção latente.',
fig=('fluxo', 'Tuberculose pulmonar no adulto', [
  ('Sintomático respiratório: tosse por 3 semanas ou mais\n(em populações vulneráveis, tosse de qualquer duração)', 'sky'),
  ('Teste rápido molecular (TRM-TB) no escarro\n+ cultura com teste de sensibilidade quando indicado', 'sun'),
  ('Esquema básico: 2 meses RHZE + 4 meses RH\n(rifampicina, isoniazida, pirazinamida, etambutol)', 'lime'),
  [('Tratamento diretamente observado', 'mint'), ('Teste de HIV e notificação', 'white'), ('Avaliar contatos', 'lilac')]], 'Ministério da Saúde. Manual de Recomendações para o Controle da Tuberculose no Brasil, 2ª ed. atualizada'),
corpo='''## Quando suspeitar
- **Sintomas:** tosse por **3 semanas ou mais**, febre vespertina, sudorese noturna, emagrecimento e hemoptise.
- **Populações vulneráveis** (qualquer tempo de tosse):
  - pessoas privadas de liberdade;
  - pessoas em situação de rua;
  - pessoas vivendo com HIV;
  - povos indígenas;
  - profissionais de saúde.

## Diagnóstico
- **Teste rápido molecular (TRM-TB):**
  - é o exame de escolha quando disponível;
  - detecta o *M. tuberculosis* e a **resistência à rifampicina**.
- **Baciloscopia:** duas amostras. Usada no acompanhamento mensal.
- **Cultura com teste de sensibilidade:**
  - retratamento;
  - TRM positivo com resistência;
  - populações vulneráveis;
  - formas extrapulmonares.
- **Radiografia:** lesões em **ápices** (segmentos apical e posterior), cavitações.

{FIG}

## Esquema básico (adultos e adolescentes ≥ 10 anos)
- **2RHZE/4RH:** 6 meses no total, com doses por peso em comprimidos combinados.
- **Formas meningoencefálica e osteoarticular:** **12 meses (2RHZE/10RH)**. Na meningoencefálica, associe corticoide.

### Efeitos adversos
| Droga | Efeito |
|---|---|
| Rifampicina | Urina e suor alaranjados; hepatotoxicidade; **interação** (reduz anticoncepcional, antirretrovirais, varfarina) |
| Isoniazida | **Neuropatia periférica** (prevenir com piridoxina nos de risco); hepatite |
| Pirazinamida | Hiperuricemia, artralgia, hepatotoxicidade |
| Etambutol | **Neurite óptica** (acuidade visual e cores) |

- **Hepatotoxicidade importante:** suspenda e reintroduza as drogas de forma escalonada. Siga o critério de transaminases do manual.

## Infecção latente (ILTB)
- **Diagnóstico:** prova tuberculínica (PT) ou IGRA, após **descartar doença ativa**.
- **Quem tratar:**
  - contatos;
  - pessoas vivendo com HIV;
  - candidatos a imunobiológico (anti-TNF);
  - transplantados, entre outros.
- **Esquemas:**
  - **3HP** (rifapentina + isoniazida semanal, 12 doses);
  - **4R** (rifampicina por 4 meses);
  - 6 ou 9 meses de isoniazida.

## ⚠️ Pegadinhas
- **Sempre ofereça teste de HIV** a quem tem TB.
- **Rifampicina e anticoncepcional hormonal:** interação. Oriente outro método.
- **TB e HIV:** inicie a TB primeiro. A TARV entra nas semanas seguintes. Na meningite tuberculosa, o início é mais tardio.
- **BCG:** protege contra formas graves na criança (miliar e meníngea), não contra a infecção.

## 🎯 Como cai na prova
Morador de rua com tosse há 10 dias e TRM-TB positivo, sensível à rifampicina. Resposta:
- **2RHZE/4RH**;
- tratamento diretamente observado;
- teste de HIV;
- notificação;
- avaliação de contatos.

## 📚 Referências
- Brasil. Ministério da Saúde. Manual de Recomendações para o Controle da Tuberculose no Brasil, 2ª ed. atualizada (2019) e notas técnicas posteriores (conferir vigentes).
- WHO consolidated guidelines on tuberculosis (módulos de tratamento, atualizações recentes).''',
flash=[('Definição de sintomático respiratório', 'Tosse por 3 semanas ou mais'), ('Exame de escolha para diagnóstico de TB pulmonar', 'Teste rápido molecular (TRM-TB)'), ('O que o TRM-TB detecta além do bacilo', 'Resistência à rifampicina'),
 ('Esquema básico de TB', '2RHZE/4RH (6 meses)'), ('Duração na TB meningoencefálica', '12 meses (2RHZE/10RH)'), ('Droga que causa neurite óptica', 'Etambutol'),
 ('Droga que causa neuropatia periférica', 'Isoniazida (prevenir com piridoxina)'), ('Droga que deixa a urina alaranjada', 'Rifampicina'), ('Esquema curto para infecção latente', '3HP (rifapentina + isoniazida, 12 doses semanais)'), ('Exame obrigatório em todo paciente com TB', 'Teste de HIV')],
quest='''1. Homem de 40 anos com tosse produtiva há 5 semanas, febre vespertina e perda de 7 kg. O TRM-TB no escarro detectou M. tuberculosis sem resistência à rifampicina. Qual é o tratamento?
*a) 2 meses de RHZE seguidos de 4 meses de RH
b) 2 meses de RH
c) 12 meses de RHZE
d) Isoniazida isolada por 9 meses
e) Aguardar a cultura antes de tratar
> É TB pulmonar sensível: esquema básico 2RHZE/4RH. O TRM-TB já permite iniciar o tratamento.

2. Paciente em tratamento de TB refere piora da visão e dificuldade de distinguir cores. Qual droga é a provável responsável?
a) Rifampicina
b) Isoniazida
c) Pirazinamida
*d) Etambutol
e) Piridoxina
> O etambutol pode causar neurite óptica, com redução da acuidade visual e da discriminação de cores.

3. Mulher de 28 anos inicia RHZE e usa anticoncepcional oral combinado. Qual orientação é correta?
a) Nenhuma interação relevante
*b) A rifampicina reduz a eficácia do anticoncepcional: orientar método não hormonal (ou de alta eficácia não afetado)
c) Suspender o tratamento da TB
d) Dobrar a dose do anticoncepcional resolve
e) Trocar rifampicina por isoniazida isolada
> A rifampicina é indutora enzimática e reduz os níveis dos hormônios.'''))

T.append(dict(
t='HIV: diagnóstico, tratamento e profilaxias', m='Infectologia', d='Testagem, TARV para todos, esquema inicial, infecções oportunistas, PEP e PrEP.',
fig=('fluxo', 'HIV: do diagnóstico ao acompanhamento', [
  ('Diagnóstico: 2 testes rápidos de fabricantes diferentes\nou imunoensaio + teste complementar (carga viral)', 'sky'),
  ('TARV para todos, início rápido\n(inclusive no mesmo dia, se possível)', 'lime'),
  ('Esquema inicial preferencial (adulto): tenofovir + lamivudina + dolutegravir', 'sun'),
  [('CD4 < 200\nSMX-TMP (pneumocistose)', 'pink'), ('CD4 < 100 e IgG para toxoplasma +\nSMX-TMP cobre também', 'lilac'), ('Rastrear TB em toda consulta', 'white')],
  ('Meta: carga viral indetectável (I = I)', 'mint')], 'Ministério da Saúde. PCDT para Manejo da Infecção pelo HIV em Adultos — conferir versão vigente'),
corpo='''## Diagnóstico
- **Fluxo com dois testes rápidos** de fabricantes diferentes, com resultados concordantes.
- **Ou:** imunoensaio laboratorial seguido de teste complementar (Western blot, imunoblot ou **carga viral**).
- **Janela imunológica:** cerca de 30 dias na maioria dos testes atuais.
- **Infecção aguda:** sintomas semelhantes aos da mononucleose 2 a 4 semanas após a exposição. A carga viral já detecta.

{FIG}

## Tratamento (TARV)
- **Para todas as pessoas vivendo com HIV, independentemente do CD4.** Início rápido.
- **Esquema inicial preferencial no Brasil (adulto):** **tenofovir (TDF) + lamivudina (3TC) + dolutegravir (DTG)**. Confira as situações especiais no PCDT.
- **Exames antes de iniciar:** CD4, carga viral, função renal e hepática, sorologias (hepatites B e C, sífilis, toxoplasmose), rastreio de TB e genotipagem quando indicada.
- **Meta:** carga viral **indetectável**. Indetectável = intransmissível por via sexual (**I = I**).

## Exceções ao início imediato
- **Meningite criptocócica e meningite tuberculosa:** adie a TARV por algumas semanas (em geral 4 a 6). Risco de síndrome inflamatória de reconstituição imune grave.
- **TB não meníngea:** trate a TB primeiro. A TARV começa **em até 2 semanas** (sobretudo com CD4 baixo). Confira o prazo do PCDT.

## Profilaxias primárias
| CD4 | Profilaxia |
|---|---|
| < 200 (ou candidíase oral) | **SMX-TMP** contra pneumocistose |
| < 100 com IgG para toxoplasma positivo | SMX-TMP (cobre também a toxoplasmose) |
| Qualquer CD4 | Tratar a infecção latente por TB quando indicado |

## Infecções oportunistas que caem
- **Pneumocistose:**
  - dispneia progressiva;
  - infiltrado intersticial bilateral;
  - hipoxemia e **DHL alto**.
  - Tratamento: SMX-TMP, com corticoide se PaO₂ < 70 mmHg.
- **Neurotoxoplasmose:** lesões com **realce anelar** na TC ou RM.
- **Criptococose:** meningite com pressão de abertura alta e **tinta da China** ou antígeno positivos.
- **Citomegalovírus:** retinite com CD4 < 50.

## Profilaxia pós-exposição (PEP)
- **Quando:** iniciar o mais cedo possível, **até 72 h** após a exposição.
- **Esquema:** **28 dias** de TDF + 3TC + DTG (esquema preferencial do PCDT).
- **Avaliação:** testagem inicial e avaliação de outras IST, hepatite B e gestação.

## Profilaxia pré-exposição (PrEP)
- **Para pessoas com maior risco** de exposição ao HIV.
- **Esquema:** TDF + entricitabina, de uso diário ou sob demanda conforme o perfil.

## Gestação
- **TARV para todas.**
- **Via de parto e AZT intravenoso:** conforme a carga viral do 3º trimestre. Carga ≥ 1.000 cópias ou desconhecida: cesárea eletiva e AZT IV.
- **Recém-nascido:** profilaxia.
- **No Brasil, a amamentação é contraindicada.**

## ⚠️ Pegadinhas
- **PEP após 72 h:** não é indicada.
- **DTG e polivalentes** (antiácidos, cálcio, ferro): separe os horários.
- **Rifampicina e dolutegravir:** a dose do DTG precisa ser ajustada (dobrada) durante o tratamento da TB.

## 🎯 Como cai na prova
Paciente com HIV, CD4 de 150 e sem infecção ativa. Resposta:
- **TARV imediata**;
- **SMX-TMP profilático**.

## 📚 Referências
- Brasil. Ministério da Saúde. Protocolo Clínico e Diretrizes Terapêuticas para Manejo da Infecção pelo HIV em Adultos (edição vigente).
- Brasil. Ministério da Saúde. PCDT de Profilaxia Pós-Exposição (PEP) e de Profilaxia Pré-Exposição (PrEP) ao HIV (edições vigentes).''',
flash=[('Quem deve receber TARV', 'Todas as pessoas vivendo com HIV, independentemente do CD4'), ('Esquema inicial preferencial no Brasil (adulto)', 'Tenofovir + lamivudina + dolutegravir'), ('Profilaxia para pneumocistose', 'SMX-TMP se CD4 < 200'),
 ('Prazo máximo para iniciar PEP', '72 h'), ('Duração da PEP', '28 dias'), ('O que significa I = I', 'Carga viral indetectável é intransmissível por via sexual'),
 ('Quando adiar a TARV', 'Meningite criptocócica ou tuberculosa'), ('Achado laboratorial típico da pneumocistose', 'DHL elevado com hipoxemia'), ('Imagem da neurotoxoplasmose', 'Lesões com realce anelar'), ('Amamentação na mãe com HIV (Brasil)', 'Contraindicada'), ('Ajuste do dolutegravir com rifampicina', 'Dobrar a dose do DTG')],
quest='''1. Homem de 30 anos recém-diagnosticado com HIV, CD4 de 480, carga viral de 45.000 cópias e assintomático. Qual é a conduta?
a) Aguardar o CD4 cair abaixo de 350
*b) Iniciar TARV o quanto antes, com esquema preferencial do PCDT
c) Iniciar SMX-TMP e não iniciar TARV
d) Repetir exames em 1 ano
e) TARV apenas se houver sintomas
> A TARV é indicada para todos, independentemente do CD4. O início rápido reduz morbimortalidade e transmissão.

2. Profissional de saúde sofre acidente com agulha de paciente com HIV há 4 horas. Qual é a conduta?
*a) Iniciar PEP imediatamente (TDF + 3TC + DTG por 28 dias), com testagem basal
b) Aguardar o teste do acidentado em 30 dias
c) PEP só se passar de 72 h
d) Apenas vacina de hepatite B
e) Nenhuma conduta, o risco é desprezível
> A PEP deve ser iniciada o mais cedo possível, idealmente nas primeiras horas e no máximo em 72 h.

3. Paciente com HIV e CD4 de 60 apresenta cefaleia, febre e hipertensão intracraniana, com antígeno criptocócico positivo no líquor. Sobre a TARV, é correto:
a) Iniciar no mesmo dia
*b) Adiar por algumas semanas após o início do tratamento antifúngico
c) Nunca iniciar
d) Iniciar só após CD4 > 200
e) Usar apenas um antirretroviral
> Na meningite criptocócica, a TARV imediata aumenta a mortalidade por reconstituição imune. Adia-se por cerca de 4 a 6 semanas.'''))
