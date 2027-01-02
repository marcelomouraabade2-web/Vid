# Lote 2 — Urgência e Emergência, Medicina Intensiva, Cirurgia Torácica
T = []
U = 'Urgência e Emergência'; UTI = 'Medicina Intensiva'

T.append(dict(
t='Atendimento inicial ao politraumatizado', m=U, d='Avaliação primária XABCDE, lesões que matam na primeira hora, exames adjuntos e avaliação secundária.',
cobre=[(U, 'Atendimento inicial ao politraumatizado (ABCDE)')],
fig=('fluxo', 'Avaliação primária do trauma (XABCDE)', [
  ('X: hemorragia externa exsanguinante → compressão direta, torniquete', 'red'),
  ('A: via aérea com proteção da coluna cervical', 'sky'),
  ('B: ventilação e respiração (pneumotórax hipertensivo, aberto, hemotórax maciço)', 'mint'),
  ('C: circulação e controle de hemorragia (2 acessos, cristaloide limitado,\nsangue precoce, ácido tranexâmico até 3 h, FAST)', 'pink'),
  ('D: disfunção neurológica (Glasgow, pupilas, glicemia)', 'lilac'),
  ('E: exposição e prevenção de hipotermia → avaliação secundária (AMPLA)', 'sun')], 'ATLS (American College of Surgeons), 10ª/11ª ed.; PHTLS'),
corpo='''## Princípios
- **Tratar primeiro o que mata primeiro:** a avaliação primária identifica e trata ameaças à vida na ordem em que matam.
- **Reavaliar sempre** após cada intervenção e a qualquer piora.
- **XABCDE:** o "X" (hemorragia externa exsanguinante) foi incorporado ao pré-hospitalar (PHTLS) e às edições recentes do ATLS.

{FIG}

## Passo a passo
- **A — via aérea:**
  - paciente que fala normalmente tem via aérea pérvia;
  - manobras: elevação do mento e tração da mandíbula (sem hiperextensão);
  - **via aérea definitiva** se Glasgow ≤ 8, obstrução, queimadura de via aérea, incapacidade de oxigenar;
  - se intubação impossível: **cricotireoidostomia cirúrgica** (por punção em < 12 anos).
- **B — respiração:**
  - **pneumotórax hipertensivo:** diagnóstico clínico, descompressão imediata (agulha no 4º/5º espaço intercostal na linha axilar média no adulto) e depois drenagem;
  - pneumotórax aberto: curativo de 3 pontas e drenagem;
  - hemotórax maciço (> 1.500 mL ou > 200 mL/h): drenagem e considerar toracotomia.
- **C — circulação:**
  - choque no trauma é **hemorrágico até prova em contrário**;
  - 2 acessos calibrosos; cristaloide aquecido **limitado** (1 L no adulto);
  - transfusão precoce (protocolo de transfusão maciça, relação plasma:plaquetas:hemácias equilibrada);
  - **ácido tranexâmico** 1 g IV em até 3 h do trauma (estudo CRASH-2);
  - **hipotensão permissiva** (PAS ~ 80 a 90) em trauma penetrante sem TCE;
  - fontes de sangramento: tórax, abdome, pelve, ossos longos e externo; **FAST**, radiografia de tórax e de pelve; cinta pélvica.
- **D:** Glasgow, pupilas e sinais de lateralização.
- **E:** expor totalmente e **evitar hipotermia** (tríade letal: hipotermia, acidose, coagulopatia).

## Adjuntos e avaliação secundária
- **Adjuntos:** monitorização, gasometria/lactato, sondas (se não contraindicadas), radiografias (tórax e pelve), FAST/eFAST.
- **Sondagem vesical:** evite se houver sangue no meato, hematoma perineal ou próstata alta (suspeita de lesão uretral).
- **Avaliação secundária:** após estabilização; história **AMPLA** (Alergias, Medicamentos, Passado médico/prenhez, Líquidos e alimentos, Ambiente e eventos) e exame da cabeça aos pés.
- **Transferência:** não atrase a transferência para centro de trauma por exames.

## Classificação do choque hemorrágico (ATLS)
| Classe | Perda | FC | PA | Conduta |
|---|---|---|---|---|
| I | < 15% | Normal | Normal | Cristaloide mínimo |
| II | 15 a 30% | ↑ leve | Normal (PP ↓) | Cristaloide; avaliar sangue |
| III | 30 a 40% | ↑↑ | ↓ | Sangue |
| IV | > 40% | ↑↑↑ | ↓↓ | Transfusão maciça |

- **Índice de choque** e **déficit de base** ajudam a estimar gravidade.

## ⚠️ Pegadinhas
- **Pneumotórax hipertensivo não espera radiografia.**
- **Idoso em uso de betabloqueador** pode não ter taquicardia.
- **Gestante:** desloque o útero para a esquerda; a mãe é a prioridade.
- **Criança:** a hipotensão é tardia; taquicardia e má perfusão vêm antes.

## 🎯 Como cai na prova
Vítima de colisão com desconforto respiratório, desvio de traqueia, turgência jugular e murmúrio abolido à direita, hipotensa. Resposta: **descompressão torácica imediata**, sem radiografia.

## 📚 Referências
- American College of Surgeons. ATLS — Advanced Trauma Life Support, 10ª ed. (2018) e 11ª ed. (conferir a versão disponível).
- NAEMT. PHTLS — Atendimento Pré-Hospitalar ao Traumatizado, 9ª/10ª ed.
- CRASH-2 Collaborators. Effects of tranexamic acid on death in trauma patients. Lancet, 2010.''',
flash=[('Ordem da avaliação primária', 'XABCDE'), ('O que é o X', 'Hemorragia externa exsanguinante'), ('Indicação clássica de via aérea definitiva', 'Glasgow ≤ 8'),
 ('Via aérea cirúrgica em menor de 12 anos', 'Cricotireoidostomia por punção'), ('Diagnóstico do pneumotórax hipertensivo', 'Clínico, sem esperar radiografia'), ('Hemotórax maciço', '> 1.500 mL na drenagem ou > 200 mL/h'),
 ('Causa do choque no trauma até prova em contrário', 'Hemorragia'), ('Ácido tranexâmico no trauma', '1 g IV em até 3 h'), ('Tríade letal', 'Hipotermia, acidose, coagulopatia'), ('Contraindicação à sonda vesical no trauma', 'Sangue no meato, hematoma perineal, próstata alta'),
 ('Choque hemorrágico classe III', 'Perda de 30 a 40%, com hipotensão')],
quest='''1. Vítima de colisão automobilística chega com FR 34, SatO₂ 82%, desvio da traqueia para a esquerda, turgência jugular, murmúrio abolido à direita e PA 70/40. Qual é a conduta imediata?
a) Radiografia de tórax
*b) Descompressão torácica com agulha e, em seguida, drenagem
c) Intubação e tomografia
d) Pericardiocentese
e) Reposição de 2 L de cristaloide e reavaliar
> É pneumotórax hipertensivo: diagnóstico clínico e descompressão imediata.

2. Politraumatizado com perda estimada de 35% da volemia, FC 130, PA 85/50 e confuso. Qual é a classe do choque e a conduta?
a) Classe I; observação
b) Classe II; só cristaloide
*c) Classe III; cristaloide limitado e transfusão de hemoderivados
d) Classe IV; alta
e) Classe II; vasopressor
> Classe III (30 a 40%) com hipotensão já exige sangue, além de controle da fonte.

3. Qual dos itens abaixo contraindica a passagem de sonda vesical no trauma?
a) Fratura de fêmur
*b) Sangue no meato uretral
c) Pneumotórax
d) TCE leve
e) Idade > 65 anos
> Sangue no meato sugere lesão uretral: faça uretrografia retrógrada antes.'''))

