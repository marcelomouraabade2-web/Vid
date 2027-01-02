# Lote 10 — Infectologia e Dermatologia
T = []
I = 'Infectologia'; D = 'Dermatologia'

T.append(dict(
t='Hanseníase', m=I, d='Diagnóstico clínico (lesão com alteração de sensibilidade, espessamento neural), classificação operacional, PQT-U, reações hansênicas e contatos.',
cobre=[(I, 'Hanseníase'), (D, 'Hanseníase (pele)')],
fig=('quadro', 'Hanseníase: classificação e tratamento (PCDT)', [
  ('Paucibacilar (PB)', 'mint', ['Até 5 lesões de pele', 'Baciloscopia negativa', 'PQT-U por 6 meses (6 doses)']),
  ('Multibacilar (MB)', 'pink', ['Mais de 5 lesões', 'ou baciloscopia positiva', 'PQT-U por 12 meses (12 doses)']),
  ('PQT-U', 'sky', ['Rifampicina + dapsona + clofazimina', 'Dose mensal supervisionada + doses diárias autoadministradas', 'Esquema único para PB e MB (desde 2021)'])], 'Ministério da Saúde. PCDT Hanseníase, 2022; Guia prático sobre a hanseníase'),
corpo='''## Conceito
- **Mycobacterium leprae**: infecção crônica de **pele e nervos periféricos**; transmissão por via aérea superior, contato prolongado com doente MB não tratado.
- **Brasil** está entre os países com mais casos novos no mundo; **notificação compulsória**.
- **Incapacidades físicas** (mão em garra, pé caído, lagoftalmo) são o grande risco — diagnóstico precoce as previne.

## Diagnóstico (clínico)
- **Sinais cardinais (≥ 1):**
  1. **lesão(ões) de pele com alteração de sensibilidade** (térmica, dolorosa e/ou tátil);
  2. **espessamento de nervo periférico** com alteração sensitiva, motora e/ou autonômica;
  3. **baciloscopia positiva** (raspado intradérmico) ou biópsia compatível.
- **Nervos a palpar:** ulnar, mediano, radial, fibular comum, tibial posterior, auricular.
- **Teste de sensibilidade:** térmica (tubos de água quente/fria), dolorosa, tátil (monofilamentos de Semmes-Weinstein).
- **Baciloscopia negativa não exclui.**

{FIG}

## Formas clínicas (Madri)
- **Indeterminada:** mácula hipocrômica com hipoestesia, poucas.
- **Tuberculoide:** placa bem delimitada, anestésica, única/poucas.
- **Dimorfa (borderline):** lesões variadas, "queijo suíço", comprometimento neural importante.
- **Virchowiana:** infiltração difusa, **madarose**, fácies leonina, nódulos (hansenomas), baciloscopia muito positiva.

## Tratamento
- **PQT-U** (rifampicina 600 mg + clofazimina 300 mg + dapsona 100 mg supervisionadas mensais; clofazimina 50 mg e dapsona 100 mg diárias) — **6 doses (PB)** ou **12 doses (MB)**; doses ajustadas em crianças.
- **Efeitos adversos:** dapsona (**hemólise** — G6PD; meta-hemoglobinemia; síndrome da dapsona), clofazimina (**hiperpigmentação** da pele), rifampicina (urina avermelhada, hepatotoxicidade, interações — anticoncepcional).
- **Alta por cura** após completar as doses; lesões podem persistir.

## Reações hansênicas (podem ocorrer antes, durante ou após o tratamento)
- **Tipo 1 (reversa):** piora de lesões antigas, novas lesões, **neurite** (dor e perda de função) → **prednisona 1 mg/kg/dia** com redução lenta.
- **Tipo 2 (eritema nodoso hansênico):** MB; nódulos dolorosos, febre, artralgia, orquite, iridociclite → **talidomida** (proibida em mulheres em idade fértil sem contracepção rigorosa — Lei 10.651/2003) e/ou **prednisona**.
- **Não suspender a PQT** durante as reações.
- **Neurite:** urgência para prevenir incapacidade.

## Contatos
- **Exame dermatoneurológico** de todos os contatos domiciliares e sociais próximos (e seguimento por 5 anos).
- **BCG** para contatos sem cicatriz (ou com uma cicatriz), conforme PCDT.
- **Profilaxia pós-exposição com rifampicina em dose única:** em implantação pelo Ministério da Saúde — conferir normativa vigente.

## ⚠️ Pegadinhas
- **Lesão de pele com alteração de sensibilidade** é o sinal mais importante.
- **Reação não é falha nem alergia:** mantém a PQT e trata a reação.
- **Talidomida:** teratogênica.

## 🎯 Como cai na prova
Paciente com 8 manchas hipocrômicas com hipoestesia térmica e nervo ulnar espessado. Classificação: **multibacilar** → **PQT-U por 12 meses**, notificação e exame dos contatos.

## 📚 Referências
- Brasil. Ministério da Saúde. Protocolo Clínico e Diretrizes Terapêuticas da Hanseníase, 2022.
- Brasil. Ministério da Saúde. Guia prático sobre a hanseníase, 2017.
- World Health Organization. Guidelines for the diagnosis, treatment and prevention of leprosy, 2018.''',
flash=[('Agente da hanseníase', 'Mycobacterium leprae'), ('Sinal cardinal mais importante', 'Lesão de pele com alteração de sensibilidade'), ('Paucibacilar', 'Até 5 lesões e baciloscopia negativa'),
 ('Multibacilar', '> 5 lesões ou baciloscopia positiva'), ('Tratamento atual', 'PQT-U: rifampicina + dapsona + clofazimina'), ('Duração PB × MB', '6 doses × 12 doses'),
 ('Efeito adverso da clofazimina', 'Hiperpigmentação da pele'), ('Efeito adverso da dapsona', 'Hemólise (G6PD) e meta-hemoglobinemia'), ('Reação tipo 1: tratamento', 'Prednisona'), ('Reação tipo 2', 'Eritema nodoso hansênico → talidomida e/ou prednisona'),
 ('PQT durante reação hansênica', 'Manter'), ('Contatos', 'Exame dermatoneurológico e BCG conforme cicatriz'), ('Virchowiana: achados', 'Infiltração difusa, madarose, fácies leonina')],
quest='''1. Paciente com 3 manchas hipocrômicas com perda de sensibilidade térmica e baciloscopia negativa. Qual é a classificação e o tratamento?
*a) Paucibacilar; PQT-U por 6 meses
b) Multibacilar; PQT-U por 12 meses
c) Paucibacilar; rifampicina isolada
d) Não é hanseníase, pois a baciloscopia é negativa
e) Multibacilar; corticoide isolado
> Até 5 lesões com baciloscopia negativa: PB.

2. Durante a PQT, paciente MB desenvolve nódulos eritematosos dolorosos, febre e artralgia. Qual é o diagnóstico e a conduta?
a) Falha terapêutica; trocar esquema
*b) Reação tipo 2 (eritema nodoso hansênico); manter PQT e tratar com talidomida (se permitido) e/ou prednisona
c) Alergia à dapsona; suspender tudo
d) Reação tipo 1; suspender a PQT
e) Recidiva; reiniciar PQT
> A PQT não é suspensa nas reações.

3. Qual é a conduta com os contatos domiciliares de caso novo de hanseníase?
a) Nenhuma
*b) Exame dermatoneurológico e BCG conforme a cicatriz vacinal
c) PQT para todos
d) Isolamento por 6 meses
e) Baciloscopia de todos, sem exame clínico
> Busca ativa de casos e proteção com BCG.'''))

