-- Resumos do Ciclo Clínico — Med por Gen Z
-- Cole no Supabase → SQL Editor → Run. Pode rodar de novo: apaga e recria os materiais com os mesmos títulos.
begin;
delete from public.materials where kind = 'resumo' and title = 'Hipertensão arterial sistêmica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Hipertensão arterial sistêmica', 'Ciclo Clínico › Cardiologia', 'resumo', 'Diagnóstico, metas e tratamento pela Diretriz Brasileira de Hipertensão 2025.', $rs$## O que é
Doença crônica definida por **PA de consultório ≥ 140 e/ou 90 mmHg**, medida corretamente em **pelo menos duas consultas**. A Diretriz Brasileira de 2025 (SBC, SBH e SBN) chama de **pré-hipertensão** a faixa de **120 a 139 e/ou 80 a 89 mmHg**.

![HAS: do diagnóstico ao tratamento](img/resumos/hipertensao-arterial-sistemica.svg)

## Como medir e confirmar
- Paciente sentado, 5 minutos de repouso, braço apoiado na altura do coração e manguito do tamanho certo.
- Na primeira consulta, meça nos dois braços e use o de maior valor.
- **MAPA de 24 h:** hipertensão se média ≥ 130/80 (24 h), ≥ 135/85 (vigília) ou ≥ 120/70 (sono).
- **MRPA:** hipertensão se média ≥ 130/80.
- **Hipertensão do avental branco:** alta no consultório e normal fora dele. **Mascarada:** normal no consultório e alta fora dele.

## Avaliação inicial
- **Exames básicos:** creatinina com TFG estimada, potássio, glicemia, perfil lipídico, ácido úrico, urina tipo 1, relação albumina/creatinina na urina e ECG.
- **Lesão de órgão-alvo:** hipertrofia ventricular esquerda, albuminúria, TFG < 60, retinopatia e doença arterial.
- **Risco cardiovascular:** a diretriz de 2025 adota o escore **PREVENT**.

### Quando pensar em hipertensão secundária
- Início antes dos 30 anos ou hipertensão resistente.
- **Hipopotassemia** espontânea: pense em hiperaldosteronismo primário.
- Ronco e sonolência: apneia obstrutiva do sono.
- Piora da função renal com IECA ou BRA, ou sopro abdominal: estenose de artéria renal.
- Crises de cefaleia, sudorese e palpitação: feocromocitoma.

## Tratamento
- **Estilo de vida para todos:**
  - reduzir o sódio;
  - padrão alimentar tipo DASH;
  - perder peso;
  - atividade física regular;
  - moderar o álcool;
  - parar de fumar.
- **Fármacos desde o diagnóstico** quando a PA é ≥ 140/90.
- **Classes preferenciais:**
  - IECA ou BRA;
  - bloqueador dos canais de cálcio di-hidropiridínico;
  - diurético tiazídico ou similar (clortalidona, indapamida).
- **Betabloqueador:** quando há indicação específica (doença coronariana, IC, FA, gestação).
- **Na maioria dos pacientes, comece com dois fármacos**, de preferência no mesmo comprimido. Exceções: idosos frágeis e pacientes de baixo risco próximos da meta.
- **Nunca associe IECA com BRA.**
- **Meta:** **< 130/80 mmHg** para a maioria, individualizando em idosos frágeis.

> **Hipertensão resistente:** PA fora da meta com **3 fármacos em dose otimizada, incluindo um diurético** (ou controlada só com 4 ou mais). Antes, confirme a adesão e descarte o efeito do avental branco. O 4º fármaco clássico é a **espironolactona**.

## Urgência × emergência hipertensiva
| | Urgência | Emergência |
|---|---|---|
| PA | Muito elevada (em geral ≥ 180/120) | Muito elevada |
| Lesão aguda de órgão-alvo | **Não** | **Sim** (AVC, edema agudo de pulmão, SCA, dissecção de aorta, eclâmpsia, encefalopatia) |
| Conduta | Medicação oral e reavaliação | UTI e anti-hipertensivo **intravenoso**, com meta conforme a lesão |

## ⚠️ Pegadinhas
- IECA e BRA são **contraindicados na gestação**.
- Tosse seca é efeito do **IECA**. O **angioedema** também; nesses casos troque por BRA com cautela.
- Edema de membros inferiores é efeito comum do **anlodipino**.
- Na dissecção de aorta, a redução da PA e da FC é **rápida**. Na maioria das outras emergências, a redução é **gradual**.

## 🎯 Como cai na prova
Paciente de 45 anos com PA de 150/95 em duas consultas, sem comorbidades. Diagnóstico de HAS. A prova espera:
- mudança do estilo de vida;
- início de fármaco (em geral combinação em dose baixa);
- meta < 130/80.

## 📚 Referências
- Diretriz Brasileira de Hipertensão Arterial 2025 (SBC, SBH, SBN). Arq Bras Cardiol, 2025. Conferir o texto integral para doses e exceções.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Hipertensão arterial sistêmica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Hipertensão arterial sistêmica', 'Ciclo Clínico › Cardiologia', 'flashcards', 'Revisão rápida de hipertensão arterial sistêmica.', $rs$# Hipertensão arterial sistêmica
Definição de HAS no consultório :: ≥ 140 e/ou 90 mmHg em pelo menos duas consultas
Faixa chamada de pré-hipertensão (Diretriz 2025) :: 120 a 139 e/ou 80 a 89 mmHg
Meta pressórica geral (Diretriz 2025) :: < 130/80 mmHg, individualizando em idosos frágeis
Limiar de HAS na MAPA de 24 h :: Média ≥ 130/80 mmHg
Escore de risco cardiovascular adotado em 2025 :: PREVENT
Definição de hipertensão resistente :: PA fora da meta com 3 fármacos em dose otimizada, incluindo diurético
4º fármaco clássico na HAS resistente :: Espironolactona
Diferença entre urgência e emergência hipertensiva :: A emergência tem lesão aguda de órgão-alvo e exige tratamento IV
Anti-hipertensivos proibidos na gestação :: IECA e BRA
Hipopotassemia espontânea com HAS sugere :: Hiperaldosteronismo primário$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Hipertensão arterial sistêmica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Hipertensão arterial sistêmica', 'Ciclo Clínico › Cardiologia', 'questoes', 'Questões comentadas de hipertensão arterial sistêmica.', $rs$# Hipertensão arterial sistêmica
1. Homem de 50 anos, sem comorbidades, tem PA de 152/96 mmHg em duas consultas, com técnica adequada. Segundo a Diretriz Brasileira de Hipertensão 2025, qual é a melhor conduta?
a) Apenas mudança de estilo de vida por 6 meses antes de qualquer fármaco
*b) Mudança de estilo de vida e início de tratamento farmacológico, com meta < 130/80 mmHg
c) Betabloqueador em monoterapia como primeira escolha
d) Associação de IECA com BRA
e) Repetir a medida apenas em 1 ano
> A diretriz recomenda fármacos desde o diagnóstico quando a PA é ≥ 140/90, junto com o estilo de vida, e meta < 130/80 para a maioria.
> Betabloqueador não é a primeira escolha sem indicação específica, e IECA com BRA nunca deve ser associado.

2. Mulher de 62 anos, em uso de losartana, anlodipino e hidroclorotiazida em doses plenas, com boa adesão confirmada, mantém PA de 148/92 mmHg na MAPA. Qual é o próximo passo mais adequado?
a) Associar enalapril
b) Suspender o diurético
*c) Associar espironolactona, com controle de potássio e função renal
d) Trocar tudo por betabloqueador
e) Nenhuma mudança, pois já usa três fármacos
> É hipertensão resistente verdadeira: três fármacos incluindo diurético, adesão confirmada e MAPA alterada.
> A espironolactona é o quarto fármaco de escolha. Monitore potássio e creatinina.

3. Qual situação caracteriza emergência hipertensiva?
a) PA de 190/120 mmHg com cefaleia leve e exame normal
*b) PA de 200/130 mmHg com dispneia súbita e estertores até os ápices pulmonares
c) PA de 170/100 mmHg em paciente que esqueceu o remédio
d) PA de 185/115 mmHg após dor intensa por cólica renal
e) PA de 160/100 mmHg na primeira consulta
> A emergência exige lesão aguda de órgão-alvo. O edema agudo de pulmão é um exemplo.
> Nas outras alternativas não há lesão aguda: são elevações sem emergência.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Síndromes coronarianas agudas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Síndromes coronarianas agudas', 'Ciclo Clínico › Cardiologia', 'resumo', 'Do ECG à reperfusão: IAM com e sem supra de ST e angina instável.', $rs$## Definições
- **Angina instável:** isquemia sem necrose, com troponina normal.
- **IAM sem supra de ST (IAMSSST):** troponina elevada e sem supra de ST persistente.
- **IAM com supra de ST (IAMCSST):** oclusão coronariana aguda. **Tempo é músculo.**