T.append(dict(
t='Trauma torácico e pneumotórax', m='Cirurgia Torácica', d='Pneumotórax espontâneo e traumático, hemotórax, tamponamento, tórax instável e drenagem torácica.',
cobre=[('Cirurgia Torácica', 'Pneumotórax'), ('Cirurgia Torácica', 'Trauma torácico'), ('Cirurgia Torácica', 'Drenagem torácica')],
fig=('quadro', 'Lesões torácicas que matam rápido', [
  ('Pneumotórax hipertensivo', 'red', ['Desvio de traqueia, jugular túrgida, MV abolido, hipotensão', 'Descompressão imediata + drenagem']),
  ('Hemotórax maciço', 'pink', ['Macicez, MV abolido, choque', 'Drenagem; toracotomia se > 1.500 mL ou > 200 mL/h']),
  ('Tamponamento cardíaco', 'lilac', ['Tríade de Beck: hipotensão, jugular túrgida, bulhas abafadas', 'FAST; toracotomia/janela (pericardiocentese é ponte)']),
  ('Tórax instável', 'sun', ['≥ 2 costelas fraturadas em ≥ 2 pontos', 'Movimento paradoxal; o problema é a contusão pulmonar'])], 'ATLS 10ª ed.; BTS 2023 (pneumotórax espontâneo)'),
corpo='''## Pneumotórax espontâneo
- **Primário:** sem doença pulmonar; homem jovem, alto, magro, tabagista (rotura de blebs apicais).
- **Secundário:** com doença pulmonar (DPOC, fibrose cística, pneumocistose); mais grave.
- **Quadro:** dor torácica súbita ventilatório-dependente e dispneia; MV reduzido e timpanismo.
- **Diagnóstico:** radiografia (linha pleural) ou ultrassom (ausência de deslizamento pleural, "ponto pulmonar").
- **Tratamento (linhas gerais):**
  - pequeno e pouco sintomático: **observação** com oxigênio e nova radiografia;
  - sintomático ou grande: **aspiração por agulha** ou **dreno de pequeno calibre**;
  - diretrizes recentes (BTS 2023) valorizam os sintomas mais que o tamanho e admitem manejo ambulatorial em casos selecionados;
  - **cirurgia (videotoracoscopia)** na recorrência, fístula persistente, pneumotórax bilateral ou profissões de risco (piloto, mergulhador).

{FIG}

## Outras lesões do trauma torácico
- **Pneumotórax aberto:** ferida > 2/3 do diâmetro da traqueia; curativo de 3 pontas e drenagem.
- **Contusão pulmonar:** hipoxemia progressiva nas primeiras 24 a 48 h; evite hiper-hidratação.
- **Lesão de aorta (desaceleração):** alargamento do mediastino na radiografia; angiotomografia.
- **Indicações de toracotomia de urgência:** drenagem inicial > 1.500 mL, débito > 200 mL/h por 2 a 4 h, instabilidade persistente.
- **Toracotomia de reanimação:** indicação restrita, sobretudo trauma penetrante com PCR testemunhada.

## Drenagem torácica
- **Local:** **triângulo de segurança** — 4º/5º espaço intercostal, entre a linha axilar anterior e a média.
- **Técnica:** incisão e dissecção na **borda superior da costela inferior** (o feixe vasculonervoso corre na borda inferior da costela).
- **Selo d'água:** oscilação indica dreno pérvio; borbulhamento persistente indica fístula aérea.
- **Retirada:** pulmão expandido, sem fuga aérea, débito baixo (limites variam por serviço).

## ⚠️ Pegadinhas
- **Agulha de descompressão no adulto:** as edições recentes do ATLS preferem o **4º/5º espaço na linha axilar média** (parede mais fina que no 2º espaço hemiclavicular). Na criança, segue o 2º espaço na linha hemiclavicular.
- **Pneumotórax + ventilação com pressão positiva:** pode virar hipertensivo; drene antes de transportar de avião ou intubar, se indicado.
- **Tamponamento:** a pericardiocentese é ponte; o tratamento definitivo é cirúrgico.

## 🎯 Como cai na prova
Jovem longilíneo, tabagista, com dor torácica súbita e dispneia leve; radiografia mostra pneumotórax pequeno. Resposta: **observação com oxigênio e controle radiológico**. Se recorrente: **videotoracoscopia** com pleurodese.

## 📚 Referências
- Roberts ME et al. British Thoracic Society Guideline for pleural disease. Thorax, 2023.
- American College of Surgeons. ATLS, 10ª ed., 2018.''',
flash=[('Perfil do pneumotórax espontâneo primário', 'Homem jovem, alto, magro, tabagista'), ('Sinal ultrassonográfico de pneumotórax', 'Ausência de deslizamento pleural; ponto pulmonar'), ('Tríade de Beck', 'Hipotensão, turgência jugular, bulhas abafadas'),
 ('Definição de tórax instável', '≥ 2 costelas fraturadas em ≥ 2 pontos'), ('Local da drenagem torácica', '4º/5º espaço intercostal entre linha axilar anterior e média'), ('Por que entrar na borda superior da costela', 'O feixe vasculonervoso passa na borda inferior'),
 ('Indicação de toracotomia no hemotórax', '> 1.500 mL inicial ou > 200 mL/h por 2 a 4 h'), ('Borbulhamento persistente no selo d\'água', 'Fístula aérea'), ('Pneumotórax aberto: conduta inicial', 'Curativo de 3 pontas e drenagem'), ('Cirurgia no pneumotórax espontâneo', 'Recorrência, fístula persistente, bilateral, profissões de risco')],
quest='''1. Homem de 21 anos, alto e magro, tabagista, com dor torácica súbita à esquerda e dispneia leve. SatO₂ 96%. Radiografia: pneumotórax pequeno. Qual é a conduta?
*a) Observação com oxigênio e nova radiografia
b) Toracotomia
c) Pleurodese química imediata
d) Intubação
e) Anticoagulação
> Pneumotórax espontâneo primário pequeno e pouco sintomático pode ser observado.

2. Após facada no tórax, a drenagem inicial devolve 1.800 mL de sangue. Qual é a conduta?
a) Manter dreno e observar
b) Trocar o dreno
*c) Toracotomia
d) Pleurodese
e) Pericardiocentese
> Débito inicial > 1.500 mL indica toracotomia.

3. Ao passar um dreno torácico, por que a dissecção é feita na borda superior da costela inferior?
a) Para evitar o diafragma
*b) Porque o feixe vasculonervoso intercostal corre na borda inferior da costela
c) Porque a pleura é mais fina ali
d) Para alcançar o ápice
e) Por convenção, sem motivo anatômico
> Evita lesão da artéria, veia e nervo intercostais.'''))

T.append(dict(
t='Choque e drogas vasoativas', m=U, d='Tipos de choque, como diferenciar à beira do leito, reposição volêmica e escolha de vasopressor e inotrópico.',
cobre=[(U, 'Choque'), (UTI, 'Drogas vasoativas')],
fig=('quadro', 'Tipos de choque', [
  ('Hipovolêmico', 'pink', ['Débito ↓, resistência ↑', 'Pele fria, jugular vazia', 'Volume/sangue e controle da perda']),
  ('Cardiogênico', 'lilac', ['Débito ↓, pressões de enchimento ↑', 'Congestão, B3, jugular túrgida', 'Inotrópico (dobutamina), reperfusão no IAM']),
  ('Distributivo', 'sun', ['Resistência ↓, débito normal/↑', 'Pele quente (sepse inicial, anafilaxia)', 'Volume + noradrenalina; adrenalina na anafilaxia']),
  ('Obstrutivo', 'sky', ['Tamponamento, pneumotórax hipertensivo, TEP', 'Jugular túrgida, pulmão limpo (exceto pneumotórax)', 'Desobstruir: drenar, trombolisar'])], 'Vincent & De Backer, NEJM 2013; SSC 2021/2026'),
corpo='''## Definição
- **Choque:** falência circulatória com **hipoperfusão tecidual** — oferta de oxigênio insuficiente para a demanda.
- **Sinais de hipoperfusão (as "janelas"):**
  - pele: tempo de enchimento capilar > 3 s, livedo;
  - rim: diurese < 0,5 mL/kg/h;
  - cérebro: confusão, rebaixamento;
  - **lactato > 2 mmol/L**.
- **Hipotensão** (PAS < 90 ou PAM < 65) é comum, mas **não obrigatória** no início.

{FIG}

## Avaliação à beira do leito
- **POCUS (protocolo RUSH):** coração (contratilidade, derrame pericárdico, VD dilatado), veia cava inferior, pulmão (linhas B, pneumotórax), abdome (FAST) e aorta.
- **Fluidorresponsividade:** elevação passiva das pernas, variação da pressão de pulso (em ventilação controlada), variação do VTI. Volume só ajuda quem responde.

## Tratamento geral
- **Volume:** cristaloide balanceado (Ringer lactato) em alíquotas de 250 a 500 mL com reavaliação; na sepse, até 30 mL/kg nas primeiras horas se houver hipoperfusão.
- **Meta de PAM:** ≥ 65 mmHg na maioria dos casos.
- **Tratar a causa:** sangramento, antibiótico, reperfusão, drenagem.

## Drogas vasoativas
| Droga | Receptores | Efeito principal | Uso |
|---|---|---|---|
| **Noradrenalina** | α1 ≫ β1 | Vasoconstrição | **1ª escolha** na sepse e na maioria dos choques |
| **Vasopressina** | V1 | Vasoconstrição | 2ª droga na sepse (poupa noradrenalina) |
| **Adrenalina** | α e β | Vasoconstrição + inotropismo | Anafilaxia, PCR, choque refratário |
| **Dobutamina** | β1 (β2) | Inotrópico | Choque cardiogênico com baixo débito |
| **Dopamina** | Dose-dependente | — | Evitada: mais arritmias (estudo SOAP II) |

- **Noradrenalina por acesso periférico:** aceitável por curto período em veia calibrosa, com vigilância de extravasamento (SSC).
- **Corticoide (hidrocortisona 200 mg/dia):** choque séptico que exige doses crescentes de vasopressor.

## ⚠️ Pegadinhas
- **Choque neurogênico** (lesão medular alta): **hipotensão com bradicardia** e pele quente — diferente do hemorrágico.
- **Dopamina** não é mais primeira escolha em nenhum choque.
- **Choque cardiogênico:** excesso de volume piora a congestão; use POCUS para guiar.
- **Lactato normal não exclui** choque precoce; tendência importa.

## 🎯 Como cai na prova
Paciente séptico, hipotenso após 30 mL/kg de cristaloide, lactato 4. Resposta: **noradrenalina** para PAM ≥ 65; se dose alta, associar vasopressina e hidrocortisona.

## 📚 Referências
- Vincent JL, De Backer D. Circulatory shock. N Engl J Med, 2013.
- Surviving Sepsis Campaign. International Guidelines for Management of Sepsis and Septic Shock (2021 e atualização 2026).
- De Backer D et al. Comparison of dopamine and norepinephrine in the treatment of shock (SOAP II). N Engl J Med, 2010.''',
flash=[('Definição de choque', 'Hipoperfusão tecidual por falência circulatória'), ('Lactato que indica hipoperfusão', '> 2 mmol/L'), ('Vasopressor de 1ª escolha no choque séptico', 'Noradrenalina'),
 ('Segunda droga no choque séptico', 'Vasopressina'), ('Inotrópico do choque cardiogênico', 'Dobutamina'), ('Droga de escolha na anafilaxia', 'Adrenalina'),
 ('Choque com bradicardia e pele quente após trauma medular', 'Choque neurogênico'), ('Meta de PAM habitual', '≥ 65 mmHg'), ('Choque obstrutivo: causas', 'Tamponamento, pneumotórax hipertensivo, TEP maciço'), ('Por que evitar dopamina', 'Mais arritmias e sem benefício (SOAP II)'),
 ('Teste de fluidorresponsividade à beira do leito', 'Elevação passiva das pernas')],
quest='''1. Paciente com pneumonia, PA 80/45 após 30 mL/kg de Ringer lactato, lactato 5 mmol/L. Qual é o próximo passo?
*a) Iniciar noradrenalina para PAM ≥ 65 mmHg
b) Dopamina em dose dialítica
c) Mais 4 L de cristaloide antes de qualquer droga
d) Dobutamina isolada
e) Bicarbonato de sódio
> Choque séptico refratário a volume: noradrenalina é a primeira escolha.

2. Após IAM extenso, paciente com hipotensão, estertores bilaterais, extremidades frias e jugular túrgida. Qual é o tipo de choque e a droga indicada para baixo débito?
a) Distributivo; vasopressina
*b) Cardiogênico; dobutamina (com vasopressor se hipotensão importante)
c) Hipovolêmico; 3 L de soro
d) Obstrutivo; trombólise
e) Neurogênico; atropina
> Congestão e baixo débito após IAM indicam choque cardiogênico.

3. Motociclista com lesão medular cervical apresenta PA 75/40, FC 48 e pele quente. Qual é o diagnóstico mais provável?
a) Choque hemorrágico classe IV
*b) Choque neurogênico
c) Tamponamento cardíaco
d) Choque séptico
e) Anafilaxia
> Perda do tônus simpático: hipotensão com bradicardia e vasodilatação. Exclua hemorragia associada.'''))