T.append(dict(
t='Infecções relacionadas à assistência à saúde', m=I, d='IRAS principais (ICS-CVC, PAV, ITU-SVD, sítio cirúrgico), bundles de prevenção, precauções e uso racional de antimicrobianos.',
cobre=[(I, 'Infecções relacionadas à assistência')],
fig=('quadro', 'Bundles de prevenção (ANVISA)', [
  ('Corrente sanguínea (CVC)', 'red', ['Higiene das mãos e barreira máxima', 'Clorexidina alcoólica > 0,5%', 'Evitar femoral; retirar cateter desnecessário']),
  ('Pneumonia associada à VM', 'sky', ['Cabeceira 30 a 45°', 'Despertar diário da sedação', 'Higiene oral; pressão do cuff; aspiração subglótica']),
  ('ITU por sonda', 'sun', ['Indicar só quando necessário', 'Técnica asséptica; sistema fechado', 'Retirar o quanto antes']),
  ('Sítio cirúrgico', 'mint', ['Antibiótico até 60 min antes da incisão', 'Não tricotomizar (ou cortar)', 'Controle glicêmico e normotermia'])], 'ANVISA. Medidas de prevenção de IRAS, 2017 (e atualizações); CDC/HICPAC'),
corpo='''## Conceito
- **IRAS:** infecção adquirida após a admissão (em geral > 48 h) ou relacionada a procedimento, que não estava incubada na entrada.
- **Principais:** **infecção primária de corrente sanguínea associada a cateter**, **pneumonia associada à ventilação**, **ITU associada a sonda**, **infecção de sítio cirúrgico**; também C. difficile.
- **Higiene das mãos** é a medida isolada mais importante (**5 momentos da OMS**: antes do contato, antes de procedimento asséptico, após risco de fluidos, após contato, após contato com o ambiente).

{FIG}

## Precauções
- **Padrão:** para todos (higiene das mãos, EPI conforme risco de exposição, descarte de perfurocortantes).
- **Contato:** avental e luvas — **multirresistentes** (MRSA, ERC/KPC, VRE, Acinetobacter), **C. difficile** (lavar com água e sabão), escabiose.
- **Gotículas:** máscara cirúrgica — influenza, **meningococo** (até 24 h de antibiótico), coqueluche, rubéola, caxumba.
- **Aerossóis:** **N95/PFF2** e quarto com pressão negativa — **tuberculose**, **sarampo**, **varicela** (esta também contato), covid em procedimentos geradores de aerossol.

## Multirresistentes e tratamento empírico
- **MRSA:** vancomicina, linezolida, daptomicina (não para pneumonia).
- **Enterobactérias produtoras de ESBL:** carbapenêmico.
- **Enterobactérias resistentes a carbapenêmicos (KPC, NDM):** ceftazidima-avibactam (KPC), polimixinas, aztreonam + ceftazidima-avibactam (metalo-β-lactamase).
- **Pseudomonas e Acinetobacter** multirresistentes: conforme antibiograma.
- **O empírico depende da microbiota local** (CCIH) e da gravidade; **descalonar** com culturas.

## Stewardship (uso racional)
- **Culturas antes do antibiótico**, dose e via corretas, **reavaliar em 48 a 72 h**, descalonar, **duração mínima eficaz** (ex.: PAV 7 dias; pielonefrite 7 dias), suspender profilaxia cirúrgica em até 24 h.
- **CCIH/SCIH** obrigatória nos hospitais (Lei 9.431/1997; Portaria MS 2.616/1998).

## ⚠️ Pegadinhas
- **Álcool não elimina esporos** de C. difficile: água e sabão.
- **Varicela e sarampo:** aerossol.
- **Meningococo:** gotículas por 24 h após início do antibiótico.

## 🎯 Como cai na prova
Paciente com tuberculose pulmonar bacilífera internado. Precaução: **aerossóis** (N95 e quarto com pressão negativa).

## 📚 Referências
- Agência Nacional de Vigilância Sanitária. Medidas de Prevenção de Infecção Relacionada à Assistência à Saúde. Brasília: ANVISA, 2017 (e atualizações).
- Brasil. Portaria MS nº 2.616/1998 (Programa de Controle de Infecção Hospitalar).
- Siegel JD et al. 2007 Guideline for Isolation Precautions (CDC/HICPAC, atualizado 2023).''',
flash=[('Medida isolada mais importante contra IRAS', 'Higiene das mãos'), ('5 momentos da OMS', 'Antes do contato, antes de procedimento asséptico, após fluidos, após contato, após ambiente'), ('Precaução para TB, sarampo e varicela', 'Aerossóis (N95, pressão negativa)'),
 ('Precaução para meningococo', 'Gotículas até 24 h de antibiótico'), ('Precaução para multirresistentes', 'Contato (avental e luvas)'), ('C. difficile: higiene das mãos', 'Água e sabão'),
 ('Bundle da PAV', 'Cabeceira 30 a 45°, despertar diário, higiene oral, cuff'), ('Antisséptico na inserção de CVC', 'Clorexidina alcoólica > 0,5%'), ('Profilaxia cirúrgica: quando', 'Até 60 min antes da incisão'), ('Droga para KPC', 'Ceftazidima-avibactam'),
 ('Reavaliar antibiótico empírico', 'Em 48 a 72 h (descalonar)')],
quest='''1. Criança internada com varicela. Qual precaução deve ser adotada?
a) Apenas padrão
b) Gotículas
*c) Aerossóis e contato
d) Somente contato
e) Nenhuma, se vacinados os profissionais
> Varicela transmite-se por aerossóis e contato com lesões.

2. Qual medida faz parte do bundle de prevenção de pneumonia associada à ventilação mecânica?
*a) Cabeceira elevada a 30 a 45° e interrupção diária da sedação
b) Trocar o circuito do ventilador diariamente
c) Antibiótico profilático contínuo
d) Manter sedação profunda
e) Decúbito zero
> Medidas do bundle reduzem aspiração e tempo de VM.

3. Paciente com diarreia por C. difficile. Como deve ser a higiene das mãos?
a) Álcool gel é suficiente
*b) Água e sabão, além de precaução de contato
c) Clorexidina alcoólica
d) Dispensa higiene com luvas
e) Iodopovidona
> Esporos resistem ao álcool.'''))

T.append(dict(
t='Leishmanioses', m=I, d='Leishmaniose tegumentar e visceral (calazar): quadro, diagnóstico e tratamento no Brasil.',
cobre=[(I, 'Leishmanioses')],
fig=('quadro', 'Leishmanioses no Brasil', [
  ('Tegumentar (LTA)', 'sun', ['Úlcera indolor de bordas elevadas "em moldura"', 'Forma mucosa: nariz (perfuração de septo)', 'L. braziliensis, L. amazonensis', 'Antimoniato de meglumina; anfotericina; miltefosina']),
  ('Visceral (calazar)', 'red', ['Febre prolongada, emagrecimento', 'HEPATOESPLENOMEGALIA volumosa', 'Pancitopenia, hipergamaglobulinemia', 'L. infantum (chagasi); cão é reservatório']),
  ('Vetor', 'sky', ['Flebotomíneo (mosquito-palha, Lutzomyia)', 'Notificação compulsória'])], 'Ministério da Saúde. Manual de Vigilância da LTA 2017 e da LV 2014; Guia de Vigilância em Saúde 2024'),
corpo='''## Transmissão
- **Flebotomíneos** (Lutzomyia — mosquito-palha, birigui); **não há transmissão pessoa a pessoa** habitual.
- **Reservatórios:** animais silvestres (LTA); **cão doméstico** (LV urbana).
- **Notificação compulsória** de ambas.

{FIG}

## Leishmaniose tegumentar americana
- **Cutânea:** pápula no local da picada → **úlcera arredondada, indolor, de bordas elevadas ("em moldura") e fundo granuloso**; linfadenopatia regional.
- **Mucosa:** meses a anos depois (L. braziliensis); **obstrução nasal, perfuração do septo** ("nariz de anta"), palato, laringe.
- **Difusa:** nódulos disseminados (L. amazonensis), anérgica.
- **Diagnóstico:** **pesquisa direta** (raspado/biópsia de borda), histopatologia, **PCR**, cultura; a intradermorreação de Montenegro tem disponibilidade restrita.
- **Tratamento (MS):** **antimoniato de meglumina** (cardiotóxico — ECG, pancreatite, contraindicado na gestação); **anfotericina B** (lipossomal em gestantes, idosos, nefropatas); **miltefosina** oral (LTA, contraindicada na gestação); pentamidina; intralesional em lesões únicas selecionadas.

## Leishmaniose visceral (calazar)
- **Quadro:** **febre prolongada**, **emagrecimento**, **esplenomegalia volumosa** (e hepatomegalia), palidez, tosse, diarreia; crianças e imunossuprimidos (HIV).
- **Laboratório:** **pancitopenia**, **hipergamaglobulinemia** policlonal com inversão albumina/globulina, VHS alta.
- **Diagnóstico:** **teste rápido imunocromatográfico (rK39)**, sorologia, **aspirado de medula óssea** (amastigotas — exame parasitológico de referência), PCR.
- **Tratamento:** **anfotericina B lipossomal** (preferida em grupos de maior gravidade/risco: < 1 ano, > 50 anos, gestantes, HIV, insuficiência renal/hepática/cardíaca, formas graves) ou antimoniato de meglumina; suporte (transfusão, antibiótico para infecções).
- **Complicações e óbito:** infecções bacterianas, **hemorragias**; sinais de gravidade exigem internação.
- **Coinfecção HIV:** rastrear HIV em todo caso de LV.

## Prevenção
- Repelentes, telas, manejo ambiental (matéria orgânica), coleiras com inseticida em cães; controle da LV canina conforme normas.

## ⚠️ Pegadinhas
- **Úlcera indolor de bordas elevadas em área rural/desmatamento** = LTA.
- **Febre + esplenomegalia gigante + pancitopenia** = calazar (diferencial com esquistossomose, linfoma, malária).
- **Antimonial na gestação:** contraindicado.

## 🎯 Como cai na prova
Criança do Nordeste com febre há 2 meses, emagrecimento, esplenomegalia volumosa, pancitopenia e hipergamaglobulinemia; rK39 positivo. Diagnóstico: **leishmaniose visceral** → anfotericina B lipossomal (grupo de risco) ou antimoniato conforme protocolo.

## 📚 Referências
- Brasil. Ministério da Saúde. Manual de Vigilância da Leishmaniose Tegumentar. Brasília, 2017.
- Brasil. Ministério da Saúde. Manual de Vigilância e Controle da Leishmaniose Visceral. Brasília, 2014; Guia de Vigilância em Saúde, 6ª ed., 2024.
- Organização Pan-Americana da Saúde. Diretrizes para o tratamento das leishmanioses na Região das Américas. 2ª ed., 2022.''',
flash=[('Vetor das leishmanioses', 'Flebotomíneo (mosquito-palha)'), ('Úlcera da LTA', 'Indolor, bordas elevadas em moldura, fundo granuloso'), ('Forma mucosa: quadro', 'Obstrução nasal e perfuração de septo'),
 ('Reservatório urbano da leishmaniose visceral', 'Cão doméstico'), ('Tríade do calazar', 'Febre prolongada, esplenomegalia volumosa, pancitopenia'), ('Alteração proteica do calazar', 'Hipergamaglobulinemia policlonal'),
 ('Teste rápido do calazar', 'rK39'), ('Exame parasitológico de referência na LV', 'Aspirado de medula óssea'), ('1ª escolha histórica na LTA', 'Antimoniato de meglumina'), ('Toxicidade do antimonial', 'Cardiotoxicidade (ECG), pancreatite'),
 ('LV em gestante ou HIV', 'Anfotericina B lipossomal'), ('Notificação', 'Compulsória')],
quest='''1. Agricultor com úlcera indolor no antebraço há 2 meses, arredondada, com bordas elevadas e fundo granuloso. Qual é a hipótese principal?
*a) Leishmaniose tegumentar americana
b) Carcinoma basocelular
c) Esporotricose obrigatoriamente
d) Úlcera venosa
e) Pioderma gangrenoso
> Lesão típica em área endêmica.

2. Criança com febre prolongada, emagrecimento, esplenomegalia volumosa, pancitopenia e hipergamaglobulinemia. Qual exame confirma rapidamente a hipótese principal?
a) Gota espessa
*b) Teste rápido rK39 (e aspirado de medula)
c) Hemocultura
d) Sorologia para EBV
e) Teste tuberculínico
> Leishmaniose visceral.

3. Gestante com leishmaniose visceral. Qual é o tratamento indicado?
a) Antimoniato de meglumina
*b) Anfotericina B lipossomal
c) Miltefosina
d) Pentamidina
e) Aguardar o parto
> Antimonial e miltefosina são contraindicados na gestação.'''))