![Dor torácica suspeita de SCA](img/resumos/sindromes-coronarianas-agudas.svg)

## Diagnóstico
- **ECG em até 10 minutos** da chegada. Repita se a dor persistir.
- **Critério de supra de ST:** supra novo em **duas derivações contíguas**, com limiares de voltagem específicos (maiores em V2 e V3). **BRE novo** com quadro típico também é tratado como equivalente.
- **Troponina de alta sensibilidade:** protocolos rápidos de 0/1 h ou 0/2 h. **A elevação com curva** é o que define o IAM.

### Parede do infarto pelo ECG
| Parede | Derivações | Artéria mais provável |
|---|---|---|
| Inferior | DII, DIII, aVF | Coronária direita |
| Anterior | V1 a V4 | Descendente anterior |
| Lateral | DI, aVL, V5, V6 | Circunflexa |
| Ventrículo direito | V3R, V4R | Coronária direita |

## Tratamento do IAMCSST
- **Angioplastia primária:** é a preferência. Meta **porta-balão ≤ 90 min**, ou até 120 min se houver transferência.
- **Fibrinolítico:** quando não há hemodinâmica no prazo. Meta **porta-agulha ≤ 30 min**, idealmente nas primeiras **12 h** de sintomas. Depois, transfira para cateterismo.
- **Sinais de reperfusão após o fibrinolítico:**
  - melhora da dor;
  - redução do supra de ST > 50%;
  - arritmias de reperfusão (ritmo idioventricular acelerado).
- **Sem sinais de reperfusão:** angioplastia de resgate.

### Contraindicações absolutas ao fibrinolítico (principais)
- AVC hemorrágico prévio em qualquer época.
- AVC isquêmico nos últimos 3 meses.
- Neoplasia intracraniana.
- Sangramento ativo (exceto menstruação).
- Suspeita de dissecção de aorta.
- Trauma craniano grave recente.

## Terapia para toda SCA
- **AAS:** dose de ataque mastigada, depois manutenção.
- **Segundo antiagregante (inibidor P2Y12):** clopidogrel, ticagrelor ou prasugrel, conforme o cenário.
- **Anticoagulante:** heparina não fracionada, enoxaparina ou fondaparinux.
- **Estatina de alta potência.**
- **Betabloqueador oral:** se não houver sinais de IC, choque ou bloqueio.
- **IECA:** especialmente se houver disfunção de VE, diabetes ou infarto anterior.
- **Oxigênio:** só se SatO₂ < 90%.
- **Nitrato:** alivia a dor, mas é **contraindicado** em:
  - hipotensão;
  - infarto de VD;
  - uso de inibidor de fosfodiesterase-5 nas últimas 24 a 48 h.

## IAMSSST e angina instável
- **Estratifique o risco** (escores GRACE e TIMI, instabilidade).
- **Muito alto risco → cateterismo imediato (< 2 h):**
  - instabilidade hemodinâmica;
  - dor refratária;
  - arritmia grave;
  - complicação mecânica.
- **Alto risco → estratégia invasiva precoce (< 24 h).**
- **Fibrinolítico não tem indicação** no IAMSSST.

## ⚠️ Pegadinhas
- **Infarto inferior:** peça sempre **V3R e V4R**. No infarto de VD, evite nitrato e diurético e faça **volume** se houver hipotensão.
- **Fibrinolítico no IAM sem supra:** errado.
- **Complicações mecânicas:**
  - ruptura de septo, insuficiência mitral aguda e ruptura de parede livre;
  - aparecem em geral em 3 a 5 dias;
  - pistas: **sopro novo** e choque.

## 🎯 Como cai na prova
Homem de 58 anos com dor há 2 h e supra de ST em DII, DIII e aVF. O hospital mais próximo com hemodinâmica fica a 3 h. Resposta:
- **fibrinolítico em até 30 min**, pois não dá para cumprir 120 min até a angioplastia;
- depois, transferência;
- lembrar de V3R e V4R.

## 📚 Referências
- Diretriz da Sociedade Brasileira de Cardiologia sobre IAM com supra de ST e sobre angina instável/IAM sem supra (conferir atualizações vigentes).
- 2023 ESC Guidelines for the management of acute coronary syndromes. Eur Heart J, 2023.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Síndromes coronarianas agudas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Síndromes coronarianas agudas', 'Ciclo Clínico › Cardiologia', 'flashcards', 'Revisão rápida de síndromes coronarianas agudas.', $rs$# Síndromes coronarianas agudas
Tempo máximo para o primeiro ECG na dor torácica :: 10 minutos
Meta porta-balão na angioplastia primária :: ≤ 90 min (até 120 min com transferência)
Meta porta-agulha no fibrinolítico :: ≤ 30 min
Janela clássica para fibrinolítico no IAMCSST :: Até 12 h do início dos sintomas
Derivações do infarto inferior :: DII, DIII e aVF
O que pedir em todo infarto inferior :: V3R e V4R para avaliar infarto de VD
Contraindicações ao nitrato na SCA :: Hipotensão, infarto de VD, uso recente de inibidor da PDE-5
Fibrinolítico no IAM sem supra? :: Não tem indicação
Critério de reperfusão no ECG após fibrinolítico :: Redução do supra de ST > 50%
Quando dar oxigênio na SCA :: SatO₂ < 90%$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Síndromes coronarianas agudas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Síndromes coronarianas agudas', 'Ciclo Clínico › Cardiologia', 'questoes', 'Questões comentadas de síndromes coronarianas agudas.', $rs$# Síndromes coronarianas agudas
1. Homem de 60 anos com dor torácica há 3 h e supra de ST de V1 a V4. O hospital tem hemodinâmica disponível em 40 minutos. Qual é a conduta de reperfusão preferencial?
a) Fibrinolítico imediato
*b) Angioplastia primária
c) Cateterismo eletivo em 72 h
d) Apenas anticoagulação plena
e) Aguardar a segunda troponina
> Com hemodinâmica disponível dentro do prazo (porta-balão ≤ 90 min), a angioplastia primária é preferível ao fibrinolítico.

2. Paciente com IAM inferior fica hipotenso após receber nitrato sublingual. O ECG com V4R mostra supra de ST. Qual é a conduta inicial?
*a) Suspender o nitrato e fazer expansão volêmica cautelosa
b) Administrar furosemida
c) Aumentar a dose do nitrato
d) Iniciar betabloqueador intravenoso
e) Dar morfina em dose alta
> O infarto de VD depende de pré-carga: nitrato e diurético pioram a hipotensão.
> O tratamento é volume, com reperfusão o quanto antes.

3. Qual destes achados é contraindicação absoluta à fibrinólise?
a) Idade acima de 75 anos
b) PA de 170/100 mmHg na chegada
*c) AVC hemorrágico há 5 anos
d) Uso de AAS
e) Diabetes mellitus
> AVC hemorrágico prévio, em qualquer época, é contraindicação absoluta.
> Idade avançada e PA elevada são contraindicações relativas, conforme os valores.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Insuficiência cardíaca';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Insuficiência cardíaca', 'Ciclo Clínico › Cardiologia', 'resumo', 'Classificação, perfis hemodinâmicos e os quatro pilares da ICFEr.', $rs$## Classificação pela fração de ejeção
| Tipo | FEVE |
|---|---|
| IC com FE reduzida (ICFEr) | ≤ 40% |
| IC com FE levemente reduzida | 41 a 49% |
| IC com FE preservada (ICFEp) | ≥ 50% |

> A Diretriz Brasileira de Insuficiência Cardíaca de 2026 revisou a forma de classificar pela FE. Confira no texto oficial a nomenclatura adotada.

- **Estágios da ACC/AHA:**
  - **A:** risco;
  - **B:** alteração estrutural sem sintomas;
  - **C:** sintomas;
  - **D:** refratária.
- **Classe funcional da NYHA:** de I (sem limitação) a IV (sintomas em repouso).

## Diagnóstico
- **Critérios de Framingham:** úteis na prova. Critérios maiores incluem dispneia paroxística noturna, turgência jugular, estertores, cardiomegalia, edema agudo de pulmão, B3 e refluxo hepatojugular.
- **Peptídeos natriuréticos (IC aguda):**
  - **BNP < 100 pg/mL** ou **NT-proBNP < 300 pg/mL** praticamente afastam a IC aguda;
  - sobem também com a idade e na doença renal; caem na obesidade.
- **Ecocardiograma:** define a FE e a etiologia.

## Tratamento da ICFEr: os 4 pilares
Todos reduzem mortalidade e devem ser iniciados precocemente, com titulação até a dose-alvo tolerada:
1. **Bloqueio do sistema renina-angiotensina:**
   - **sacubitril-valsartana (INRA)** é preferencial;
   - IECA ou BRA se não for possível.