T.append(dict(
t='Anafilaxia, urticária e angioedema', m=U, d='Critérios diagnósticos, adrenalina IM, doses, observação e diferenças entre urticária, angioedema histaminérgico e bradicinérgico.',
cobre=[(U, 'Anafilaxia'), ('Alergia e Imunologia Clínica', 'Anafilaxia'), ('Alergia e Imunologia Clínica', 'Urticária e angioedema')],
fig=('fluxo', 'Anafilaxia: conduta', [
  ('Início agudo com pele/mucosa + respiratório ou hipotensão\n(ou hipotensão após alérgeno conhecido)', 'red'),
  ('ADRENALINA IM na face anterolateral da coxa: 0,01 mg/kg\n(máx. 0,5 mg adulto; 0,3 mg criança) · repetir a cada 5 a 15 min', 'sun'),
  ('Decúbito (pernas elevadas) · O₂ · 2 acessos · cristaloide 20 mL/kg se hipotensão', 'sky'),
  [('Broncoespasmo persistente:\nsalbutamol', 'mint'), ('Refratária (2 doses IM):\nadrenalina em infusão IV', 'pink'), ('Uso de betabloqueador:\nglucagon', 'lilac')],
  ('Observar (em geral 6 a 12 h se grave) · prescrever autoinjetor e encaminhar ao alergista', 'lime')], 'WAO 2020; EAACI 2021; ASBAI'),
corpo='''## Definição e critérios (WAO 2020)
- **Anafilaxia:** reação de hipersensibilidade sistêmica grave, de início rápido, potencialmente fatal.
- **É provável quando:**
  1. início agudo (minutos a horas) com **pele/mucosa** (urticária, prurido, angioedema) **e** pelo menos um de: comprometimento **respiratório**, **hipotensão/disfunção orgânica** ou sintomas **gastrointestinais graves**;
  2. ou início agudo de **hipotensão, broncoespasmo ou envolvimento laríngeo** após exposição a alérgeno conhecido ou muito provável, **mesmo sem pele**.
- **Causas:** alimentos (crianças), medicamentos (adultos: antibióticos, AINE), picada de himenópteros, látex, contrastes.

{FIG}

## Tratamento
- **Adrenalina IM é o tratamento de primeira linha e não deve ser adiada.**
  - Solução 1 mg/mL (1:1.000), **0,01 mg/kg** IM no vasto lateral da coxa.
  - Máximo **0,5 mg** no adulto e **0,3 mg** na criança; repetir a cada 5 a 15 min.
- **Anti-histamínico e corticoide:** são **adjuvantes**; não tratam obstrução de via aérea nem hipotensão e **não substituem** a adrenalina.
- **Via aérea:** estridor ou edema laríngeo progressivo → via aérea precoce (pode ser difícil).
- **Reação bifásica:** recorrência horas depois sem nova exposição; justifica observação.
- **Alta:** plano de ação escrito, prescrição de **adrenalina autoinjetável** e encaminhamento ao alergista.
- **Triptase sérica** (1 a 2 h do início) ajuda a confirmar depois.

## Urticária e angioedema
| Quadro | Mediador | Características | Tratamento |
|---|---|---|---|
| **Urticária aguda** | Histamina | Pápulas fugazes (< 24 h), pruriginosas; < 6 semanas | Anti-histamínico H1 de 2ª geração |
| **Urticária crônica** | Histamina | > 6 semanas; maioria espontânea | Anti-H1 até 4× a dose; omalizumabe se refratária |
| **Angioedema histaminérgico** | Histamina | Com urticária e prurido | Como urticária/anafilaxia |
| **Angioedema bradicinérgico** | Bradicinina | **Sem urticária**, sem prurido; IECA, hereditário (déficit de C1-INH) | **Não responde** a adrenalina/anti-H1; icatibanto ou concentrado de C1-INH; suspender IECA |

## ⚠️ Pegadinhas
- **Adrenalina IV em bolus** fora da PCR causa arritmias e crise hipertensiva; em anafilaxia, a via inicial é **IM**.
- **Ausência de lesão de pele não exclui** anafilaxia (até 10 a 20% sem pele).
- **Angioedema por IECA** pode surgir após anos de uso.
- **Betabloqueador:** anafilaxia mais grave e refratária; glucagon.

## 🎯 Como cai na prova
Após picada de abelha: urticária, sibilância e PA 80/50. Resposta: **adrenalina 0,5 mg IM na coxa**, volume e repetir se necessário. Anti-histamínico isolado é a resposta errada.

## 📚 Referências
- Cardona V et al. World Allergy Organization Anaphylaxis Guidance 2020. World Allergy Organ J, 2020.
- Muraro A et al. EAACI guidelines: Anaphylaxis (2021 update). Allergy, 2022.
- Zuberbier T et al. EAACI/GA²LEN/EuroGuiDerm/APAAACI guideline for urticaria. Allergy, 2022.''',
flash=[('Tratamento de 1ª linha da anafilaxia', 'Adrenalina IM'), ('Dose de adrenalina IM', '0,01 mg/kg (máx. 0,5 mg adulto; 0,3 mg criança)'), ('Local da adrenalina IM', 'Face anterolateral da coxa'),
 ('Intervalo para repetir adrenalina', '5 a 15 min'), ('Anti-histamínico na anafilaxia', 'Adjuvante; não substitui adrenalina'), ('Anafilaxia em usuário de betabloqueador refratária', 'Glucagon'),
 ('Exame que confirma anafilaxia depois', 'Triptase sérica'), ('Angioedema sem urticária por IECA', 'Bradicinérgico'), ('Tratamento do angioedema hereditário', 'Icatibanto ou concentrado de C1-INH'), ('Urticária crônica', 'Mais de 6 semanas'),
 ('1ª linha na urticária', 'Anti-H1 de 2ª geração')],
quest='''1. Mulher come camarão e, 15 minutos depois, tem urticária difusa, rouquidão, sibilância e PA 82/50. Qual é a primeira medida?
a) Prometazina IV
b) Hidrocortisona IV
*c) Adrenalina 0,5 mg IM na face anterolateral da coxa
d) Adrenalina 1 mg IV em bolus
e) Observação
> Anafilaxia: adrenalina IM imediata. Anti-histamínico e corticoide são adjuvantes.

2. Homem de 60 anos em uso de enalapril há 4 anos apresenta edema de lábios e língua, sem urticária nem prurido. Qual é o mecanismo mais provável?
a) IgE mediado
*b) Acúmulo de bradicinina
c) Deficiência de IgA
d) Complemento ativado por imunocomplexos
e) Histamina liberada por mastócitos
> Angioedema por IECA é bradicinérgico e responde mal a adrenalina e anti-histamínico.

3. Após tratamento de anafilaxia e melhora completa, qual orientação é essencial na alta?
a) Nenhuma, pois a reação não recorre
*b) Prescrever adrenalina autoinjetável, plano de ação e encaminhar ao alergista
c) Corticoide contínuo por 1 ano
d) Dessensibilização imediata
e) Evitar todos os alimentos
> A prevenção de novos episódios e o tratamento rápido na recorrência salvam vidas.'''))