T.append(dict(
t='Malária', m=I, d='Plasmódios no Brasil, quadro, gota espessa e teste rápido, tratamento de vivax e falciparum, malária grave com artesunato.',
cobre=[(I, 'Malária')],
fig=('fluxo', 'Febre em quem esteve em área de malária', [
  ('Febre (até ~1 ano após viagem à Amazônia/África) → gota espessa ou teste rápido NO MESMO DIA', 'red'),
  [('P. vivax (maioria no Brasil):\ncloroquina 3 dias + primaquina\n(ou tafenoquina) contra hipnozoítos', 'sky'), ('P. falciparum:\nartemeter-lumefantrina\n(ou artesunato-mefloquina)\n+ primaquina dose única', 'pink')],
  ('Sinais de gravidade (consciência, convulsão, choque, acidose, hipoglicemia, anemia grave,\nLRA, icterícia, sangramento, parasitemia alta) → ARTESUNATO IV + UTI', 'lilac')], 'Ministério da Saúde. Guia de tratamento da malária no Brasil, 2021 (e notas técnicas); OMS 2024'),
corpo='''## Epidemiologia
- **Amazônia Legal** concentra > 99% dos casos autóctones no Brasil; casos importados (África) e surtos extra-amazônicos (Mata Atlântica — P. vivax/simium).
- **P. vivax** (~80 a 85% no Brasil), **P. falciparum** (mais grave), P. malariae.
- **Vetor:** mosquito **Anopheles** (fêmea). **Notificação compulsória** (imediata fora da Amazônia).

{FIG}

## Quadro
- **Febre** com calafrios, sudorese, cefaleia, mialgia; paroxismos cíclicos (terçã no vivax/falciparum, quartã no malariae) nem sempre presentes.
- **Esplenomegalia**, anemia, plaquetopenia, icterícia.
- **P. vivax e P. ovale:** **hipnozoítos** hepáticos → **recaídas** meses depois.
- **P. falciparum:** **malária grave** — cerebral, anemia grave, LRA, SDRA, hipoglicemia, acidose, choque, CIVD.
- **Gestantes e crianças:** maior risco de gravidade.

## Diagnóstico
- **Gota espessa** (padrão-ouro no Brasil — espécie e parasitemia) e **esfregaço**.
- **Testes rápidos** (antígenos HRP2 e pLDH) onde não há microscopia.
- **Urgência:** resultado no mesmo dia; febre em viajante de área endêmica = investigar malária.

## Tratamento (linhas gerais — confira o guia MS vigente e doses por peso)
- **P. vivax:** **cloroquina por 3 dias** + **primaquina** (7 ou 14 dias) para eliminar hipnozoítos; **tafenoquina** em dose única em esquema do MS para maiores de 16 anos com **teste de G6PD** normal.
- **Primaquina e tafenoquina:** contraindicadas na **gestação**, < 6 meses (primaquina) e na deficiência de G6PD (hemólise) — **testar G6PD**; gestante com vivax: cloroquina e profilaxia semanal com cloroquina até o fim da lactação.
- **P. falciparum não complicada:** **derivados de artemisinina** (artemeter-lumefantrina ou artesunato-mefloquina por 3 dias) + **primaquina em dose única** (ação gametocitocida).
- **Malária grave:** **artesunato IV** (ou IM) + suporte em UTI; depois completar com ACT oral.
- **Controle de cura:** lâminas de verificação conforme o guia.

## Prevenção
- Repelentes, roupas compridas, **mosquiteiros impregnados**, telas.
- **Quimioprofilaxia** para viajantes: indicada para áreas de alto risco de falciparum (ex.: África), orientada em centros de referência; no Brasil, prioriza-se diagnóstico e tratamento precoces.

## ⚠️ Pegadinhas
- **Primaquina na gestante:** não.
- **Febre após voltar da África:** malária falciparum até prova em contrário (gota espessa urgente).
- **Vivax pode ser grave** também.

## 🎯 Como cai na prova
Garimpeiro do Pará com febre e calafrios; gota espessa com P. vivax, G6PD normal, não gestante. Tratamento: **cloroquina 3 dias + primaquina** (ou tafenoquina conforme protocolo).

## 📚 Referências
- Brasil. Ministério da Saúde. Guia de tratamento da malária no Brasil. 2ª ed. Brasília, 2021 (e notas técnicas sobre tafenoquina).
- World Health Organization. WHO guidelines for malaria, 2024.
- Brasil. Ministério da Saúde. Guia de Vigilância em Saúde, 6ª ed., 2024.''',
flash=[('Vetor da malária', 'Anopheles (fêmea)'), ('Espécie mais comum no Brasil', 'Plasmodium vivax'), ('Espécie que causa malária grave', 'P. falciparum (principalmente)'),
 ('Causa das recaídas do vivax', 'Hipnozoítos hepáticos'), ('Padrão-ouro diagnóstico no Brasil', 'Gota espessa'), ('Tratamento do vivax', 'Cloroquina 3 dias + primaquina (ou tafenoquina)'),
 ('Exame antes de primaquina/tafenoquina', 'G6PD'), ('Primaquina na gestação', 'Contraindicada'), ('Falciparum não complicada', 'Derivado de artemisinina (ACT) + primaquina dose única'), ('Malária grave', 'Artesunato IV + UTI'),
 ('Gestante com vivax', 'Cloroquina e profilaxia semanal com cloroquina')],
quest='''1. Homem que voltou de Moçambique há 10 dias tem febre alta, confusão mental e icterícia. Qual é o exame prioritário?
*a) Gota espessa/esfregaço (ou teste rápido) com urgência
b) Sorologia para dengue em 7 dias
c) Hemocultura apenas
d) TC de crânio
e) Aguardar evolução
> Malária falciparum grave é emergência.

2. Paciente com malária por P. vivax, G6PD normal, não gestante. Qual é o tratamento?
a) Artesunato IV
*b) Cloroquina por 3 dias associada a primaquina (ou tafenoquina conforme protocolo)
c) Primaquina isolada
d) Doxiciclina isolada
e) Quinino IV
> Cloroquina trata o sangue; primaquina/tafenoquina eliminam hipnozoítos.

3. Gestante com malária por P. vivax. Qual medicamento está contraindicado?
a) Cloroquina
*b) Primaquina
c) Artemeter-lumefantrina no 2º trimestre
d) Artesunato na malária grave
e) Paracetamol
> Primaquina causa hemólise fetal (G6PD).'''))

T.append(dict(
t='Leptospirose', m=I, d='Exposição a enchentes e roedores, fases da doença, síndrome de Weil e hemorragia pulmonar, diagnóstico e tratamento.',
cobre=[(I, 'Leptospirose')],
fig=('fluxo', 'Leptospirose', [
  ('Exposição a água/lama de enchente, esgoto, roedores (1 a 30 dias antes)', 'sky'),
  ('Fase precoce: febre súbita, cefaleia, MIALGIA NA PANTURRILHA, sufusão conjuntival', 'sun'),
  ('Sinais de alerta: dispneia, tosse, hemoptise, oligúria, icterícia, hipotensão, sangramento', 'red'),
  [('Leve: doxiciclina\n(ou amoxicilina) ambulatorial', 'mint'), ('Grave: penicilina cristalina,\nampicilina ou ceftriaxona IV;\nUTI, diálise precoce', 'pink')]], 'Ministério da Saúde. Leptospirose: diagnóstico e manejo clínico, 2014; Guia de Vigilância 2024'),
corpo='''## Transmissão
- **Leptospira interrogans**; reservatório principal: **ratos** (urina).
- **Contato da pele/mucosas com água ou lama contaminada** — **enchentes**, esgoto, limpeza de caixas-d'água, atividades ocupacionais (garis, agricultores).
- **Incubação:** 1 a 30 dias (média 5 a 14).
- **Notificação compulsória.**

{FIG}

## Fases
- **Precoce (leptospirêmica):** febre súbita, cefaleia, **mialgia intensa, sobretudo em panturrilhas**, **sufusão conjuntival**, náuseas; pode parecer dengue/influenza.
- **Tardia (imune):** em 10 a 15% — **síndrome de Weil:** **icterícia rubínica** (alaranjada), **insuficiência renal aguda** (não oligúrica e com **hipocalemia** no início) e **hemorragias**.
- **Síndrome de hemorragia pulmonar:** tosse, hemoptise, dispneia, insuficiência respiratória — **alta letalidade**.
- **Outros:** miocardite, arritmias, meningite asséptica, uveíte tardia.

## Laboratório
- Leucocitose com desvio, **plaquetopenia**, **CPK elevada**, **bilirrubina direta muito alta com transaminases pouco elevadas** (< 5× LSN), creatinina e ureia elevadas, **K normal ou baixo**.
- **Diagnóstico específico:** **sorologia (ELISA IgM)** a partir do 7º dia; **MAT** (microaglutinação, referência); **PCR** nos primeiros dias; hemocultura precoce.
- **Tratar com base na suspeita clínica-epidemiológica**, sem esperar confirmação.

## Tratamento
- **Leve (ambulatorial):** **doxiciclina 100 mg 12/12 h por 5 a 7 dias** (contraindicada em gestantes e crianças < 9 anos) ou **amoxicilina**.
- **Grave:** **penicilina cristalina**, ampicilina, **ceftriaxona** ou cefotaxima IV por 7 dias.
- **Suporte:** hidratação, **diálise precoce** (beneficia), ventilação protetora na hemorragia pulmonar, reposição de potássio, transfusão se necessário.

## Diferenciais
- **Dengue**, hepatites virais, malária, febre amarela, hantavirose, sepse, colangite.
- **Pista a favor de leptospirose:** dor em panturrilha, sufusão conjuntival, **leucocitose** (dengue costuma ter leucopenia), icterícia com transaminases pouco elevadas.

## ⚠️ Pegadinhas
- **LRA com hipocalemia** é característica da leptospirose.
- **Transaminases pouco elevadas** com bilirrubina muito alta ajudam a diferenciar de hepatite viral.
- **Não esperar sorologia** para tratar.

## 🎯 Como cai na prova
Homem que limpou a casa após enchente, com febre, mialgia em panturrilhas, sufusão conjuntival, icterícia, creatinina 3,5 e K 3,2. Diagnóstico: **síndrome de Weil** → **penicilina cristalina ou ceftriaxona**, internação e suporte renal.

## 📚 Referências
- Brasil. Ministério da Saúde. Leptospirose: diagnóstico e manejo clínico. Brasília, 2014.
- Brasil. Ministério da Saúde. Guia de Vigilância em Saúde. 6ª ed. Brasília, 2024.
- Haake DA, Levett PN. Leptospirosis in humans. Curr Top Microbiol Immunol, 2015.''',
flash=[('Reservatório da leptospirose', 'Ratos (urina)'), ('Exposição típica', 'Água ou lama de enchente'), ('Sinal clássico da fase precoce', 'Mialgia intensa em panturrilhas'),
 ('Achado ocular', 'Sufusão conjuntival'), ('Síndrome de Weil', 'Icterícia rubínica + LRA + hemorragias'), ('Potássio na LRA da leptospirose', 'Normal ou baixo (hipocalemia)'),
 ('Complicação de maior letalidade', 'Hemorragia pulmonar'), ('Transaminases na leptospirose', 'Pouco elevadas (< 5× LSN)'), ('Sorologia: quando positiva', 'A partir do 7º dia (ELISA IgM)'), ('Tratamento leve', 'Doxiciclina ou amoxicilina'),
 ('Tratamento grave', 'Penicilina cristalina ou ceftriaxona IV'), ('Diferença com dengue no hemograma', 'Leptospirose: leucocitose')],
quest='''1. Gari com febre súbita, cefaleia, dor intensa nas panturrilhas e sufusão conjuntival, 10 dias após enchente. Sem sinais de gravidade. Qual é a conduta?
*a) Doxiciclina ambulatorial e orientação sobre sinais de alarme
b) Aguardar a sorologia para tratar
c) Apenas sintomáticos
d) Internação e anfotericina
e) AAS para a mialgia
> Forma leve: tratamento precoce com doxiciclina.

2. Paciente com leptospirose evolui com icterícia alaranjada, oligúria, creatinina 4,0 e potássio 3,1. Qual é a síndrome?
a) Síndrome hepatorrenal
*b) Síndrome de Weil
c) Síndrome hemolítico-urêmica
d) Hepatite fulminante
e) Febre amarela
> Icterícia, LRA e hemorragia na leptospirose grave.

3. Qual complicação da leptospirose tem maior letalidade?
a) Uveíte
*b) Síndrome de hemorragia pulmonar
c) Meningite asséptica
d) Colecistite alitiásica
e) Mialgia
> Hemorragia pulmonar exige UTI e ventilação protetora.'''))