2. **Betabloqueador:** carvedilol, bisoprolol ou succinato de metoprolol.
3. **Antagonista mineralocorticoide:** espironolactona.
4. **Inibidor de SGLT2:** dapagliflozina ou empagliflozina.

**Outras medidas:**
- **Diurético de alça:** alivia a congestão, mas **não** reduz mortalidade.
- **Opções em casos selecionados:**
  - hidralazina com nitrato, em negros ou em quem não tolera IECA/BRA;
  - ivabradina, se em ritmo sinusal com FC ≥ 70 apesar do betabloqueador;
  - ressincronizador ou cardiodesfibrilador implantável, conforme os critérios.
- **ICFEp:** o iSGLT2 também tem benefício. Controle a congestão, a PA e as comorbidades.

![IC: perfis hemodinâmicos (Stevenson)](img/resumos/insuficiencia-cardiaca.svg)

## IC aguda
- **Perfil quente e úmido** (o mais comum): **diurético IV**. Considere vasodilatador se a PA estiver elevada.
- **Perfil frio:** avalie perfusão e inotrópico (dobutamina).
- **Edema agudo de pulmão:**
  - sente o paciente;
  - oxigênio;
  - **VNI** (reduz a necessidade de intubação);
  - diurético e nitrato se a PA permitir.
- **Fatores de descompensação:**
  - má adesão e excesso de sal;
  - infecção;
  - isquemia;
  - arritmia (FA);
  - HAS descontrolada;
  - drogas como AINE.

## ⚠️ Pegadinhas
- **Não inicie betabloqueador no perfil frio e úmido.** No paciente que já usa, reduza a dose ou suspenda conforme a gravidade.
- **IECA + INRA:** intervalo de **36 h** entre a última dose de IECA e o início do sacubitril-valsartana (risco de angioedema).
- **Espironolactona:** cuidado com **potássio > 5,0** e TFG muito baixa.
- **BCC não di-hidropiridínico** (verapamil, diltiazem) é **contraindicado** na ICFEr.

## 🎯 Como cai na prova
Paciente com FEVE de 30%, classe funcional II, usando enalapril e furosemida. A prova pergunta o que falta. Resposta:
- betabloqueador;
- espironolactona;
- iSGLT2;
- troca do enalapril por sacubitril-valsartana.

## 📚 Referências
- Diretriz Brasileira de Insuficiência Cardíaca (SBC), edição 2026, e Diretriz de IC Crônica e Aguda de 2018. Conferir doses-alvo no texto oficial.
- 2023 Focused Update of the 2021 ESC Guidelines for heart failure. Eur Heart J, 2023.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Insuficiência cardíaca';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Insuficiência cardíaca', 'Ciclo Clínico › Cardiologia', 'flashcards', 'Revisão rápida de insuficiência cardíaca.', $rs$# Insuficiência cardíaca
FEVE da ICFEr :: ≤ 40%
Os 4 pilares da ICFEr :: INRA (ou IECA/BRA), betabloqueador, antagonista mineralocorticoide e iSGLT2
Intervalo entre IECA e sacubitril-valsartana :: 36 h
BNP que praticamente afasta IC aguda :: < 100 pg/mL (NT-proBNP < 300)
Perfil hemodinâmico mais comum na IC aguda :: Quente e úmido
Tratamento do perfil quente e úmido :: Diurético IV ± vasodilatador
Diurético de alça reduz mortalidade na IC? :: Não, só alivia a congestão
BCC contraindicado na ICFEr :: Não di-hidropiridínico (verapamil, diltiazem)
Betabloqueadores com benefício comprovado na ICFEr :: Carvedilol, bisoprolol e succinato de metoprolol
Classe NYHA IV :: Sintomas em repouso$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Insuficiência cardíaca';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Insuficiência cardíaca', 'Ciclo Clínico › Cardiologia', 'questoes', 'Questões comentadas de insuficiência cardíaca.', $rs$# Insuficiência cardíaca
1. Homem de 64 anos, FEVE de 28%, classe funcional II, em uso de enalapril, carvedilol e furosemida. Potássio 4,4 mEq/L e TFG 65 mL/min. Qual associação reduz mortalidade e ainda falta?
a) Digoxina e amiodarona
*b) Espironolactona e inibidor de SGLT2
c) Diltiazem
d) Hidroclorotiazida
e) Aumentar só a furosemida
> Faltam dois dos quatro pilares: o antagonista mineralocorticoide e o iSGLT2.
> A troca do enalapril por sacubitril-valsartana também pode ser considerada.

2. Paciente com IC descompensada, extremidades frias, PA 82/50 mmHg, oligúria e estertores em bases. Qual é o perfil hemodinâmico e a conduta inicial?
a) Quente e úmido: diurético isolado
*b) Frio e úmido: suporte com inotrópico (ex.: dobutamina) e diurético, em ambiente de terapia intensiva
c) Quente e seco: alta com ajuste oral
d) Frio e seco: betabloqueador em dose alta
e) Quente e úmido: nitroprussiato em dose alta
> Há congestão (úmido) e hipoperfusão (frio): é o perfil C, de pior prognóstico.
> Precisa de suporte inotrópico e monitorização.

3. Em paciente com dispneia aguda, qual valor de NT-proBNP torna a IC aguda muito improvável?
*a) < 300 pg/mL
b) < 1.000 pg/mL
c) < 2.000 pg/mL
d) > 450 pg/mL
e) Qualquer valor, pois não ajuda
> O NT-proBNP < 300 pg/mL (ou BNP < 100) tem alto valor preditivo negativo para IC aguda.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Fibrilação atrial';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Fibrilação atrial', 'Ciclo Clínico › Cardiologia', 'resumo', 'Estabilidade, controle de frequência ou ritmo e anticoagulação.', $rs$## ECG
- **Sem onda P.**
- **Intervalos RR irregularmente irregulares.**
- **Ondas f** na linha de base.
- É a arritmia sustentada mais comum.

![Fibrilação atrial: raciocínio](img/resumos/fibrilacao-atrial.svg)

## Primeiro: o paciente está estável?
- **Sinais de instabilidade:**
  - hipotensão ou choque;
  - edema agudo de pulmão;
  - dor isquêmica;
  - rebaixamento de consciência.
- **Instável:** **cardioversão elétrica sincronizada** imediata.

## Controle de frequência (paciente estável)
- **Betabloqueador** ou **BCC não di-hidropiridínico** (diltiazem, verapamil).
  - BCC não di-hidropiridínico **não** deve ser usado na ICFEr.
- **Digoxina:** opção, sobretudo na IC e em sedentários.
- **Amiodarona:** opção em casos selecionados.

## Controle de ritmo
- **Quando pensar:** sintomas apesar do controle de frequência, FA recente ou pacientes jovens.
- **FA com menos de 48 h** e baixo risco: cardioversão química ou elétrica após iniciar anticoagulação.
- **FA com 48 h ou mais, ou de duração desconhecida:** escolha uma das opções:
  - **anticoagular por 3 semanas antes**;
  - ou fazer **ecocardiograma transesofágico** para afastar trombo.
- **Depois da cardioversão:** anticoagule por pelo menos **4 semanas**.
- **Ablação por cateter:** opção em casos selecionados, cada vez mais precoce.

## Anticoagulação
- **Escores de risco:**
  - **CHA₂DS₂-VASc:** clássico;
  - **CHA₂DS₂-VA:** a diretriz europeia de 2024 passou a usá-lo, sem o sexo feminino como pontuação.
- **Pontos do CHA₂DS₂-VASc:**
  - **C:** IC (1);
  - **H:** HAS (1);
  - **A₂:** idade ≥ 75 anos (2);
  - **D:** diabetes (1);
  - **S₂:** AVC, AIT ou tromboembolismo prévio (2);
  - **V:** doença vascular (1);
  - **A:** idade de 65 a 74 anos (1);
  - **Sc:** sexo feminino (1).
- **Quando anticoagular:** pontuação alta. Confira na diretriz vigente os pontos de corte por sexo e escore.
- **DOAC** (apixabana, rivaroxabana, dabigatrana, edoxabana) é preferido à varfarina.
- **Exceções, com varfarina** (meta de INR conforme o caso):
  - **prótese valvar mecânica**;
  - **estenose mitral moderada a grave**.
- **Risco de sangramento:** o escore HAS-BLED serve para **corrigir fatores modificáveis**, não para contraindicar a anticoagulação.