T.append(dict(
t='Intoxicações exógenas', m=U, d='Abordagem inicial, síndromes toxicológicas, antídotos principais e medidas de descontaminação.',
cobre=[(U, 'Intoxicações exógenas')],
fig=('quadro', 'Síndromes toxicológicas', [
  ('Anticolinérgica', 'sun', ['Pele seca e quente, midríase, retenção urinária, delirium', 'Antidepressivo tricíclico, anti-histamínico', '"Seco como osso, vermelho como beterraba"']),
  ('Colinérgica', 'sky', ['Miose, sialorreia, broncorreia, bradicardia, diarreia', 'Organofosforados e carbamatos', 'Atropina + pralidoxima']),
  ('Simpaticomimética', 'red', ['Midríase, sudorese, taquicardia, hipertermia, agitação', 'Cocaína, anfetaminas', 'Benzodiazepínico']),
  ('Opioide / sedativa', 'lilac', ['Miose, depressão respiratória, coma', 'Opioides; benzodiazepínicos (pupila normal)', 'Naloxona; flumazenil raramente'])], 'Goldfrank\'s Toxicologic Emergencies; ABRACIT/CIATox'),
corpo='''## Abordagem inicial
1. **ABCDE** e estabilização (via aérea, glicemia capilar, ECG).
2. **Identificar o agente:** o que, quanto, quando, por qual via; embalagens; testemunhas.
3. **Reconhecer a síndrome** (toxíndrome) pelo exame.
4. **Descontaminar** quando indicado.
5. **Antídoto** específico.
6. **Ligar para o CIATox:** Disque-Intoxicação **0800 722 6001**.
7. **Notificação compulsória** (intoxicação exógena) e avaliação psiquiátrica nas tentativas de suicídio.

{FIG}

## Descontaminação
- **Carvão ativado:** 1 g/kg, idealmente **até 1 h** após a ingestão, se via aérea protegida.
  - **Não adsorve:** álcoois, metais (ferro, lítio), ácidos e álcalis, hidrocarbonetos.
- **Lavagem gástrica:** praticamente abandonada; excepcional.
- **Indução de vômito (ipeca):** não recomendada.
- **Cáusticos:** **não** induzir vômito nem neutralizar; endoscopia em 12 a 24 h.

## Antídotos essenciais
| Agente | Antídoto |
|---|---|
| Paracetamol | **N-acetilcisteína** (nomograma de Rumack-Matthew a partir de 4 h) |
| Opioides | **Naloxona** |
| Benzodiazepínicos | Flumazenil (raramente; risco de convulsão em usuários crônicos) |
| Organofosforados e carbamatos | **Atropina** (até secar secreções) ± pralidoxima |
| Tricíclicos (QRS > 100 ms) | **Bicarbonato de sódio** |
| Betabloqueador | Glucagon; insulina em altas doses |
| Bloqueador de canal de cálcio | Cálcio; insulina em altas doses |
| Metanol e etilenoglicol | Fomepizol ou etanol; hemodiálise |
| Monóxido de carbono | O₂ a 100%; hiperbárica em casos selecionados |
| Cianeto | Hidroxocobalamina |
| Varfarina | Vitamina K; complexo protrombínico se sangramento |
| Heparina | Protamina |
| Metemoglobinemia (dapsona, nitritos) | Azul de metileno |
| Ferro | Desferroxamina |
| Digoxina | Anticorpo antidigoxina |

## ⚠️ Pegadinhas
- **Paracetamol:** pode ser assintomático nas primeiras 24 h; a hepatotoxicidade surge depois. Dose tóxica aproximada > 150 mg/kg (ou > 7,5 a 10 g no adulto).
- **Tricíclico:** QRS alargado, arritmias e convulsões; bicarbonato alcaliniza e protege o canal de sódio.
- **Organofosforado:** a atropina trata os sintomas muscarínicos; a fraqueza muscular (nicotínica) não melhora com ela.
- **Flumazenil** em intoxicação mista com tricíclico ou em dependente de benzodiazepínico pode provocar convulsão.

## 🎯 Como cai na prova
Trabalhador rural com miose, sialorreia, broncorreia, bradicardia e fasciculações. Resposta: **intoxicação por organofosforado**; descontaminação da pele, **atropina** e pralidoxima.

## 📚 Referências
- Nelson LS et al. Goldfrank's Toxicologic Emergencies. 11ª ed. McGraw-Hill, 2019.
- Brasil. Ministério da Saúde/ANVISA. Rede Nacional de Centros de Informação e Assistência Toxicológica (RENACIAT) — Disque-Intoxicação 0800 722 6001.''',
flash=[('Antídoto do paracetamol', 'N-acetilcisteína'), ('Antídoto dos opioides', 'Naloxona'), ('Tratamento da intoxicação por organofosforado', 'Atropina ± pralidoxima'),
 ('Tricíclico com QRS > 100 ms', 'Bicarbonato de sódio'), ('Antídoto do cianeto', 'Hidroxocobalamina'), ('Antídoto da metemoglobinemia', 'Azul de metileno'),
 ('Carvão ativado: janela ideal', 'Até 1 h após a ingestão'), ('Substâncias que o carvão não adsorve', 'Álcoois, metais (ferro, lítio), cáusticos, hidrocarbonetos'), ('Síndrome com pele seca, midríase e retenção urinária', 'Anticolinérgica'), ('Disque-Intoxicação', '0800 722 6001'),
 ('Miose + depressão respiratória', 'Opioide'), ('Intoxicação por betabloqueador', 'Glucagon; insulina em altas doses')],
quest='''1. Agricultor chega com miose, sudorese, sialorreia, broncorreia, bradicardia e fasciculações após aplicar agrotóxico. Qual é o tratamento principal?
*a) Atropina até secar as secreções, com descontaminação e pralidoxima
b) Naloxona
c) Flumazenil
d) N-acetilcisteína
e) Bicarbonato de sódio
> Síndrome colinérgica por organofosforado.

2. Jovem ingeriu grande quantidade de amitriptilina. ECG com QRS de 140 ms e hipotensão. Qual é a conduta específica?
a) Flumazenil
*b) Bicarbonato de sódio IV
c) Fisostigmina
d) Amiodarona
e) Ipeca
> Tricíclico com QRS alargado: bicarbonato de sódio.

3. Sobre o carvão ativado, é correto:
a) É eficaz em intoxicação por lítio e ferro
b) Deve ser dado em ingestão de cáusticos
*c) É mais útil até 1 h da ingestão e exige via aérea protegida
d) Substitui o antídoto específico
e) Deve ser associado a ipeca
> O carvão não adsorve metais, álcoois nem cáusticos e tem benefício maior quando precoce.'''))

T.append(dict(
t='Crise convulsiva, epilepsia e estado de mal epiléptico', m=U, d='Primeira crise, classificação ILAE, escolha de anticrisiógeno e protocolo do estado de mal.',
cobre=[(U, 'Crise convulsiva'), ('Neurologia', 'Epilepsia e estado de mal')],
fig=('fluxo', 'Estado de mal epiléptico convulsivo', [
  ('0 a 5 min: ABC, O₂, glicemia capilar (glicose + tiamina se hipoglicemia), acesso', 'sky'),
  ('5 a 20 min: BENZODIAZEPÍNICO — midazolam IM 10 mg (ou diazepam IV\n0,15 a 0,2 mg/kg, ou lorazepam IV) · pode repetir 1 vez', 'sun'),
  ('20 a 40 min: 2ª linha — fenitoína/fosfenitoína, ácido valproico ou levetiracetam IV', 'pink'),
  ('> 40 min (refratário): intubação + infusão de midazolam, propofol\nou tiopental com EEG contínuo em UTI', 'red')], 'AES 2016; ESETT 2019; Neurocritical Care Society'),
corpo='''## Definições
- **Crise epiléptica:** sinais e sintomas transitórios por atividade neuronal anormal excessiva.
- **Epilepsia (ILAE):** pelo menos 2 crises não provocadas com > 24 h de intervalo; ou 1 crise não provocada com risco de recorrência ≥ 60% (ex.: lesão estrutural, EEG epileptiforme); ou síndrome epiléptica.
- **Crise provocada (sintomática aguda):** hipoglicemia, hiponatremia, abstinência alcoólica, AVC agudo, TCE, infecção do SNC. Trata-se a causa.
- **Estado de mal epiléptico:** crise tônico-clônica ≥ **5 minutos** ou crises repetidas sem recuperação da consciência entre elas.

## Classificação ILAE 2017
- **Início focal** (com ou sem perda de percepção; pode evoluir para tônico-clônica bilateral).
- **Início generalizado** (tônico-clônica, ausência, mioclônica, atônica).
- **Início desconhecido.**

{FIG}

## Primeira crise no pronto-socorro
- **Exames:** glicemia, eletrólitos (Na, Ca, Mg), função renal, toxicológico se suspeita, β-hCG.
- **Neuroimagem:** TC na urgência (ou RM depois); EEG ambulatorial.
- **Punção lombar:** se febre, imunossupressão ou suspeita de infecção.
- **Tratamento após 1ª crise não provocada:** individualizar; iniciar se alto risco de recorrência.

## Escolha do anticrisiógeno (linhas gerais)
| Tipo | Opções |
|---|---|
| Focal | Lamotrigina, levetiracetam, carbamazepina, oxcarbazepina |
| Generalizada | Valproato (evitar em mulheres em idade fértil), lamotrigina, levetiracetam |
| Ausência | Etossuximida, valproato |
| Gestante / idade fértil | Lamotrigina ou levetiracetam; **evitar valproato** (teratogênico); ácido fólico |

- **Carbamazepina e fenitoína** podem **piorar ausências e mioclonias**.
- **Indutores enzimáticos** (carbamazepina, fenitoína) reduzem a eficácia de anticoncepcionais.

## ⚠️ Pegadinhas
- **Não coloque nada na boca** do paciente em crise; proteja a cabeça e lateralize após a crise.
- **Hipoglicemia primeiro:** em etilista, **tiamina antes ou com a glicose**.
- **Rebaixamento prolongado após a crise:** pense em estado de mal não convulsivo (EEG).
- **Pseudocrise (crise psicogênica):** olhos fechados com resistência à abertura, movimentos assíncronos, duração longa, sem pós-ictal típico. Não trate como estado de mal sem certeza.

## 🎯 Como cai na prova
Paciente em crise tônico-clônica há 7 minutos, sem acesso venoso. Resposta: **midazolam IM** (ou intranasal/bucal). Se persistir, segunda linha IV.

## 📚 Referências
- Fisher RS et al. ILAE official report: a practical clinical definition of epilepsy. Epilepsia, 2014; ILAE classification of seizure types, 2017.
- Glauser T et al. Evidence-Based Guideline: Treatment of Convulsive Status Epilepticus (American Epilepsy Society). Epilepsy Curr, 2016.
- Kapur J et al. Randomized Trial of Three Anticonvulsant Medications for Status Epilepticus (ESETT). N Engl J Med, 2019.''',
flash=[('Tempo que define estado de mal convulsivo', '≥ 5 minutos'), ('1ª linha no estado de mal', 'Benzodiazepínico'), ('Benzodiazepínico sem acesso venoso', 'Midazolam IM (ou intranasal/bucal)'),
 ('Drogas de 2ª linha no estado de mal', 'Fenitoína/fosfenitoína, valproato ou levetiracetam (equivalentes no ESETT)'), ('Estado de mal refratário', 'Intubação + infusão (midazolam, propofol, tiopental) com EEG'), ('Definição de epilepsia', '2 crises não provocadas > 24 h de intervalo, ou 1 com alto risco de recorrência'),
 ('Anticrisiógeno a evitar em mulher em idade fértil', 'Valproato'), ('Droga de escolha na ausência', 'Etossuximida (ou valproato)'), ('Drogas que pioram ausência', 'Carbamazepina e fenitoína'), ('Etilista convulsionando com hipoglicemia', 'Tiamina + glicose'),
 ('Exame para estado de mal não convulsivo', 'EEG')],
quest='''1. Homem em crise tônico-clônica generalizada há 8 minutos, sem acesso venoso. Glicemia 110. Qual é a conduta?
*a) Midazolam 10 mg IM
b) Aguardar a crise passar
c) Fenitoína VO
d) Intubação imediata antes de qualquer droga
e) Carbamazepina por sonda
> Estado de mal: benzodiazepínico imediato; sem acesso, midazolam IM é eficaz.

2. Após 2 doses de benzodiazepínico, a crise persiste. Qual é o próximo passo?
a) Terceira dose de diazepam
*b) Droga de segunda linha IV: fosfenitoína, valproato ou levetiracetam
c) Haloperidol
d) Alta com orientação
e) Punção lombar antes de tratar
> No estudo ESETT, as três drogas tiveram eficácia semelhante.

3. Mulher de 24 anos com epilepsia generalizada que planeja engravidar. Qual droga deve ser evitada?
a) Lamotrigina
b) Levetiracetam
*c) Valproato
d) Ácido fólico
e) Nenhuma
> O valproato tem alto risco de malformações e de prejuízo do neurodesenvolvimento.'''))