T.append(dict(
t='Vacinação do adulto e do idoso', m=I, d='Calendário do PNI para adultos, idosos e gestantes, vacinas especiais (CRIE) e contraindicações.',
cobre=[(I, 'Vacinação do adulto')],
fig=('quadro', 'Calendário do adulto (PNI — conferir vigente)', [
  ('Adulto 20 a 59 anos', 'sky', ['Hepatite B: 3 doses (se não vacinado)', 'dT: reforço a cada 10 anos', 'Tríplice viral: 2 doses até 29 anos; 1 dose 30 a 59', 'Febre amarela: dose única (áreas indicadas)']),
  ('Idoso ≥ 60 anos', 'sun', ['Influenza anual', 'Covid-19 conforme calendário', 'Pneumocócica 23 (institucionalizados/risco)', 'dT, hepatite B']),
  ('Gestante', 'pink', ['dTpa a partir de 20 semanas, em cada gestação', 'Influenza e covid-19', 'Hepatite B', 'VSR conforme incorporação vigente'])], 'Ministério da Saúde. Calendário Nacional de Vacinação 2025/2026; SBIm 2025-2026; Manual dos CRIE 2023'),
corpo='''## Princípios
- **Verificar a caderneta em toda consulta**; dose aplicada é dose válida (não reiniciar esquemas interrompidos).
- **Vacinas vivas atenuadas** (tríplice viral, varicela, febre amarela, BCG, dengue atenuada): **contraindicadas na gestação e em imunossupressão grave**.
- **Intervalo entre vivas injetáveis** não simultâneas: 30 dias (tríplice viral e febre amarela não devem ser feitas no mesmo dia em < 2 anos).

{FIG}

## Vacinas do adulto (SUS — linhas gerais)
- **Hepatite B:** 3 doses (0, 1, 6 meses) para todos não vacinados.
- **dT (dupla adulto):** 3 doses se não vacinado; **reforço a cada 10 anos** (antecipar para 5 anos em ferimentos de alto risco).
- **Tríplice viral (sarampo, caxumba, rubéola):** **2 doses até 29 anos**; **1 dose de 30 a 59 anos** (profissionais de saúde: 2 doses independentemente da idade).
- **Febre amarela:** dose única (reforço em situações específicas conforme PNI).
- **Influenza:** anual para grupos prioritários (idosos, gestantes, puérperas, crianças, doentes crônicos, profissionais de saúde, entre outros).
- **Covid-19:** conforme calendário vigente (idosos e grupos especiais com doses periódicas).
- **HPV:** calendário de 9 a 14 anos (dose única); ampliações para resgate e para imunossuprimidos, pessoas vivendo com HIV e vítimas de violência sexual até 45 anos — conferir.
- **Pneumocócica:** VPP23 para idosos institucionalizados e grupos de risco; VPC13/VPC20 nos CRIE conforme condição.
- **Dengue:** conforme faixas etárias e vacinas incorporadas (conferir).

## Gestantes
- **dTpa a partir de 20 semanas em cada gestação** (protege o RN contra coqueluche).
- **Influenza** e **covid-19** em qualquer fase; **hepatite B**.
- **Vacina contra VSR** para gestantes: incorporada conforme nota técnica do MS — conferir idade gestacional vigente.
- **Evitar vivas** (se aplicada inadvertidamente, não é indicação de interrupção).

## CRIE (Centros de Referência para Imunobiológicos Especiais)
- Vacinas para **imunossuprimidos, asplênicos, transplantados, HIV, DRC, hepatopatas**: pneumocócicas conjugadas, meningocócicas, Hib, hepatite A, varicela (se não imunossuprimido grave), **herpes-zóster recombinante** (grupos específicos — conferir), imunoglobulinas.
- **Asplenia:** pneumococo, meningococo (ACWY e B), Hib, influenza.

## Rede privada (SBIm)
- **Herpes-zóster recombinante** ≥ 50 anos (2 doses), **VSR** ≥ 60 anos, pneumocócica conjugada, meningocócicas, hepatite A.

## ⚠️ Pegadinhas
- **Vacina viva na gestante:** contraindicada.
- **dTpa deve ser repetida a cada gestação.**
- **Esquema atrasado não se reinicia.**

## 🎯 Como cai na prova
Gestante de 24 semanas com dT completa há 4 anos. Conduta: **aplicar dTpa** (em toda gestação, a partir de 20 semanas).

## 📚 Referências
- Brasil. Ministério da Saúde. Calendário Nacional de Vacinação (versão vigente 2025/2026) e Instrução Normativa do Calendário.
- Brasil. Ministério da Saúde. Manual dos Centros de Referência para Imunobiológicos Especiais. 6ª ed., 2023.
- Sociedade Brasileira de Imunizações (SBIm). Calendários de vacinação 2025-2026.''',
flash=[('Reforço da dT', 'A cada 10 anos'), ('dTpa na gestação', 'A partir de 20 semanas, em cada gestação'), ('Tríplice viral até 29 anos', '2 doses'),
 ('Tríplice viral de 30 a 59 anos', '1 dose'), ('Esquema da hepatite B', '3 doses: 0, 1 e 6 meses'), ('Vacinas vivas', 'Tríplice viral, varicela, febre amarela, BCG'),
 ('Vacina viva na gestação', 'Contraindicada'), ('Esquema vacinal interrompido', 'Não reiniciar; completar'), ('Centros para imunobiológicos especiais', 'CRIE'), ('Vacinas para asplênicos', 'Pneumococo, meningococo, Hib, influenza'),
 ('Vacina contra zóster recomendada', 'Recombinante (≥ 50 anos; SUS para grupos específicos — conferir)')],
quest='''1. Gestante de 22 semanas, com dT completa há 3 anos. Qual vacina deve receber?
*a) dTpa nesta gestação
b) Nenhuma, pois a dT está em dia
c) Tríplice viral
d) Febre amarela
e) Varicela
> A dTpa é indicada em toda gestação para proteger o RN contra coqueluche.

2. Adulto de 35 anos com uma dose de hepatite B aplicada há 3 anos. Qual é a conduta?
a) Reiniciar o esquema com 3 doses
*b) Completar o esquema com as doses que faltam
c) Dosar anti-HBs antes de qualquer conduta obrigatoriamente
d) Não vacinar
e) Aplicar imunoglobulina
> Dose aplicada é dose válida.

3. Qual destas vacinas é contraindicada na gestação?
a) Influenza inativada
b) dTpa
c) Hepatite B
*d) Tríplice viral
e) Covid-19
> Vacina de vírus vivo atenuado.'''))