## ⚠️ Pegadinhas
- **FA com pré-excitação** (Wolff-Parkinson-White, QRS largo e irregular): **não** use bloqueadores do nó AV (adenosina, BCC, betabloqueador, digoxina). Faça cardioversão elétrica ou procainamida.
- **AAS não substitui o anticoagulante** na prevenção de AVC na FA.
- **Na cardioversão**, o que importa para o risco de embolia é a **duração da FA**, não os sintomas.

## 🎯 Como cai na prova
Mulher de 72 anos, hipertensa e diabética, com FA persistente e estável. CHA₂DS₂-VASc = 4. Resposta:
- controle de frequência;
- **DOAC**.

## 📚 Referências
- 2024 ESC Guidelines for the management of atrial fibrillation. Eur Heart J, 2024.
- Diretrizes Brasileiras de Fibrilação Atrial (SBC), conferir versão vigente.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Fibrilação atrial';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Fibrilação atrial', 'Ciclo Clínico › Cardiologia', 'flashcards', 'Revisão rápida de fibrilação atrial.', $rs$# Fibrilação atrial
ECG da FA :: Sem onda P e RR irregularmente irregular
FA instável: conduta :: Cardioversão elétrica sincronizada
FA ≥ 48 h antes da cardioversão :: Anticoagular 3 semanas ou ecocardiograma transesofágico
Anticoagulação após cardioversão :: Pelo menos 4 semanas
Anticoagulante preferido na FA não valvar :: DOAC
Quando usar varfarina na FA :: Prótese mecânica ou estenose mitral moderada a grave
FA com WPW: o que não usar :: Bloqueadores do nó AV (adenosina, BCC, betabloqueador, digoxina)
Para que serve o HAS-BLED :: Corrigir fatores de sangramento, não contraindicar anticoagulação
Pontos de idade ≥ 75 no CHA₂DS₂-VASc :: 2
BCC proibido na ICFEr :: Diltiazem e verapamil$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Fibrilação atrial';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Fibrilação atrial', 'Ciclo Clínico › Cardiologia', 'questoes', 'Questões comentadas de fibrilação atrial.', $rs$# Fibrilação atrial
1. Homem de 68 anos com FA de início há 6 h, FC 160 bpm, PA 70/40 mmHg e sudorese fria. Qual é a conduta?
a) Diltiazem intravenoso
b) Anticoagular por 3 semanas e depois cardioverter
*c) Cardioversão elétrica sincronizada imediata
d) Digoxina oral
e) Ecocardiograma transesofágico antes de qualquer conduta
> É FA com instabilidade hemodinâmica: a cardioversão elétrica sincronizada é imediata.

2. Mulher de 70 anos, hipertensa, com FA permanente e função renal normal, sem valvopatia. Qual é a melhor prevenção de AVC?
a) AAS 100 mg/dia
b) AAS + clopidogrel
*c) Anticoagulante oral direto (DOAC)
d) Nenhuma, pois a FA é permanente
e) Heparina subcutânea por tempo indeterminado
> Idade e HAS conferem risco alto. O DOAC é o preferido na FA sem prótese mecânica nem estenose mitral importante.
> AAS não é adequado para essa prevenção.

3. Paciente jovem com taquicardia irregular de QRS largo e padrão de pré-excitação no ECG basal, estável. Qual droga deve ser evitada?
a) Procainamida
*b) Verapamil
c) Cardioversão elétrica
d) Ibutilida
e) Sedação para cardioversão
> Na FA pré-excitada, bloquear o nó AV favorece a condução pela via acessória e pode gerar fibrilação ventricular.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Asma';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Asma', 'Ciclo Clínico › Pneumologia', 'resumo', 'Diagnóstico, tratamento por etapas (GINA) e manejo da crise.', $rs$## O que é
Doença inflamatória crônica das vias aéreas, com **sintomas variáveis** (sibilância, dispneia, aperto no peito e tosse) e **limitação variável do fluxo expiratório**.

## Diagnóstico
- **História típica.**
- **Variabilidade do fluxo aéreo demonstrada:**
  - espirometria com obstrução e **resposta ao broncodilatador** (aumento do VEF₁ acima de 12% e 200 mL em adultos);
  - ou variação do pico de fluxo;
  - ou teste de broncoprovocação.
- **Espirometria normal não exclui asma**, porque a obstrução é variável.

## Controle (nas últimas 4 semanas)
Avalie quatro pontos:
- sintomas diurnos mais de 2 vezes por semana;
- despertar noturno;
- uso de resgate mais de 2 vezes por semana;
- limitação de atividades.

| Itens presentes | Classificação |
|---|---|
| Nenhum | Bem controlada |
| 1 ou 2 | Parcialmente controlada |
| 3 ou 4 | Não controlada |

## Tratamento (GINA)
- **Não trate asma com SABA isolado.** Aumenta o risco de crises graves e morte.
- **Trilha 1 (preferida):** o **ICS-formoterol** é o alívio e, a partir da etapa 3, também a manutenção (**MART**).
- **Trilha 2:** SABA como resgate, com ICS regular em todas as etapas.

![Asma: tratamento pelo GINA (trilha 1, adultos e adolescentes)](img/resumos/asma.svg)

**Antes de subir de etapa, confira sempre:**
- técnica inalatória;
- adesão;
- exposições (tabagismo, alérgenos);
- comorbidades (rinite, refluxo, obesidade).

## Crise de asma
- **Sinais de gravidade:**
  - frases curtas;
  - uso de musculatura acessória;
  - FR > 30;
  - FC > 120;
  - SatO₂ < 90%;
  - pico de fluxo ≤ 50%.
- **Sinais de risco de vida:**
  - **tórax silencioso**;
  - confusão e sonolência;
  - bradicardia;
  - **PaCO₂ normal ou alta**, que indica fadiga.
- **Tratamento:**
  - broncodilatador de curta ação repetido;
  - ipratrópio nas crises graves;
  - **corticoide sistêmico precoce**;
  - oxigênio com meta de SatO₂ de **93 a 95%** em adultos;
  - **sulfato de magnésio IV** nas graves que não respondem.

## ⚠️ Pegadinhas
- Na crise, **PaCO₂ "normal"** em paciente taquipneico é sinal de **exaustão iminente**.
- O **betabloqueador não seletivo** e os **AINEs** (na asma com doença respiratória exacerbada por aspirina) podem desencadear crise.
- Corticoide inalatório pode causar candidíase oral. Oriente **enxaguar a boca**.

## 🎯 Como cai na prova
Paciente com sintomas 1 vez por semana, usando apenas salbutamol. A resposta pelo GINA atual é trocar para **ICS-formoterol quando precisar**, e não manter SABA isolado.

## 📚 Referências
- Global Initiative for Asthma (GINA). Global Strategy for Asthma Management and Prevention, 2025 e 2026. ginasthma.org.
- Recomendações da SBPT para o manejo da asma (conferir versão vigente).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Asma';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Asma', 'Ciclo Clínico › Pneumologia', 'flashcards', 'Revisão rápida de asma.', $rs$# Asma
Asma pode ser tratada só com SABA? :: Não. O GINA não recomenda SABA isolado
Tratamento preferido nas etapas 1 e 2 (GINA, trilha 1) :: ICS-formoterol em dose baixa quando precisar
O que é MART :: ICS-formoterol como manutenção e resgate
Resposta broncodilatadora significativa no adulto :: Aumento do VEF₁ > 12% e > 200 mL
Sinal de risco de vida na crise :: Tórax silencioso, confusão, bradicardia ou PaCO₂ normal ou alta
Meta de SatO₂ na crise do adulto :: 93 a 95%
Droga IV para crise grave refratária :: Sulfato de magnésio
Quatro perguntas do controle :: Sintomas diurnos, despertar noturno, uso de resgate, limitação de atividade
O que checar antes de subir de etapa :: Técnica inalatória, adesão, exposições e comorbidades
Espirometria normal exclui asma? :: Não$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Asma';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Asma', 'Ciclo Clínico › Pneumologia', 'questoes', 'Questões comentadas de asma.', $rs$# Asma
1. Jovem de 19 anos com asma, sintomas 1 a 2 vezes por semana e uso apenas de salbutamol quando precisa. Segundo o GINA atual, qual é a melhor conduta?
a) Manter salbutamol isolado
*b) Trocar para ICS-formoterol em dose baixa quando precisar
c) Corticoide oral contínuo
d) Montelucaste isolado como primeira escolha
e) Biológico anti-IgE
> O GINA desaconselha SABA isolado. Nas etapas 1 e 2, a trilha preferida usa ICS-formoterol como alívio anti-inflamatório.

2. Na sala de emergência, asmático com dispneia intensa, fala monossilábica, SatO₂ 88% e gasometria com PaCO₂ de 44 mmHg. O que esse valor de PaCO₂ indica?
a) Crise leve, pois a PaCO₂ é normal
*b) Sinal de fadiga e risco de insuficiência respiratória
c) Alcalose respiratória compensada
d) Erro de coleta
e) Indicação de alta
> Na crise, o esperado é hiperventilação com PaCO₂ baixa. PaCO₂ normal ou alta sugere exaustão e pede vigilância de intubação.