T.append(dict(
t='Via aérea e intubação em sequência rápida', m=U, d='Indicações, preditores de via aérea difícil, os 7 Ps, drogas de indução e bloqueio e plano de resgate.',
cobre=[(U, 'Via aérea e intubação'), ('Anestesiologia', 'Via aérea difícil')],
fig=('fluxo', 'Sequência rápida de intubação (7 Ps)', [
  ('Preparo: equipe, material, aspirador, plano B (dispositivo supraglótico, bougie, kit cirúrgico)', 'sky'),
  ('Pré-oxigenação: O₂ a 100% por 3 min (ou 8 capacidades vitais) · cânula nasal durante a apneia', 'mint'),
  ('Pré-tratamento/otimização: corrigir hipotensão (volume, vasopressor)', 'white'),
  ('Paralisia com indução: etomidato ou cetamina + succinilcolina ou rocurônio', 'sun'),
  ('Posicionamento e Passagem do tubo (videolaringoscópio se disponível)', 'lilac'),
  ('Pós-intubação: capnografia (confirmação), sedoanalgesia, ventilação protetora', 'lime')], 'Difficult Airway Society 2015; ASA 2022; Walls Manual of Emergency Airway Management'),
corpo='''## Indicações de via aérea definitiva
- **Falha em proteger** a via aérea (Glasgow ≤ 8, ausência de reflexos).
- **Falha em oxigenar ou ventilar.**
- **Curso clínico previsto** (queimadura de via aérea, angioedema progressivo, trauma cervical em expansão).

## Preditores de via aérea difícil
- **LEMON:** Look (aparência), Evaluate 3-3-2 (abertura de boca, mento-hioide, tireoide-assoalho), **Mallampati**, Obstrução, Neck (mobilidade cervical).
- **Ventilação com máscara difícil (ROMAN/MOANS):** barba, obesidade, idade, sem dentes, rigidez pulmonar, apneia do sono.
- **Fisiologicamente difícil:** hipoxemia, hipotensão, acidose grave — risco de PCR na intubação.

{FIG}

## Drogas
| Droga | Dose | Observação |
|---|---|---|
| **Etomidato** | 0,3 mg/kg | Estabilidade hemodinâmica; supressão adrenal transitória |
| **Cetamina** | 1 a 2 mg/kg | Mantém PA; broncodilatadora; boa no choque e na asma |
| Propofol | 1 a 2 mg/kg | Hipotensão; evitar no instável |
| Midazolam | 0,1 a 0,3 mg/kg | Início lento, hipotensão |
| **Succinilcolina** | 1 a 1,5 mg/kg | Início rápido, curta duração |
| **Rocurônio** | 1 a 1,2 mg/kg | Alternativa; reversível com sugamadex |

- **Contraindicações da succinilcolina:** **hipercalemia**, grandes queimados e esmagamento (após 24 a 72 h), doenças neuromusculares, imobilização prolongada, história de **hipertermia maligna**.

## Confirmação e resgate
- **Capnografia em forma de onda** é o padrão para confirmar o tubo na traqueia.
- **Falha de intubação:** oxigenar é a prioridade — máscara com 2 pessoas, **dispositivo supraglótico**.
- **Não intubo, não oxigeno (CICO):** **cricotireoidostomia cirúrgica** imediata.
- **Limite de tentativas:** no máximo 3 (a quarta por operador mais experiente).

## ⚠️ Pegadinhas
- **Pressão cricoide (Sellick)** não é mais rotina obrigatória; pode piorar a visualização.
- **Hipotensão pós-intubação** é comum: otimize a hemodinâmica antes.
- **Asma grave:** cetamina é a indutora preferida.
- **Ausculta e expansibilidade** não bastam para confirmar o tubo.

## 🎯 Como cai na prova
Grande queimado de 5 dias com potássio de 6,2 precisa ser intubado. Qual bloqueador evitar? **Succinilcolina**; use rocurônio.

## 📚 Referências
- Frerk C et al. Difficult Airway Society 2015 guidelines for management of unanticipated difficult intubation in adults. Br J Anaesth, 2015.
- Apfelbaum JL et al. 2022 American Society of Anesthesiologists Practice Guidelines for Management of the Difficult Airway. Anesthesiology, 2022.
- Brown CA, Sakles JC, Mick NW. The Walls Manual of Emergency Airway Management. 6ª ed., 2022.''',
flash=[('Padrão para confirmar a intubação', 'Capnografia em forma de onda'), ('Mnemônico de intubação difícil', 'LEMON'), ('Regra 3-3-2', 'Abertura de boca, distância mento-hioide, distância tireoide-assoalho (dedos)'),
 ('Indutor preferido no choque e na asma', 'Cetamina'), ('Efeito adverso do etomidato', 'Supressão adrenal transitória'), ('Dose de succinilcolina', '1 a 1,5 mg/kg'),
 ('Contraindicações da succinilcolina', 'Hipercalemia, queimado/esmagamento após 24 a 72 h, doença neuromuscular, hipertermia maligna'), ('Reversor do rocurônio', 'Sugamadex'), ('Situação CICO', 'Não intubo, não oxigeno: cricotireoidostomia'), ('Dispositivo de resgate após falha de intubação', 'Supraglótico (máscara laríngea)'),
 ('Pré-oxigenação', 'O₂ a 100% por 3 min ou 8 capacidades vitais')],
quest='''1. Paciente em choque séptico, PA 78/40, precisa ser intubado. Qual indutor é mais adequado?
a) Propofol 2 mg/kg
*b) Cetamina ou etomidato, após otimizar a hemodinâmica
c) Midazolam 0,3 mg/kg
d) Tiopental
e) Nenhum, intubar acordado sempre
> Cetamina e etomidato preservam a pressão; propofol e midazolam causam hipotensão.

2. Após duas tentativas frustradas de intubação, a saturação cai para 80% e não se consegue ventilar com máscara nem com dispositivo supraglótico. Qual é a conduta?
a) Nova tentativa de intubação
*b) Cricotireoidostomia cirúrgica imediata
c) Aguardar o bloqueador passar
d) Traqueostomia eletiva
e) Aumentar a sedação
> Situação "não intubo, não oxigeno": via aérea cirúrgica.

3. Qual é o método de confirmação da posição do tubo recomendado?
a) Ausculta pulmonar
b) Embaçamento do tubo
*c) Capnografia em forma de onda
d) Radiografia de tórax
e) Saturação de O₂
> A radiografia avalia a altura do tubo, mas não confirma que está na traqueia.'''))