T.append(dict(
t='Lesões elementares da pele', m=D, d='Vocabulário dermatológico: lesões primárias e secundárias, como descrever uma lesão e exemplos clássicos.',
cobre=[(D, 'Lesões elementares')],
fig=('quadro', 'Lesões elementares', [
  ('Planas (alteração de cor)', 'sky', ['Mácula/mancha: < 1 cm / ≥ 1 cm', 'Vasculares: eritema (some à vitropressão)', 'Púrpura (não some): petéquia < 1 cm, equimose']),
  ('Sólidas elevadas', 'sun', ['Pápula < 1 cm; placa > 1 cm (plana)', 'Nódulo/tubérculo (profundo)', 'Urtica (efêmera, edema dérmico)']),
  ('Conteúdo líquido', 'pink', ['Vesícula < 1 cm; bolha > 1 cm', 'Pústula (pus)', 'Cisto']),
  ('Secundárias', 'lilac', ['Crosta, escama, erosão, úlcera', 'Liquenificação, atrofia, cicatriz', 'Fissura, escoriação'])], 'Sampaio & Rivitti. Dermatologia, 4ª ed.; Azulay. Dermatologia, 8ª ed.'),
corpo='''## Como descrever uma lesão
1. **Tipo** (lesão elementar).
2. **Cor, tamanho, forma, limites** (nítidos/imprecisos), superfície.
3. **Número e distribuição** (localizada, disseminada, generalizada; simétrica; áreas expostas, dobras, extensoras).
4. **Arranjo** (linear, anular, agrupada "em cacho", zosteriforme, reticulada).
5. **Sintomas** (prurido, dor) e **evolução**.

{FIG}

## Lesões planas
- **Mancha/mácula:** alteração de cor sem relevo — **hipocrômica** (pitiríase versicolor, hanseníase indeterminada), **acrômica** (vitiligo), **hipercrômica** (melasma), eritematosa.
- **Eritema:** vasodilatação — **desaparece à vitropressão** (digitopressão).
- **Púrpura:** sangue extravasado — **não desaparece**: **petéquias** (puntiformes), **equimoses** (maiores). **Púrpura palpável** = vasculite.
- **Telangiectasia:** vasos dilatados visíveis.

## Lesões sólidas
- **Pápula** (< 1 cm, elevada), **placa** (> 1 cm, elevada e plana — psoríase), **nódulo** (profundo, palpável; eritema nodoso), **tumor/nodosidade** (> 3 cm), **goma** (nódulo que amolece e ulcera — esporotricose, tuberculose, sífilis terciária).
- **Urtica (pápula urticada):** edema dérmico **fugaz** (< 24 h), pruriginoso.
- **Vegetação/verrucosidade:** crescimento papilomatoso (verruga).
- **Liquenificação:** espessamento com acentuação dos sulcos — coçadura crônica.

## Lesões com líquido
- **Vesícula** (< 1 cm; herpes, varicela), **bolha** (> 1 cm; pênfigo — flácida, intraepidérmica; penfigoide — tensa, subepidérmica), **pústula** (acne, foliculite, psoríase pustulosa), **abscesso**.
- **Sinal de Nikolsky** (descolamento à pressão): pênfigo vulgar, SSJ/NET, SSSS.

## Lesões secundárias e de perda
- **Escama** (descamação), **crosta** (exsudato ressecado — impetigo "melicérica"), **erosão** (perda epidérmica), **úlcera** (perda até derme/hipoderme), **fissura**, **escoriação** (coçadura), **atrofia**, **cicatriz**, **esclerose**.

## ⚠️ Pegadinhas
- **Eritema some à vitropressão; púrpura não.**
- **Placa ≠ mancha:** placa tem relevo.
- **Crosta melicérica** (cor de mel) = impetigo.

## 🎯 Como cai na prova
Lesões avermelhadas puntiformes em membros inferiores que **não desaparecem à vitropressão**: **petéquias** (púrpura) → avaliar plaquetas e vasculite.

## 📚 Referências
- Rivitti EA. Dermatologia de Sampaio e Rivitti. 4ª ed. Artes Médicas, 2018.
- Azulay RD. Dermatologia. 8ª ed. Guanabara Koogan, 2022.
- Bolognia JL, Schaffer JV, Cerroni L. Dermatology. 5ª ed. Elsevier, 2024.''',
flash=[('Mácula × mancha', 'Sem relevo; < 1 cm × ≥ 1 cm'), ('Eritema à vitropressão', 'Desaparece'), ('Púrpura à vitropressão', 'Não desaparece'),
 ('Petéquia', 'Púrpura puntiforme'), ('Pápula × placa', 'Elevada < 1 cm × > 1 cm plana'), ('Urtica', 'Edema dérmico fugaz, pruriginoso'),
 ('Vesícula × bolha', '< 1 cm × > 1 cm'), ('Bolha flácida intraepidérmica', 'Pênfigo'), ('Bolha tensa subepidérmica', 'Penfigoide bolhoso'), ('Crosta melicérica', 'Impetigo'),
 ('Liquenificação', 'Espessamento por coçadura crônica'), ('Goma', 'Nódulo que amolece e ulcera'), ('Sinal de Nikolsky positivo', 'Pênfigo vulgar, SSJ/NET, SSSS')],
quest='''1. Lesões puntiformes vermelhas nos membros inferiores que não desaparecem à digitopressão. Como se denominam?
a) Eritema
*b) Petéquias (púrpura)
c) Telangiectasias
d) Máculas hipocrômicas
e) Urticas
> A púrpura é sangue extravasado, por isso não some à pressão.

2. Lesão elevada, plana, de 4 cm, com escamas prateadas no cotovelo. Qual é a lesão elementar?
a) Pápula
*b) Placa
c) Nódulo
d) Vesícula
e) Mácula
> Placa: elevação com diâmetro > 1 cm.

3. Bolhas flácidas com sinal de Nikolsky positivo e erosões orais em adulto sugerem:
a) Penfigoide bolhoso
*b) Pênfigo vulgar
c) Dermatite herpetiforme
d) Impetigo bolhoso
e) Urticária
> Pênfigo: bolha intraepidérmica, flácida, com acometimento mucoso.'''))

T.append(dict(
t='Câncer de pele', m=D, d='Carcinoma basocelular, espinocelular e melanoma: fatores de risco, ABCDE, dermatoscopia, tratamento e prevenção.',
cobre=[(D, 'Câncer de pele')],
fig=('quadro', 'Cânceres de pele', [
  ('Carcinoma basocelular', 'sun', ['O mais comum; face', 'Pápula perolada, telangiectasias, úlcera central', 'Crescimento lento; raramente metastatiza', 'Cirurgia (Mohs em áreas nobres)']),
  ('Carcinoma espinocelular', 'pink', ['Áreas fotoexpostas, lábio inferior', 'Precursor: ceratose actínica', 'Cicatrizes/úlceras crônicas (Marjolin)', 'Pode metastatizar']),
  ('Melanoma', 'red', ['O mais letal', 'ABCDE; "patinho feio"', 'Espessura de Breslow = prognóstico', 'Excisão com margem; linfonodo sentinela'])], 'INCA; SBD; NCCN Melanoma/NMSC 2025'),
corpo='''## Epidemiologia
- **Câncer de pele não melanoma** é o **mais frequente no Brasil** (cerca de 30% dos tumores malignos).
- **Fatores de risco:** **radiação UV** (cumulativa para CEC; intermitente com queimaduras na infância para CBC e melanoma), **fototipos claros**, múltiplos nevos, nevos atípicos, história familiar, imunossupressão (transplantados — CEC), xeroderma pigmentoso, arsênio, bronzeamento artificial (proibido no Brasil — ANVISA 2009).

{FIG}

## Carcinoma basocelular (CBC)
- **Mais comum**; **face** (nariz, região periorbitária).
- **Nodular:** pápula **perolada** com **telangiectasias**, pode ulcerar ("úlcera roedora"); também superficial, esclerodermiforme (pior), pigmentado.
- **Raramente metastatiza**, mas é localmente destrutivo.
- **Tratamento:** **excisão cirúrgica**; **cirurgia de Mohs** em face/recidivas/subtipos agressivos; superficiais: imiquimode, 5-FU, terapia fotodinâmica, crioterapia; vismodegibe em avançados.

## Carcinoma espinocelular (CEC)
- **Áreas fotoexpostas**, **lábio inferior**, dorso das mãos; idosos.
- **Precursores:** **ceratose actínica** (lesão áspera em área fotoexposta — tratar com crioterapia, 5-FU, imiquimode), doença de Bowen (in situ), leucoplasia.
- **Úlcera de Marjolin:** CEC em cicatriz de queimadura, úlcera crônica ou fístula de osteomielite.
- **Pode metastatizar** (linfonodos); maior risco em lábio, orelha, imunossuprimidos.
- **Tratamento:** excisão com margem; Mohs; radioterapia; imunoterapia (cemiplimabe) em avançados.

## Melanoma
- **Menos comum, mais letal.**
- **ABCDE:** **A**ssimetria, **B**ordas irregulares, **C**ores múltiplas, **D**iâmetro > 6 mm, **E**volução (mudança). **Sinal do "patinho feio"** (lesão diferente das demais).
- **Tipos:** **extensivo superficial** (o mais comum), **nodular** (mais agressivo, cresce verticalmente), **lentigo maligno** (idosos, face), **acral lentiginoso** (palmas, plantas, unhas — **o mais comum em negros e asiáticos**; estria ungueal com sinal de Hutchinson).
- **Diagnóstico:** **dermatoscopia** + **biópsia excisional** com margem estreita (não fazer shaving/punch parcial em lesões suspeitas sempre que possível).
- **Prognóstico:** **espessura de Breslow** (o principal), ulceração, índice mitótico, linfonodo sentinela.
- **Tratamento:** ampliação de margem (1 a 2 cm conforme Breslow); **biópsia de linfonodo sentinela** (Breslow > 0,8 mm ou ulcerado); imunoterapia (anti-PD-1) e terapia-alvo (BRAF/MEK) adjuvante e na doença avançada.

## Prevenção
- **Fotoproteção:** evitar sol das 10 h às 16 h, roupas, chapéu, **protetor FPS ≥ 30** reaplicado; autoexame e exame da pele em grupos de risco.

## ⚠️ Pegadinhas
- **Breslow** (espessura em mm) é o principal fator prognóstico; Clark caiu em desuso.
- **Lesão suspeita de melanoma:** biópsia excisional.
- **Melanoma acral:** não depende de exposição solar.

## 🎯 Como cai na prova
Pápula perolada com telangiectasias e úlcera central na asa nasal de idoso. Diagnóstico: **carcinoma basocelular** → excisão (Mohs em área nobre).

## 📚 Referências
- Instituto Nacional de Câncer (INCA). Estimativa 2026: incidência de câncer no Brasil (conferir).
- NCCN Clinical Practice Guidelines: Melanoma: Cutaneous; Basal Cell Skin Cancer; Squamous Cell Skin Cancer (versões vigentes).
- Sociedade Brasileira de Dermatologia. Consenso de melanoma cutâneo e de câncer de pele não melanoma (conferir versões).''',
flash=[('Câncer mais frequente no Brasil', 'Pele não melanoma'), ('Câncer de pele mais comum', 'Carcinoma basocelular'), ('CBC: aspecto', 'Pápula perolada com telangiectasias'),
 ('CEC: precursor', 'Ceratose actínica'), ('Úlcera de Marjolin', 'CEC em cicatriz/úlcera crônica'), ('Câncer de pele mais letal', 'Melanoma'),
 ('ABCDE', 'Assimetria, Bordas, Cores, Diâmetro > 6 mm, Evolução'), ('Melanoma mais comum', 'Extensivo superficial'), ('Melanoma mais comum em negros', 'Acral lentiginoso'), ('Principal fator prognóstico do melanoma', 'Espessura de Breslow'),
 ('Biópsia de lesão suspeita de melanoma', 'Excisional'), ('Linfonodo sentinela no melanoma', 'Breslow > 0,8 mm ou ulceração'), ('Cirurgia de Mohs', 'CBC/CEC em face, recidivas, subtipos agressivos')],
quest='''1. Idoso com pápula perolada de bordas elevadas, telangiectasias e ulceração central na asa do nariz, de crescimento lento. Qual é o diagnóstico mais provável?
*a) Carcinoma basocelular
b) Melanoma nodular
c) Ceratose seborreica
d) Carcinoma espinocelular obrigatoriamente
e) Nevo intradérmico
> Aspecto perolado com telangiectasias é típico do CBC.

2. Lesão pigmentada assimétrica, com bordas irregulares, várias cores, 9 mm e crescimento recente. Qual é a conduta?
a) Observação por 6 meses
b) Crioterapia
*c) Biópsia excisional
d) Laser
e) Shaving superficial
> Suspeita de melanoma: biópsia excisional.

3. Qual é o principal fator prognóstico do melanoma localizado?
a) Diâmetro da lesão
b) Nível de Clark
*c) Espessura de Breslow
d) Cor da lesão
e) Localização anatômica
> Breslow é o principal preditor.'''))