3. Qual medida deve ser feita antes de subir de etapa no tratamento da asma?
a) Dobrar a dose do SABA
*b) Revisar técnica inalatória e adesão
c) Iniciar antibiótico
d) Pedir tomografia de tórax
e) Suspender o corticoide inalatório
> A maioria dos casos de "asma não controlada" melhora com a correção da técnica e da adesão.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'DPOC';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('DPOC', 'Ciclo Clínico › Pneumologia', 'resumo', 'Diagnóstico espirométrico, grupos ABE e tratamento pelo GOLD.', $rs$## Diagnóstico
- **Espirometria** com **VEF₁/CVF < 0,70 após broncodilatador**.
- **Quadro compatível:** dispneia progressiva, tosse e expectoração.
- **Exposição:** tabagismo, fumaça de lenha ou exposição ocupacional.

### Gravidade da obstrução (VEF₁ pós-broncodilatador)
| GOLD | VEF₁ |
|---|---|
| 1 (leve) | ≥ 80% |
| 2 (moderada) | 50 a 79% |
| 3 (grave) | 30 a 49% |
| 4 (muito grave) | < 30% |

## Avaliação e grupos
- **Sintomas:** escala **mMRC** ou questionário **CAT**.
- **Exacerbações no último ano:** definem o grupo.

![DPOC: tratamento inicial (GOLD)](img/resumos/dpoc.svg)

> O relatório GOLD 2026 reforçou a **intensificação precoce do tratamento após mesmo uma exacerbação**. Confira sempre o relatório do ano vigente.

## Medidas que mudam a história natural
- **Parar de fumar.**
- **Oxigenoterapia domiciliar prolongada**, quando indicada:
  - PaO₂ ≤ 55 mmHg ou SatO₂ ≤ 88% em repouso;
  - ou PaO₂ de 56 a 59 mmHg com cor pulmonale ou policitemia.

**Demais medidas:**
- vacinas (influenza, pneumococo, VSR, covid);
- reabilitação pulmonar;
- técnica inalatória.

## Exacerbação
- **Definição:** piora aguda da dispneia, do volume ou da purulência do escarro.
- **Tratamento:**
  - broncodilatadores de curta ação;
  - **corticoide sistêmico** (ex.: prednisona 40 mg por cerca de 5 dias);
  - **antibiótico** se houver aumento da purulência do escarro ou necessidade de ventilação.
- **Oxigênio:** meta de **SatO₂ de 88 a 92%**.
- **VNI:** na **acidose respiratória** (pH ≤ 7,35 e PaCO₂ > 45 mmHg).

## ⚠️ Pegadinhas
- **Corticoide inalatório isolado não é tratamento de DPOC.**
- **Eosinófilos baixos (< 100)** indicam menor benefício do ICS e maior risco de pneumonia com ele.
- **Oxigênio demais no retentor de CO₂** piora a hipercapnia. Use a **meta de 88 a 92%**.
- **Estertores e baqueteamento digital não são típicos da DPOC.** Pense em outra doença (bronquiectasias, câncer, fibrose).

## 🎯 Como cai na prova
Fumante com VEF₁/CVF de 0,62 pós-broncodilatador e 2 internações no último ano. Resposta:
- **grupo E**;
- LABA + LAMA;
- considerar ICS conforme os eosinófilos.

## 📚 Referências
- Global Initiative for Chronic Obstructive Lung Disease (GOLD). Relatórios 2026 e 2027. goldcopd.org.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: DPOC';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: DPOC', 'Ciclo Clínico › Pneumologia', 'flashcards', 'Revisão rápida de dpoc.', $rs$# DPOC
Critério espirométrico de DPOC :: VEF₁/CVF < 0,70 após broncodilatador
Grupo E do GOLD :: ≥ 2 exacerbações moderadas ou ≥ 1 internação no último ano
Tratamento inicial do grupo B :: LABA + LAMA
Quando considerar ICS na DPOC :: Grupo E com eosinófilos ≥ 300 (ou ≥ 100 com exacerbações, conforme o GOLD)
Medidas que aumentam a sobrevida na DPOC :: Cessar tabagismo e oxigênio domiciliar quando indicado
Indicação de oxigênio domiciliar :: PaO₂ ≤ 55 mmHg ou SatO₂ ≤ 88% em repouso
Meta de SatO₂ na exacerbação :: 88 a 92%
Indicação de VNI na exacerbação :: pH ≤ 7,35 e PaCO₂ > 45 mmHg
Corticoide na exacerbação (exemplo) :: Prednisona 40 mg por cerca de 5 dias
GOLD 3 corresponde a VEF₁ de :: 30 a 49%$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: DPOC';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: DPOC', 'Ciclo Clínico › Pneumologia', 'questoes', 'Questões comentadas de dpoc.', $rs$# DPOC
1. Fumante de 65 anos com dispneia aos esforços (mMRC 2), VEF₁/CVF de 0,60 após broncodilatador e nenhuma exacerbação no último ano. Qual é o tratamento inicial?
a) Corticoide inalatório isolado
*b) LABA + LAMA
c) Apenas SABA quando precisar
d) Corticoide oral contínuo
e) Antibiótico profilático
> Poucas exacerbações e mais sintomas: grupo B, cujo tratamento inicial é a dupla broncodilatação.

2. Paciente com DPOC em exacerbação: pH 7,29, PaCO₂ 62 mmHg, SatO₂ 86% e consciente. Qual é a conduta ventilatória inicial mais adequada?
*a) Ventilação não invasiva, com O₂ titulado para SatO₂ de 88 a 92%
b) Oxigênio a 15 L/min em máscara não reinalante
c) Intubação imediata em todos os casos
d) Apenas nebulização e alta
e) Aguardar a gasometria de 24 h
> Na acidose respiratória da exacerbação, a VNI reduz intubação e mortalidade.
> O oxigênio deve ser titulado para evitar piora da hipercapnia.

3. Qual medida aumenta a sobrevida na DPOC?
a) Corticoide inalatório em todos
b) Mucolítico
*c) Oxigenoterapia prolongada em quem tem PaO₂ ≤ 55 mmHg em repouso
d) Antitussígeno
e) Teofilina
> Cessar o tabagismo e a oxigenoterapia domiciliar bem indicada são as medidas clássicas com impacto na sobrevida.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Pneumonia adquirida na comunidade';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Pneumonia adquirida na comunidade', 'Ciclo Clínico › Pneumologia', 'resumo', 'Gravidade pelo CURB-65, local de tratamento e antibiótico empírico.', $rs$## Diagnóstico
- **Quadro clínico:** tosse, febre, dispneia e dor pleurítica.
- **Exame físico:** estertores e sinais de consolidação.
- **Confirmação:** **imagem com infiltrado novo** (radiografia; ultrassonografia é alternativa).
- **Agente mais comum:** *Streptococcus pneumoniae*.

![PAC: onde tratar (CURB-65)](img/resumos/pneumonia-adquirida-na-comunidade.svg)

## Tratamento empírico (linhas gerais)
| Cenário | Opções |
|---|---|
| Ambulatorial, sem comorbidades | Amoxicilina, ou macrolídeo (azitromicina, claritromicina) |
| Ambulatorial, com comorbidades ou antibiótico recente | β-lactâmico (amoxicilina-clavulanato) + macrolídeo, ou quinolona respiratória |
| Internado fora da UTI | β-lactâmico (ex.: ceftriaxona) + macrolídeo, ou quinolona respiratória |
| UTI | β-lactâmico + macrolídeo, ou β-lactâmico + quinolona |

- **Cobertura de *Pseudomonas* ou MRSA:** só quando houver fatores de risco (colonização ou isolamento prévio, internação e antibiótico IV recentes).
- **Duração:** em geral **5 a 7 dias**, se houver estabilidade clínica.

## PAC grave: critérios ATS/IDSA
- **Maiores (um basta para indicar UTI):**
  - choque com vasopressor;
  - ventilação mecânica.
- **Menores (3 ou mais indicam UTI):**
  - FR ≥ 30;
  - PaO₂/FiO₂ ≤ 250;
  - infiltrado multilobar;
  - confusão;
  - ureia elevada;
  - leucopenia;
  - plaquetopenia;
  - hipotermia;
  - hipotensão que exige volume agressivo.

## ⚠️ Pegadinhas
- A **ureia do CURB-65** costuma aparecer como **> 50 mg/dL** nas provas brasileiras. O valor original está em mmol/L.
- **Pneumonia com derrame:** puncione. Empiema e derrame complicado precisam de **drenagem**.
- **Pneumonia que não melhora em 72 h:** pense em:
  - germe resistente ou atípico;
  - empiema ou abscesso;
  - tuberculose;
  - diagnóstico alternativo.