T.append(dict(
t='Acidentes por animais peçonhentos', m=U, d='Serpentes (botrópico, crotálico, laquético, elapídico), escorpiões e aranhas: quadro, classificação e soroterapia.',
cobre=[(U, 'Acidentes por animais peçonhentos')],
fig=('quadro', 'Acidentes ofídicos no Brasil', [
  ('Botrópico (jararaca)', 'pink', ['≈ 85% dos casos', 'Dor, edema, equimose local; sangramentos', 'Tempo de coagulação alterado', 'Soro antibotrópico']),
  ('Crotálico (cascavel)', 'sun', ['Pouca reação local', 'Fácies miastênica, ptose, mialgia', 'Urina escura (rabdomiólise) → LRA', 'Soro anticrotálico + hidratação']),
  ('Laquético (surucucu)', 'mint', ['Local como botrópico', '+ vagal: bradicardia, diarreia, hipotensão', 'Soro antilaquético']),
  ('Elapídico (coral)', 'lilac', ['Pouca reação local', 'Ptose, diplopia, paralisia respiratória', 'Soro antielapídico; neostigmina'])], 'Ministério da Saúde. Guia de Animais Peçonhentos do Brasil, 2024'),
corpo='''## Primeiros cuidados (todos)
- **Lavar** o local com água e sabão; manter o membro elevado e o paciente em repouso.
- **Não fazer:** torniquete ou garrote, cortar, furar, sugar o local, aplicar substâncias.
- **Levar ao serviço de saúde** rapidamente; se possível, foto do animal (sem arriscar nova picada).
- **Notificação compulsória** no SINAN.
- **Soro:** disponível na rede pública (unidades de referência). Faça em ambiente com suporte para reação anafilática.

{FIG}

## Serpentes
- **Exame-chave:** **tempo de coagulação (TC)** — alterado em botrópico, laquético e crotálico.
- **Classificação de gravidade** (leve, moderado, grave) define o número de ampolas; consulte a tabela do Ministério da Saúde.
- **Complicações botrópicas:** síndrome compartimental, necrose, abscesso, **lesão renal aguda**.
- **Crotálico:** rabdomiólise e LRA → hidratação vigorosa e manter diurese alta.
- **Elapídico:** todo acidente por coral verdadeira é considerado **potencialmente grave**.
- **Antibiótico:** só se infecção secundária; vacina antitetânica conforme situação vacinal.

## Escorpião (Tityus)
- **Principal causa** de acidente por animal peçonhento no Brasil hoje.
- **Quadro:** dor local intensa (tratar com anestésico local e analgésico).
- **Moderado/grave:** sudorese, vômitos, agitação, taquicardia, hipertensão, **edema pulmonar e choque** (mais grave em **crianças**).
- **Soro antiescorpiônico** nos casos moderados e graves; observação de crianças por 4 a 6 h.

## Aranhas
| Aranha | Quadro | Tratamento |
|---|---|---|
| **Loxosceles (marrom)** | Picada pouco dolorosa; placa marmórea e necrose em 24 a 72 h; forma cutâneo-visceral com **hemólise** | Corticoide; soro antiaracnídico/antiloxoscélico em casos selecionados |
| **Phoneutria (armadeira)** | Dor intensa imediata; priapismo e choque em crianças (raros) | Anestésico local; soro em casos graves |
| **Latrodectus (viúva-negra)** | Dor, contraturas, sudorese | Analgesia; soro em casos graves |

## ⚠️ Pegadinhas
- **Torniquete é contraindicado** em todos os acidentes.
- **Crotálico:** pouca dor local engana; a gravidade é sistêmica.
- **Lagarta Lonomia:** síndrome hemorrágica; soro antilonômico.

## 🎯 Como cai na prova
Lavrador picado no pé com ptose palpebral, visão turva, mialgia e urina escura, pouca dor local. Resposta: **acidente crotálico**; soro anticrotálico e hidratação para prevenir LRA.

## 📚 Referências
- Brasil. Ministério da Saúde. Guia de Animais Peçonhentos do Brasil, 2024.
- Brasil. Ministério da Saúde. Manual de Diagnóstico e Tratamento de Acidentes por Animais Peçonhentos, 2ª ed. (conferir edição vigente).''',
flash=[('Acidente ofídico mais comum no Brasil', 'Botrópico (jararaca)'), ('Exame que avalia envenenamento ofídico', 'Tempo de coagulação'), ('Acidente com fácies miastênica e urina escura', 'Crotálico'),
 ('Complicação renal do crotálico', 'Lesão renal aguda por rabdomiólise'), ('Acidente com sintomas vagais', 'Laquético'), ('Acidente com paralisia respiratória', 'Elapídico (coral)'),
 ('Torniquete em picada de cobra?', 'Nunca'), ('Maior gravidade no escorpionismo', 'Crianças: edema pulmonar e choque'), ('Aranha com necrose e hemólise', 'Loxosceles (marrom)'), ('Aranha com dor imediata intensa', 'Phoneutria (armadeira)'),
 ('Acidente com animal peçonhento é de notificação?', 'Sim, compulsória')],
quest='''1. Lavrador picado no pé há 3 horas apresenta edema e equimose locais importantes, gengivorragia e tempo de coagulação incoagulável. Qual é o diagnóstico e a conduta?
*a) Acidente botrópico; soro antibotrópico conforme a gravidade
b) Acidente crotálico; apenas hidratação
c) Acidente elapídico; neostigmina
d) Escorpionismo; anestésico local
e) Picada seca; alta
> Dor, edema, equimose e incoagulabilidade são típicos do botrópico.

2. Criança picada por escorpião apresenta vômitos profusos, sudorese, taquicardia e estertores pulmonares. Qual é a conduta?
a) Anestésico local e alta
*b) Soro antiescorpiônico e suporte em UTI
c) Antibiótico
d) Torniquete
e) Corticoide isolado
> São sinais de acidente grave com edema pulmonar.

3. Qual medida é contraindicada no primeiro atendimento a acidente ofídico?
a) Lavar com água e sabão
b) Manter o membro elevado
*c) Garrote acima da picada
d) Levar rapidamente ao hospital
e) Manter o paciente em repouso
> Torniquete agrava a lesão local e não impede o envenenamento.'''))

T.append(dict(
t='Ventilação mecânica e SDRA', m=UTI, d='Modos básicos, ajuste inicial, ventilação protetora, critérios de Berlim e terapias na SDRA.',
cobre=[(UTI, 'Ventilação mecânica básica'), (UTI, 'SDRA')],
fig=('fluxo', 'Ajuste inicial e SDRA', [
  ('Ajuste inicial: VC 6 mL/kg de peso PREDITO · FR 14 a 20 · PEEP 5+ · FiO₂ para SatO₂ 92 a 96%', 'sky'),
  ('Metas protetoras: pressão de platô ≤ 30 cmH₂O · driving pressure ≤ 15 cmH₂O', 'mint'),
  ('SDRA: PaO₂/FiO₂ ≤ 300 com PEEP ≥ 5, início ≤ 1 semana, opacidades bilaterais,\nnão explicada só por IC ou hipervolemia', 'sun'),
  [('P/F < 150: PRONA\n≥ 16 h/dia', 'pink'), ('Bloqueador neuromuscular\nem casos selecionados', 'lilac'), ('Refratária: ECMO\nem centro de referência', 'red')]], 'ARDSNet 2000; Berlim 2012 e definição global 2023; ATS 2024; AMIB'),
corpo='''## Modos básicos
- **Volume controlado (VCV):** você fixa o volume; a pressão varia — monitore **pico** e **platô**.
- **Pressão controlada (PCV):** você fixa a pressão; o volume varia com complacência e resistência.
- **Pressão de suporte (PSV):** modo espontâneo; usado no **desmame** (teste de respiração espontânea).

## Mecânica
- **Pressão de pico alta com platô normal:** problema de **resistência** (broncoespasmo, secreção, tubo dobrado).
- **Pico e platô altos:** problema de **complacência** (SDRA, pneumotórax, intubação seletiva, distensão abdominal).
- **Driving pressure** = platô − PEEP; associada à mortalidade na SDRA.

{FIG}

## Ventilação protetora (todos os pacientes)
- **Volume corrente de 6 mL/kg de peso predito** (4 a 8), calculado pela altura e sexo:
  - homem: 50 + 0,91 × (altura em cm − 152,4);
  - mulher: 45,5 + 0,91 × (altura em cm − 152,4).
- **Platô ≤ 30 cmH₂O**; hipercapnia permissiva aceitável (pH > 7,20).

## SDRA
- **Critérios de Berlim:** até 1 semana de um insulto, opacidades bilaterais, não explicada só por IC, P/F com PEEP ≥ 5:
  - leve 200 a 300; moderada 100 a 200; grave < 100.
- **Definição global (2023):** amplia para pacientes com cânula nasal de alto fluxo, uso de SpO₂/FiO₂ e ultrassom.
- **Terapias com benefício:**
  - ventilação protetora;
  - **posição prona ≥ 16 h/dia** se P/F < 150 (estudo PROSEVA);
  - PEEP mais alta na moderada a grave (tabela ARDSNet);
  - **balanço hídrico conservador** após estabilização;
  - corticoide: recomendação condicional nas diretrizes mais recentes (conferir);
  - ECMO em casos refratários.
- **Sem benefício:** manobras de recrutamento prolongadas de rotina.

## Desmame
- **Teste de respiração espontânea** diário (PSV baixa ou tubo T por 30 a 120 min) quando: causa em resolução, estabilidade hemodinâmica, oxigenação adequada (FiO₂ ≤ 40%, PEEP ≤ 8), drive respiratório.
- **Índice de respiração rápida e superficial** (FR/VC em L) < 105 favorece o sucesso.

## ⚠️ Pegadinhas
- **Volume corrente pelo peso real** em obeso é erro: use o **peso predito**.
- **Auto-PEEP** na asma/DPOC: reduza FR, aumente o tempo expiratório.
- **Piora súbita no ventilador:** DOPE — Deslocamento do tubo, Obstrução, Pneumotórax, Equipamento.

## 🎯 Como cai na prova
Paciente com SDRA, P/F 110 com PEEP 12, em VC 6 mL/kg e platô 28. Próximo passo: **posição prona**.

## 📚 Referências
- ARDS Network. Ventilation with lower tidal volumes... N Engl J Med, 2000.
- ARDS Definition Task Force. Acute Respiratory Distress Syndrome: The Berlin Definition. JAMA, 2012; Matthay MA et al. A New Global Definition of ARDS. Am J Respir Crit Care Med, 2024.
- Guérin C et al. Prone positioning in severe ARDS (PROSEVA). N Engl J Med, 2013.
- Qadir N et al. An Update on Management of Adult Patients with ARDS: ATS Clinical Practice Guideline. Am J Respir Crit Care Med, 2024.''',
flash=[('Volume corrente protetor', '6 mL/kg de peso predito'), ('Limite de pressão de platô', '≤ 30 cmH₂O'), ('Driving pressure', 'Platô − PEEP; meta ≤ 15'),
 ('Pico alto com platô normal', 'Problema de resistência (broncoespasmo, secreção)'), ('SDRA grave (Berlim)', 'P/F < 100 com PEEP ≥ 5'), ('Indicação de prona', 'SDRA com P/F < 150, ≥ 16 h/dia'),
 ('Peso predito do homem', '50 + 0,91 × (altura − 152,4)'), ('Modo usado no desmame', 'Pressão de suporte (ou tubo T)'), ('Índice de Tobin favorável', 'FR/VC < 105'), ('Mnemônico da piora súbita no ventilador', 'DOPE'),
 ('Hipercapnia permissiva: pH aceitável', '> 7,20')],
quest='''1. Homem de 1,80 m com SDRA. Qual é o volume corrente inicial adequado?
a) 8 mL/kg do peso real de 110 kg
*b) 6 mL/kg do peso predito (cerca de 450 mL)
c) 10 mL/kg do peso predito
d) 300 mL fixos
e) 800 mL
> Peso predito = 50 + 0,91 × (180 − 152,4) ≈ 75 kg; × 6 ≈ 450 mL.

2. Paciente ventilado apresenta aumento súbito da pressão de pico, com platô inalterado. Qual é a causa mais provável?
a) SDRA em progressão
b) Pneumotórax
*c) Obstrução por secreção ou broncoespasmo
d) Intubação seletiva
e) Distensão abdominal
> Aumento do pico sem aumento do platô indica aumento de resistência.

3. Paciente com SDRA, P/F de 95 após otimizar PEEP, com ventilação protetora. Qual intervenção reduz mortalidade?
a) Recrutamento máximo diário
b) Aumentar o volume corrente
*c) Posição prona por pelo menos 16 horas por dia
d) Óxido nítrico inalatório de rotina
e) Hiper-hidratação
> O estudo PROSEVA mostrou redução de mortalidade com prona precoce e prolongada.'''))