T.append(dict(
t='Dermatites: atópica, de contato e seborreica', m=D, d='Dermatite atópica, de contato irritativa e alérgica e seborreica: quadro, diagnóstico e tratamento.',
cobre=[(D, 'Dermatites')],
fig=('quadro', 'Dermatites (eczemas)', [
  ('Atópica', 'sky', ['Prurido intenso, pele seca', 'Lactente: face e extensoras; criança/adulto: flexuras', 'Associação com asma e rinite', 'Hidratação + corticoide tópico']),
  ('De contato', 'sun', ['Irritativa: sabões, umidade (mãos)', 'Alérgica: tipo IV — níquel, cosméticos, borracha', 'Teste de contato (patch test)', 'Afastar o agente']),
  ('Seborreica', 'mint', ['Couro cabeludo, sobrancelhas, sulco nasogeniano', 'Escamas gordurosas; Malassezia', 'Lactente: crosta láctea', 'Cetoconazol tópico']) ], 'AAD 2023 (DA); SBD/ASBAI Consenso DA 2019/2024; EuroGuiDerm'),
corpo='''## Dermatite atópica (DA)
- **Doença inflamatória crônica** com **disfunção de barreira** (filagrina) e resposta tipo 2; início na infância.
- **Quadro:** **prurido** (essencial), **xerose**, eczema recidivante; **lactente:** face (bochechas) e extensoras; **criança/adulto:** **flexuras** (cotovelos, joelhos, pescoço); liquenificação.
- **Marcha atópica:** DA → alergia alimentar → asma → rinite.
- **Complicações:** infecção por **S. aureus**, **eczema herpético** (Kaposi-Juliusberg — urgência: aciclovir).
- **Tratamento:**
  - **hidratação diária** (emolientes) e banhos curtos mornos — base;
  - **corticoide tópico** nas crises (potência conforme local; baixa potência em face/dobras);
  - **inibidores de calcineurina tópicos** (tacrolimo, pimecrolimo) em face/pálpebras e manutenção proativa;
  - anti-histamínico sedante para sono (pouco efeito no prurido);
  - moderada a grave: **fototerapia**, **ciclosporina**, metotrexato, **dupilumabe** (anti-IL-4Rα), tralocinumabe, inibidores de JAK (upadacitinibe, abrocitinibe).

{FIG}

## Dermatite de contato
- **Irritativa (a mais comum):** dano direto (água, sabões, detergentes, fraldas); não imunológica; ardor; mãos de profissionais.
- **Alérgica:** **hipersensibilidade tipo IV** (tardia, 48 a 72 h) — **níquel** (bijuterias, fivela), cromato (cimento), borracha, perfumes, conservantes, tinturas (parafenilenodiamina), neomicina, plantas.
  - Lesões no local de contato, podem se espalhar; prurido.
  - **Teste de contato (patch test)** identifica o alérgeno.
- **Tratamento:** **afastar o agente**, corticoide tópico; sistêmico se extensa; proteção (luvas).

## Dermatite seborreica
- **Áreas ricas em glândulas sebáceas:** couro cabeludo (caspa), sobrancelhas, glabela, **sulcos nasogenianos**, retroauricular, tórax.
- **Eritema com escamas amareladas gordurosas**; **Malassezia**.
- **Lactente:** **crosta láctea** (couro cabeludo), autolimitada.
- **Grave/extensa ou de início súbito em adulto:** pensar em **HIV** e **Parkinson**.
- **Tratamento:** **antifúngico tópico (cetoconazol** xampu/creme), corticoide de baixa potência por curto período, inibidores de calcineurina.

## Outras
- **Disidrose:** vesículas palmoplantares pruriginosas.
- **Eczema numular:** placas em moeda.
- **Dermatite de estase:** membros inferiores com insuficiência venosa.

## ⚠️ Pegadinhas
- **Prurido é obrigatório na DA.**
- **Corticoide potente em face** causa atrofia, telangiectasias e dermatite perioral.
- **Febre + vesículas umbilicadas sobre DA** = eczema herpético → aciclovir.

## 🎯 Como cai na prova
Mulher com placas eritematosas pruriginosas no lóbulo das orelhas e no umbigo. Hipótese: **dermatite de contato alérgica ao níquel** → afastar o agente, corticoide tópico; **patch test**.

## 📚 Referências
- Sidbury R et al. Guidelines of care for the management of atopic dermatitis in adults with topical therapies (2023) and phototherapy and systemic therapies (2023). J Am Acad Dermatol.
- Aoki V et al. Consenso sobre o diagnóstico e tratamento da dermatite atópica (SBD/ASBAI). An Bras Dermatol, 2019.
- Rivitti EA. Dermatologia de Sampaio e Rivitti. 4ª ed., 2018.''',
flash=[('Sintoma obrigatório na dermatite atópica', 'Prurido'), ('DA no lactente: locais', 'Face e superfícies extensoras'), ('DA no adulto: locais', 'Flexuras'),
 ('Base do tratamento da DA', 'Hidratação diária (emolientes)'), ('Crise de DA', 'Corticoide tópico'), ('DA em face/pálpebras', 'Inibidor de calcineurina tópico (tacrolimo, pimecrolimo)'),
 ('Biológico para DA grave', 'Dupilumabe (anti-IL-4Rα)'), ('Eczema herpético', 'Urgência: aciclovir'), ('Dermatite de contato mais comum', 'Irritativa'), ('Mecanismo da dermatite de contato alérgica', 'Hipersensibilidade tipo IV'),
 ('Alérgeno clássico de bijuterias', 'Níquel'), ('Exame para dermatite de contato alérgica', 'Teste de contato (patch test)'), ('Fungo da dermatite seborreica', 'Malassezia'), ('Seborreica grave em adulto', 'Pensar em HIV e Parkinson')],
quest='''1. Criança de 6 anos com prurido intenso, pele seca e placas liquenificadas em fossas antecubitais e poplíteas; asma. Qual é o tratamento de base?
*a) Hidratação diária com emolientes e corticoide tópico nas crises
b) Antibiótico oral contínuo
c) Corticoide oral prolongado
d) Antifúngico sistêmico
e) Banhos quentes e longos
> Dermatite atópica: cuidado com a barreira cutânea e anti-inflamatório tópico.

2. Criança com dermatite atópica desenvolve febre e vesículas umbilicadas agrupadas sobre as lesões de eczema. Qual é a conduta?
a) Corticoide tópico potente
*b) Aciclovir (eczema herpético)
c) Antifúngico tópico
d) Observação
e) Dupilumabe imediato
> Eczema herpético é urgência dermatológica.

3. Adulto com eritema e escamas gordurosas em sulcos nasogenianos, sobrancelhas e couro cabeludo. Qual é o tratamento de primeira linha?
a) Corticoide oral
*b) Cetoconazol tópico
c) Isotretinoína
d) Antibiótico sistêmico
e) Metotrexato
> Dermatite seborreica relacionada à Malassezia.'''))