## 🎯 Como cai na prova
Idoso de 70 anos, confuso, FR 32 e PA 110/70. CURB-65 = 3 (idade, confusão e FR). Resposta:
- **internação**;
- ceftriaxona + macrolídeo;
- avaliar critérios de UTI.

## 📚 Referências
- Corrêa RA et al. Recomendações para o manejo da pneumonia adquirida na comunidade 2018 (SBPT). J Bras Pneumol, 2018.
- Metlay JP et al. Diagnosis and Treatment of Adults with Community-acquired Pneumonia (ATS/IDSA). Am J Respir Crit Care Med, 2019.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Pneumonia adquirida na comunidade';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Pneumonia adquirida na comunidade', 'Ciclo Clínico › Pneumologia', 'flashcards', 'Revisão rápida de pneumonia adquirida na comunidade.', $rs$# Pneumonia adquirida na comunidade
Agente mais comum da PAC :: Streptococcus pneumoniae
Componentes do CURB-65 :: Confusão, ureia > 50 mg/dL, FR ≥ 30, PAS < 90 ou PAD ≤ 60, idade ≥ 65
CURB-65 de 0 a 1 :: Tratamento ambulatorial
CURB-65 ≥ 3 :: Internação; avaliar UTI
PAC internada fora da UTI: esquema :: β-lactâmico + macrolídeo ou quinolona respiratória
Critérios maiores de PAC grave :: Choque com vasopressor ou ventilação mecânica
Duração usual do antibiótico na PAC :: 5 a 7 dias com estabilidade clínica
PAC sem melhora em 72 h: pensar em :: Resistência, complicação (empiema, abscesso), tuberculose ou outro diagnóstico
Tratamento ambulatorial sem comorbidade :: Amoxicilina ou macrolídeo
Quantos critérios menores indicam UTI :: 3 ou mais$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Pneumonia adquirida na comunidade';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Pneumonia adquirida na comunidade', 'Ciclo Clínico › Pneumologia', 'questoes', 'Questões comentadas de pneumonia adquirida na comunidade.', $rs$# Pneumonia adquirida na comunidade
1. Homem de 40 anos, sem comorbidades, com febre, tosse produtiva e consolidação em lobo inferior direito. FR 22, PA 120/80, lúcido, ureia normal. Qual é a conduta?
*a) Tratamento ambulatorial com amoxicilina (ou macrolídeo)
b) Internação em UTI
c) Internação com vancomicina e meropeném
d) Apenas sintomáticos
e) Tomografia antes de qualquer tratamento
> CURB-65 = 0: tratamento ambulatorial com antibiótico oral de espectro adequado.

2. Idosa de 78 anos com PAC, confusa, FR 34 e PA 85/50 mmHg. Qual é o CURB-65?
a) 2
b) 3
*c) 4
d) 5
e) 1
> Confusão (1) + FR ≥ 30 (1) + PA baixa (1) + idade ≥ 65 (1) = 4. Falta só a ureia.
> É PAC grave: internação e avaliação de UTI.

3. Qual destes é critério MAIOR de PAC grave pela ATS/IDSA?
a) FR ≥ 30
b) Infiltrado multilobar
*c) Necessidade de vasopressor
d) Leucopenia
e) Confusão mental
> Os critérios maiores são choque séptico com vasopressor e necessidade de ventilação mecânica. Os demais são menores.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Tromboembolismo pulmonar';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Tromboembolismo pulmonar', 'Ciclo Clínico › Pneumologia', 'resumo', 'Probabilidade clínica, D-dímero, angiotomografia e tratamento conforme a estabilidade.', $rs$## Quando suspeitar
- **Sintomas:** dispneia súbita, dor pleurítica, taquicardia, síncope e hemoptise.
- **Contexto de risco (tríade de Virchow):**
  - imobilização;
  - cirurgia;
  - câncer;
  - trombose prévia;
  - estrogênio;
  - gestação.

## Primeiro: estabilidade
**TEP de alto risco:** choque, hipotensão (**PAS < 90 mmHg por ≥ 15 min** ou necessidade de vasopressor) ou parada.
- **Se não for possível fazer angio-TC:** **ecocardiograma à beira do leito**. Disfunção de VD autoriza o tratamento.
- **Tratamento:** **trombólise sistêmica**, se não houver contraindicação.
- **Alternativas, se a trombólise for contraindicada ou falhar:** embolectomia cirúrgica ou por cateter.

![Suspeita de TEP no paciente estável](img/resumos/tromboembolismo-pulmonar.svg)

## Exames
- **D-dímero:** sensível e pouco específico. Serve para **afastar** TEP quando a probabilidade não é alta.
  - Em maiores de 50 anos, use o **corte ajustado pela idade** (idade × 10 µg/L).
- **Angiotomografia de tórax:** é o exame de escolha.
- **Cintilografia V/Q:** alternativa na alergia a contraste e na doença renal.
- **ECG:** o achado mais comum é **taquicardia sinusal**. O padrão **S1Q3T3** é clássico, mas pouco sensível.
- **Regra PERC:** afasta TEP sem exames se todos os 8 critérios forem negativos em paciente de baixa probabilidade.

## Tratamento
- **Estável:** anticoagulação.
  - **DOAC:** apixabana ou rivaroxabana, ou heparina seguida de dabigatrana ou edoxabana.
  - **Alternativa:** heparina de baixo peso molecular com transição para varfarina.
- **Na gestação:** heparina de baixo peso molecular (DOAC e varfarina são contraindicados).
- **Duração:**
  - **pelo menos 3 meses**;
  - TEP provocado por fator transitório: em geral 3 meses;
  - TEP não provocado ou com fator persistente: considerar tratamento prolongado.
- **Risco intermediário** (disfunção de VD e/ou troponina elevada): anticoagule e **monitore**. A trombólise fica como resgate se houver piora.
- **Filtro de veia cava:** só se a anticoagulação for contraindicada.

## ⚠️ Pegadinhas
- **D-dímero em paciente de alta probabilidade:** não use. Vá direto à imagem.
- **Paciente instável:** não mande para a tomografia se houver risco de parar no caminho. Use o **eco à beira do leito**.
- **Câncer ativo:** HBPM ou DOAC (com atenção a tumores gastrointestinais e geniturinários pelo risco de sangramento).

## 🎯 Como cai na prova
Pós-operatória com dispneia súbita, PA 80/50 mantida e eco com VD dilatado. Resposta: **trombólise sistêmica**.

## 📚 Referências
- 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism. Eur Heart J, 2020 (conferir se há atualização vigente).
- CHEST Guideline: Antithrombotic Therapy for VTE Disease (atualizações 2021).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Tromboembolismo pulmonar';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Tromboembolismo pulmonar', 'Ciclo Clínico › Pneumologia', 'flashcards', 'Revisão rápida de tromboembolismo pulmonar.', $rs$# Tromboembolismo pulmonar
Definição de TEP de alto risco :: Hipotensão (PAS < 90 por ≥ 15 min), choque ou parada
Tratamento do TEP de alto risco :: Trombólise sistêmica, se não houver contraindicação
Exame de escolha no TEP estável :: Angiotomografia de tórax
Papel do D-dímero :: Afastar TEP quando a probabilidade não é alta
D-dímero ajustado pela idade :: Idade × 10 µg/L acima de 50 anos
Achado mais comum no ECG do TEP :: Taquicardia sinusal
Anticoagulante na gestação :: Heparina de baixo peso molecular
Duração mínima da anticoagulação :: 3 meses
Alternativa à angio-TC na alergia a contraste :: Cintilografia ventilação/perfusão
Paciente instável sem angio-TC possível :: Ecocardiograma à beira do leito$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Tromboembolismo pulmonar';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Tromboembolismo pulmonar', 'Ciclo Clínico › Pneumologia', 'questoes', 'Questões comentadas de tromboembolismo pulmonar.', $rs$# Tromboembolismo pulmonar
1. Mulher de 55 anos, no 4º dia de pós-operatório de artroplastia, com dispneia súbita, PA 78/45 mmHg por 20 minutos e ecocardiograma com VD dilatado e hipocinético. Qual é a conduta?
a) Angiotomografia antes de qualquer tratamento
*b) Trombólise sistêmica, se não houver contraindicação
c) Apenas heparina de baixo peso molecular
d) Filtro de veia cava como primeira opção
e) D-dímero para confirmar
> É TEP de alto risco (instável). Com disfunção de VD no eco, a trombólise está indicada.