T.append(dict(
t='Sedação, analgesia e delirium na UTI', m=UTI, d='Analgesia primeiro, sedação leve, escalas (RASS, CAM-ICU), drogas e pacote ABCDEF.',
cobre=[(UTI, 'Sedação e analgesia')],
fig=('quadro', 'Sedoanalgesia na UTI (PADIS)', [
  ('Analgesia primeiro', 'sky', ['Fentanil, morfina, remifentanil', 'Adjuvantes: paracetamol, cetamina', 'Escalas: BPS, CPOT']),
  ('Sedação leve', 'mint', ['Meta RASS 0 a −2', 'Propofol ou dexmedetomidina', 'Evitar benzodiazepínicos', 'Despertar diário']),
  ('Delirium', 'sun', ['Rastrear com CAM-ICU', 'Prevenção não farmacológica', 'Sono, mobilização, família', 'Antipsicótico não previne']),
  ('Pacote ABCDEF', 'lilac', ['Analgesia, despertar e respiração', 'Choice de sedativo', 'Delirium', 'Early mobility', 'Family'])], 'Devlin JW et al. PADIS Guideline, SCCM 2018'),
corpo='''## Princípios (diretriz PADIS)
- **Analgesia primeiro** (analgossedação): muita agitação é dor não tratada.
- **Sedação leve** na maioria dos pacientes ventilados: mais rápido desmame e menos delirium.
- **Sedação profunda** só em indicações específicas: SDRA grave com bloqueio neuromuscular, hipertensão intracraniana, estado de mal.
- **Interrupção diária** da sedação com teste de respiração espontânea.

## Escalas
- **Dor:** EVN quando o paciente fala; **BPS** ou **CPOT** quando não.
- **Sedação:** **RASS** de +4 (combativo) a −5 (não despertável); meta habitual **0 a −2**.
- **Delirium:** **CAM-ICU** — alteração aguda/flutuante do estado mental + desatenção + (pensamento desorganizado **ou** nível de consciência alterado).

{FIG}

## Drogas
| Droga | Vantagem | Cuidado |
|---|---|---|
| **Fentanil** | Potente, estável hemodinamicamente | Acumula em infusão prolongada |
| **Propofol** | Despertar rápido | Hipotensão; síndrome de infusão do propofol; triglicerídeos |
| **Dexmedetomidina** | Sedação cooperativa, não deprime a respiração; menos delirium | Bradicardia, hipotensão |
| **Midazolam** | Barato | Acúmulo, **mais delirium**, despertar lento |
| Cetamina | Analgesia poupadora de opioide | Secreção, alucinações |

## Delirium
- **Tipos:** hiperativo, **hipoativo** (o mais comum e o mais esquecido) e misto.
- **Fatores de risco:** idade, demência, benzodiazepínicos, sepse, privação de sono, contenção.
- **Prevenção:** orientação, óculos e aparelho auditivo, sono noturno, **mobilização precoce**, presença da família, evitar benzodiazepínicos.
- **Antipsicóticos:** não previnem nem reduzem a duração de forma consistente (estudo MIND-USA); uso pontual para agitação perigosa.

## ⚠️ Pegadinhas
- **Benzodiazepínico** é a droga de escolha só quando há abstinência alcoólica ou de benzodiazepínicos, ou estado de mal.
- **Delirium hipoativo** passa despercebido: rastreie todos os dias.
- **Bloqueador neuromuscular** sem sedação profunda é erro grave (paciente paralisado e consciente).

## 🎯 Como cai na prova
Paciente ventilado, agitado, com RASS +2. Primeiro passo: **avaliar e tratar dor** (fentanil), depois ajustar sedação leve com propofol ou dexmedetomidina.

## 📚 Referências
- Devlin JW et al. Clinical Practice Guidelines for the Prevention and Management of Pain, Agitation/Sedation, Delirium, Immobility, and Sleep Disruption in Adult Patients in the ICU (PADIS). Crit Care Med, 2018.
- Girard TD et al. Haloperidol and Ziprasidone for Treatment of Delirium in Critical Illness (MIND-USA). N Engl J Med, 2018.''',
flash=[('Princípio da sedoanalgesia na UTI', 'Analgesia primeiro, sedação leve'), ('Meta habitual de RASS', '0 a −2'), ('Escala de dor no paciente que não fala', 'BPS ou CPOT'),
 ('Escala de delirium na UTI', 'CAM-ICU'), ('Sedativo que menos causa delirium', 'Dexmedetomidina'), ('Sedativo a evitar de rotina', 'Benzodiazepínico (midazolam)'),
 ('Tipo de delirium mais comum', 'Hipoativo'), ('Antipsicótico previne delirium?', 'Não de forma consistente'), ('Efeito adverso do propofol em infusão prolongada', 'Síndrome de infusão do propofol; hipertrigliceridemia'), ('Efeito adverso da dexmedetomidina', 'Bradicardia e hipotensão'),
 ('O que é o pacote ABCDEF', 'Analgesia, despertar/respiração, escolha do sedativo, delirium, mobilização precoce, família')],
quest='''1. Paciente em ventilação mecânica por pneumonia está agitado (RASS +2), taquicárdico e com expressão de dor. Qual é a primeira medida?
*a) Avaliar e tratar a dor com opioide
b) Midazolam em bolus
c) Contenção mecânica
d) Haloperidol em dose alta
e) Bloqueador neuromuscular
> Analgesia primeiro: agitação frequentemente é dor não tratada.

2. Qual sedativo se associa a menos delirium e preserva o drive respiratório?
a) Midazolam
b) Lorazepam
*c) Dexmedetomidina
d) Tiopental
e) Diazepam
> A dexmedetomidina permite sedação cooperativa.

3. Idoso na UTI, quieto, sonolento, não acompanha comandos e tem desatenção flutuante. Qual é o diagnóstico mais provável?
a) Sedação adequada
*b) Delirium hipoativo
c) Depressão
d) Demência avançada
e) AVC sempre
> O delirium hipoativo é o mais comum e o mais subdiagnosticado.'''))