T.append(dict(
t='Infecções de pele: piodermites e micoses superficiais', m=D, d='Impetigo, erisipela, celulite, foliculite, abscesso; tinhas, candidíase, pitiríase versicolor e esporotricose.',
cobre=[(D, 'Infecções de pele (piodermites, micoses)')],
fig=('quadro', 'Infecções de pele', [
  ('Piodermites', 'pink', ['Impetigo: crostas melicéricas (S. aureus/estrepto) → mupirocina', 'Erisipela: borda nítida, elevada (estrepto) → penicilina/amoxicilina', 'Celulite: bordas imprecisas, mais profunda → cefalexina', 'Abscesso: drenagem']),
  ('Micoses superficiais', 'sky', ['Tinhas (dermatófitos): bordas ativas, centro claro', 'Pitiríase versicolor: manchas hipo/hiper, descamação furfurácea', 'Candidíase: dobras, lesões satélites']),
  ('Subcutânea', 'lilac', ['Esporotricose: nódulos em trajeto linfático', 'Arranhão de gato (epidemia no Brasil)', 'Itraconazol'])], 'IDSA 2014 (pele e partes moles); SBD; MS — esporotricose humana 2023/2025'),
corpo='''## Piodermites (bacterianas)
- **Impetigo:** crianças; **crostas melicéricas** (cor de mel) em face; bolhoso (S. aureus).
  - Localizado: **mupirocina** ou ácido fusídico tópico; extenso: **cefalexina** oral.
  - Complicação: **glomerulonefrite pós-estreptocócica** (não previne com antibiótico).
- **Erisipela:** derme superficial/linfáticos; **Streptococcus pyogenes**; placa eritematosa, quente, **bordas nítidas e elevadas**, febre; membros inferiores (porta de entrada: **intertrigo/tinha interdigital**, úlcera).
  - **Penicilina/amoxicilina** (cefalexina); penicilina benzatina profilática em recorrências; tratar a porta de entrada.
- **Celulite:** derme profunda e subcutâneo; **bordas mal definidas**; estreptococo e S. aureus → **cefalexina**/oxacilina; cobrir MRSA se purulenta/risco.
- **Abscesso/furúnculo:** **drenagem** é o tratamento principal; antibiótico se extenso, febre, imunossupressão.
- **Fasceíte necrosante:** dor desproporcional, rápida progressão, crepitação, bolhas hemorrágicas, toxemia → **cirurgia (desbridamento) urgente** + antibiótico amplo (incluindo clindamicina).

{FIG}

## Micoses superficiais
- **Dermatofitoses (tinhas):** Trichophyton, Microsporum, Epidermophyton.
  - **Tinea corporis:** placa anular com **borda ativa descamativa** e centro claro;
  - **tinea pedis** (frieira), **cruris** (virilha), **unguium** (onicomicose), **capitis** (crianças — **tratamento oral**: griseofulvina ou terbinafina);
  - **exame micológico direto** (KOH) e cultura;
  - tópico (azólicos, terbinafina) para localizadas; **oral** (terbinafina, itraconazol) para couro cabeludo, unhas e extensas.
  - **Corticoide tópico piora** (tinea incógnita).
- **Pitiríase versicolor:** Malassezia; **manchas hipocrômicas/hipercrômicas** com **descamação furfurácea** (sinal de Zileri), tronco; cetoconazol/sulfeto de selênio xampu; fluconazol/itraconazol oral se extensa; recidiva comum.
- **Candidíase:** **dobras** (intertrigo) com eritema úmido e **lesões satélites**; oral (sapinho), vulvovaginal, paroníquia; DM, obesidade, antibióticos, imunossupressão; nistatina/azólicos.

## Esporotricose
- **Sporothrix brasiliensis** — **epidemia zoonótica** (transmissão por **arranhão/mordida de gatos**), Rio de Janeiro e outros estados.
- **Forma linfocutânea:** lesão ulcerada no ponto de inoculação com **nódulos em trajeto linfático** (esporotricoide).
- **Diagnóstico:** cultura; **tratamento: itraconazol** por meses; anfotericina em disseminadas; **notificação compulsória nacional (Portaria GM/MS 6.734/2025)**.

## ⚠️ Pegadinhas
- **Erisipela: bordas nítidas; celulite: imprecisas.**
- **Tinea capitis exige tratamento oral.**
- **Corticoide em lesão fúngica** mascara e piora.

## 🎯 Como cai na prova
Placa eritematosa, quente, com bordas bem delimitadas e elevadas na perna, febre, e frieira interdigital. Diagnóstico: **erisipela** → **penicilina/amoxicilina** e tratar a tinha interdigital.

## 📚 Referências
- Stevens DL et al. Practice Guidelines for the Diagnosis and Management of Skin and Soft Tissue Infections: 2014 Update by IDSA. Clin Infect Dis, 2014.
- Brasil. Ministério da Saúde. Guia/nota técnica de vigilância da esporotricose humana; Portaria GM/MS nº 6.734/2025.
- Rivitti EA. Dermatologia de Sampaio e Rivitti. 4ª ed., 2018.''',
flash=[('Crostas melicéricas', 'Impetigo'), ('Impetigo localizado: tratamento', 'Mupirocina tópica'), ('Agente da erisipela', 'Streptococcus pyogenes'),
 ('Erisipela × celulite', 'Bordas nítidas e elevadas × imprecisas'), ('Porta de entrada clássica da erisipela', 'Tinha interdigital (frieira)'), ('Abscesso: tratamento principal', 'Drenagem'),
 ('Fasceíte necrosante: pista', 'Dor desproporcional ao exame, progressão rápida'), ('Tinea corporis', 'Placa anular com borda ativa e centro claro'), ('Tinea capitis', 'Tratamento oral (griseofulvina ou terbinafina)'), ('Pitiríase versicolor: agente', 'Malassezia'),
 ('Sinal de Zileri', 'Descamação furfurácea ao estirar a pele (pitiríase versicolor)'), ('Esporotricose: transmissão atual', 'Arranhão/mordida de gatos (S. brasiliensis)'), ('Tratamento da esporotricose', 'Itraconazol'), ('Candidíase intertriginosa', 'Lesões satélites')],
quest='''1. Paciente com placa eritematosa, quente e dolorosa na perna, bordas nítidas e elevadas, febre e frieira entre os dedos. Qual é o tratamento?
*a) Penicilina ou amoxicilina e tratamento da tinha interdigital
b) Antifúngico oral isolado
c) Corticoide tópico
d) Aciclovir
e) Drenagem cirúrgica imediata
> Erisipela estreptocócica com porta de entrada fúngica.

2. Criança com placa de alopecia com descamação no couro cabeludo; exame micológico com dermatófito. Qual é o tratamento?
a) Cetoconazol creme isolado
*b) Antifúngico oral (griseofulvina ou terbinafina)
c) Corticoide tópico
d) Mupirocina
e) Observação
> Tinea capitis exige tratamento sistêmico.

3. Mulher arranhada pelo gato há 3 semanas tem úlcera no dedo e nódulos seguindo o trajeto linfático do antebraço. Qual é o diagnóstico e o tratamento?
a) Erisipela; penicilina
*b) Esporotricose; itraconazol
c) Leishmaniose; antimonial
d) Doença da arranhadura do gato; nenhum tratamento
e) Celulite; cefalexina
> Forma linfocutânea da esporotricose.'''))

T.append(dict(
t='Psoríase', m=D, d='Formas clínicas, fenômeno de Koebner, comorbidades, avaliação de gravidade (PASI/BSA) e tratamento escalonado.',
cobre=[(D, 'Psoríase')],
fig=('fluxo', 'Tratamento da psoríase', [
  ('Placas eritematosas com escamas prateadas em cotovelos, joelhos, couro cabeludo, região sacral', 'sky'),
  ('Gravidade: BSA, PASI, DLQI (leve < 10%; moderada a grave ≥ 10 ou áreas especiais)', 'sun'),
  [('Leve: tópicos\n(corticoide + calcipotriol,\nemolientes)', 'mint'), ('Moderada a grave: fototerapia\n(UVB-nb), metotrexato,\nacitretina, ciclosporina', 'lilac')],
  ('Refratária: biológicos (anti-TNF, anti-IL-17, anti-IL-23, anti-IL-12/23)', 'pink')], 'SBD Consenso de Psoríase 2020; AAD-NPF 2019-2021; PCDT Psoríase (MS)'),
corpo='''## Conceito
- **Doença inflamatória crônica imunomediada** (eixo IL-23/IL-17), multissistêmica; ~1 a 3% da população.
- **Gatilhos:** estresse, infecções (estreptococo — forma gutata), trauma (**fenômeno de Koebner**), drogas (**lítio, betabloqueadores, antimaláricos**, **suspensão de corticoide sistêmico** — pode desencadear pustulosa), álcool, tabagismo.

{FIG}

## Formas clínicas
- **Em placas (vulgar):** ~80 a 90%; placas eritematosas bem delimitadas com **escamas prateadas** em **superfícies extensoras** (cotovelos, joelhos), couro cabeludo, região lombossacra.
  - **Sinal da vela** (raspagem → escamas) e **sinal de Auspitz** (orvalho sangrante).
- **Gutata:** pequenas pápulas em "gotas" no tronco, **após faringite estreptocócica** (crianças/jovens).
- **Invertida:** dobras.
- **Ungueal:** **pitting (depressões puntiformes)**, onicólise, **mancha de óleo**; associada à artrite psoriásica.
- **Pustulosa generalizada (von Zumbusch):** pústulas estéreis, febre — grave; gatilho comum: suspensão de corticoide.
- **Eritrodérmica:** > 90% da superfície — emergência (hipotermia, desidratação).

## Comorbidades
- **Artrite psoriásica** (até 30%), **síndrome metabólica**, obesidade, DM, **doença cardiovascular**, MASLD, DII, **depressão**; rastrear.

## Tratamento
- **Leve:** **corticoide tópico** + **análogo da vitamina D (calcipotriol)**, emolientes, ceratolíticos (ácido salicílico), coaltar; face/dobras: inibidores de calcineurina.
- **Moderada a grave** (BSA > 10%, PASI > 10, DLQI > 10, ou áreas especiais — face, mãos, pés, genitais, unhas):
  - **fototerapia UVB de banda estreita** ou PUVA;
  - sistêmicos: **metotrexato** (hepatotoxicidade, teratogênico), **acitretina** (**teratogênica — evitar gravidez por 3 anos** após), **ciclosporina** (nefrotoxicidade, HAS — uso curto), **apremilaste**, deucravacitinibe;
  - **biológicos:** anti-TNF (adalimumabe), **anti-IL-17** (secuquinumabe, ixequizumabe), **anti-IL-23** (guselcumabe, risanquizumabe), anti-IL-12/23 (ustequinumabe). Rastrear tuberculose latente antes.
- **Evitar corticoide sistêmico** (rebote/pustulosa).

## ⚠️ Pegadinhas
- **Corticoide sistêmico em psoríase** pode precipitar forma pustulosa na retirada.
- **Lítio e betabloqueador** pioram psoríase.
- **Acitretina em mulher em idade fértil:** contracepção por 3 anos após.

## 🎯 Como cai na prova
Jovem com pequenas pápulas eritematodescamativas em gotas no tronco 2 semanas após amigdalite. Diagnóstico: **psoríase gutata** (pós-estreptocócica).

## 📚 Referências
- Sociedade Brasileira de Dermatologia. Consenso Brasileiro de Psoríase, 3ª ed., 2020.
- Menter A et al. Joint AAD-NPF guidelines of care for the management and treatment of psoriasis (2019-2021). J Am Acad Dermatol.
- Brasil. Ministério da Saúde. PCDT Psoríase (versão vigente).''',
flash=[('Lesão típica da psoríase', 'Placa eritematosa com escamas prateadas em extensoras'), ('Fenômeno de Koebner', 'Lesões no local de trauma'), ('Sinal de Auspitz', 'Orvalho sangrante após raspagem'),
 ('Psoríase gutata: gatilho', 'Faringite estreptocócica'), ('Achado ungueal', 'Pitting, onicólise, mancha de óleo'), ('Drogas que pioram psoríase', 'Lítio, betabloqueadores, antimaláricos'),
 ('Suspensão de corticoide sistêmico', 'Pode desencadear psoríase pustulosa'), ('Tópico clássico combinado', 'Corticoide + calcipotriol'), ('Fototerapia de escolha', 'UVB de banda estreita'), ('Acitretina', 'Teratogênica: evitar gestação por 3 anos após'),
 ('Eixo imunológico da psoríase', 'IL-23/IL-17'), ('Comorbidades a rastrear', 'Artrite psoriásica, síndrome metabólica, doença cardiovascular, depressão')],
quest='''1. Paciente com placas eritematosas com escamas prateadas em cotovelos e joelhos, 5% da superfície corporal, sem artrite. Qual é o tratamento inicial?
*a) Corticoide tópico associado a calcipotriol e emolientes
b) Prednisona oral
c) Adalimumabe
d) Antifúngico tópico
e) Antibiótico oral
> Psoríase leve: tratamento tópico.

2. Paciente com psoríase em placas recebeu prednisona oral e, após a suspensão, desenvolveu febre e pústulas disseminadas. Qual é o diagnóstico?
a) Impetigo
*b) Psoríase pustulosa generalizada
c) Farmacodermia por penicilina
d) Varicela
e) Dermatite herpetiforme
> A retirada do corticoide sistêmico é gatilho clássico.

3. Mulher de 25 anos com psoríase grave quer engravidar em 1 ano. Qual droga deve ser evitada?
a) Corticoide tópico
b) Fototerapia UVB
*c) Acitretina
d) Emolientes
e) Calcipotriol em área pequena
> Acitretina exige contracepção por 3 anos após o uso.'''))