2. Homem de 35 anos com dor pleurítica, probabilidade clínica baixa e D-dímero normal. Qual é a conduta?
*a) TEP afastado: investigar outras causas
b) Angiotomografia obrigatória
c) Anticoagular empiricamente por 3 meses
d) Cintilografia
e) Trombólise
> Em baixa probabilidade, o D-dímero normal exclui TEP com segurança.

3. Gestante de 28 semanas com TEP confirmado e estável. Qual é o tratamento?
a) Rivaroxabana
b) Varfarina
*c) Heparina de baixo peso molecular
d) Trombólise de rotina
e) Apenas observação
> Na gestação, a HBPM é a escolha. Varfarina é teratogênica e DOACs não são recomendados.$rs$, true, true);
delete from public.materials where kind = 'texto' and title = 'Mapa do Ciclo Clínico: o que estudar';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Mapa do Ciclo Clínico: o que estudar', 'Ciclo Clínico › Medicina Baseada em Evidências', 'texto', 'Todas as matérias do ciclo clínico e seus assuntos, por prioridade de prova.', $rs$O que estudar em cada matéria do Ciclo Clínico, por prioridade de prova.

> **Prioridade** é uma estimativa editorial com base no que mais aparece em provas de residência, Revalida e ENAMED: 🔴 cai muito · 🟡 cai às vezes · ⚪ cai pouco. ✅ = já tem resumo no site.

> Base: Matriz de Referência do Inep para Revalida e ENAMED (Portaria Inep nº 540/2020 e matriz comum de 2025), Diretrizes Curriculares Nacionais de Medicina e temas frequentes em provas de residência.

## Base clínica
### Semiologia e Propedêutica
- 🔴 Anamnese e exame físico geral
- 🔴 Sinais vitais
- 🔴 Exame cardiovascular: sopros e bulhas
- 🔴 Exame do aparelho respiratório
- 🔴 Exame do abdome
- 🔴 Exame neurológico
- 🟡 Semiologia da dor
- 🟡 Exame da pele e anexos
- 🟡 Exame osteoarticular
- 🟡 Linfonodos

### Patologia Especial
- 🔴 Neoplasias: classificação e estadiamento
- 🟡 Aterosclerose
- 🟡 Patologia hepática
- 🟡 Glomerulopatias (histologia)
- 🟡 Patologia pulmonar
- 🟡 Patologia do colo uterino

### Farmacologia Clínica
- 🔴 Antimicrobianos: espectro e escolha
- 🔴 Anti-hipertensivos
- 🔴 Anticoagulantes e antiagregantes
- 🔴 Analgesia e opioides
- 🟡 Interações medicamentosas
- 🟡 Ajuste de dose na doença renal
- 🟡 Corticoides
- 🟡 Prescrição na gestação e lactação

### Medicina Laboratorial
- 🔴 Hemograma
- 🔴 Gasometria arterial
- 🔴 Eletrólitos
- 🔴 Função renal e hepática
- 🔴 Sensibilidade, especificidade e valores preditivos
- 🟡 Marcadores de necrose miocárdica
- 🟡 Líquor
- 🟡 Urina tipo 1

### Diagnóstico por Imagem
- 🔴 Radiografia de tórax
- 🔴 Tomografia de crânio no AVC e trauma
- 🔴 Ultrassonografia point-of-care (FAST/eFAST)
- 🟡 Radiografia de abdome
- 🟡 Ressonância: indicações
- 🟡 Contraste e nefrotoxicidade

## Clínica Médica
### Cardiologia
- 🔴 Hipertensão arterial sistêmica ✅
- 🔴 Síndromes coronarianas agudas ✅
- 🔴 Insuficiência cardíaca ✅
- 🔴 Fibrilação atrial ✅
- 🔴 ECG básico
- 🔴 Dislipidemia e risco cardiovascular
- 🟡 Valvopatias
- 🟡 Endocardite infecciosa
- 🟡 Pericardite e tamponamento
- 🟡 Bradi e taquiarritmias
- ⚪ Síncope
- ⚪ Miocardiopatias

### Pneumologia
- 🔴 Asma ✅
- 🔴 DPOC ✅
- 🔴 Pneumonia adquirida na comunidade ✅
- 🔴 Tromboembolismo pulmonar ✅
- 🔴 Tuberculose
- 🟡 Derrame pleural
- 🟡 Nódulo pulmonar e câncer de pulmão
- 🟡 Espirometria
- ⚪ Doenças intersticiais
- ⚪ Apneia do sono

### Gastroenterologia
- 🔴 Doença do refluxo gastroesofágico
- 🔴 Doença ulcerosa péptica e H. pylori
- 🔴 Hemorragia digestiva alta e baixa
- 🔴 Pancreatite aguda
- 🔴 Câncer colorretal e rastreio
- 🟡 Doenças inflamatórias intestinais
- 🟡 Diarreia aguda e crônica
- 🟡 Síndrome do intestino irritável
- 🟡 Doença celíaca

### Hepatologia
- 🔴 Cirrose e suas complicações
- 🔴 Hepatites virais
- 🔴 Icterícia: abordagem
- 🟡 Doença hepática gordurosa (MASLD)
- 🟡 Hepatite alcoólica
- 🟡 Carcinoma hepatocelular
- ⚪ Insuficiência hepática aguda

### Nefrologia
- 🔴 Lesão renal aguda
- 🔴 Doença renal crônica
- 🔴 Distúrbios do sódio
- 🔴 Distúrbios do potássio
- 🔴 Distúrbios ácido-base
- 🔴 Síndrome nefrótica e nefrítica
- 🔴 Infecção urinária
- 🟡 Litíase renal
- 🟡 Doença renal do diabetes

### Endocrinologia e Metabologia
- 🔴 Diabetes mellitus tipo 2: diagnóstico e tratamento
- 🔴 Diabetes tipo 1 e insulinoterapia
- 🔴 Cetoacidose e estado hiperosmolar
- 🔴 Hipotireoidismo
- 🔴 Hipertireoidismo
- 🔴 Obesidade
- 🟡 Nódulo de tireoide
- 🟡 Insuficiência adrenal
- 🟡 Síndrome de Cushing
- 🟡 Hiperparatireoidismo e cálcio
- 🟡 Osteoporose
- ⚪ Hiperprolactinemia

### Hematologia
- 🔴 Anemias: abordagem
- 🔴 Anemia ferropriva
- 🔴 Anemias hemolíticas e falciforme
- 🔴 Trombofilias e TVP
- 🟡 Anemias megaloblásticas
- 🟡 Leucemias agudas
- 🟡 Linfomas
- 🟡 Mieloma múltiplo
- 🟡 Trombocitopenias (PTI, PTT)
- 🟡 Transfusão

### Oncologia
- 🔴 Rastreamento de câncer
- 🔴 Emergências oncológicas
- 🔴 Neutropenia febril
- 🟡 Síndromes paraneoplásicas
- ⚪ Princípios de quimioterapia

### Reumatologia
- 🔴 Artrite reumatoide
- 🔴 Lúpus eritematoso sistêmico
- 🔴 Gota
- 🔴 Febre reumática
- 🟡 Espondiloartrites
- 🟡 Vasculites
- 🟡 Osteoartrite
- 🟡 Fibromialgia
- 🟡 Artrite séptica

### Infectologia
- 🔴 Sepse e choque séptico
- 🔴 HIV/aids
- 🔴 Dengue, chikungunya e zika
- 🔴 Meningites
- 🔴 Sífilis
- 🔴 Tuberculose (tratamento)
- 🔴 Hanseníase
- 🔴 Profilaxia pós-exposição
- 🟡 Infecções relacionadas à assistência
- 🟡 Leishmanioses
- 🟡 Malária
- 🟡 Leptospirose
- 🟡 Vacinação do adulto

### Dermatologia
- 🔴 Lesões elementares
- 🔴 Câncer de pele
- 🔴 Hanseníase (pele)
- 🟡 Dermatites
- 🟡 Infecções de pele (piodermites, micoses)
- 🟡 Psoríase
- 🟡 Farmacodermias graves (SSJ/NET)

### Neurologia
- 🔴 AVC isquêmico e hemorrágico
- 🔴 Cefaleias
- 🔴 Epilepsia e estado de mal
- 🔴 Coma e rebaixamento de consciência
- 🟡 Demências
- 🟡 Doença de Parkinson
- 🟡 Síndrome de Guillain-Barré
- 🟡 Miastenia gravis
- ⚪ Esclerose múltipla

### Psiquiatria
- 🔴 Depressão
- 🔴 Transtornos de ansiedade
- 🔴 Risco de suicídio
- 🔴 Dependência química e abstinência alcoólica
- 🔴 Delirium
- 🟡 Transtorno bipolar
- 🟡 Esquizofrenia e psicoses
- 🟡 Psicofármacos
- ⚪ Transtornos alimentares