T.append(dict(
t='Morte encefálica', m=UTI, d='Pré-requisitos, exames clínicos, teste de apneia e exame complementar segundo a Resolução CFM 2.173/2017.',
cobre=[(UTI, 'Morte encefálica')],
fig=('fluxo', 'Diagnóstico de morte encefálica (CFM 2.173/2017)', [
  ('Pré-requisitos: coma não perceptivo, causa conhecida e irreversível, sem fatores confundidores,\n≥ 6 h de tratamento e observação (≥ 24 h se encefalopatia hipóxico-isquêmica)', 'sky'),
  ('Parâmetros: T > 35 °C, SatO₂ > 94%, PAS ≥ 100 ou PAM ≥ 65 (adulto)', 'white'),
  ('2 exames clínicos (médicos diferentes e capacitados) com ausência de reflexos de tronco', 'sun'),
  ('1 teste de apneia: PaCO₂ > 55 mmHg sem movimento respiratório', 'pink'),
  ('1 exame complementar (EEG, doppler transcraniano, arteriografia ou cintilografia)', 'lilac'),
  ('Declaração de óbito · comunicar a família · notificar a Central de Transplantes', 'lime')], 'Conselho Federal de Medicina. Resolução CFM nº 2.173/2017'),
corpo='''## Base legal
- **Resolução CFM nº 2.173/2017** define os critérios.
- **Lei nº 9.434/1997** (transplantes) obriga a **notificação** de morte encefálica à Central Estadual de Transplantes, independentemente da doação.
- **Morte encefálica é morte.** A hora do óbito é a da **conclusão** do último procedimento do protocolo.

{FIG}

## Pré-requisitos
- **Coma não perceptivo** e ausência de reatividade supraespinhal.
- **Causa conhecida, irreversível** e capaz de causar a morte encefálica, comprovada por imagem.
- **Ausência de confundidores:** hipotermia, distúrbios hidroeletrolíticos e metabólicos graves, **drogas depressoras do SNC** e bloqueadores neuromusculares.
- **Observação mínima** de 6 h em ambiente hospitalar (24 h na encefalopatia hipóxico-isquêmica, como após PCR).

## Exames clínicos
- **Dois exames** realizados por **médicos diferentes**, capacitados; um deles deve ser intensivista, neurologista, neurocirurgião, neurologista pediátrico ou médico de emergência (conforme a resolução).
- **Ausência de reflexos de tronco:**
  - fotomotor;
  - corneopalpebral;
  - oculocefálico;
  - vestíbulo-calórico;
  - de tosse.
- **Intervalo mínimo entre os exames:**
  - 7 dias a 2 meses: 24 h;
  - 2 meses a 24 meses: 12 h;
  - > 2 anos: **1 h**.
- **Reflexos medulares** (ex.: sinal de Lázaro, reflexos tendinosos) **podem estar presentes** e não invalidam o diagnóstico.

## Teste de apneia
- Pré-oxigenação com FiO₂ 100%, desconexão com O₂ no tubo.
- **Positivo** (confirma ausência de drive) se **PaCO₂ > 55 mmHg** sem movimentos respiratórios.
- Interromper se instabilidade (hipotensão, arritmia, hipoxemia).

## Exame complementar
- **Obrigatório**: demonstra ausência de perfusão, atividade metabólica ou elétrica encefálica.
- **Opções:** angiografia cerebral, cintilografia, doppler transcraniano, EEG.

## Condução ética
- **Comunicação clara à família**, em linguagem simples, com registro em prontuário.
- **Doação de órgãos** depende de **autorização da família** (cônjuge ou parente maior de idade até o 2º grau).
- Após o diagnóstico, **suspender o suporte** é permitido quando não houver doação.

## ⚠️ Pegadinhas
- **Reflexos espinhais presentes não impedem** o diagnóstico.
- **Sedação recente** impede o início do protocolo até a depuração do fármaco.
- **A notificação** à Central de Transplantes é obrigatória mesmo sem intenção de doação.

## 🎯 Como cai na prova
Paciente em coma após TCE grave, com Glasgow 3, pupilas fixas, mas movimentos espontâneos dos membros ao estímulo dos pés (reflexo medular). Pode abrir protocolo? **Sim**, reflexos medulares não excluem morte encefálica.

## 📚 Referências
- Conselho Federal de Medicina. Resolução CFM nº 2.173, de 23 de novembro de 2017.
- Brasil. Lei nº 9.434, de 4 de fevereiro de 1997 (e alterações).''',
flash=[('Norma brasileira sobre morte encefálica', 'Resolução CFM 2.173/2017'), ('Tempo mínimo de observação', '6 h (24 h na encefalopatia hipóxico-isquêmica)'), ('Número de exames clínicos', '2, por médicos diferentes'),
 ('Intervalo entre exames em > 2 anos', '1 h'), ('PaCO₂ que confirma teste de apneia', '> 55 mmHg'), ('Exame complementar é obrigatório?', 'Sim'),
 ('Reflexos medulares invalidam o diagnóstico?', 'Não'), ('Hora do óbito', 'Conclusão do último procedimento do protocolo'), ('Notificação obrigatória', 'Central Estadual de Transplantes'), ('Quem autoriza a doação de órgãos', 'A família (cônjuge ou parente até o 2º grau)'),
 ('Temperatura mínima para o protocolo', '> 35 °C')],
quest='''1. Sobre o diagnóstico de morte encefálica no Brasil, é correto:
a) Um único exame clínico é suficiente
*b) São necessários dois exames clínicos, um teste de apneia e um exame complementar
c) O exame complementar é opcional
d) Reflexos medulares impedem o diagnóstico
e) Só pode ser feito se houver intenção de doação
> A Resolução CFM 2.173/2017 exige todos esses passos.

2. Paciente após PCR prolongada, em coma. Qual é o tempo mínimo de observação antes de iniciar o protocolo?
a) 1 hora
b) 6 horas
*c) 24 horas
d) 72 horas
e) 7 dias
> Na encefalopatia hipóxico-isquêmica, o tempo mínimo é 24 h.

3. Concluído o protocolo de morte encefálica, a família não autoriza a doação. Qual é a conduta?
a) Manter suporte indefinidamente
*b) Registrar o óbito, notificar a Central de Transplantes e, após comunicar a família, suspender o suporte
c) Repetir o protocolo em 7 dias
d) Transferir para enfermaria
e) Não notificar, pois não houve doação
> A notificação é obrigatória, e o suporte pode ser retirado após o diagnóstico.'''))

T.append(dict(
t='Afogamento', m=U, d='Classificação de Szpilman, cadeia de sobrevivência, prioridade da ventilação e cuidados hospitalares.',
cobre=[(U, 'Afogamento')],
fig=('fluxo', 'Afogamento: atendimento', [
  ('Retirar da água com segurança (não entrar sem preparo) · avaliar resposta e respiração', 'sky'),
  [('Respira: posição lateral, O₂,\nclassificar o grau (1 a 6)', 'mint'), ('Não respira: 5 ventilações de resgate\nantes das compressões', 'red')],
  ('PCR: RCP com ênfase na ventilação (30:2) · DEA', 'pink'),
  ('Hospital: O₂, CPAP/VM protetora, aquecer, observar 6 a 8 h se grau 1 a 2', 'lilac')], 'SOBRASA; Szpilman D et al. NEJM 2012; AHA 2025'),
corpo='''## Conceitos
- **Afogamento:** insuficiência respiratória por submersão ou imersão em líquido.
- **Fisiopatologia:** a **hipóxia** é o evento central. A diferença entre água doce e salgada tem pouca importância clínica.
- **Principal causa de morte** em crianças de 1 a 4 anos em vários países; no Brasil, muito associado a piscinas, rios e praias.

## Classificação de Szpilman (SOBRASA)
| Grau | Achado | Conduta |
|---|---|---|
| Resgate | Sem tosse nem espuma | Liberar no local |
| 1 | Tosse, ausculta normal | Repouso e observação |
| 2 | Estertores em alguns campos | O₂ por cateter; observação hospitalar |
| 3 | Edema agudo de pulmão **sem** hipotensão | O₂ por máscara; hospital/UTI |
| 4 | Edema agudo de pulmão **com** hipotensão | Ventilação, volume; UTI |
| 5 | Parada respiratória isolada | Ventilação imediata |
| 6 | PCR | RCP |

{FIG}

## Pontos-chave
- **Ventilação é prioridade:** por ser parada hipóxica, comece com **ventilações de resgate** (AHA/SOBRASA sugerem 5) antes das compressões.
- **Não faça manobra de Heimlich** para "retirar água" dos pulmões; atrasa a RCP e aumenta o risco de aspiração.
- **Coluna cervical:** imobilize só se houver mecanismo sugestivo (mergulho em água rasa, trauma).
- **Hipotermia:** aqueça; em hipotermia grave, a reanimação é mais prolongada ("ninguém está morto até estar quente e morto").
- **Antibiótico profilático:** não de rotina.

## Prevenção
- **Supervisão constante** de crianças (ao alcance do braço), cercas em piscinas, boia/colete, ensino de natação, evitar álcool.

## ⚠️ Pegadinhas
- **Começar RCP só com compressões** (como na PCR cardíaca súbita) é erro no afogado.
- **Piora tardia:** graus 2 e 3 podem evoluir para SDRA; observe.

## 🎯 Como cai na prova
Criança retirada da piscina inconsciente e sem respirar, com pulso. Resposta: **ventilações de resgate** (parada respiratória, grau 5), sem compressões enquanto houver pulso.

## 📚 Referências
- Szpilman D, Bierens JJ, Handley AJ, Orlowski JP. Drowning. N Engl J Med, 2012.
- Sociedade Brasileira de Salvamento Aquático (SOBRASA). Diretrizes de atendimento ao afogado (conferir versão vigente).
- American Heart Association. 2025 Guidelines for CPR and ECC (circunstâncias especiais).''',
flash=[('Evento central no afogamento', 'Hipóxia'), ('Primeiro passo na RCP do afogado', 'Ventilações de resgate'), ('Manobra de Heimlich no afogado?', 'Não'),
 ('Grau 3 de Szpilman', 'Edema pulmonar sem hipotensão'), ('Grau 4 de Szpilman', 'Edema pulmonar com hipotensão'), ('Grau 5 de Szpilman', 'Parada respiratória isolada'),
 ('Imobilizar a coluna sempre?', 'Só se houver mecanismo de trauma (mergulho em água rasa)'), ('Água doce × salgada', 'Diferença pouco relevante clinicamente'), ('Antibiótico profilático no afogamento?', 'Não de rotina'), ('Prevenção em crianças', 'Supervisão ao alcance do braço, cercas, colete, natação')],
quest='''1. Criança de 4 anos retirada da piscina inconsciente, sem respirar, com pulso central palpável. Qual é a conduta?
*a) Ventilações de resgate e reavaliação
b) Compressões torácicas isoladas
c) Manobra de Heimlich
d) Posição lateral e aguardar o SAMU
e) Desfibrilação imediata
> Parada respiratória (grau 5): ventilar. Com pulso, não há compressões.

2. Vítima de afogamento com tosse, estertores em todos os campos, PA normal e SatO₂ 86%. Qual é o grau de Szpilman?
a) 1
b) 2
*c) 3
d) 4
e) 6
> Edema agudo de pulmão sem hipotensão é grau 3.

3. Sobre o afogamento, é correto:
a) Afogamento em água salgada exige tratamento totalmente diferente
*b) A prioridade no atendimento é corrigir a hipóxia com ventilação
c) Antibiótico profilático é rotina
d) A compressão abdominal retira água dos pulmões e deve ser feita
e) Toda vítima precisa de colar cervical
> A fisiopatologia central é hipóxica; ventilação e oxigenação são prioridade.'''))