T.append(dict(
t='Farmacodermias graves: SSJ, NET e DRESS', m=D, d='Reconhecimento, drogas culpadas, SCORTEN, suspensão imediata e suporte; DRESS e anafilaxia cutânea.',
cobre=[(D, 'Farmacodermias graves (SSJ/NET)')],
fig=('quadro', 'Farmacodermias graves', [
  ('SSJ', 'pink', ['Destacamento < 10% da superfície', 'Máculas purpúricas, lesões em alvo atípicas', 'Mucosas (≥ 2): oral, ocular, genital']),
  ('NET', 'red', ['Destacamento > 30% (10 a 30% = sobreposição)', 'Nikolsky +, aspecto de grande queimado', 'Mortalidade alta (SCORTEN)']),
  ('DRESS', 'sun', ['2 a 8 semanas após a droga', 'Febre, exantema, edema facial, eosinofilia', 'Hepatite, nefrite; linfonodos', 'Anticonvulsivantes, alopurinol, sulfas']),
  ('Conduta comum', 'mint', ['SUSPENDER a droga suspeita', 'Unidade de queimados/UTI', 'Oftalmologia precoce (SSJ/NET)', 'Notificar farmacovigilância'])], 'BAD 2016 (SSJ/NET); RegiSCAR; SBD'),
corpo='''## Síndrome de Stevens-Johnson (SSJ) e necrólise epidérmica tóxica (NET)
- **Espectro da mesma doença:** necrose de queratinócitos mediada por linfócitos T citotóxicos.
- **Classificação pela área de destacamento:** **SSJ < 10%**, sobreposição 10 a 30%, **NET > 30%**.
- **Início 4 a 28 dias** após a droga; pródromo gripal (febre, odinofagia), depois **máculas purpúricas**, lesões em alvo atípicas, **bolhas e erosões** com **Nikolsky positivo**, **acometimento de mucosas** (oral, ocular, genital).
- **Drogas mais associadas:** **alopurinol**, **anticonvulsivantes aromáticos** (**carbamazepina**, fenitoína, lamotrigina, fenobarbital), **sulfonamidas** (sulfametoxazol-trimetoprima), **nevirapina**, **AINE oxicam**, dipirona (relatos); **HLA-B*15:02** (carbamazepina em asiáticos) e **HLA-B*58:01** (alopurinol).
- **Infecção por Mycoplasma** pode causar quadro semelhante (sobretudo em crianças — MIRM).

{FIG}

## Conduta
- **Suspender imediatamente a droga suspeita** (e as não essenciais) — o fator que mais reduz mortalidade.
- **Internar em UTI/unidade de queimados:** cuidados de pele (não desbridar agressivamente), curativos não aderentes, controle de temperatura, **hidratação** (menor que no queimado), nutrição, analgesia, prevenção de infecção (sem antibiótico profilático), profilaxia de TEV.
- **Avaliação oftalmológica precoce** (sequelas: simbléfaro, cegueira), cuidados orais e genitais.
- **Terapias imunomoduladoras** controversas: **ciclosporina** (evidência favorável em estudos observacionais), corticoide, imunoglobulina IV, **etanercepte** — individualizar.
- **SCORTEN:** prognóstico (idade > 40, câncer, FC > 120, destacamento > 10%, ureia alta, glicose > 252, bicarbonato < 20).
- **Nunca reexpor** à droga; registrar alergia; notificar à **farmacovigilância (VigiMed/ANVISA)**.

## DRESS (reação a drogas com eosinofilia e sintomas sistêmicos)
- **Latência longa:** **2 a 8 semanas** após iniciar a droga.
- **Febre**, exantema morbiliforme extenso, **edema facial**, linfadenopatia, **eosinofilia**, linfócitos atípicos, **hepatite** (principal causa de morte), nefrite, pneumonite, miocardite.
- **Drogas:** anticonvulsivantes, **alopurinol**, sulfas, vancomicina, minociclina, dapsona.
- **Escore RegiSCAR.**
- **Tratamento:** suspender a droga; **corticoide sistêmico** nos casos com acometimento orgânico significativo (redução lenta — reativação de herpesvírus HHV-6); seguimento (tireoidite e autoimunes tardias).

## Outras farmacodermias
- **Exantema morbiliforme (maculopapular):** a mais comum, benigna (amoxicilina na mononucleose).
- **Eritema pigmentar fixo:** mesma localização a cada exposição (dipirona, AINE, sulfas).
- **Urticária/angioedema/anafilaxia** (ver resumo próprio).
- **Pustulose exantemática generalizada aguda (PEGA):** pústulas em horas a dias (betalactâmicos).

## ⚠️ Pegadinhas
- **Sinais de alerta em qualquer exantema por droga:** dor na pele, bolhas, Nikolsky, mucosas, febre alta, edema facial.
- **SSJ/NET: suspender a droga é o principal.**
- **DRESS tem latência longa** — droga iniciada há 1 mês ainda pode ser a culpada.

## 🎯 Como cai na prova
Paciente que iniciou carbamazepina há 2 semanas com febre, lesões purpúricas dolorosas, bolhas com Nikolsky positivo em 40% da superfície e erosões orais e oculares. Diagnóstico: **NET** → suspender a carbamazepina, UTI/queimados, oftalmologia.

## 📚 Referências
- Creamer D et al. UK guidelines for the management of Stevens-Johnson syndrome/toxic epidermal necrolysis in adults 2016. Br J Dermatol, 2016.
- Kardaun SH et al. The RegiSCAR scoring system for DRESS. Br J Dermatol, 2013.
- Bastuji-Garin S et al. SCORTEN: a severity-of-illness score for toxic epidermal necrolysis. J Invest Dermatol, 2000.''',
flash=[('SSJ × NET', 'Destacamento < 10% × > 30%'), ('Latência da SSJ/NET', '4 a 28 dias após a droga'), ('Drogas clássicas de SSJ/NET', 'Alopurinol, carbamazepina, fenitoína, lamotrigina, sulfas, nevirapina'),
 ('Medida mais importante na SSJ/NET', 'Suspender a droga imediatamente'), ('Avaliação obrigatória na SSJ/NET', 'Oftalmológica precoce'), ('Escore prognóstico da NET', 'SCORTEN'),
 ('Latência do DRESS', '2 a 8 semanas'), ('Achados do DRESS', 'Febre, exantema, edema facial, eosinofilia, hepatite'), ('Principal causa de morte no DRESS', 'Hepatite'), ('Tratamento do DRESS com acometimento orgânico', 'Corticoide sistêmico com redução lenta'),
 ('Farmacodermia mais comum', 'Exantema morbiliforme'), ('Eritema pigmentar fixo', 'Lesão na mesma localização a cada exposição'), ('HLA e carbamazepina', 'HLA-B*15:02 (asiáticos)')],
quest='''1. Paciente iniciou alopurinol há 3 semanas e apresenta febre, lesões purpúricas dolorosas, bolhas com Nikolsky positivo em 35% da superfície e erosões orais. Qual é a conduta mais importante?
*a) Suspender imediatamente o alopurinol e internar em UTI ou unidade de queimados
b) Manter o alopurinol e iniciar anti-histamínico
c) Trocar por febuxostate e alta
d) Antibiótico profilático e alta
e) Corticoide tópico
> NET: suspender a droga e suporte intensivo.

2. Homem em uso de fenitoína há 5 semanas com febre, exantema extenso, edema facial, linfadenopatia, eosinofilia e transaminases elevadas. Qual é o diagnóstico?
a) SSJ
*b) DRESS
c) Urticária aguda
d) Eritema pigmentar fixo
e) Mononucleose
> Latência longa, eosinofilia e acometimento sistêmico.

3. Na SSJ/NET, qual especialidade deve avaliar precocemente para evitar sequelas graves?
a) Cardiologia
*b) Oftalmologia
c) Ortopedia
d) Neurologia
e) Endocrinologia
> O acometimento ocular pode levar à cegueira.'''))