### Geriatria
- 🔴 Delirium no idoso
- 🟡 Avaliação geriátrica ampla
- 🟡 Quedas
- 🟡 Polifarmácia e critérios de Beers
- ⚪ Síndrome de fragilidade

### Alergia e Imunologia Clínica
- 🔴 Anafilaxia
- 🟡 Urticária e angioedema
- 🟡 Rinite alérgica
- ⚪ Alergia alimentar
- ⚪ Imunodeficiências primárias

### Nutrologia
- 🟡 Avaliação nutricional
- 🟡 Terapia nutricional enteral e parenteral
- 🟡 Síndrome de realimentação
- ⚪ Deficiências de vitaminas

### Cuidados Paliativos
- 🔴 Princípios e comunicação de más notícias (SPIKES)
- 🔴 Controle da dor (escada analgésica)
- 🟡 Controle de sintomas
- 🟡 Últimos dias de vida

### Genética Médica
- 🟡 Padrões de herança
- 🟡 Síndrome de Down
- 🟡 Triagem neonatal
- ⚪ Aconselhamento genético

## Saúde da Criança e da Mulher
### Pediatria
- 🔴 Crescimento e desenvolvimento
- 🔴 Aleitamento materno
- 🔴 Calendário vacinal
- 🔴 Infecções respiratórias (bronquiolite, pneumonia)
- 🔴 Diarreia e desidratação
- 🔴 Doenças exantemáticas
- 🔴 Emergências pediátricas (PALS)
- 🟡 Febre sem sinais localizatórios
- 🟡 Asma na criança ✅
- 🟡 Infecção urinária na criança
- 🟡 Maus-tratos
- 🟡 Anemia ferropriva na infância

### Neonatologia
- 🔴 Reanimação neonatal
- 🔴 Icterícia neonatal
- 🔴 Desconforto respiratório do RN
- 🔴 Infecções congênitas (TORCHS)
- 🟡 Sepse neonatal
- 🟡 Triagem neonatal
- 🟡 RN de mãe diabética

### Ginecologia
- 🔴 Sangramento uterino anormal
- 🔴 Anticoncepção
- 🔴 Rastreio do câncer do colo do útero
- 🔴 Infecções sexualmente transmissíveis e corrimentos
- 🔴 Síndrome dos ovários policísticos
- 🟡 Endometriose
- 🟡 Climatério e terapia hormonal
- 🟡 Amenorreias
- 🟡 Doença inflamatória pélvica
- ⚪ Infertilidade

### Obstetrícia
- 🔴 Pré-natal
- 🔴 Síndromes hipertensivas da gestação
- 🔴 Diabetes gestacional
- 🔴 Hemorragias da primeira metade
- 🔴 Hemorragias da segunda metade
- 🔴 Hemorragia pós-parto
- 🔴 Trabalho de parto e partograma
- 🔴 Prematuridade e rotura de membranas
- 🟡 Infecções na gestação
- 🟡 Vitalidade fetal
- 🟡 Puerpério

### Mastologia
- 🔴 Rastreamento do câncer de mama
- 🟡 Nódulos mamários
- 🟡 Câncer de mama: tratamento
- 🟡 Mastites

## Cirurgia
### Técnica Cirúrgica
- 🔴 Profilaxia antimicrobiana
- 🟡 Assepsia, antissepsia e paramentação
- 🟡 Fios e suturas
- 🟡 Cicatrização de feridas

### Anestesiologia
- 🔴 Avaliação pré-anestésica (ASA)
- 🟡 Anestésicos locais e toxicidade
- 🟡 Via aérea difícil
- 🟡 Hipertermia maligna

### Cirurgia Geral
- 🔴 Abdome agudo inflamatório (apendicite, colecistite)
- 🔴 Abdome agudo obstrutivo
- 🔴 Abdome agudo perfurativo e vascular
- 🔴 Hérnias da parede abdominal
- 🔴 Pré e pós-operatório
- 🟡 Resposta metabólica ao trauma
- 🟡 Complicações pós-operatórias

### Cirurgia do Aparelho Digestivo
- 🔴 Doenças das vias biliares
- 🟡 Câncer gástrico
- 🟡 Câncer de esôfago
- 🟡 Cirurgia bariátrica
- 🟡 Câncer de pâncreas

### Coloproctologia
- 🔴 Diverticulite
- 🟡 Doença hemorroidária
- 🟡 Fissura e fístula anal
- 🟡 Câncer colorretal (cirurgia)

### Cirurgia Vascular
- 🔴 Oclusão arterial aguda
- 🔴 Trombose venosa profunda
- 🟡 Doença arterial obstrutiva periférica
- 🟡 Aneurisma de aorta abdominal
- 🟡 Insuficiência venosa crônica

### Cirurgia Torácica
- 🔴 Pneumotórax
- 🔴 Trauma torácico
- 🟡 Drenagem torácica
- 🟡 Empiema

### Cirurgia Cardiovascular
- 🟡 Dissecção de aorta
- ⚪ Indicações de revascularização

### Cirurgia de Cabeça e Pescoço
- 🟡 Nódulo de tireoide (cirurgia)
- 🟡 Massas cervicais
- ⚪ Câncer de boca e laringe

### Cirurgia Plástica e Queimados
- 🔴 Queimaduras: cálculo e reposição
- 🟡 Úlceras por pressão
- ⚪ Enxertos e retalhos

### Cirurgia Pediátrica
- 🔴 Estenose hipertrófica de piloro
- 🔴 Invaginação intestinal
- 🟡 Hérnias e criptorquidia
- 🟡 Atresias e malformações

### Neurocirurgia
- 🔴 Trauma cranioencefálico
- 🔴 Hematomas extra e subdural
- 🟡 Hipertensão intracraniana
- 🟡 Trauma raquimedular

### Urologia
- 🔴 Hiperplasia prostática benigna
- 🔴 Câncer de próstata
- 🔴 Escroto agudo
- 🔴 Litíase urinária
- 🟡 Trauma urológico

### Ortopedia e Traumatologia
- 🔴 Fraturas: princípios
- 🔴 Fraturas expostas
- 🔴 Síndrome compartimental
- 🔴 Lombalgia
- 🟡 Ortopedia pediátrica (displasia do quadril)
- 🟡 Lesões ligamentares do joelho
- 🟡 Osteomielite

### Otorrinolaringologia
- 🔴 Otites
- 🔴 Rinossinusites
- 🔴 Faringoamigdalites
- 🟡 Epistaxe
- 🟡 Vertigem
- ⚪ Perda auditiva

### Oftalmologia
- 🔴 Olho vermelho
- 🟡 Glaucoma agudo
- 🟡 Retinopatia diabética e hipertensiva
- 🟡 Trauma ocular
- ⚪ Catarata

## Urgência, comunidade e medicina social
### Urgência e Emergência
- 🔴 Parada cardiorrespiratória (SBV e SAV)
- 🔴 Atendimento inicial ao politraumatizado (ABCDE)
- 🔴 Choque
- 🔴 Anafilaxia
- 🔴 Intoxicações exógenas
- 🔴 Emergências hipertensivas
- 🔴 Crise convulsiva
- 🔴 Dor torácica na emergência
- 🔴 Via aérea e intubação
- 🔴 Acidentes por animais peçonhentos
- 🟡 Afogamento

### Medicina Intensiva
- 🔴 Sepse na UTI
- 🔴 Ventilação mecânica básica
- 🔴 SDRA
- 🔴 Drogas vasoativas
- 🔴 Morte encefálica
- 🟡 Sedação e analgesia
- 🟡 Distúrbios eletrolíticos graves

### Medicina de Família e Comunidade
- 🔴 Princípios do SUS e da APS
- 🔴 Abordagem familiar (genograma, ecomapa)
- 🔴 Método clínico centrado na pessoa
- 🔴 Prevenção quaternária
- 🔴 Rastreamentos
- 🔴 Hipertensão e diabetes na APS
- 🟡 Saúde mental na APS
- 🟡 Visita domiciliar

### Medicina do Trabalho
- 🔴 Acidente de trabalho e CAT
- 🔴 Exposição a material biológico
- 🟡 Doenças ocupacionais (LER/DORT, pneumoconioses)
- 🟡 Saúde do trabalhador no SUS

### Medicina Legal e Deontologia
- 🔴 Código de Ética Médica
- 🔴 Atestado e declaração de óbito
- 🔴 Sigilo médico
- 🔴 Notificação compulsória
- 🔴 Violência sexual: atendimento
- 🟡 Traumatologia forense

### Medicina Baseada em Evidências
- 🔴 Tipos de estudo
- 🔴 Medidas de associação (RR, OR, NNT)
- 🔴 Testes diagnósticos
- 🟡 Vieses
- 🟡 Níveis de evidência
- 🟡 Leitura crítica de artigos
$rs$, true, true);
commit;
