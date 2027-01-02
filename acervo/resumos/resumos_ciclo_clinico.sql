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
delete from public.materials where kind = 'resumo' and title = 'ECG básico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('ECG básico', 'Ciclo Clínico › Cardiologia', 'resumo', 'Leitura sistemática do ECG: ritmo, frequência, eixo, intervalos, sobrecargas, bloqueios e isquemia.', $rs$## Papel e medidas
- **Quadradinho:** 1 mm = 0,04 s (40 ms) na horizontal; 0,1 mV na vertical.
- **Quadrado grande:** 5 mm = 0,20 s.
- **Derivações:** inferiores (DII, DIII, aVF), laterais (DI, aVL, V5, V6), septais (V1, V2), anteriores (V3, V4).

![Leitura do ECG em 8 passos](img/resumos/ecg-basico.svg)

## Eixo (regra rápida)
- **DI + e aVF +:** normal.
- **DI + e aVF −:** desvio para a esquerda (se DII negativo: < −30°, ex.: bloqueio divisional anterossuperior).
- **DI − e aVF +:** desvio para a direita (sobrecarga de VD, bloqueio divisional posteroinferior, TEP).

## Sobrecargas
- **Átrio direito:** P apiculada ≥ 2,5 mm em DII ("P pulmonale").
- **Átrio esquerdo:** P alargada ≥ 120 ms, bífida em DII; componente negativo em V1 (índice de Morris).
- **VE:** **Sokolow-Lyon** (S V1 + R V5 ou V6 ≥ 35 mm); **Cornell** (R aVL + S V3 > 28 mm H / > 20 mm M); padrão strain.
- **VD:** R > S em V1, desvio do eixo para a direita.

## Bloqueios
- **BRD:** QRS ≥ 120 ms, **rSR' em V1** ("orelha de coelho"), S empastado em DI e V6.
- **BRE:** QRS ≥ 120 ms, **R alargado e entalhado em DI, aVL, V5-V6**, ausência de q septal; **novo BRE** com dor torácica → avaliar como possível IAM (critérios de Sgarbossa).
- **BAV 1º grau:** PR > 200 ms fixo.
- **BAV 2º grau Mobitz I (Wenckebach):** PR aumenta até uma P não conduzir (geralmente nodal, benigno).
- **BAV 2º grau Mobitz II:** PR fixo com P bloqueada súbita (infranodal — **marca-passo**).
- **BAV total:** dissociação AV (P e QRS independentes) — marca-passo.

## Isquemia e infarto
- **Supra de ST** em ≥ 2 derivações contíguas: ≥ 1 mm (exceto V2-V3: ≥ 2 mm em homens ≥ 40 anos, ≥ 2,5 mm < 40 anos, ≥ 1,5 mm em mulheres).
- **Localização:** V1-V4 anterior (DA); DII, DIII, aVF inferior (CD); DI, aVL, V5-V6 lateral (circunflexa); supra em V3R-V4R = VD.
- **Equivalentes de IAM com supra:** BRE novo/Sgarbossa, **infra de V1-V3 (posterior)**, **padrão de De Winter**, supra em aVR com infra difuso (tronco/multiarterial).
- **Onda Q patológica:** ≥ 40 ms ou > 25% do R — necrose.

## Distúrbios eletrolíticos
- **Hipercalemia:** T apiculada → PR longo e P achatada → QRS alargado → sinusoidal.
- **Hipocalemia:** T achatada, **onda U**, QT(U) longo.
- **Hipercalcemia:** QT curto; **hipocalcemia:** QT longo.

## ⚠️ Pegadinhas
- **QT longo** (drogas: macrolídeos, quinolonas, antipsicóticos, ondansetrona) predispõe a **torsades de pointes**.
- **Pericardite:** supra de ST **difuso e côncavo** com **infra de PR**, sem imagem em espelho.
- **Síndrome de Brugada:** supra de ST em "sela/convexo" em V1-V2 com BRD — risco de morte súbita.
- **Wolff-Parkinson-White:** PR curto, **onda delta**, QRS alargado.

## 🎯 Como cai na prova
Supra de ST em DII, DIII e aVF com infra em DI e aVL. Diagnóstico: **IAM inferior** (coronária direita); pesquisar VD (V3R, V4R) antes de nitrato.

## 📚 Referências
- Samesima N et al. Diretriz da Sociedade Brasileira de Cardiologia sobre a Análise e Emissão de Laudos Eletrocardiográficos – 2022. Arq Bras Cardiol, 2022.
- Thygesen K et al. Fourth Universal Definition of Myocardial Infarction. Circulation, 2018.
- Goldberger AL. Clinical Electrocardiography: A Simplified Approach. 9ª ed. Elsevier, 2017.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: ECG básico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: ECG básico', 'Ciclo Clínico › Cardiologia', 'flashcards', 'Revisão rápida de ecg básico.', $rs$# ECG básico
Quadradinho do ECG :: 40 ms (0,04 s)
FC pelo ECG :: 300 ÷ quadrados grandes ou 1.500 ÷ quadradinhos
PR normal :: 120 a 200 ms
QRS alargado :: ≥ 120 ms
Eixo normal :: DI e aVF positivos
Critério de Sokolow-Lyon :: S V1 + R V5/V6 ≥ 35 mm
rSR' em V1 :: Bloqueio de ramo direito
BAV Mobitz II: conduta :: Marca-passo
Supra em DII, DIII, aVF :: IAM inferior (coronária direita)
Pericardite no ECG :: Supra difuso côncavo + infra de PR
Sinal precoce de hipercalemia :: Onda T apiculada
Onda delta :: Wolff-Parkinson-White
Onda U :: Hipocalemia$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: ECG básico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: ECG básico', 'Ciclo Clínico › Cardiologia', 'questoes', 'Questões comentadas de ecg básico.', $rs$# ECG básico
1. ECG com PR que aumenta progressivamente até uma onda P não ser conduzida, repetindo o ciclo. Qual é o diagnóstico?
*a) BAV de 2º grau Mobitz I
b) BAV de 2º grau Mobitz II
c) BAV de 1º grau
d) BAV total
e) Fibrilação atrial
> É o fenômeno de Wenckebach.

2. Homem com dor torácica há 1 hora. ECG: supra de ST de 3 mm em V1 a V4. Qual é a artéria mais provavelmente acometida?
a) Coronária direita
*b) Descendente anterior
c) Circunflexa
d) Tronco da coronária esquerda obrigatoriamente
e) Artéria do nó sinusal
> Parede anterior: descendente anterior.

3. Paciente renal crônico com K 7,2. Qual é o achado mais precoce esperado no ECG?
a) Onda U
*b) Onda T apiculada
c) QT curto
d) Onda delta
e) Supra de ST difuso
> A T apiculada é o primeiro sinal da hipercalemia.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Dislipidemia e risco cardiovascular';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Dislipidemia e risco cardiovascular', 'Ciclo Clínico › Cardiologia', 'resumo', 'Estratificação de risco (SBC 2025, com categoria de risco extremo), metas de LDL, estatinas e terapia combinada.', $rs$## Conceitos
- **LDL-c** é causal na aterosclerose: quanto mais baixo e por mais tempo, menor o risco ("quanto menor, melhor").
- **Não-HDL-c** (CT − HDL) e **apoB**: metas secundárias, úteis com triglicerídeos altos.
- **Lp(a):** medir ao menos uma vez na vida (risco genético independente).

![Metas de LDL-c (SBC 2025)](img/resumos/dislipidemia-e-risco-cardiovascular.svg)

## Estratificação (linhas gerais — SBC 2025)
- **Escore adotado:** **PREVENT** (risco em 10 anos) para pessoas sem doença aterosclerótica.
- **Categorias:** baixo, intermediário, alto, muito alto e **extremo** (novidade de 2025).
- **Risco muito alto:** doença aterosclerótica clínica (IAM, AVC isquêmico, doença arterial periférica) ou obstrução significativa em exame de imagem.
- **Risco extremo:** **múltiplos eventos** cardiovasculares maiores ou evento associado a ≥ 2 condições de alto risco.
- **Agravantes e exames de reclassificação:** escore de cálcio coronário, Lp(a), história familiar precoce, doenças inflamatórias.
- **Valores numéricos e critérios exatos:** confira o texto oficial (Arq Bras Cardiol 2025).

## Tratamento
- **Mudança de estilo de vida** para todos (dieta mediterrânea, atividade física, peso, cessar tabagismo).
- **Estatinas** são a base:
  - **alta intensidade** (redução ≥ 50%): atorvastatina 40 a 80 mg, rosuvastatina 20 a 40 mg;
  - moderada (30 a 50%): sinvastatina 20 a 40 mg, atorvastatina 10 a 20 mg, rosuvastatina 5 a 10 mg.
- **Terapia combinada desde o início** nos riscos alto, muito alto e extremo, conforme a diretriz: estatina + **ezetimiba**; se insuficiente, **anti-PCSK9** (alirocumabe, evolocumabe), inclisirana ou ácido bempedoico.
- **Triglicerídeos > 500 a 1.000 mg/dL:** risco de **pancreatite** → fibrato e dieta; ômega-3 (icosapente de etila) em casos selecionados.
- **Controle:** perfil lipídico e enzimas 4 a 12 semanas após início/ajuste.

## Efeitos adversos das estatinas
- **Mialgia** (queixa comum, frequentemente não causada pela estatina — efeito nocebo); **miopatia** e **rabdomiólise** (raras; CK > 10× LSN).
- **Elevação de transaminases** (geralmente leve); aumento discreto do risco de diabetes (benefício supera).
- **Interações:** fibrato (genfibrozila), macrolídeos, antifúngicos azólicos, ciclosporina.
- **Contraindicação:** gestação e lactação.

## ⚠️ Pegadinhas
- **Hipercolesterolemia familiar:** LDL ≥ 190 mg/dL — alto risco por si; rastrear familiares.
- **Jejum** não é obrigatório para perfil lipídico (exceto TG muito altos).
- **Hipotireoidismo, síndrome nefrótica, colestase** causam dislipidemia secundária — investigue.

## 🎯 Como cai na prova
Homem após IAM, LDL 110 em uso de rosuvastatina 20 mg. Conduta: **aumentar para alta intensidade máxima e associar ezetimiba**; meta < 50 mg/dL (ou < 40 se risco extremo).

## 📚 Referências
- Sociedade Brasileira de Cardiologia. Diretriz Brasileira de Dislipidemias e Prevenção da Aterosclerose – 2025. Arq Bras Cardiol, 2025;122(9):e20250640.
- Mach F et al. 2019 ESC/EAS Guidelines for the management of dyslipidaemias (e focused update 2025). Eur Heart J.
- Grundy SM et al. 2018 AHA/ACC Guideline on the Management of Blood Cholesterol. Circulation, 2019.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Dislipidemia e risco cardiovascular';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Dislipidemia e risco cardiovascular', 'Ciclo Clínico › Cardiologia', 'flashcards', 'Revisão rápida de dislipidemia e risco cardiovascular.', $rs$# Dislipidemia e risco cardiovascular
Meta de LDL no risco muito alto (SBC 2025) :: < 50 mg/dL
Meta de LDL no risco extremo (SBC 2025) :: < 40 mg/dL
Meta de LDL no risco alto :: < 70 mg/dL
Escore de risco adotado pela SBC 2025 :: PREVENT
Estatinas de alta intensidade :: Atorvastatina 40 a 80 mg; rosuvastatina 20 a 40 mg
Droga associada à estatina em 1º lugar :: Ezetimiba
Inibidores de PCSK9 :: Alirocumabe e evolocumabe
TG > 500 a 1.000: risco :: Pancreatite aguda
LDL ≥ 190 mg/dL :: Suspeita de hipercolesterolemia familiar
Lp(a): quando dosar :: Ao menos uma vez na vida
Estatina na gestação :: Contraindicada
Interação perigosa da estatina :: Genfibrozila, macrolídeos, azólicos, ciclosporina$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Dislipidemia e risco cardiovascular';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Dislipidemia e risco cardiovascular', 'Ciclo Clínico › Cardiologia', 'questoes', 'Questões comentadas de dislipidemia e risco cardiovascular.', $rs$# Dislipidemia e risco cardiovascular
1. Homem de 60 anos, 3 meses após IAM, com LDL de 95 mg/dL em uso de atorvastatina 80 mg. Qual é a conduta?
a) Manter, pois LDL < 100
*b) Associar ezetimiba para atingir a meta de risco muito alto
c) Trocar por sinvastatina 20 mg
d) Associar fibrato
e) Suspender a estatina
> Após evento, a meta é < 50 mg/dL (SBC 2025): associar ezetimiba.

2. Mulher com triglicerídeos de 1.400 mg/dL. Qual é a principal complicação a prevenir?
a) IAM imediato
*b) Pancreatite aguda
c) Nefrolitíase
d) Gota
e) Esteatose hepática aguda
> Hipertrigliceridemia grave é causa de pancreatite.

3. Paciente com LDL de 240 mg/dL, xantomas tendíneos e pai com IAM aos 45 anos. Qual é a hipótese?
*a) Hipercolesterolemia familiar
b) Hipotireoidismo obrigatoriamente
c) Dislipidemia mista leve
d) Síndrome metabólica
e) Colestase
> LDL ≥ 190, xantomas e história familiar precoce sugerem hipercolesterolemia familiar.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Valvopatias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Valvopatias', 'Ciclo Clínico › Cardiologia', 'resumo', 'Estenose e insuficiência aórtica e mitral: sopros, sinais, ecocardiograma, indicações de intervenção e febre reumática como causa.', $rs$## Princípios
- **Ecocardiograma** confirma o diagnóstico e quantifica a gravidade.
- **Intervenção** em geral quando a valvopatia é **grave e sintomática**, ou grave assintomática com disfunção ventricular/marcadores de mau prognóstico.
- **No Brasil,** a **febre reumática** ainda é causa importante (sobretudo mitral em jovens).

![Valvopatias: sopros](img/resumos/valvopatias.svg)

## Estenose aórtica
- **Causas:** degenerativa calcífica (idosos), valva bicúspide (jovens), reumática.
- **Sintomas clássicos:** **angina, síncope e dispneia (IC)** — após sintomas, sobrevida cai muito sem tratamento.
- **Grave:** área valvar < 1 cm², gradiente médio ≥ 40 mmHg, velocidade ≥ 4 m/s.
- **Tratamento:** troca valvar **cirúrgica** ou **TAVI** (implante transcateter — preferido em idosos e alto risco cirúrgico; decisão do Heart Team).
- **Evitar:** vasodilatadores potentes e hipovolemia (pré-carga-dependente).

## Insuficiência aórtica
- **Causas:** dilatação da raiz aórtica, bicúspide, reumática, endocardite; aguda: endocardite, **dissecção**.
- **Sinais:** PA divergente, pulso em martelo d'água (Corrigan), sinal de Musset (cabeça), Quincke (unha), Traube e Duroziez (femoral), sopro de Austin Flint.
- **Intervir:** grave sintomática ou com disfunção/dilatação do VE.

## Estenose mitral
- **Quase sempre reumática**; mais em mulheres jovens.
- **Sintomas:** dispneia, **hemoptise**, **FA** e embolia; piora na **gestação** e com taquicardia.
- **Tratamento:** betabloqueador (controlar FC), diurético, **anticoagulação se FA** (varfarina na estenose mitral moderada/grave — DOAC não indicado); **valvoplastia mitral por balão** se anatomia favorável (escore de Wilkins ≤ 8), senão cirurgia.

## Insuficiência mitral
- **Primária (valva):** prolapso, reumática, endocardite, rotura de cordoalha (aguda, pós-IAM).
- **Secundária (funcional):** dilatação do VE (miocardiopatia) — tratar a IC; MitraClip em selecionados.
- **Primária grave:** **plástica** (reparo) preferível à troca.

## Próteses
- **Mecânica:** durável; **anticoagulação com varfarina por toda a vida** (DOAC contraindicado).
- **Biológica:** sem anticoagulação crônica; degenera (10 a 15 anos); preferida em idosos e mulheres que desejam engravidar (debate).

## ⚠️ Pegadinhas
- **Manobras:** sopros do lado direito aumentam na inspiração (Rivero-Carvallo); o sopro da **cardiomiopatia hipertrófica** e do **prolapso mitral** aumenta com **Valsalva** e em pé.
- **DOAC** não é usado em prótese mecânica nem em estenose mitral moderada/grave com FA.
- **Profilaxia de febre reumática secundária** (penicilina benzatina) na valvopatia reumática.

## 🎯 Como cai na prova
Idoso com síncope ao esforço, sopro sistólico ejetivo em foco aórtico irradiado para carótidas e B2 hipofonética. Diagnóstico: **estenose aórtica grave sintomática** → troca valvar (cirurgia ou TAVI).

## 📚 Referências
- Tarasoutchi F et al. Atualização das Diretrizes Brasileiras de Valvopatias – 2020. Arq Bras Cardiol, 2020.
- Otto CM et al. 2020 ACC/AHA Guideline for the Management of Patients With Valvular Heart Disease. Circulation, 2021.
- ESC/EACTS Guidelines for the management of valvular heart disease, 2025 (conferir).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Valvopatias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Valvopatias', 'Ciclo Clínico › Cardiologia', 'flashcards', 'Revisão rápida de valvopatias.', $rs$# Valvopatias
Tríade da estenose aórtica :: Angina, síncope, dispneia
Sopro da estenose aórtica :: Sistólico ejetivo, foco aórtico, irradia para carótidas
Pulso parvus et tardus :: Estenose aórtica
Estenose aórtica grave: velocidade :: ≥ 4 m/s (gradiente médio ≥ 40)
TAVI :: Implante de valva aórtica transcateter
Pulso em martelo d'água :: Insuficiência aórtica
Causa principal de estenose mitral :: Febre reumática
Sopro da estenose mitral :: Ruflar diastólico com estalido de abertura e B1 hiperfonética
Tratamento da estenose mitral com anatomia favorável :: Valvoplastia por balão
Anticoagulante na prótese mecânica :: Varfarina (DOAC contraindicado)
Sopro que aumenta com Valsalva :: Cardiomiopatia hipertrófica e prolapso mitral
Insuficiência mitral primária grave: preferir :: Plástica (reparo)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Valvopatias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Valvopatias', 'Ciclo Clínico › Cardiologia', 'questoes', 'Questões comentadas de valvopatias.', $rs$# Valvopatias
1. Homem de 78 anos com síncope ao esforço, sopro sistólico ejetivo rude em foco aórtico irradiado para as carótidas. Eco: velocidade de 4,6 m/s. Qual é a conduta?
a) Observação com eco anual
b) Nitrato e vasodilatador
*c) Troca valvar aórtica (cirúrgica ou TAVI, conforme Heart Team)
d) Valvoplastia mitral
e) Apenas betabloqueador
> Estenose aórtica grave sintomática tem indicação de intervenção.

2. Mulher de 28 anos, com história de febre reumática, tem dispneia, hemoptise e ruflar diastólico com estalido de abertura. Está em FA. Qual anticoagulante é indicado?
a) Rivaroxabana
b) Apixabana
*c) Varfarina
d) AAS
e) Nenhum
> Na estenose mitral moderada/grave com FA, usa-se varfarina.

3. Qual sinal é típico da insuficiência aórtica grave?
a) Pulso parvus et tardus
*b) Pressão arterial divergente com pulso em martelo d'água
c) Estalido de abertura
d) B1 hiperfonética
e) Sopro que aumenta com Valsalva
> A regurgitação aumenta a pressão de pulso.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Endocardite infecciosa';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Endocardite infecciosa', 'Ciclo Clínico › Cardiologia', 'resumo', 'Critérios de Duke (revisão 2023), agentes por contexto, tratamento empírico, indicações cirúrgicas e profilaxia.', $rs$## Agentes por contexto
- **Staphylococcus aureus:** **principal agente atual**; agudo e agressivo; usuário de drogas IV (valva **tricúspide**), cateteres, hemodiálise.
- **Estreptococos do grupo viridans:** valva nativa com lesão prévia, após procedimento dentário; curso **subagudo**.
- **Enterococos:** idosos, manipulação geniturinária/gastrointestinal.
- **Streptococcus gallolyticus (bovis):** associado a **câncer colorretal** → colonoscopia.
- **Estafilococos coagulase-negativos:** **prótese precoce** (< 1 ano).
- **HACEK e fungos:** endocardite com hemocultura negativa; também Coxiella, Bartonella.

![Suspeita de endocardite](img/resumos/endocardite-infecciosa.svg)

## Critérios de Duke (ISCVID 2023 — resumo)
- **Maiores:**
  - **microbiológico:** hemoculturas positivas para agente típico em duas amostras (ou persistente); sorologia para Coxiella;
  - **imagem:** vegetação, abscesso, pseudoaneurisma, deiscência de prótese no eco, ou **PET-CT** com captação em prótese/valva; TC cardíaca.
- **Menores:** predisposição (valvopatia, prótese, drogas IV), **febre ≥ 38 °C**, **fenômenos vasculares** (embolia arterial, infarto pulmonar séptico, aneurisma micótico, hemorragia intracraniana, **lesões de Janeway**, hemorragia conjuntival), **fenômenos imunológicos** (**nódulos de Osler**, **manchas de Roth**, glomerulonefrite, fator reumatoide), evidência microbiológica que não preenche critério maior.
- **Definitiva:** 2 maiores; 1 maior + 3 menores; ou 5 menores.

## Tratamento (linhas gerais — confira o esquema local e o antibiograma)
- **Empírico (valva nativa, comunitária):** ampicilina + oxacilina + gentamicina, ou **vancomicina** + gentamicina/ceftriaxona conforme risco de MRSA.
- **Prótese:** vancomicina + gentamicina + **rifampicina** (estafilococo).
- **Duração:** **4 a 6 semanas** IV (esquemas orais de consolidação em pacientes estáveis — estudo POET).
- **Cirurgia precoce:** **IC** por disfunção valvar (principal indicação), infecção não controlada (abscesso, fístula, fungos, germes multirresistentes, bacteremia persistente), **prevenção de embolia** (vegetação > 10 mm com embolia, ou muito grande).

## Profilaxia (AHA/ESC)
- **Apenas em alto risco** (prótese valvar, endocardite prévia, cardiopatia congênita cianótica não corrigida) **e** procedimentos dentários com manipulação gengival/periapical.
- **Esquema:** amoxicilina 2 g VO 30 a 60 min antes (clindamicina não é mais recomendada na alergia; usar azitromicina/claritromicina ou doxiciclina).
- **Higiene oral** é a medida mais importante.

## ⚠️ Pegadinhas
- **Colher hemoculturas antes do antibiótico** (3 pares).
- **S. aureus em hemocultura** sempre merece eco.
- **Streptococcus gallolyticus** → colonoscopia.
- **Janeway** (indolor, palmas/plantas, vascular) × **Osler** (doloroso, polpas digitais, imunológico).

## 🎯 Como cai na prova
Usuário de drogas IV com febre, tosse e nódulos pulmonares múltiplos escavados; sopro em foco tricúspide. Diagnóstico: **endocardite tricúspide por S. aureus** com embolia séptica pulmonar.

## 📚 Referências
- Delgado V et al. 2023 ESC Guidelines for the management of endocarditis. Eur Heart J, 2023.
- Fowler VG et al. The 2023 Duke-International Society for Cardiovascular Infectious Diseases Criteria for Infective Endocarditis. Clin Infect Dis, 2023.
- Iversen K et al. Partial Oral versus Intravenous Antibiotic Treatment of Endocarditis (POET). N Engl J Med, 2019.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Endocardite infecciosa';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Endocardite infecciosa', 'Ciclo Clínico › Cardiologia', 'flashcards', 'Revisão rápida de endocardite infecciosa.', $rs$# Endocardite infecciosa
Agente mais comum atual de endocardite :: Staphylococcus aureus
Valva acometida no usuário de drogas IV :: Tricúspide
Endocardite subaguda após procedimento dentário :: Estreptococo viridans
Agente associado a câncer colorretal :: Streptococcus gallolyticus (bovis)
Prótese precoce: agente :: Estafilococo coagulase-negativo
Hemoculturas antes do antibiótico :: 3 pares
Diagnóstico definitivo (Duke) :: 2 maiores, 1 maior + 3 menores ou 5 menores
Nódulos de Osler :: Dolorosos, polpas digitais (imunológico)
Lesões de Janeway :: Indolores, palmas e plantas (vascular)
Principal indicação de cirurgia :: Insuficiência cardíaca por disfunção valvar
Profilaxia antes de dentista :: Só alto risco: amoxicilina 2 g 30 a 60 min antes
Duração do tratamento :: 4 a 6 semanas$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Endocardite infecciosa';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Endocardite infecciosa', 'Ciclo Clínico › Cardiologia', 'questoes', 'Questões comentadas de endocardite infecciosa.', $rs$# Endocardite infecciosa
1. Usuário de drogas injetáveis com febre há 10 dias, sopro holossistólico em borda esternal esquerda baixa que aumenta na inspiração e nódulos pulmonares escavados. Qual é o agente mais provável?
*a) Staphylococcus aureus
b) Streptococcus viridans
c) Enterococcus faecalis
d) HACEK
e) Candida
> Endocardite tricúspide com êmbolos sépticos pulmonares.

2. Paciente com endocardite por Streptococcus gallolyticus. Qual exame deve ser solicitado?
a) Endoscopia digestiva alta
*b) Colonoscopia
c) Cistoscopia
d) TC de crânio
e) Broncoscopia
> Associação com neoplasia colorretal.

3. Paciente com prótese valvar mecânica vai extrair um dente. Qual é a profilaxia recomendada?
a) Nenhuma
*b) Amoxicilina 2 g VO 30 a 60 minutos antes do procedimento
c) Ceftriaxona por 7 dias
d) Vancomicina por 14 dias
e) Clindamicina por 5 dias
> Prótese é alto risco; procedimento dentário com manipulação gengival tem indicação de profilaxia.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Pericardite e tamponamento cardíaco';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Pericardite e tamponamento cardíaco', 'Ciclo Clínico › Cardiologia', 'resumo', 'Diagnóstico de pericardite aguda, tratamento com AINE e colchicina, derrame pericárdico e tamponamento.', $rs$## Pericardite aguda
- **Causas:** a maioria é **viral/idiopática**; outras: tuberculose (importante no Brasil), pós-IAM (Dressler), uremia, neoplasia, autoimune, pós-cirurgia cardíaca.
- **Diagnóstico (≥ 2 de 4 critérios):** dor típica, atrito, alterações de ECG, derrame.
- **ECG:** supra de ST **difuso, côncavo**, **infra de PR**, sem imagem em espelho (exceto aVR e V1).
- **Exames:** PCR, troponina (se elevada: **miopericardite**), eco, radiografia.

![Pericardite × tamponamento](img/resumos/pericardite-e-tamponamento-cardiaco.svg)

## Tratamento
- **AINE:** ibuprofeno 600 mg 8/8 h ou **AAS** 750 a 1.000 mg 8/8 h (preferido pós-IAM), por 1 a 2 semanas com redução gradual; proteção gástrica.
- **Colchicina** 0,5 mg 1 a 2×/dia por **3 meses** (6 meses na recorrente): reduz recorrência pela metade.
- **Corticoide:** 2ª linha (contraindicação a AINE, autoimune); aumenta recorrência.
- **Internar se alto risco:** febre > 38 °C, derrame volumoso, tamponamento, ausência de resposta ao AINE em 1 semana, imunossupressão, anticoagulação, trauma, miopericardite.
- **Recorrente refratária:** anti-IL-1 (anacinra, rilonacepte).

## Tamponamento cardíaco
- **Fisiopatologia:** o líquido restringe o enchimento diastólico; o que importa é a **velocidade** de acúmulo, mais que o volume.
- **Tríade de Beck:** hipotensão, turgência jugular, bulhas abafadas.
- **Pulso paradoxal:** queda da PAS > 10 mmHg na inspiração.
- **ECG:** baixa voltagem e **alternância elétrica**.
- **Eco:** derrame com **colapso diastólico do átrio e ventrículo direitos**, veia cava pletórica.
- **Tratamento:** **pericardiocentese** guiada por eco (ou drenagem cirúrgica); volume como ponte; **evitar diuréticos e vasodilatadores** e cuidado com a ventilação com pressão positiva.
- **Trauma:** tamponamento traumático → cirurgia (pericardiocentese é só ponte).

## Pericardite constritiva
- **Pericárdio espessado/calcificado** (tuberculose, radioterapia, pós-cirurgia).
- **Sinais:** **sinal de Kussmaul** (jugular sobe na inspiração), **knock pericárdico**, ascite e edema desproporcionais.
- **Tratamento:** pericardiectomia.

## ⚠️ Pegadinhas
- **Corticoide de primeira linha** na pericardite viral aumenta recorrência.
- **Supra de ST com espelho** e convexo → pense em IAM, não pericardite.
- **Pulso paradoxal** também ocorre em asma grave e DPOC.

## 🎯 Como cai na prova
Jovem com dor torácica após gripe, que melhora sentado inclinado para a frente; ECG com supra difuso e infra de PR. Conduta: **AINE + colchicina por 3 meses**, ambulatorial se sem critérios de alto risco.

## 📚 Referências
- Adler Y et al. 2015 ESC Guidelines for the diagnosis and management of pericardial diseases. Eur Heart J, 2015.
- ESC 2025 Guidelines for the management of myocarditis and pericarditis (conferir).
- Imazio M et al. A Randomized Trial of Colchicine for Acute Pericarditis (ICAP). N Engl J Med, 2013.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Pericardite e tamponamento cardíaco';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Pericardite e tamponamento cardíaco', 'Ciclo Clínico › Cardiologia', 'flashcards', 'Revisão rápida de pericardite e tamponamento cardíaco.', $rs$# Pericardite e tamponamento cardíaco
Critérios de pericardite aguda :: ≥ 2: dor típica, atrito, ECG, derrame
ECG da pericardite :: Supra difuso côncavo + infra de PR
Posição que alivia a dor pericárdica :: Sentado, inclinado para a frente
Tratamento da pericardite aguda :: AINE/AAS + colchicina por 3 meses
Efeito da colchicina :: Reduz recorrência
Tríade de Beck :: Hipotensão, turgência jugular, bulhas abafadas
Pulso paradoxal :: Queda da PAS > 10 mmHg na inspiração
ECG do tamponamento :: Baixa voltagem e alternância elétrica
Tratamento do tamponamento :: Pericardiocentese
Sinal de Kussmaul :: Pericardite constritiva
Causa infecciosa importante no Brasil :: Tuberculose$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Pericardite e tamponamento cardíaco';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Pericardite e tamponamento cardíaco', 'Ciclo Clínico › Cardiologia', 'questoes', 'Questões comentadas de pericardite e tamponamento cardíaco.', $rs$# Pericardite e tamponamento cardíaco
1. Jovem de 25 anos com dor torácica há 2 dias, pior ao deitar e melhor ao inclinar-se para a frente, após quadro gripal. ECG: supra de ST difuso com infra de PR. Sem febre, sem derrame importante. Qual é o tratamento?
*a) Ibuprofeno e colchicina por 3 meses, ambulatorial
b) Prednisona 1 mg/kg como primeira linha
c) Cateterismo de urgência
d) Trombólise
e) Antibiótico empírico
> Pericardite aguda de baixo risco: AINE + colchicina.

2. Paciente com hipotensão, turgência jugular, bulhas abafadas e pulso paradoxal. ECG com alternância elétrica. Qual é a conduta?
a) Furosemida IV
b) Nitroglicerina
*c) Pericardiocentese guiada por ecocardiograma
d) Intubação imediata antes de qualquer medida
e) Trombólise
> Tamponamento cardíaco: drenar o pericárdio.

3. Paciente com tuberculose prévia tem ascite, edema e jugular que aumenta na inspiração. Qual é o diagnóstico mais provável?
a) Tamponamento agudo
*b) Pericardite constritiva
c) Cirrose
d) Insuficiência mitral
e) Síndrome nefrótica
> O sinal de Kussmaul é típico da constrição pericárdica.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Bradiarritmias e taquiarritmias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Bradiarritmias e taquiarritmias', 'Ciclo Clínico › Cardiologia', 'resumo', 'Abordagem pelo algoritmo ACLS: instabilidade, bradicardia (atropina, marca-passo), taquicardias de QRS estreito e largo.', $rs$## Primeiro passo: estável ou instável?
- **Instabilidade** causada pela arritmia: hipotensão, sinais de choque, **rebaixamento agudo da consciência**, **dor torácica isquêmica**, **insuficiência cardíaca aguda**.
- **Instável:** tratamento **elétrico** (cardioversão na taqui; marca-passo na bradi).
- **Estável:** tempo para ECG de 12 derivações e tratamento farmacológico.

![Arritmia com pulso: primeiro a estabilidade](img/resumos/bradiarritmias-e-taquiarritmias.svg)

## Bradiarritmias
- **Causas reversíveis:** hipercalemia, isquemia (IAM inferior), drogas (betabloqueador, bloqueador de cálcio, digoxina), hipotireoidismo, hipotermia, hipertensão intracraniana.
- **Atropina 1 mg IV** a cada 3 a 5 min (máx. 3 mg) — pouco eficaz em BAV infranodal (Mobitz II, BAV total com QRS largo).
- **Marca-passo transcutâneo** ou **infusão de dopamina ou adrenalina** se sem resposta.
- **Marca-passo definitivo:** BAV total, Mobitz II, doença do nó sinusal sintomática.

## Taquicardias de QRS estreito
- **Regular:** **taquicardia supraventricular por reentrada** (nodal — TRN, ou via acessória — TRAV), flutter atrial com condução fixa, taquicardia sinusal.
  - **Manobra vagal** (Valsalva modificada: elevar as pernas após o esforço — estudo REVERT) → **adenosina 6 mg** em bolus rápido com flush, depois **12 mg**.
  - Alternativa: bloqueador de cálcio (verapamil/diltiazem) ou betabloqueador.
  - Definitivo para TSV recorrente: **ablação por cateter**.
- **Irregular:** **fibrilação atrial** (ver resumo próprio), flutter com condução variável, taquicardia atrial multifocal (DPOC).

## Taquicardias de QRS largo
- **Considere taquicardia ventricular** até prova em contrário (sobretudo em cardiopata).
- **Estável:** **amiodarona** 150 mg IV em 10 min; procainamida; adenosina só se regular e monomórfica (pode ajudar no diagnóstico).
- **Torsades de pointes** (QT longo): **sulfato de magnésio 2 g IV**; corrigir K; suspender drogas que alongam o QT; overdrive.
- **FA pré-excitada (WPW):** irregular, QRS largo e variável → **evitar** adenosina, betabloqueador, bloqueador de cálcio, digoxina e amiodarona (podem acelerar a condução pela via acessória); **procainamida** ou cardioversão.

## Cardioversão
- **Sincronizada:** taquicardias com pulso (FA, flutter, TSV, TV monomórfica com pulso). Energias conforme o aparelho (bifásico).
- **Não sincronizada (desfibrilação):** FV, TV sem pulso, **TV polimórfica instável**.

## ⚠️ Pegadinhas
- **Taquicardia sinusal** não se cardioverte: trate a causa (febre, dor, hipovolemia).
- **Adenosina** em asmático grave: cuidado (broncoespasmo).
- **FA de início > 48 h** sem anticoagulação prévia: cardioversão eletiva só após ETE ou 3 semanas de anticoagulação (ver FA).

## 🎯 Como cai na prova
Jovem com palpitação súbita, FC 190, QRS estreito regular, PA 120/80. Conduta: **manobra vagal → adenosina 6 mg → 12 mg**.

## 📚 Referências
- American Heart Association. 2025 Guidelines for CPR and ECC — Adult Advanced Life Support (bradicardia e taquicardia com pulso).
- Page RL et al. 2015 ACC/AHA/HRS Guideline for the Management of Adult Patients With Supraventricular Tachycardia. Circulation, 2016.
- Appelboam A et al. Postural modification to the standard Valsalva manoeuvre (REVERT). Lancet, 2015.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Bradiarritmias e taquiarritmias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Bradiarritmias e taquiarritmias', 'Ciclo Clínico › Cardiologia', 'flashcards', 'Revisão rápida de bradiarritmias e taquiarritmias.', $rs$# Bradiarritmias e taquiarritmias
Critérios de instabilidade :: Hipotensão, choque, rebaixamento agudo, dor isquêmica, IC aguda
Taquicardia instável com pulso :: Cardioversão elétrica sincronizada
Bradicardia instável: 1ª droga :: Atropina 1 mg (máx. 3 mg)
Bradicardia sem resposta à atropina :: Marca-passo transcutâneo ou dopamina/adrenalina
TSV estável: sequência :: Manobra vagal → adenosina 6 mg → 12 mg
QRS largo em cardiopata :: Considerar TV
TV estável: droga :: Amiodarona 150 mg IV em 10 min
Tratamento da torsades de pointes :: Sulfato de magnésio 2 g IV
FA pré-excitada (WPW): evitar :: Adenosina, betabloqueador, bloqueador de cálcio, digoxina, amiodarona
FA pré-excitada: tratar com :: Procainamida ou cardioversão
Indicação de marca-passo definitivo :: BAV total, Mobitz II, doença do nó sinusal sintomática
TV polimórfica instável :: Desfibrilação (não sincronizada)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Bradiarritmias e taquiarritmias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Bradiarritmias e taquiarritmias', 'Ciclo Clínico › Cardiologia', 'questoes', 'Questões comentadas de bradiarritmias e taquiarritmias.', $rs$# Bradiarritmias e taquiarritmias
1. Mulher de 30 anos com palpitação súbita, FC 188 bpm, QRS estreito e regular, PA 118/76, sem dor. Manobra vagal sem sucesso. Qual é a próxima conduta?
*a) Adenosina 6 mg IV em bolus rápido
b) Cardioversão elétrica imediata
c) Amiodarona 300 mg em bolus
d) Atropina
e) Digoxina IV lenta
> TSV estável: adenosina após manobra vagal.

2. Idoso com FC 32 bpm, BAV total, PA 70/40 e confuso. Atropina 1 mg sem resposta. Qual é a conduta?
a) Aguardar e repetir a atropina até 10 mg
*b) Marca-passo transcutâneo (ou infusão de dopamina/adrenalina) e preparar marca-passo transvenoso
c) Adenosina
d) Amiodarona
e) Cardioversão sincronizada
> Bradicardia instável refratária à atropina.

3. Paciente com ECG de taquicardia irregular, de QRS largo e de morfologia variável, FC 240, com WPW conhecido. Qual droga deve ser evitada?
a) Procainamida
b) Cardioversão elétrica
*c) Verapamil
d) Ibutilida
e) Nenhuma, todas são seguras
> Bloqueadores do nó AV podem acelerar a condução pela via acessória e causar FV.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Síncope';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Síncope', 'Ciclo Clínico › Cardiologia', 'resumo', 'Classificação (reflexa, ortostática, cardíaca), sinais de alarme, exames iniciais e estratificação de risco.', $rs$## Definição
- **Síncope:** perda **transitória** da consciência por **hipoperfusão cerebral global**, de início rápido, curta duração e **recuperação completa e espontânea**.
- **Não é síncope:** convulsão, hipoglicemia, intoxicação, TCE com perda de consciência, AIT (raramente causa perda de consciência), pseudossíncope psicogênica.

![Tipos de síncope](img/resumos/sincope.svg)

## Avaliação inicial (para todos)
1. **História detalhada** (testemunhas): posição, gatilho, pródromo, duração, recuperação.
2. **Exame físico** com **PA deitado e em pé** (hipotensão ortostática) e ausculta (sopros).
3. **ECG de 12 derivações.**
- Com isso, o diagnóstico é feito em boa parte dos casos.

## Sinais de alto risco (sugerem causa cardíaca)
- **Síncope durante esforço** ou em decúbito.
- **Palpitações súbitas** antes do evento; **ausência de pródromo**.
- **Cardiopatia estrutural** ou doença coronariana conhecida; IC.
- **História familiar de morte súbita** precoce.
- **ECG alterado:** BAV de 2º grau Mobitz II ou BAV total, bradicardia sinusal < 40 bpm, bloqueio bifascicular, TV não sustentada, **QT longo ou curto, Brugada, pré-excitação**, onda épsilon (displasia arritmogênica), sinais de isquemia.
- **Sopro** de estenose aórtica ou CMH; hipotensão persistente; sangramento (Hb baixa).

## Diferenciar de convulsão
- **Favorece crise epiléptica:** mordedura lateral da língua, aura, **confusão pós-ictal prolongada**, movimentos tônico-clônicos prolongados, cabeça virada.
- **Síncope:** mioclonias breves podem ocorrer (síncope convulsiva), mas a **recuperação é rápida**; incontinência urinária ocorre em ambas.

## Exames complementares (guiados)
- **Ecocardiograma:** suspeita de cardiopatia estrutural.
- **Holter, monitor de eventos, monitor implantável:** suspeita arrítmica recorrente.
- **Teste ergométrico:** síncope ao esforço.
- **Tilt test:** síncope reflexa duvidosa.
- **Massagem do seio carotídeo:** > 40 anos com suspeita de hipersensibilidade.
- **TC de crânio e EEG:** **não** de rotina.

## Tratamento
- **Reflexa:** educação, evitar gatilhos, hidratação e sal, **manobras de contrapressão** (cruzar as pernas, apertar as mãos); medicamentos raramente.
- **Ortostática:** revisar drogas, hidratação, meias compressivas; fludrocortisona/midodrina em casos selecionados.
- **Cardíaca:** tratar a causa (marca-passo, CDI, troca valvar, ablação).

## ⚠️ Pegadinhas
- **Síncope ao esforço = investigar estenose aórtica, CMH e arritmias** antes de liberar.
- **TC de crânio de rotina** na síncope é desperdício.
- **Idoso com síncope e anti-hipertensivos:** revisar doses (ortostática).

## 🎯 Como cai na prova
Jovem que desmaia em pé em fila, com calor, náuseas e visão turva antes, recuperação rápida, ECG normal. Diagnóstico: **síncope vasovagal**; orientação e manobras de contrapressão, alta.

## 📚 Referências
- Brignole M et al. 2018 ESC Guidelines for the diagnosis and management of syncope. Eur Heart J, 2018.
- Shen WK et al. 2017 ACC/AHA/HRS Guideline for the Evaluation and Management of Patients With Syncope. Circulation, 2017.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Síncope';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Síncope', 'Ciclo Clínico › Cardiologia', 'flashcards', 'Revisão rápida de síncope.', $rs$# Síncope
Definição de síncope :: Perda transitória da consciência por hipoperfusão cerebral global, com recuperação espontânea
Tipo mais comum de síncope :: Reflexa (vasovagal)
Hipotensão ortostática :: Queda PAS ≥ 20 ou PAD ≥ 10 em pé
Avaliação inicial de toda síncope :: História, exame com PA ortostática e ECG
Síncope ao esforço :: Sugere causa cardíaca (estenose aórtica, CMH, arritmia)
Favorece crise epiléptica :: Mordedura lateral de língua, confusão pós-ictal prolongada
TC de crânio na síncope :: Não de rotina
Tratamento da vasovagal :: Educação, hidratação, manobras de contrapressão
Exame para síncope reflexa duvidosa :: Tilt test
Arritmia recorrente rara :: Monitor de eventos ou implantável$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Síncope';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Síncope', 'Ciclo Clínico › Cardiologia', 'questoes', 'Questões comentadas de síncope.', $rs$# Síncope
1. Jovem de 19 anos desmaia após ver sangue, com calor, sudorese e náusea antes; recupera-se em 30 segundos, sem confusão. ECG e exame normais. Qual é a conduta?
*a) Orientação, evitar gatilhos e manobras de contrapressão; alta
b) TC de crânio e EEG
c) Internação em UTI
d) Marca-passo
e) Anticonvulsivante
> Síncope vasovagal típica, de baixo risco.

2. Idoso tem síncope durante caminhada em subida, sem pródromo. Há sopro sistólico ejetivo em foco aórtico. Qual é a conduta?
a) Alta com orientação
*b) Internar e investigar causa cardíaca com ecocardiograma
c) Tilt test ambulatorial
d) EEG
e) Fludrocortisona
> Síncope ao esforço com sopro sugere estenose aórtica: alto risco.

3. Qual achado favorece crise epiléptica em vez de síncope?
a) Palidez antes do evento
b) Recuperação rápida
*c) Mordedura lateral da língua e confusão pós-ictal prolongada
d) Sudorese e náusea prévias
e) Ocorrência após ficar muito tempo em pé
> São marcadores clássicos de crise epiléptica.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Miocardiopatias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Miocardiopatias', 'Ciclo Clínico › Cardiologia', 'resumo', 'Dilatada, hipertrófica, restritiva, chagásica e arritmogênica: quadro, exames e tratamento.', $rs$## Dilatada
- **VE dilatado** com **disfunção sistólica**, sem doença coronariana ou valvar que explique.
- **Causas:** genética (~30%), **álcool**, pós-miocardite viral, quimioterapia (antraciclinas, trastuzumabe), **periparto**, taquicardiomiopatia, doença de Chagas.
- **Tratamento:** como IC de FE reduzida (4 pilares), tratar a causa, **CDI** conforme indicação, anticoagulação se trombo.

![Principais miocardiopatias](img/resumos/miocardiopatias.svg)

## Hipertrófica (CMH)
- **Genética** (autossômica dominante, sarcômero); hipertrofia ≥ 15 mm sem causa de sobrecarga.
- **Obstrução dinâmica da via de saída do VE** em parte dos pacientes.
- **Sopro sistólico** que **aumenta com Valsalva e ao ficar em pé** (menos pré-carga) e diminui ao agachar.
- **Principal causa de morte súbita em jovens atletas** em várias séries.
- **Tratamento:** **betabloqueador** ou bloqueador de cálcio não di-hidropiridínico; **mavacanteno** (inibidor de miosina) na obstrutiva sintomática; miectomia ou ablação septal alcoólica; **CDI** se alto risco de morte súbita; rastrear familiares.
- **Evitar:** vasodilatadores, nitratos, diuréticos em excesso e desidratação.

## Chagásica
- **Forma crônica cardíaca** em parte dos infectados, décadas após a infecção.
- **ECG clássico:** **bloqueio de ramo direito + bloqueio divisional anterossuperior**; extrassístoles, TV, BAV.
- **Eco:** **aneurisma apical** (trombo), disfunção segmentar.
- **Complicações:** IC, **morte súbita** (arritmias), **tromboembolismo**.
- **Tratamento:** IC, **amiodarona** para arritmias, **CDI/marca-passo** quando indicado, anticoagulação se trombo/AVC. **Benznidazol** na fase crônica tem benefício limitado na cardiopatia estabelecida (estudo BENEFIT); indicado em crianças e fase aguda/indeterminada conforme diretriz.
- **Notificação:** fase aguda é de notificação compulsória.

## Restritiva
- **Disfunção diastólica**, átrios grandes, VE não dilatado; **amiloidose** (sobretudo transtirretina em idosos — baixa voltagem no ECG com parede espessa no eco; tafamidis), sarcoidose, hemocromatose.
- **Diferenciar de pericardite constritiva** (tratável com pericardiectomia).

## Arritmogênica do VD
- **Substituição fibrogordurosa** do VD; **onda épsilon**, T invertida em V1-V3, TV com morfologia de BRE; morte súbita em jovens; evitar esporte competitivo.

## Outras
- **Takotsubo:** disfunção apical transitória após estresse, em mulheres pós-menopausa; simula IAM (coronárias sem obstrução).
- **Periparto:** IC no último mês da gestação até 5 meses após o parto; bromocriptina em casos selecionados.

## ⚠️ Pegadinhas
- **CMH + nitrato** pode causar síncope (piora a obstrução).
- **Chagas:** BRD + BDAS em paciente de área endêmica.
- **Amiloidose:** baixa voltagem no ECG com hipertrofia no eco ("dissociação").

## 🎯 Como cai na prova
Atleta de 17 anos com síncope ao esforço e sopro sistólico que aumenta com Valsalva. Diagnóstico: **cardiomiopatia hipertrófica**; afastar de esporte competitivo, eco, betabloqueador e avaliar CDI.

## 📚 Referências
- Arbelo E et al. 2023 ESC Guidelines for the management of cardiomyopathies. Eur Heart J, 2023.
- Marin-Neto JA et al. Diretriz da SBC sobre Diagnóstico e Tratamento de Pacientes com Cardiomiopatia da Doença de Chagas – 2023. Arq Bras Cardiol, 2023.
- Morillo CA et al. Randomized Trial of Benznidazole for Chronic Chagas' Cardiomyopathy (BENEFIT). N Engl J Med, 2015.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Miocardiopatias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Miocardiopatias', 'Ciclo Clínico › Cardiologia', 'flashcards', 'Revisão rápida de miocardiopatias.', $rs$# Miocardiopatias
Sopro da CMH :: Sistólico que aumenta com Valsalva e em pé
Herança da CMH :: Autossômica dominante
Droga a evitar na CMH obstrutiva :: Nitrato e vasodilatadores
Inibidor de miosina na CMH :: Mavacanteno
ECG clássico da cardiopatia chagásica :: BRD + bloqueio divisional anterossuperior
Achado do eco na doença de Chagas :: Aneurisma apical
Causas de miocardiopatia dilatada :: Genética, álcool, viral, quimioterapia, periparto, Chagas
Amiloidose cardíaca: pista :: Baixa voltagem no ECG com parede espessa no eco
Onda épsilon :: Displasia arritmogênica do VD
Takotsubo :: Disfunção apical transitória após estresse, coronárias normais
Periparto: janela :: Último mês da gestação até 5 meses após o parto$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Miocardiopatias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Miocardiopatias', 'Ciclo Clínico › Cardiologia', 'questoes', 'Questões comentadas de miocardiopatias.', $rs$# Miocardiopatias
1. Adolescente atleta com síncope durante o jogo. Sopro sistólico em borda esternal esquerda que aumenta com Valsalva e diminui ao agachar. Qual é o diagnóstico mais provável?
a) Estenose aórtica reumática
*b) Cardiomiopatia hipertrófica
c) Prolapso mitral benigno
d) Comunicação interventricular
e) Síndrome vasovagal
> O sopro dinâmico que aumenta com redução da pré-carga é típico da CMH obstrutiva.

2. Homem de 55 anos, natural de área endêmica, com palpitações; ECG com BRD e bloqueio divisional anterossuperior e eco com aneurisma apical. Qual é a hipótese?
*a) Cardiopatia chagásica crônica
b) Miocardiopatia hipertrófica
c) Amiloidose
d) Pericardite constritiva
e) Takotsubo
> Achados clássicos da doença de Chagas crônica.

3. Mulher de 70 anos com dor torácica e supra de ST após a morte do marido. Cateterismo sem lesões e ventriculografia com balonamento apical. Qual é o diagnóstico?
a) IAM com supra
*b) Síndrome de Takotsubo
c) Miocardiopatia chagásica
d) Pericardite
e) Dissecção de aorta
> Disfunção apical transitória após estresse emocional com coronárias normais.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Dissecção de aorta';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Dissecção de aorta', 'Ciclo Clínico › Cirurgia Cardiovascular', 'resumo', 'Classificação de Stanford e DeBakey, quadro clínico, diagnóstico por angiotomografia, controle de FC e PA e indicação cirúrgica.', $rs$## Fisiopatologia e fatores de risco
- **Rotura da íntima** com formação de **falsa luz** na camada média.
- **Fatores de risco:** **hipertensão** (o principal), **síndrome de Marfan** e outras doenças do tecido conjuntivo (Ehlers-Danlos vascular, Loeys-Dietz), **valva aórtica bicúspide**, **cocaína**, gestação, aneurisma prévio, cirurgia/cateterismo, trauma.

## Classificação
- **Stanford A:** envolve a **aorta ascendente** (independentemente de onde começa) → **cirurgia de emergência**.
- **Stanford B:** **não** envolve a ascendente → tratamento **clínico** (endoprótese se complicada).
- **DeBakey:** I (ascendente e descendente), II (só ascendente), III (só descendente).

![Dissecção aguda de aorta](img/resumos/disseccao-de-aorta.svg)

## Quadro clínico
- **Dor súbita, intensa, "rasgando"**, máxima desde o início, irradiando para o **dorso** e migrando.
- **Déficit ou assimetria de pulsos** e de PA entre os membros (> 20 mmHg).
- **Complicações:** **insuficiência aórtica aguda** (sopro diastólico), **tamponamento**, IAM (geralmente inferior — coronária direita), AVC, isquemia mesentérica, renal ou de membros, paraplegia, choque.
- **Radiografia:** alargamento do mediastino (pode ser normal).
- **D-dímero < 500** reduz a probabilidade em risco baixo (ajuda a excluir).

## Diagnóstico
- **Angiotomografia de aorta:** exame de escolha no estável.
- **Ecocardiograma transesofágico:** no instável, à beira do leito.
- **Escore de risco (ADD-RS):** condições de alto risco, características da dor e achados do exame.

## Tratamento
- **Analgesia com opioide.**
- **Betabloqueador IV primeiro** (esmolol, metoprolol, labetalol) — meta **FC ≤ 60 bpm** — para reduzir o estresse de cisalhamento (dP/dt).
- **Depois vasodilatador** (nitroprussiato) se a PAS continuar alta — meta **PAS 100 a 120 mmHg**.
- **Tipo A:** **cirurgia de emergência** (mortalidade de ~1 a 2% por hora nas primeiras horas sem cirurgia).
- **Tipo B não complicada:** clínico; **TEVAR** se complicada (má perfusão, rotura, dor refratária, expansão).

## ⚠️ Pegadinhas
- **Vasodilatador antes do betabloqueador** causa taquicardia reflexa e piora a dissecção.
- **Trombólise** em dissecção confundida com IAM é catastrófica — sempre considerar antes de trombolisar IAM inferior com dor atípica.
- **Anticoagulação e antiagregação** são contraindicadas.

## 🎯 Como cai na prova
Hipertenso com dor torácica súbita "rasgando" irradiada para o dorso, PA 180/100 no braço direito e 140/80 no esquerdo, mediastino alargado. Próximos passos: **angiotomografia, betabloqueador IV** e, se tipo A, **cirurgia**.

## 📚 Referências
- Mazzolai L et al. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases. Eur Heart J, 2024.
- Isselbacher EM et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation, 2022.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Dissecção de aorta';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Dissecção de aorta', 'Ciclo Clínico › Cirurgia Cardiovascular', 'flashcards', 'Revisão rápida de dissecção de aorta.', $rs$# Dissecção de aorta
Principal fator de risco de dissecção de aorta :: Hipertensão arterial
Stanford A :: Envolve a aorta ascendente → cirurgia de emergência
Stanford B :: Poupa a ascendente → tratamento clínico
Característica da dor :: Súbita, lancinante, máxima no início, irradia ao dorso
Exame de escolha no estável :: Angiotomografia de aorta
Exame no instável :: Ecocardiograma transesofágico
1ª droga na dissecção :: Betabloqueador IV (FC ≤ 60)
Meta de PAS :: 100 a 120 mmHg
Por que não começar pelo vasodilatador :: Taquicardia reflexa
Tipo B complicada :: Endoprótese (TEVAR)
Doença genética associada :: Síndrome de Marfan
IAM associado à dissecção :: Inferior (coronária direita)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Dissecção de aorta';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Dissecção de aorta', 'Ciclo Clínico › Cirurgia Cardiovascular', 'questoes', 'Questões comentadas de dissecção de aorta.', $rs$# Dissecção de aorta
1. Homem hipertenso com dor torácica súbita e lancinante irradiada para o dorso. PA 190/110 no braço direito e 150/90 no esquerdo. Angiotomografia: dissecção envolvendo a aorta ascendente. Qual é a conduta?
*a) Betabloqueador IV, controle pressórico e cirurgia de emergência
b) Trombólise
c) Tratamento clínico exclusivo
d) Heparina plena
e) Nitroprussiato isolado sem betabloqueador
> Stanford A: controle de FC e PA e cirurgia de emergência.

2. No controle inicial da dissecção de aorta, a primeira droga deve ser:
a) Nitroprussiato
*b) Betabloqueador IV
c) Hidralazina
d) Furosemida
e) Nifedipino sublingual
> Reduz FC e dP/dt antes de vasodilatar.

3. Dissecção de aorta restrita à aorta descendente, sem má perfusão e com dor controlada. Qual é o tratamento?
a) Cirurgia aberta de emergência
*b) Tratamento clínico com controle de FC e PA
c) Trombólise
d) Alta sem medicação
e) Anticoagulação plena
> Stanford B não complicada: tratamento clínico.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Revascularização miocárdica: quando angioplastia e quando cirurgia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Revascularização miocárdica: quando angioplastia e quando cirurgia', 'Ciclo Clínico › Cirurgia Cardiovascular', 'resumo', 'Indicações de revascularização na doença coronariana crônica, escolha entre ICP e cirurgia (CRM) e enxertos.', $rs$## Objetivos da revascularização
- **Aliviar sintomas** (angina refratária ao tratamento clínico otimizado).
- **Melhorar sobrevida** em anatomias de alto risco.
- **No paciente estável**, o tratamento clínico otimizado é a base: em muitos casos a revascularização não reduz mortalidade em relação a ele (estudo ISCHEMIA).

## Quando revascularizar para prognóstico (doença crônica)
- **Lesão de tronco da coronária esquerda** significativa.
- **Doença multiarterial** com disfunção do VE, sobretudo com **diabetes**.
- **Lesão proximal da descendente anterior** com isquemia extensa.

![ICP × cirurgia (CRM)](img/resumos/revascularizacao-miocardica-quando-angioplastia-e-quando-cirurgia.svg)

## Angioplastia (ICP)
- **Stents farmacológicos** são o padrão.
- **Dupla antiagregação** (AAS + inibidor de P2Y12) por tempo definido (em geral 6 meses na estável; 12 meses na SCA), depois simples, individualizando o risco de sangramento.
- **Reestenose e trombose de stent** são as complicações tardias.

## Cirurgia de revascularização (CRM)
- **Enxertos:**
  - **artéria torácica interna esquerda para a descendente anterior** — melhor patência (> 90% em 10 anos) e benefício de sobrevida;
  - artéria radial;
  - veia safena (menor patência a longo prazo).
- **Vantagem no diabético multiarterial** (estudo FREEDOM) e no escore SYNTAX alto.
- **Complicações:** FA pós-operatória (comum), AVC, infecção esternal, disfunção renal, sangramento.

## Na síndrome coronariana aguda
- **IAM com supra:** **ICP primária** em até 120 min do diagnóstico (ou trombólise se não disponível).
- **SCA sem supra de alto risco:** estratégia invasiva precoce (< 24 h); muito alto risco (instabilidade, dor refratária): < 2 h.

## ⚠️ Pegadinhas
- **Angina estável com boa resposta ao tratamento clínico** não exige revascularização de rotina.
- **Diabético multiarterial:** CRM tende a ser melhor que ICP.
- **A decisão é do Heart Team**, com participação do paciente.

## 🎯 Como cai na prova
Diabético com lesão em três vasos e SYNTAX alto, FE 40%. Melhor estratégia: **cirurgia de revascularização** com artéria torácica interna para a DA.

## 📚 Referências
- Vrints C et al. 2024 ESC Guidelines for the management of chronic coronary syndromes. Eur Heart J, 2024.
- Lawton JS et al. 2021 ACC/AHA/SCAI Guideline for Coronary Artery Revascularization. Circulation, 2022.
- Maron DJ et al. Initial Invasive or Conservative Strategy for Stable Coronary Disease (ISCHEMIA). N Engl J Med, 2020; Farkouh ME et al. FREEDOM. N Engl J Med, 2012.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Revascularização miocárdica: quando angioplastia e quando cirurgia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Revascularização miocárdica: quando angioplastia e quando cirurgia', 'Ciclo Clínico › Cirurgia Cardiovascular', 'flashcards', 'Revisão rápida de revascularização miocárdica: quando angioplastia e quando cirurgia.', $rs$# Revascularização miocárdica: quando angioplastia e quando cirurgia
Melhor enxerto na CRM :: Artéria torácica interna esquerda para a DA
Diabético multiarterial: preferir :: Cirurgia (estudo FREEDOM)
Quem decide a revascularização :: Heart Team com o paciente
Lesão que indica revascularização para prognóstico :: Tronco da coronária esquerda
Estudo ISCHEMIA :: Estratégia invasiva não reduziu mortalidade na DAC estável
Complicação comum após CRM :: Fibrilação atrial
Dupla antiagregação após stent na DAC estável :: Em geral 6 meses
Dupla antiagregação após SCA :: Em geral 12 meses
IAM com supra: reperfusão preferida :: ICP primária em até 120 min
Escore de complexidade anatômica :: SYNTAX$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Revascularização miocárdica: quando angioplastia e quando cirurgia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Revascularização miocárdica: quando angioplastia e quando cirurgia', 'Ciclo Clínico › Cirurgia Cardiovascular', 'questoes', 'Questões comentadas de revascularização miocárdica: quando angioplastia e quando cirurgia.', $rs$# Revascularização miocárdica: quando angioplastia e quando cirurgia
1. Diabético de 62 anos com angina, lesões graves em três vasos (SYNTAX alto) e FE de 40%. Qual estratégia de revascularização é mais indicada?
*a) Cirurgia de revascularização miocárdica
b) Angioplastia com stent farmacológico em todos os vasos
c) Apenas tratamento clínico, sem discussão
d) Trombólise
e) Angioplastia apenas da lesão mais grave
> Diabético multiarterial com anatomia complexa se beneficia mais da cirurgia.

2. Qual enxerto tem maior patência a longo prazo na CRM?
a) Veia safena
*b) Artéria torácica interna esquerda
c) Veia cefálica
d) Artéria gastroepiploica
e) Prótese de PTFE
> A artéria torácica interna para a DA tem patência > 90% em 10 anos.

3. Paciente com angina estável bem controlada com tratamento clínico otimizado e lesão uniarterial em artéria não proximal. Qual é a conduta?
a) Angioplastia obrigatória
b) Cirurgia de urgência
*c) Manter o tratamento clínico otimizado
d) Trombólise eletiva
e) Transplante cardíaco
> Revascularização não é obrigatória na doença estável controlada sem anatomia de alto risco.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Derrame pleural e empiema';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Derrame pleural e empiema', 'Ciclo Clínico › Pneumologia', 'resumo', 'Critérios de Light, transudato × exsudato, derrame parapneumônico complicado, empiema e drenagem.', $rs$## Avaliação inicial
- **Exame:** macicez, redução do frêmito e do murmúrio.
- **Radiografia:** velamento do seio costofrênico (≥ 200 mL no PA; ≥ 50 mL no perfil); **ultrassom** é mais sensível e guia a punção.
- **Derrame bilateral em paciente com IC típica**: pode-se tratar a IC e observar; puncionar se atípico, febre ou dor.

![Derrame pleural: abordagem](img/resumos/derrame-pleural-e-empiema.svg)

## Análise do líquido
- **Bioquímica:** proteína, LDH, glicose, pH; **celularidade** e diferencial; Gram e cultura; **citologia oncológica**; **ADA** (tuberculose).
- **Aspecto:** purulento (empiema), hemorrágico (câncer, TEP, trauma), leitoso (quilotórax — triglicerídeos > 110 mg/dL).
- **Hemotórax:** hematócrito do líquido > 50% do sérico.

## Transudato × exsudato
- **Transudato** (pressão hidrostática/oncótica): **IC** (o mais comum), cirrose (hidrotórax hepático, mais à direita), síndrome nefrótica, hipoalbuminemia, diálise peritoneal.
- **Exsudato** (inflamação/lesão pleural): **parapneumônico**, **neoplasia** (pulmão, mama, linfoma), **tuberculose**, TEP, pancreatite (amilase alta), doenças autoimunes.
- **Diurético** pode transformar transudato em "falso exsudato": use o **gradiente de albumina soro-líquido > 1,2** (indica transudato).

## Tuberculose pleural
- **Exsudato linfocítico**, **ADA elevada** (> 40 U/L sugere), baixo rendimento da baciloscopia/cultura do líquido; **biópsia pleural** (granuloma) confirma.
- **Tratamento:** esquema da tuberculose (RHZE).

## Derrame parapneumônico e empiema
- **Simples:** pequeno, pH > 7,2, glicose normal — só antibiótico.
- **Complicado:** **pH < 7,2**, **glicose < 60 mg/dL**, LDH > 1.000, **Gram ou cultura positivos**, loculações no ultrassom → **drenagem torácica**.
- **Empiema:** **pus franco** → drenagem.
- **Loculado:** **fibrinolítico intrapleural (alteplase + dornase — estudo MIST-2)** ou **videotoracoscopia** (decorticação).
- **Antibiótico:** cobrir anaeróbios (ex.: amoxicilina-clavulanato ou ceftriaxona + metronidazol), por semanas.

## Derrame neoplásico
- **Recorrente e sintomático:** **pleurodese** (talco) ou **cateter pleural de longa permanência**.

## ⚠️ Pegadinhas
- **Tirar mais de 1,5 L de uma vez** aumenta o risco de **edema de reexpansão**.
- **Derrame com pH < 7,2** em pneumonia = drenar.
- **Líquido hemorrágico** em não traumatizado: pense em neoplasia ou TEP.

## 🎯 Como cai na prova
Paciente com pneumonia e derrame: pH 7,05, glicose 40, LDH 1.500. Diagnóstico: **derrame parapneumônico complicado** → **drenagem torácica** + antibiótico.

## 📚 Referências
- Roberts ME et al. British Thoracic Society Guideline for pleural disease. Thorax, 2023.
- Light RW. Pleural Diseases. 6ª ed. Lippincott, 2013.
- Rahman NM et al. Intrapleural use of tissue plasminogen activator and DNase in pleural infection (MIST-2). N Engl J Med, 2011.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Derrame pleural e empiema';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Derrame pleural e empiema', 'Ciclo Clínico › Pneumologia', 'flashcards', 'Revisão rápida de derrame pleural e empiema.', $rs$# Derrame pleural e empiema
Critérios de Light :: Proteína P/S > 0,5; LDH P/S > 0,6; LDH > 2/3 do limite sérico
Causa mais comum de transudato :: Insuficiência cardíaca
Causa mais comum de exsudato :: Parapneumônico
Falso exsudato por diurético: como resolver :: Gradiente de albumina soro-líquido > 1,2 = transudato
ADA pleural alta :: Tuberculose pleural
Derrame parapneumônico complicado :: pH < 7,2, glicose < 60, LDH > 1.000, Gram/cultura +
Empiema :: Pus na pleura → drenagem
Derrame loculado :: Fibrinolítico intrapleural ou videotoracoscopia
Quilotórax :: Triglicerídeos > 110 mg/dL no líquido
Hemotórax :: Ht do líquido > 50% do sérico
Limite de retirada por punção :: Cerca de 1,5 L (edema de reexpansão)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Derrame pleural e empiema';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Derrame pleural e empiema', 'Ciclo Clínico › Pneumologia', 'questoes', 'Questões comentadas de derrame pleural e empiema.', $rs$# Derrame pleural e empiema
1. Derrame pleural com proteína líquido/soro 0,7 e LDH líquido/soro 0,8. Como se classifica?
a) Transudato
*b) Exsudato
c) Quilotórax
d) Hemotórax
e) Impossível classificar
> Basta um critério de Light para exsudato.

2. Paciente com pneumonia tem derrame com pH 7,0, glicose 35 mg/dL e Gram com cocos gram-positivos. Qual é a conduta?
a) Apenas antibiótico
*b) Drenagem torácica e antibiótico
c) Toracocentese de alívio e alta
d) Pleurodese
e) Corticoide
> Derrame parapneumônico complicado exige drenagem.

3. Jovem com derrame pleural exsudativo linfocítico e ADA de 80 U/L. Qual é a hipótese principal?
a) Insuficiência cardíaca
*b) Tuberculose pleural
c) Derrame parapneumônico
d) Síndrome nefrótica
e) Cirrose
> Exsudato linfocítico com ADA alta sugere tuberculose.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Nódulo pulmonar e câncer de pulmão';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Nódulo pulmonar e câncer de pulmão', 'Ciclo Clínico › Pneumologia', 'resumo', 'Avaliação do nódulo solitário, rastreio com TC de baixa dose, tipos histológicos, estadiamento e síndromes associadas.', $rs$## Nódulo pulmonar solitário
- **Definição:** opacidade arredondada **≤ 3 cm** circundada por parênquima; **> 3 cm = massa** (alta chance de câncer).
- **Probabilidade de câncer:** idade, tabagismo, tamanho, espiculação, lobo superior, enfisema (calculadoras de Brock/Mayo).
- **Nódulos subsólidos (vidro fosco):** crescimento lento; seguimento mais longo (até 5 anos).

![Nódulo pulmonar: benigno × maligno](img/resumos/nodulo-pulmonar-e-cancer-de-pulmao.svg)

## Rastreio de câncer de pulmão
- **TC de baixa dose anual** reduziu mortalidade (NLST, NELSON).
- **Critérios internacionais (USPSTF 2021):** 50 a 80 anos, **≥ 20 maços-ano**, fumante atual ou que parou há < 15 anos.
- **No Brasil,** a oferta no SUS é limitada e discutida; confira a recomendação vigente.

## Tipos histológicos
| Tipo | Características |
|---|---|
| **Adenocarcinoma** | **Mais comum** (inclusive em não fumantes e mulheres); periférico; mutações tratáveis (EGFR, ALK, ROS1, KRAS) |
| **Escamoso** | Central; tabagismo; **hipercalcemia (PTHrP)**; cavitação |
| **Pequenas células** | Central, muito agressivo; **SIADH, Cushing ectópico, Lambert-Eaton**; geralmente já disseminado |
| **Grandes células** | Periférico, indiferenciado |

## Quadro e complicações
- **Sintomas:** tosse, hemoptise, emagrecimento, dor torácica, dispneia; muitos já avançados ao diagnóstico.
- **Tumor de Pancoast (ápice):** **síndrome de Horner** (ptose, miose, anidrose) + dor no ombro/braço (plexo braquial).
- **Síndrome da veia cava superior:** edema de face e membros superiores, circulação colateral (ver emergências oncológicas).
- **Metástases:** cérebro, ossos, fígado, adrenais.

## Estadiamento e tratamento (linhas gerais)
- **TNM (8ª/9ª edição)** com TC, **PET-CT**, RM de crânio e amostragem mediastinal (EBUS).
- **Não pequenas células inicial (I-II):** **ressecção cirúrgica** (lobectomia) ± quimioterapia adjuvante; radioterapia estereotáxica se inoperável.
- **Localmente avançado (III):** quimiorradioterapia seguida de **imunoterapia** (durvalumabe), ou cirurgia em selecionados.
- **Metastático:** **terapia-alvo** se mutação (osimertinibe para EGFR, alectinibe para ALK), **imunoterapia** (anti-PD-1/PD-L1) conforme PD-L1, quimioterapia.
- **Pequenas células:** quimioterapia + imunoterapia; radioterapia torácica na doença limitada.
- **Cessar tabagismo** em todas as fases.

## ⚠️ Pegadinhas
- **Calcificação em pipoca** = hamartoma (benigno).
- **Lambert-Eaton** melhora com esforço repetido (diferente da miastenia).
- **Adenocarcinoma** é o tipo mais comum, não o escamoso.

## 🎯 Como cai na prova
Tabagista com ptose, miose e anidrose à direita e dor no braço. Diagnóstico: **tumor de Pancoast** (ápice pulmonar) com síndrome de Horner.

## 📚 Referências
- MacMahon H et al. Guidelines for Management of Incidental Pulmonary Nodules Detected on CT Images: Fleischner Society 2017. Radiology, 2017.
- US Preventive Services Task Force. Screening for Lung Cancer. JAMA, 2021.
- National Lung Screening Trial Research Team. N Engl J Med, 2011; de Koning HJ et al. NELSON. N Engl J Med, 2020.
- NCCN Guidelines: Non-Small Cell Lung Cancer (versão vigente).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Nódulo pulmonar e câncer de pulmão';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Nódulo pulmonar e câncer de pulmão', 'Ciclo Clínico › Pneumologia', 'flashcards', 'Revisão rápida de nódulo pulmonar e câncer de pulmão.', $rs$# Nódulo pulmonar e câncer de pulmão
Nódulo × massa :: Nódulo ≤ 3 cm; massa > 3 cm
Calcificação em pipoca :: Hamartoma
Tipo histológico mais comum de câncer de pulmão :: Adenocarcinoma
Câncer de pulmão com hipercalcemia :: Escamoso (PTHrP)
Câncer de pulmão com SIADH :: Pequenas células
Síndrome de Horner :: Ptose, miose, anidrose
Tumor de Pancoast :: Ápice pulmonar; Horner e dor no braço
Rastreio (USPSTF 2021) :: TC baixa dose 50 a 80 anos, ≥ 20 maços-ano
Nódulo sólido estável por :: 2 anos sugere benignidade
Mutação com terapia-alvo :: EGFR, ALK, ROS1
Lambert-Eaton :: Fraqueza proximal que melhora com esforço; pequenas células$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Nódulo pulmonar e câncer de pulmão';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Nódulo pulmonar e câncer de pulmão', 'Ciclo Clínico › Pneumologia', 'questoes', 'Questões comentadas de nódulo pulmonar e câncer de pulmão.', $rs$# Nódulo pulmonar e câncer de pulmão
1. Tabagista de 62 anos com ptose palpebral, miose e anidrose à esquerda, além de dor no ombro e braço esquerdos. Qual é o diagnóstico mais provável?
*a) Tumor de Pancoast com síndrome de Horner
b) Miastenia gravis
c) AVC de tronco
d) Síndrome da veia cava superior
e) Hérnia de disco cervical
> Tumor do ápice pulmonar acomete a cadeia simpática e o plexo braquial.

2. Nódulo pulmonar de 5 mm, sólido, em não tabagista de 40 anos. Qual é a conduta segundo Fleischner?
*a) Sem necessidade de seguimento de rotina
b) Biópsia imediata
c) Lobectomia
d) PET-CT
e) TC a cada 3 meses por 5 anos
> Nódulo < 6 mm em baixo risco não exige seguimento.

3. Paciente com câncer de pulmão, hiponatremia euvolêmica e osmolaridade urinária inapropriadamente alta. Qual tipo histológico é mais provável?
a) Adenocarcinoma
b) Escamoso
*c) Pequenas células
d) Grandes células
e) Carcinoide típico
> SIADH é a síndrome paraneoplásica clássica do carcinoma de pequenas células.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Espirometria';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Espirometria', 'Ciclo Clínico › Pneumologia', 'resumo', 'Como interpretar: VEF1, CVF, VEF1/CVF, padrão obstrutivo, restritivo e misto, prova broncodilatadora.', $rs$## Parâmetros
- **CVF:** capacidade vital forçada (volume total expirado com força).
- **VEF1:** volume expirado no 1º segundo.
- **VEF1/CVF (índice de Tiffeneau):** o marcador de **obstrução**.
- **FEF 25-75%:** fluxo nas pequenas vias (variável, pouco usado isoladamente).
- **Referência:** valores previstos por idade, sexo, altura e etnia; a ATS/ERS 2022 recomenda o **limite inferior da normalidade (LIN)** e o **escore Z**, em vez de percentuais fixos.

![Padrões espirométricos](img/resumos/espirometria.svg)

## Obstrução
- **VEF1/CVF abaixo do LIN** (ou < 0,70 pós-broncodilatador para diagnóstico de DPOC pelo GOLD).
- **Gravidade (ATS/ERS 2022, pelo escore Z do VEF1):** leve (> −2,5), moderada (−2,5 a −4), grave (< −4).
- **GOLD (DPOC):** GOLD 1 VEF1 ≥ 80%, 2 de 50 a 79%, 3 de 30 a 49%, 4 < 30%.

## Restrição
- **CVF reduzida com VEF1/CVF normal ou aumentado sugere restrição**, mas o diagnóstico exige **capacidade pulmonar total (CPT) reduzida** na pletismografia.
- **Padrão inespecífico (PRISm):** VEF1 e CVF reduzidos com relação normal e CPT normal.
- **DLCO (difusão):** reduzida em intersticiais, enfisema, doença vascular pulmonar; normal na asma e na restrição extraparenquimatosa (obesidade, neuromuscular).

## Prova broncodilatadora
- **Resposta significativa (ATS/ERS 2022):** aumento do VEF1 ou da CVF **> 10% do valor previsto**.
- **Critério clássico:** aumento ≥ 12% e ≥ 200 mL.
- **Resposta positiva** favorece asma, mas ocorre em parte dos pacientes com DPOC; **resposta negativa não exclui asma**.
- **Broncoprovocação** (metacolina): investigar asma com espirometria normal.

## Qualidade
- **Critérios de aceitabilidade e reprodutibilidade:** início rápido, sem tosse no 1º segundo, expiração até platô; 3 manobras aceitáveis com diferença ≤ 150 mL.
- **Contraindicações:** IAM recente, pneumotórax recente, cirurgia ocular/abdominal recente, hemoptise.

## ⚠️ Pegadinhas
- **DPOC exige relação VEF1/CVF reduzida pós-broncodilatador.**
- **Espirometria normal entre crises** não exclui asma.
- **Restrição só se confirma com volumes pulmonares.**

## 🎯 Como cai na prova
Tabagista com VEF1/CVF 0,58 pós-broncodilatador e VEF1 55% do previsto, sem resposta significativa. Diagnóstico: **obstrução compatível com DPOC GOLD 2**.

## 📚 Referências
- Stanojevic S et al. ERS/ATS technical standard on interpretive strategies for routine lung function tests. Eur Respir J, 2022.
- Pereira CAC. Espirometria. J Pneumol, 2002 (Diretrizes para Testes de Função Pulmonar — SBPT).
- Global Initiative for Chronic Obstructive Lung Disease (GOLD) Report 2026.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Espirometria';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Espirometria', 'Ciclo Clínico › Pneumologia', 'flashcards', 'Revisão rápida de espirometria.', $rs$# Espirometria
Marcador de obstrução :: VEF1/CVF reduzida
Critério GOLD de obstrução :: VEF1/CVF < 0,70 pós-broncodilatador
Prova broncodilatadora positiva (ATS/ERS 2022) :: Aumento > 10% do previsto em VEF1 ou CVF
Critério clássico de resposta ao BD :: ≥ 12% e ≥ 200 mL
Exame que confirma restrição :: CPT reduzida (pletismografia)
Padrão restritivo sugerido :: CVF reduzida com VEF1/CVF normal ou alta
DLCO normal com restrição :: Causa extraparenquimatosa (obesidade, neuromuscular)
DLCO reduzida :: Intersticial, enfisema, doença vascular pulmonar
GOLD 3 :: VEF1 30 a 49%
Espirometria normal exclui asma? :: Não
Exame para asma com espirometria normal :: Broncoprovocação (metacolina)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Espirometria';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Espirometria', 'Ciclo Clínico › Pneumologia', 'questoes', 'Questões comentadas de espirometria.', $rs$# Espirometria
1. Espirometria pós-broncodilatador: VEF1/CVF 0,60, VEF1 45% do previsto. Qual é a classificação GOLD da obstrução?
a) GOLD 1
b) GOLD 2
*c) GOLD 3
d) GOLD 4
e) Não há obstrução
> VEF1 entre 30 e 49%: GOLD 3.

2. Paciente com CVF 60% do previsto e VEF1/CVF 0,88. Qual exame confirma o padrão restritivo?
a) Nova espirometria
b) Prova broncodilatadora
*c) Medida da capacidade pulmonar total por pletismografia
d) Gasometria arterial
e) Radiografia de tórax
> A restrição é definida pela redução da CPT.

3. Jovem com sintomas sugestivos de asma e espirometria normal. Qual é o próximo passo diagnóstico?
a) Excluir asma
*b) Teste de broncoprovocação com metacolina
c) Iniciar corticoide oral por 30 dias
d) TC de tórax
e) Biópsia brônquica
> A broncoprovocação demonstra hiper-responsividade brônquica.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Doenças pulmonares intersticiais';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Doenças pulmonares intersticiais', 'Ciclo Clínico › Pneumologia', 'resumo', 'Fibrose pulmonar idiopática, pneumonites por hipersensibilidade, intersticiais das colagenoses, sarcoidose e antifibróticos.', $rs$## Quadro geral
- **Dispneia progressiva** aos esforços, **tosse seca**, **estertores finos tipo "velcro"** nas bases, baqueteamento digital.
- **Espirometria:** restritiva; **DLCO reduzida**; dessaturação ao exercício (teste de caminhada de 6 min).
- **TC de alta resolução:** exame principal.
- **Investigar causas:** exposições (ocupacionais, aves, mofo), **drogas** (amiodarona, metotrexato, nitrofurantoína, bleomicina), **colagenoses** (FAN, FR, anti-CCP, anti-Scl-70, anticorpos de miosite).

![Intersticiais: pistas](img/resumos/doencas-pulmonares-intersticiais.svg)

## Fibrose pulmonar idiopática (FPI)
- **Homem idoso, ex-tabagista**; diagnóstico de exclusão.
- **TC: padrão de pneumonia intersticial usual (PIU):** reticulação **subpleural e basal**, **faveolamento**, bronquiectasias de tração, pouco vidro fosco.
- **Prognóstico ruim** (sobrevida mediana de 3 a 5 anos sem tratamento).
- **Tratamento:** **antifibróticos — nintedanibe ou pirfenidona** (reduzem o declínio da CVF); oxigênio, reabilitação, vacinação, **transplante** em selecionados.
- **Corticoide e imunossupressores não são indicados** na FPI (PANTHER-IPF mostrou dano com prednisona + azatioprina + N-acetilcisteína).
- **Exacerbação aguda:** alta mortalidade.

## Fibrose pulmonar progressiva (não FPI)
- Outras intersticiais fibrosantes que progridem apesar do tratamento: **nintedanibe** tem benefício (INBUILD).

## Pneumonite por hipersensibilidade
- **Exposição a antígenos orgânicos:** aves (pulmão do criador de pássaros), mofo, feno (pulmão do fazendeiro).
- **TC:** vidro fosco, nódulos centrolobulares, **padrão em mosaico/aprisionamento aéreo**, predomínio em campos superiores e médios.
- **Lavado broncoalveolar:** linfocitose.
- **Tratamento:** **afastar o antígeno**; corticoide/imunossupressor nas formas fibróticas.

## Sarcoidose
- **Granulomas não caseosos** multissistêmicos; adulto jovem.
- **Radiografia (estágios de Scadding):** 0 normal; I adenopatia hilar bilateral; II adenopatia + parênquima; III só parênquima; IV fibrose.
- **Síndrome de Löfgren:** eritema nodoso + adenopatia hilar bilateral + febre + artrite de tornozelos (bom prognóstico).
- **Outros órgãos:** olhos (uveíte), pele, coração (bloqueios, arritmias), **hipercalcemia** (calcitriol produzido pelos granulomas).
- **Tratamento:** muitos casos regridem; **corticoide** se sintomática ou com disfunção orgânica.

## ⚠️ Pegadinhas
- **FPI não se trata com corticoide.**
- **Amiodarona** é causa clássica de intersticial por droga.
- **Sarcoidose:** diagnóstico diferencial com **tuberculose** (granuloma caseoso) e linfoma.

## 🎯 Como cai na prova
Homem de 68 anos, ex-tabagista, com dispneia progressiva, estertores em velcro e TC com faveolamento basal subpleural. Diagnóstico: **FPI**; tratamento: **nintedanibe ou pirfenidona**.

## 📚 Referências
- Raghu G et al. Idiopathic Pulmonary Fibrosis (an Update) and Progressive Pulmonary Fibrosis in Adults: An Official ATS/ERS/JRS/ALAT Clinical Practice Guideline. Am J Respir Crit Care Med, 2022.
- Flaherty KR et al. Nintedanib in Progressive Fibrosing Interstitial Lung Diseases (INBUILD). N Engl J Med, 2019.
- Baldi BG et al. Diretrizes de Doenças Pulmonares Intersticiais da SBPT. J Bras Pneumol, 2012 (conferir atualizações).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Doenças pulmonares intersticiais';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Doenças pulmonares intersticiais', 'Ciclo Clínico › Pneumologia', 'flashcards', 'Revisão rápida de doenças pulmonares intersticiais.', $rs$# Doenças pulmonares intersticiais
Estertores típicos da intersticial :: Finos, tipo velcro, nas bases
Padrão tomográfico da FPI :: PIU: reticulação subpleural basal e faveolamento
Tratamento da FPI :: Antifibróticos: nintedanibe ou pirfenidona
Corticoide na FPI? :: Não
Pneumonite por hipersensibilidade: conduta principal :: Afastar o antígeno
Padrão em mosaico na TC :: Pneumonite por hipersensibilidade (aprisionamento aéreo)
Granuloma da sarcoidose :: Não caseoso
Síndrome de Löfgren :: Eritema nodoso, adenopatia hilar, febre, artrite
Sarcoidose estágio I :: Adenopatia hilar bilateral isolada
Droga cardíaca que causa intersticial :: Amiodarona
Função pulmonar na intersticial :: Restritiva com DLCO reduzida$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Doenças pulmonares intersticiais';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Doenças pulmonares intersticiais', 'Ciclo Clínico › Pneumologia', 'questoes', 'Questões comentadas de doenças pulmonares intersticiais.', $rs$# Doenças pulmonares intersticiais
1. Homem de 70 anos, ex-tabagista, com dispneia progressiva há 2 anos, estertores em velcro e baqueteamento. TC: faveolamento subpleural basal com bronquiectasias de tração, sem exposições nem colagenose. Qual é o tratamento?
a) Prednisona em dose alta
b) Prednisona + azatioprina
*c) Antifibrótico (nintedanibe ou pirfenidona)
d) Antibiótico prolongado
e) Broncodilatador isolado
> Fibrose pulmonar idiopática: antifibróticos.

2. Criador de pombos com dispneia, tosse e TC com vidro fosco, nódulos centrolobulares e mosaico. Qual é a principal medida?
*a) Afastar a exposição aos pássaros
b) Antifibrótico isolado
c) Antibiótico
d) Pleurodese
e) Nada, a doença é autolimitada
> Pneumonite por hipersensibilidade: a base é afastar o antígeno.

3. Mulher de 28 anos com eritema nodoso, artrite de tornozelos, febre e adenopatia hilar bilateral. Qual é a hipótese?
a) Tuberculose miliar
*b) Sarcoidose (síndrome de Löfgren)
c) Linfoma de Hodgkin obrigatoriamente
d) Lúpus
e) Pneumonite por hipersensibilidade
> A síndrome de Löfgren é forma aguda da sarcoidose, de bom prognóstico.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Apneia obstrutiva do sono';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Apneia obstrutiva do sono', 'Ciclo Clínico › Pneumologia', 'resumo', 'Quadro, escalas de triagem (STOP-Bang, Epworth), polissonografia, IAH e tratamento com CPAP.', $rs$## Definição
- **Episódios repetidos de obstrução das vias aéreas superiores** durante o sono, com dessaturação e microdespertares.
- **Índice de apneia-hipopneia (IAH):** eventos por hora de sono.
  - **Leve:** 5 a 14; **moderada:** 15 a 29; **grave:** ≥ 30.
- **Diagnóstico:** IAH ≥ 5 com sintomas ou comorbidades, ou IAH ≥ 15 independentemente de sintomas.

![Apneia obstrutiva do sono](img/resumos/apneia-obstrutiva-do-sono.svg)

## Quadro e fatores de risco
- **Sintomas:** ronco alto, **pausas respiratórias testemunhadas**, engasgos noturnos, **sonolência diurna excessiva**, cefaleia matinal, noctúria, déficit de atenção.
- **Fatores de risco:** **obesidade**, circunferência cervical aumentada, sexo masculino, idade, retrognatia, hipertrofia de amígdalas (crianças), álcool e sedativos.
- **Associações:** **HAS resistente**, FA, IC, AVC, diabetes, acidentes de trânsito.

## Triagem
- **STOP-Bang:** **S**noring (ronco), **T**iredness (cansaço), **O**bserved apnea, **P**ressure (HAS), **B**MI > 35, **A**ge > 50, **N**eck > 40 cm, **G**ender masculino. ≥ 3 = risco aumentado.
- **Escala de Epworth:** sonolência diurna (> 10 = sonolência excessiva).

## Tratamento
- **Medidas gerais:** **perda de peso**, evitar álcool e sedativos à noite, terapia posicional (se posicional), higiene do sono.
- **CPAP:** tratamento de escolha na **moderada e grave** e na leve sintomática; melhora sonolência, qualidade de vida e PA.
- **Aparelho intraoral (avanço mandibular):** leve/moderada ou intolerância ao CPAP.
- **Cirurgia:** amigdalectomia em crianças (causa principal); cirurgias de via aérea ou bariátrica em adultos selecionados; estimulação do hipoglosso.
- **Tirzepatida:** aprovada (EUA) para apneia moderada/grave com obesidade (SURMOUNT-OSA). Confira aprovação local.

## ⚠️ Pegadinhas
- **Benzodiazepínico** piora a apneia.
- **HAS resistente:** sempre pense em apneia do sono.
- **Motorista profissional sonolento:** risco de acidente; orientar e tratar.
- **Criança com ronco e apneia:** hipertrofia adenoamigdaliana → avaliação para **adenoamigdalectomia**.

## 🎯 Como cai na prova
Homem obeso, hipertenso resistente, ronco e sonolência diurna; polissonografia com IAH de 38. Tratamento: **CPAP** + perda de peso.

## 📚 Referências
- Kapur VK et al. Clinical Practice Guideline for Diagnostic Testing for Adult Obstructive Sleep Apnea. J Clin Sleep Med, 2017; Patil SP et al. Treatment of Adult OSA With PAP: AASM Guideline. J Clin Sleep Med, 2019.
- Associação Brasileira do Sono. Diretrizes para o diagnóstico e tratamento da apneia obstrutiva do sono (conferir versão vigente).
- Malhotra A et al. Tirzepatide for the Treatment of Obstructive Sleep Apnea and Obesity (SURMOUNT-OSA). N Engl J Med, 2024.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Apneia obstrutiva do sono';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Apneia obstrutiva do sono', 'Ciclo Clínico › Pneumologia', 'flashcards', 'Revisão rápida de apneia obstrutiva do sono.', $rs$# Apneia obstrutiva do sono
IAH na apneia grave :: ≥ 30
IAH na apneia moderada :: 15 a 29
Exame diagnóstico :: Polissonografia (ou poligrafia domiciliar)
Escala de sonolência :: Epworth (> 10)
Triagem STOP-Bang positiva :: ≥ 3 pontos
Tratamento da apneia moderada/grave :: CPAP
Alternativa ao CPAP na leve/moderada :: Aparelho intraoral de avanço mandibular
Causa principal em crianças :: Hipertrofia adenoamigdaliana
Associação cardiovascular clássica :: HAS resistente
Droga que piora a apneia :: Benzodiazepínico$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Apneia obstrutiva do sono';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Apneia obstrutiva do sono', 'Ciclo Clínico › Pneumologia', 'questoes', 'Questões comentadas de apneia obstrutiva do sono.', $rs$# Apneia obstrutiva do sono
1. Homem de 52 anos, IMC 36, hipertenso com 3 drogas, ronco alto e sonolência ao dirigir. Qual é o próximo passo?
*a) Polissonografia
b) Aumentar para 4 anti-hipertensivos sem investigar
c) Prescrever benzodiazepínico para dormir
d) Espirometria
e) TC de seios da face
> Suspeita de apneia obstrutiva como causa de HAS resistente.

2. Polissonografia com IAH de 42 eventos/hora. Qual é o tratamento de escolha?
a) Somente orientação postural
*b) CPAP associado à perda de peso
c) Oxigênio noturno isolado
d) Benzodiazepínico
e) Uvulopalatofaringoplastia como primeira linha
> Apneia grave: CPAP.

3. Criança de 5 anos com ronco, pausas respiratórias e amígdalas grau 4. Qual é a conduta mais provável?
a) CPAP como primeira linha
*b) Avaliação para adenoamigdalectomia
c) Corticoide oral prolongado
d) Observar até a adolescência
e) Traqueostomia
> Na criança, a hipertrofia adenoamigdaliana é a principal causa.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Doença do refluxo gastroesofágico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Doença do refluxo gastroesofágico', 'Ciclo Clínico › Gastroenterologia', 'resumo', 'Sintomas típicos e atípicos, sinais de alarme, quando fazer endoscopia, tratamento com IBP, esôfago de Barrett.', $rs$## Quadro
- **Típicos:** **pirose** (queimação retroesternal) e **regurgitação**.
- **Atípicos/extraesofágicos:** tosse crônica, rouquidão, asma de difícil controle, dor torácica não cardíaca, erosão dentária.
- **Fatores:** obesidade, hérnia de hiato, gestação, tabagismo, álcool, refeições volumosas e noturnas.

![DRGE: conduta](img/resumos/doenca-do-refluxo-gastroesofagico.svg)

## Sinais de alarme (indicam endoscopia)
- **Disfagia, odinofagia**, **perda de peso**, **anemia**, **hematêmese/melena**, vômitos persistentes, massa, história familiar de câncer gastrointestinal alto, início após 40 a 45 anos (no Brasil, considerar também a alta prevalência de câncer gástrico).

## Diagnóstico
- **Clínico** nos casos típicos, com resposta ao IBP.
- **Endoscopia:** esofagite erosiva (classificação de **Los Angeles** A a D), Barrett, estenose; **normal em grande parte** (doença não erosiva).
- **pHmetria/impedanciometria de 24 h:** casos refratários, atípicos, antes de cirurgia; tempo de exposição ácida > 6% confirma (Lyon 2.0).
- **Manometria:** antes de cirurgia (excluir distúrbio motor como acalasia).

## Tratamento
- **Medidas comportamentais:** perder peso, elevar a cabeceira, evitar deitar 2 a 3 h após refeições, reduzir gatilhos individuais, cessar tabagismo.
- **IBP** (omeprazol 20 a 40 mg, pantoprazol 40 mg, esomeprazol) **30 min antes do café da manhã** por 8 semanas.
  - Refratário: dose dobrada (antes do café e do jantar).
  - **Manutenção:** menor dose eficaz ou sob demanda (não erosiva); contínua em esofagite grave (LA C/D) e Barrett.
- **Vonoprazana** (bloqueador ácido competitivo do potássio): alternativa em esofagite erosiva.
- **Cirurgia (fundoplicatura de Nissen laparoscópica):** refratários com refluxo comprovado, regurgitação volumosa, intolerância ou desejo de não usar IBP por longo prazo.

## Esôfago de Barrett
- **Metaplasia intestinal** (epitélio colunar) no esôfago distal; **lesão pré-maligna para adenocarcinoma**.
- **Conduta:** IBP contínuo e **vigilância endoscópica** (intervalo conforme extensão e displasia); **displasia** → **ablação por radiofrequência** ou ressecção endoscópica.

## ⚠️ Pegadinhas
- **IBP deve ser tomado em jejum, 30 a 60 min antes da refeição.**
- **Uso prolongado de IBP:** risco associado a hipomagnesemia, deficiência de B12, fraturas, infecção por C. difficile — use a menor dose necessária.
- **Disfagia em refluxo crônico:** pense em **estenose péptica** ou **adenocarcinoma**.

## 🎯 Como cai na prova
Homem de 30 anos com pirose 3 vezes por semana, sem alarme. Conduta: **IBP por 8 semanas** + medidas comportamentais, sem endoscopia inicial.

## 📚 Referências
- Moraes-Filho JPP et al. Brazilian Consensus on Gastroesophageal Reflux Disease. Arq Gastroenterol, 2010 (e atualizações).
- Katz PO et al. ACG Clinical Guideline for the Diagnosis and Management of GERD. Am J Gastroenterol, 2022.
- Gyawali CP et al. Updates to the modern diagnosis of GERD: Lyon consensus 2.0. Gut, 2024.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Doença do refluxo gastroesofágico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Doença do refluxo gastroesofágico', 'Ciclo Clínico › Gastroenterologia', 'flashcards', 'Revisão rápida de doença do refluxo gastroesofágico.', $rs$# Doença do refluxo gastroesofágico
Sintomas típicos da DRGE :: Pirose e regurgitação
Sinais de alarme na DRGE :: Disfagia, odinofagia, perda de peso, anemia, sangramento, vômitos
Tratamento inicial sem alarme :: IBP dose plena por 8 semanas
Quando tomar o IBP :: 30 a 60 min antes do café da manhã
Classificação da esofagite :: Los Angeles (A a D)
Exame para DRGE refratária com EDA normal :: pHmetria/impedanciometria 24 h
Exame antes da fundoplicatura :: Manometria esofágica
Esôfago de Barrett :: Metaplasia intestinal; risco de adenocarcinoma
Barrett com displasia :: Ablação por radiofrequência ou ressecção endoscópica
Cirurgia antirrefluxo :: Fundoplicatura de Nissen
Efeitos do IBP prolongado :: Hipomagnesemia, deficiência de B12, fraturas, C. difficile$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Doença do refluxo gastroesofágico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Doença do refluxo gastroesofágico', 'Ciclo Clínico › Gastroenterologia', 'questoes', 'Questões comentadas de doença do refluxo gastroesofágico.', $rs$# Doença do refluxo gastroesofágico
1. Homem de 28 anos com pirose e regurgitação há 3 meses, sem disfagia, perda de peso ou sangramento. Qual é a conduta inicial?
*a) IBP por 8 semanas e medidas comportamentais
b) Endoscopia imediata
c) pHmetria de 24 h
d) Fundoplicatura
e) Manometria
> Sem sinais de alarme, faz-se teste terapêutico com IBP.

2. Paciente com DRGE há 15 anos passa a apresentar disfagia progressiva para sólidos e emagrecimento. Qual é a conduta?
a) Dobrar o IBP
*b) Endoscopia digestiva alta
c) pHmetria
d) Antiespasmódico
e) Observação
> Sinais de alarme: investigar estenose e adenocarcinoma.

3. Endoscopia mostra esôfago de Barrett sem displasia. Qual é a conduta?
a) Esofagectomia
*b) IBP contínuo e vigilância endoscópica periódica
c) Ablação imediata obrigatória
d) Alta sem seguimento
e) Quimioterapia
> Barrett sem displasia: IBP e vigilância.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Doença ulcerosa péptica e Helicobacter pylori';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Doença ulcerosa péptica e Helicobacter pylori', 'Ciclo Clínico › Gastroenterologia', 'resumo', 'Causas (H. pylori e AINE), diagnóstico, esquemas de erradicação (Consenso Brasileiro), controle de cura e complicações.', $rs$## Causas
- **Helicobacter pylori** e **AINE/AAS** respondem pela maioria das úlceras.
- **Outras:** síndrome de Zollinger-Ellison (gastrinoma — úlceras múltiplas, atípicas, refratárias, com diarreia), estresse (UTI), tabagismo (piora a cicatrização).
- **Úlcera gástrica:** **biopsiar** (risco de câncer) e **reavaliar endoscopicamente** a cicatrização.

![H. pylori: quem tratar e como](img/resumos/doenca-ulcerosa-peptica-e-helicobacter-pylori.svg)

## Quadro
- **Dispepsia:** dor/queimação epigástrica.
- **Duodenal:** dor que **melhora com alimentação** e reaparece 2 a 3 h depois; acorda à noite.
- **Gástrica:** dor que **piora com alimentação**.
- **Complicações:** **hemorragia** (a mais comum), **perfuração** (pneumoperitônio — cirurgia), **obstrução pilórica** (vômitos, alcalose hipoclorêmica).

## Diagnóstico de H. pylori
- **Invasivos (endoscopia):** teste rápido da urease, histologia, cultura (antibiograma).
- **Não invasivos:** **teste respiratório com ureia marcada** (padrão não invasivo), **antígeno fecal** monoclonal; sorologia não serve para controle de cura.
- **Falsos-negativos:** uso de **IBP (suspender 2 semanas)**, antibiótico ou bismuto (suspender 4 semanas), sangramento ativo.

## Tratamento
- **IBP** (cicatrização): 4 semanas na duodenal; 8 semanas na gástrica.
- **Erradicação do H. pylori** — exemplos (confira o consenso vigente, pois a resistência à claritromicina cresce):
  - **terapia tripla:** IBP + **amoxicilina 1 g** + **claritromicina 500 mg**, 2×/dia por **14 dias**;
  - **quádrupla com bismuto:** IBP + bismuto + tetraciclina + metronidazol por 10 a 14 dias;
  - alergia à penicilina: esquemas com bismuto ou quinolona conforme consenso;
  - **resgate:** levofloxacino + amoxicilina + IBP, ou quádrupla com bismuto.
- **Controle de erradicação obrigatório**, ≥ 4 semanas após o tratamento.
- **Usuários de AINE:** suspender se possível; se necessário, IBP profilático ou AINE COX-2 seletivo.

## ⚠️ Pegadinhas
- **Sorologia positiva não indica infecção atual.**
- **Úlcera gástrica = biópsia** e controle endoscópico.
- **Pneumoperitônio na radiografia** em paciente com dor súbita intensa = úlcera perfurada → cirurgia.

## 🎯 Como cai na prova
Úlcera duodenal com teste da urease positivo. Tratamento: **IBP + amoxicilina + claritromicina por 14 dias** (ou esquema do consenso) e **controle de cura** com teste respiratório após 4 semanas.

## 📚 Referências
- Coelho LGV et al. IVth Brazilian Consensus Conference on Helicobacter pylori infection. Arq Gastroenterol, 2018 (conferir o V Consenso).
- Malfertheiner P et al. Management of Helicobacter pylori infection: the Maastricht VI/Florence consensus report. Gut, 2022.
- Chey WD et al. ACG Clinical Guideline: Treatment of Helicobacter pylori Infection. Am J Gastroenterol, 2024.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Doença ulcerosa péptica e Helicobacter pylori';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Doença ulcerosa péptica e Helicobacter pylori', 'Ciclo Clínico › Gastroenterologia', 'flashcards', 'Revisão rápida de doença ulcerosa péptica e helicobacter pylori.', $rs$# Doença ulcerosa péptica e Helicobacter pylori
Principais causas de úlcera péptica :: H. pylori e AINE
Dor que melhora com alimentação :: Úlcera duodenal
Complicação mais comum da úlcera :: Hemorragia
Úlcera gástrica: cuidado obrigatório :: Biópsia e controle endoscópico
Teste não invasivo padrão para H. pylori :: Teste respiratório com ureia
Suspender IBP antes do teste de H. pylori :: 2 semanas
Terapia tripla clássica :: IBP + amoxicilina + claritromicina por 14 dias
Controle de erradicação :: ≥ 4 semanas após tratamento (respiratório ou antígeno fecal)
Úlceras múltiplas refratárias com diarreia :: Síndrome de Zollinger-Ellison
Sorologia para controle de cura? :: Não serve
Linfoma associado ao H. pylori :: Linfoma MALT$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Doença ulcerosa péptica e Helicobacter pylori';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Doença ulcerosa péptica e Helicobacter pylori', 'Ciclo Clínico › Gastroenterologia', 'questoes', 'Questões comentadas de doença ulcerosa péptica e helicobacter pylori.', $rs$# Doença ulcerosa péptica e Helicobacter pylori
1. Paciente com úlcera duodenal e teste da urease positivo. Qual é o tratamento e o seguimento?
*a) Esquema de erradicação (ex.: IBP + amoxicilina + claritromicina por 14 dias) e controle de cura após 4 semanas
b) IBP isolado por 8 semanas
c) Antiácido sob demanda
d) Cirurgia eletiva
e) Sorologia de controle em 1 mês
> Erradicar o H. pylori reduz recorrência; controle com teste respiratório ou antígeno fecal.

2. Qual exame é adequado para confirmar a erradicação do H. pylori?
a) Sorologia IgG
*b) Teste respiratório com ureia marcada
c) Hemograma
d) Radiografia contrastada
e) Gastrina sérica
> A sorologia permanece positiva por muito tempo.

3. Paciente com dor epigástrica súbita e intensa, abdome em tábua e ar livre sob as cúpulas diafragmáticas. Qual é a conduta?
a) IBP e observação
b) Endoscopia imediata
*c) Cirurgia de urgência (úlcera perfurada)
d) Erradicação de H. pylori ambulatorial
e) Colonoscopia
> Pneumoperitônio com peritonite indica perfuração.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Doenças inflamatórias intestinais';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Doenças inflamatórias intestinais', 'Ciclo Clínico › Gastroenterologia', 'resumo', 'Doença de Crohn × retocolite ulcerativa: diferenças, manifestações extraintestinais, avaliação de atividade e tratamento.', $rs$## Quadro
- **Adulto jovem** (pico 15 a 35 anos), com segundo pico após 60.
- **Crohn:** dor abdominal (FID), diarreia, **perda de peso**, febre, **massa**, **fístulas** e **abscessos perianais**, estenoses com suboclusão, **aftas orais**; deficiência de B12 (íleo).
- **RCU:** **diarreia com sangue e muco**, **tenesmo**, urgência evacuatória; extensão: proctite, colite esquerda, pancolite.

![Crohn × retocolite ulcerativa](img/resumos/doencas-inflamatorias-intestinais.svg)

## Diagnóstico
- **Colonoscopia com biópsias** (íleo e cólon) é central.
- **Crohn:** lesões salteadas, úlceras aftoides/serpiginosas, aspecto em "**pedra de calçamento**", **granulomas não caseosos**.
- **RCU:** inflamação contínua a partir do reto, friabilidade, perda do padrão vascular.
- **Calprotectina fecal:** marcador de inflamação (diferencia de SII e monitora atividade).
- **Enterorressonância/enterotomografia:** intestino delgado, fístulas, estenoses.
- **Excluir infecção** (C. difficile, parasitas, tuberculose intestinal, CMV) antes de imunossuprimir.

## Manifestações extraintestinais
- **Articulares** (as mais comuns), **eritema nodoso** e **pioderma gangrenoso**, **uveíte/episclerite**, **colangite esclerosante primária** (associada sobretudo à RCU), litíase renal (oxalato, Crohn), litíase biliar (Crohn ileal), tromboembolismo.

## Tratamento (linhas gerais)
- **RCU leve a moderada:** **mesalazina (5-ASA)** oral e/ou retal.
- **Crohn:** 5-ASA tem pouca eficácia; **budesonida** na doença ileocecal leve.
- **Surto moderado/grave:** **corticoide** (não é manutenção).
- **Manutenção/doença moderada a grave:** tiopurinas (azatioprina), metotrexato (Crohn), **biológicos** (anti-TNF: infliximabe, adalimumabe; vedolizumabe; ustequinumabe; risanquizumabe), **pequenas moléculas** (tofacitinibe, upadacitinibe).
- **Colite grave aguda:** internação, **corticoide IV**, profilaxia de TEV; sem resposta em 3 a 5 dias → infliximabe/ciclosporina ou **colectomia**.
- **Megacólon tóxico:** dilatação colônica com toxicidade sistêmica → cirurgia se não melhorar.
- **Crohn fistulizante perianal:** drenagem de abscesso + antibiótico + anti-TNF.
- **Antes de biológico:** rastrear **tuberculose latente**, hepatite B e atualizar vacinas.

## ⚠️ Pegadinhas
- **Cirurgia cura a RCU** (proctocolectomia), mas **não cura Crohn** (recorre).
- **Tabagismo piora Crohn** e "protege" na RCU (não recomendar fumar).
- **Vigilância colonoscópica** para câncer a partir de 8 anos de colite extensa (anual se colangite esclerosante).

## 🎯 Como cai na prova
Jovem com diarreia crônica, dor na FID, perda de peso e fístula perianal; colonoscopia com lesões salteadas e granulomas. Diagnóstico: **doença de Crohn**.

## 📚 Referências
- Gordon H et al. ECCO Guidelines on Therapeutics in Crohn's Disease, 2024; Raine T et al. ECCO Guidelines on Therapeutics in Ulcerative Colitis, 2022.
- Rubin DT et al. ACG Clinical Guideline Update: Ulcerative Colitis in Adults, 2025 (conferir).
- Brasil. Ministério da Saúde. PCDT Doença de Crohn e PCDT Retocolite Ulcerativa (versões vigentes).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Doenças inflamatórias intestinais';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Doenças inflamatórias intestinais', 'Ciclo Clínico › Gastroenterologia', 'flashcards', 'Revisão rápida de doenças inflamatórias intestinais.', $rs$# Doenças inflamatórias intestinais
Local mais comum da doença de Crohn :: Íleo terminal
Padrão de lesão na RCU :: Contínua a partir do reto, só cólon
Crohn: profundidade :: Transmural
Granuloma não caseoso :: Doença de Crohn
Fístulas e doença perianal :: Crohn
Sintoma típico da RCU :: Diarreia com sangue, tenesmo
Colangite esclerosante primária associada a :: Retocolite ulcerativa
Marcador fecal de inflamação :: Calprotectina
1ª linha na RCU leve/moderada :: Mesalazina (5-ASA)
Corticoide é manutenção? :: Não
Rastrear antes de anti-TNF :: Tuberculose latente e hepatite B
Tabagismo na DII :: Piora Crohn; "protege" RCU$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Doenças inflamatórias intestinais';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Doenças inflamatórias intestinais', 'Ciclo Clínico › Gastroenterologia', 'questoes', 'Questões comentadas de doenças inflamatórias intestinais.', $rs$# Doenças inflamatórias intestinais
1. Jovem de 22 anos com dor na fossa ilíaca direita, diarreia, perda de peso e fístula perianal. Colonoscopia: úlceras salteadas no íleo e cólon com granulomas não caseosos. Qual é o diagnóstico?
*a) Doença de Crohn
b) Retocolite ulcerativa
c) Síndrome do intestino irritável
d) Tuberculose intestinal obrigatoriamente
e) Colite isquêmica
> Lesões salteadas, transmurais, fístulas e granulomas: Crohn.

2. Paciente com retocolite ulcerativa e 10 evacuações com sangue por dia, febre, taquicardia e Hb 9. Qual é a conduta inicial?
a) Mesalazina oral ambulatorial
*b) Internação, corticoide IV, excluir infecção e profilaxia de TEV
c) Loperamida
d) Colectomia eletiva em 6 meses
e) Antibiótico isolado
> Colite grave aguda: internar e tratar com corticoide IV.

3. Antes de iniciar infliximabe, é obrigatório:
a) Colonoscopia
*b) Rastrear tuberculose latente e hepatite B
c) Biópsia hepática
d) Teste ergométrico
e) Dosar vitamina D
> Anti-TNF reativa tuberculose latente e hepatite B.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Diarreia aguda e crônica no adulto';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Diarreia aguda e crônica no adulto', 'Ciclo Clínico › Gastroenterologia', 'resumo', 'Classificação, sinais de alarme, quando investigar e tratar com antibiótico, C. difficile e abordagem da diarreia crônica.', $rs$## Diarreia aguda
- **Definição:** ≥ 3 evacuações amolecidas em 24 h por **< 14 dias**.
- **Causas:** vírus (norovírus), bactérias (E. coli, Salmonella, Shigella, Campylobacter), toxinas pré-formadas (S. aureus, B. cereus — início em poucas horas), parasitas (Giardia).
- **Maioria autolimitada:** **hidratação oral** é a base (solução de reidratação oral).

![Diarreia no adulto](img/resumos/diarreia-aguda-e-cronica-no-adulto.svg)

## Quando investigar (coprocultura, pesquisa de toxinas, parasitológico)
- **Disenteria** (sangue/muco), **febre alta**, **desidratação grave**, sintomas > 7 dias, **imunossupressão**, idosos, surtos, internação recente ou uso de antibiótico (C. difficile).

## Tratamento
- **Hidratação** e dieta conforme tolerância.
- **Loperamida:** alívio sintomático em diarreia **sem febre e sem sangue**; **evitar na disenteria**.
- **Antibiótico empírico** só em casos selecionados: disenteria com febre/toxemia, diarreia do viajante moderada/grave, imunossupressão — **azitromicina** (preferida por resistência às quinolonas) ou ciprofloxacino conforme o local.
- **Evitar antibiótico na E. coli produtora de Shiga-toxina (O157:H7):** aumenta o risco de **síndrome hemolítico-urêmica**.

## Clostridioides difficile
- **Fatores de risco:** **antibióticos** (clindamicina, cefalosporinas, quinolonas), internação, idade, IBP.
- **Diagnóstico:** teste de toxina/PCR em fezes diarreicas.
- **Tratamento (IDSA 2021):** **fidaxomicina** (preferida) ou **vancomicina oral** por 10 dias; metronidazol só se os outros não estiverem disponíveis em casos leves.
- **Fulminante:** vancomicina oral em dose alta + metronidazol IV; cirurgia se megacólon/perfuração.
- **Recorrência múltipla:** **transplante de microbiota fecal**.
- **Suspender o antibiótico indutor** se possível; higiene das mãos com **água e sabão** (álcool não elimina esporos).

## Diarreia crônica (> 4 semanas)
- **Aquosa:**
  - **osmótica** (para com jejum): lactose, laxativos osmóticos, sorbitol;
  - **secretora** (persiste em jejum): tumores neuroendócrinos, colite microscópica, ácidos biliares;
  - **funcional:** síndrome do intestino irritável.
- **Inflamatória:** DII, colite infecciosa crônica, colite isquêmica, neoplasia.
- **Disabsortiva/esteatorreia:** **doença celíaca**, **insuficiência pancreática** (pancreatite crônica, fibrose cística), supercrescimento bacteriano, Giardia.
- **Exames iniciais:** hemograma, PCR, função tireoidiana, **sorologia para celíaca (anti-transglutaminase IgA + IgA total)**, **calprotectina fecal**, parasitológico/Giardia, elastase fecal se suspeita pancreática; **colonoscopia com biópsias** (colite microscópica só se diagnostica por biópsia).

## ⚠️ Pegadinhas
- **Loperamida na disenteria** é erro.
- **Diarreia que persiste em jejum** sugere secretora.
- **Sinais de alarme na diarreia crônica:** sangue, perda de peso, início após 50 anos, anemia, sintomas noturnos → colonoscopia.

## 🎯 Como cai na prova
Idoso internado em uso de ceftriaxona há 6 dias com diarreia aquosa e leucocitose. Conduta: **pesquisa de toxina de C. difficile** e **vancomicina oral ou fidaxomicina**; suspender o antibiótico se possível.

## 📚 Referências
- Riddle MS et al. ACG Clinical Guideline: Diagnosis, Treatment, and Prevention of Acute Diarrheal Infections in Adults. Am J Gastroenterol, 2016.
- Johnson S et al. 2021 Focused Update Guidelines on Management of Clostridioides difficile Infection in Adults (IDSA/SHEA). Clin Infect Dis, 2021.
- Arasaradnam RP et al. Guidelines for the investigation of chronic diarrhoea in adults: BSG, 3rd edition. Gut, 2018.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Diarreia aguda e crônica no adulto';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Diarreia aguda e crônica no adulto', 'Ciclo Clínico › Gastroenterologia', 'flashcards', 'Revisão rápida de diarreia aguda e crônica no adulto.', $rs$# Diarreia aguda e crônica no adulto
Diarreia aguda no adulto :: < 14 dias
Diarreia crônica :: > 4 semanas
Base do tratamento da diarreia aguda :: Hidratação oral
Loperamida é contraindicada quando :: Disenteria (sangue) ou febre alta
Antibiótico preferido na disenteria do adulto :: Azitromicina
Antibiótico piora qual infecção :: E. coli produtora de Shiga-toxina (risco de SHU)
Tratamento de C. difficile :: Fidaxomicina ou vancomicina oral
Higiene das mãos no C. difficile :: Água e sabão (álcool não mata esporos)
Diarreia que persiste em jejum :: Secretora
Colite microscópica: diagnóstico :: Biópsia na colonoscopia
C. difficile com recorrências múltiplas :: Transplante de microbiota fecal$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Diarreia aguda e crônica no adulto';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Diarreia aguda e crônica no adulto', 'Ciclo Clínico › Gastroenterologia', 'questoes', 'Questões comentadas de diarreia aguda e crônica no adulto.', $rs$# Diarreia aguda e crônica no adulto
1. Paciente internado, em uso de cefalosporina, desenvolve diarreia aquosa com leucocitose. Pesquisa de toxina de C. difficile positiva. Qual é o tratamento?
a) Metronidazol como primeira escolha obrigatória
*b) Fidaxomicina ou vancomicina oral
c) Vancomicina IV
d) Loperamida
e) Ciprofloxacino
> Diretriz IDSA/SHEA 2021.

2. Adulto com diarreia com sangue, febre de 39 °C e cólicas há 2 dias. Qual medicamento deve ser evitado?
a) Solução de reidratação oral
*b) Loperamida
c) Azitromicina
d) Paracetamol
e) Ondansetrona em dose única
> Antiperistálticos podem piorar a disenteria invasiva.

3. Mulher de 35 anos com diarreia crônica, distensão, anemia ferropriva e perda de peso. Qual exame de triagem é fundamental?
a) Sorologia para H. pylori
*b) Anti-transglutaminase IgA com dosagem de IgA total
c) CEA
d) Cortisol
e) Amilase
> Doença celíaca é causa frequente de diarreia crônica com anemia ferropriva.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Síndrome do intestino irritável';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Síndrome do intestino irritável', 'Ciclo Clínico › Gastroenterologia', 'resumo', 'Critérios de Roma IV, subtipos, sinais de alarme, investigação mínima e tratamento.', $rs$## Conceito
- **Distúrbio da interação intestino-cérebro** (funcional), muito prevalente, mais em mulheres jovens.
- **Mecanismos:** hipersensibilidade visceral, alteração da motilidade, microbiota, pós-infecciosa, eixo intestino-cérebro, fatores psicossociais.

![SII: abordagem](img/resumos/sindrome-do-intestino-irritavel.svg)

## Critérios de Roma IV
- **Dor abdominal recorrente**, em média **≥ 1 dia por semana** nos últimos **3 meses**, associada a ≥ 2:
  1. relacionada à **evacuação**;
  2. associada a **mudança na frequência** das evacuações;
  3. associada a **mudança na forma (aparência)** das fezes.
- **Início dos sintomas ≥ 6 meses** antes do diagnóstico.
- **Subtipos (escala de Bristol):** **SII-C** (constipação), **SII-D** (diarreia), **SII-M** (misto), não classificada.

## Diagnóstico
- **Diagnóstico positivo** pelos critérios, não de exclusão exaustiva.
- **Exames mínimos:** hemograma, PCR, **sorologia para celíaca**; **calprotectina fecal** na SII-D (excluir DII); parasitológico/Giardia se pertinente.
- **Colonoscopia:** se **sinais de alarme** ou idade de rastreio do câncer colorretal.

## Tratamento
- **Relação médico-paciente**, explicação do diagnóstico e tranquilização (muito eficazes).
- **Dieta:** refeições regulares; **dieta low-FODMAP** (com nutricionista) para distensão e diarreia; **fibra solúvel (psyllium)** — a insolúvel (farelo) pode piorar.
- **SII-C:** psyllium, **polietilenoglicol**, linaclotida, lubiprostona.
- **SII-D:** loperamida, **rifaximina**, colestiramina em selecionados, ondansetrona/eluxadolina (conforme disponibilidade).
- **Dor:** **antiespasmódicos** (escopolamina, óleo de menta), **antidepressivos tricíclicos em baixa dose** (amitriptilina), ISRS.
- **Terapias psicológicas:** terapia cognitivo-comportamental, hipnoterapia dirigida ao intestino.
- **Exercício** e manejo do estresse.

## ⚠️ Pegadinhas
- **Sinais de alarme afastam o diagnóstico até investigação.**
- **SII não causa sangramento, anemia ou perda de peso.**
- **Sintomas que acordam o paciente** sugerem causa orgânica.

## 🎯 Como cai na prova
Mulher de 28 anos com dor abdominal que melhora após evacuar, alternando diarreia e constipação há 1 ano, sem alarmes, exames normais. Diagnóstico: **SII mista**; explicação, dieta e antiespasmódico.

## 📚 Referências
- Lacy BE et al. Bowel Disorders (Rome IV). Gastroenterology, 2016.
- Lacy BE et al. ACG Clinical Guideline: Management of Irritable Bowel Syndrome. Am J Gastroenterol, 2021.
- Vasant DH et al. British Society of Gastroenterology guidelines on the management of IBS. Gut, 2021.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Síndrome do intestino irritável';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Síndrome do intestino irritável', 'Ciclo Clínico › Gastroenterologia', 'flashcards', 'Revisão rápida de síndrome do intestino irritável.', $rs$# Síndrome do intestino irritável
Critério de tempo de Roma IV :: Dor ≥ 1 dia/semana nos últimos 3 meses, início ≥ 6 meses
Dor da SII se relaciona com :: Evacuação e mudança na frequência/forma das fezes
Escala das fezes :: Bristol
Subtipos da SII :: SII-C, SII-D, SII-M, não classificada
Exame para excluir DII na SII-D :: Calprotectina fecal
Dieta útil na SII :: Low-FODMAP
Tipo de fibra recomendada :: Solúvel (psyllium)
Antibiótico na SII-D :: Rifaximina
Antidepressivo usado para dor na SII :: Tricíclico em baixa dose
SII causa anemia ou perda de peso? :: Não (sinal de alarme)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Síndrome do intestino irritável';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Síndrome do intestino irritável', 'Ciclo Clínico › Gastroenterologia', 'questoes', 'Questões comentadas de síndrome do intestino irritável.', $rs$# Síndrome do intestino irritável
1. Mulher de 26 anos com dor abdominal 2 vezes por semana há 8 meses, que melhora após evacuar, com fezes ora endurecidas, ora amolecidas. Sem alarmes; hemograma, PCR e anti-transglutaminase normais. Qual é o diagnóstico?
*a) Síndrome do intestino irritável subtipo misto
b) Doença de Crohn
c) Doença celíaca
d) Câncer colorretal
e) Colite microscópica
> Critérios de Roma IV preenchidos, sem alarmes.

2. Qual achado afasta o diagnóstico de SII até investigação?
a) Dor que melhora com evacuação
b) Distensão abdominal
*c) Perda de peso e sangue nas fezes
d) Piora com estresse
e) Alternância de hábito intestinal
> São sinais de alarme que exigem colonoscopia.

3. Paciente com SII com constipação predominante. Qual é a primeira medida farmacológica razoável?
a) Loperamida
*b) Fibra solúvel (psyllium) ou polietilenoglicol
c) Rifaximina
d) Corticoide
e) Antibiótico de amplo espectro
> Na SII-C, fibra solúvel e laxativo osmótico são primeira linha.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Doença celíaca';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Doença celíaca', 'Ciclo Clínico › Gastroenterologia', 'resumo', 'Manifestações, diagnóstico sorológico e histológico, dieta sem glúten e complicações.', $rs$## Conceito
- **Enteropatia imunomediada** desencadeada pelo **glúten** (trigo, centeio, cevada) em geneticamente predispostos (**HLA-DQ2/DQ8**).
- **Prevalência:** cerca de 1% da população; subdiagnosticada.

## Manifestações
- **Clássicas:** diarreia crônica, esteatorreia, distensão, perda de peso, déficit de crescimento (crianças).
- **Não clássicas (mais comuns em adultos):** **anemia ferropriva refratária**, osteoporose, aumento de transaminases, aftas, infertilidade, baixa estatura, neuropatia, ataxia.
- **Dermatite herpetiforme:** vesículas pruriginosas em superfícies extensoras — "celíaca da pele"; biópsia com IgA granular.
- **Grupos de risco para rastreio:** **familiares de 1º grau**, **DM1**, tireoidite autoimune, **síndrome de Down**, Turner, Williams, deficiência de IgA.

![Diagnóstico da doença celíaca](img/resumos/doenca-celiaca.svg)

## Diagnóstico
- **Fazer os exames em uso de glúten** (retirar antes causa falso-negativo).
- **Anti-transglutaminase tecidual IgA (anti-tTG IgA)** + **IgA total** (deficiência de IgA dá falso-negativo; nesse caso, usar testes IgG — anti-DGP IgG).
- **Antiendomísio IgA:** alta especificidade.
- **Biópsia duodenal:** padrão-ouro no adulto — **classificação de Marsh** (linfocitose intraepitelial → hiperplasia de criptas → atrofia vilositária).
- **Crianças (ESPGHAN 2020):** diagnóstico sem biópsia possível se anti-tTG IgA ≥ 10× o limite superior + antiendomísio positivo em segunda amostra.
- **HLA-DQ2/DQ8:** alto valor preditivo **negativo** (se negativo, praticamente exclui).

## Tratamento
- **Dieta sem glúten estrita por toda a vida** (atenção à contaminação cruzada; aveia pura pode ser tolerada por muitos).
- **Acompanhamento com nutricionista**; corrigir deficiências (ferro, folato, B12, vitamina D, cálcio); densitometria.
- **Seguimento:** sorologia após 6 a 12 meses (queda indica adesão).
- **Vacina pneumocócica:** hipoesplenismo funcional em alguns casos.

## Complicações
- **Doença celíaca refratária**, **linfoma de células T associado à enteropatia**, adenocarcinoma de delgado, osteoporose.

## ⚠️ Pegadinhas
- **Não retirar o glúten antes dos exames.**
- **Dosar IgA total** junto com o anti-tTG IgA.
- **Sensibilidade ao glúten não celíaca:** sintomas com glúten, mas sorologia e biópsia normais.

## 🎯 Como cai na prova
Mulher com anemia ferropriva sem resposta ao ferro oral, sem sangramento. Próximo passo: **anti-transglutaminase IgA + IgA total**; se positivo, **biópsia duodenal**.

## 📚 Referências
- Rubio-Tapia A et al. ACG Clinical Guidelines: Diagnosis and Management of Celiac Disease. Am J Gastroenterol, 2023.
- Husby S et al. European Society Paediatric Gastroenterology, Hepatology and Nutrition Guidelines for Diagnosing Coeliac Disease 2020. J Pediatr Gastroenterol Nutr, 2020.
- Brasil. Ministério da Saúde. PCDT Doença Celíaca (versão vigente).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Doença celíaca';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Doença celíaca', 'Ciclo Clínico › Gastroenterologia', 'flashcards', 'Revisão rápida de doença celíaca.', $rs$# Doença celíaca
Gatilho da doença celíaca :: Glúten (trigo, centeio, cevada)
Genética da celíaca :: HLA-DQ2/DQ8
Exame sorológico inicial :: Anti-transglutaminase IgA + IgA total
Por que dosar IgA total :: Deficiência de IgA dá falso-negativo
Padrão-ouro no adulto :: Biópsia duodenal
Classificação histológica :: Marsh
Lesão de pele da celíaca :: Dermatite herpetiforme
Manifestação não clássica comum :: Anemia ferropriva refratária
Tratamento :: Dieta sem glúten por toda a vida
HLA-DQ2/DQ8 negativo :: Praticamente exclui a doença
Complicação neoplásica :: Linfoma T associado à enteropatia
Grupos de rastreio :: Familiares de 1º grau, DM1, tireoidite, Down, Turner$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Doença celíaca';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Doença celíaca', 'Ciclo Clínico › Gastroenterologia', 'questoes', 'Questões comentadas de doença celíaca.', $rs$# Doença celíaca
1. Mulher de 30 anos com anemia ferropriva refratária ao ferro oral, sem sangramento. Qual exame deve ser solicitado?
*a) Anti-transglutaminase IgA com IgA total
b) Sorologia para H. pylori isolada
c) CEA
d) Colonoscopia obrigatória
e) Cintilografia
> Doença celíaca é causa frequente de ferropenia refratária.

2. Paciente iniciou dieta sem glúten por conta própria há 6 meses e agora quer confirmar o diagnóstico de doença celíaca. Qual é a conduta?
a) Sorologia imediata, pois a dieta não interfere
*b) Reintroduzir o glúten por algumas semanas antes da sorologia e da biópsia (ou testar HLA para excluir)
c) Confirmar o diagnóstico sem exames
d) Biópsia imediata sem reintrodução
e) Dosar IgE para trigo
> A dieta sem glúten negativa a sorologia e normaliza a histologia.

3. Criança com DM1 deve ser rastreada para qual doença autoimune gastrointestinal?
a) Doença de Crohn
*b) Doença celíaca
c) Hepatite autoimune obrigatoriamente
d) Colangite biliar primária
e) Pancreatite autoimune
> DM1 é grupo de risco para doença celíaca.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Câncer colorretal';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Câncer colorretal', 'Ciclo Clínico › Gastroenterologia', 'resumo', 'Fatores de risco, rastreamento, sequência adenoma-carcinoma, quadro por localização, estadiamento e tratamento cirúrgico.', $rs$## Epidemiologia e fatores de risco
- **Um dos cânceres mais incidentes no Brasil** (excluindo pele não melanoma); incidência crescente em **adultos jovens**.
- **Fatores de risco:** idade, **história familiar**, **pólipos adenomatosos**, **DII**, obesidade, sedentarismo, carne vermelha/processada, álcool, tabagismo, dieta pobre em fibras.
- **Síndromes hereditárias:**
  - **Síndrome de Lynch** (HNPCC): genes de reparo (MLH1, MSH2, MSH6, PMS2); câncer colorretal precoce, endométrio, ovário; **critérios de Amsterdam II/Bethesda**;
  - **Polipose adenomatosa familiar (PAF):** gene APC; centenas a milhares de pólipos; **colectomia profilática**.

## Sequência adenoma-carcinoma
- **A maioria surge de adenomas** ao longo de ~10 anos → base do rastreio (remover pólipos previne o câncer).
- **Maior risco:** adenomas > 1 cm, **vilosos**, displasia de alto grau, serrilhados sésseis.

![Câncer colorretal por localização](img/resumos/cancer-colorretal.svg)

## Rastreamento (risco médio)
- **Início:** **45 anos** (USPSTF 2021, ACS) ou 50 anos (documentos brasileiros mais antigos; confira a recomendação vigente).
- **Métodos:** **pesquisa de sangue oculto nas fezes imunoquímica (FIT) anual** ou **colonoscopia a cada 10 anos** (outros: sigmoidoscopia, colonografia por TC).
- **FIT positivo → colonoscopia.**
- **Alto risco:** familiar de 1º grau com CCR antes de 60 anos → colonoscopia a partir dos **40 anos** ou 10 anos antes do caso mais jovem, a cada 5 anos.

## Diagnóstico e estadiamento
- **Colonoscopia com biópsia** (e avaliação de todo o cólon — lesões sincrônicas).
- **Estadiamento:** **TC de tórax, abdome e pelve**; **RM de pelve** no câncer de reto; **CEA** (prognóstico e seguimento, não para rastreio).
- **TNM:** estádio III = linfonodos positivos.

## Tratamento
- **Cólon:** **colectomia** com linfadenectomia (≥ 12 linfonodos); **quimioterapia adjuvante** no estádio III (e II de alto risco).
- **Reto:** excisão total do mesorreto; **neoadjuvância** (quimiorradioterapia/terapia neoadjuvante total) nos localmente avançados; estratégia de "observar e esperar" em resposta completa selecionada.
- **Metastático:** quimioterapia ± anti-EGFR (se RAS selvagem) ou antiangiogênico; **ressecção de metástases hepáticas** quando possível; **imunoterapia** se instabilidade de microssatélites (MSI-H/dMMR).
- **Obstrução aguda:** cirurgia de urgência ou stent como ponte.

## ⚠️ Pegadinhas
- **Anemia ferropriva em homem ou mulher pós-menopausa = investigar o trato gastrointestinal** (colonoscopia e endoscopia).
- **CEA não é exame de rastreio.**
- **Endocardite por S. gallolyticus** → colonoscopia.

## 🎯 Como cai na prova
Homem de 62 anos com anemia ferropriva e astenia, sem sangramento visível. Conduta: **colonoscopia** (suspeita de câncer de cólon direito) e endoscopia.

## 📚 Referências
- US Preventive Services Task Force. Screening for Colorectal Cancer. JAMA, 2021.
- Instituto Nacional de Câncer (INCA). Estimativa 2026 e documentos sobre câncer colorretal (conferir).
- NCCN Clinical Practice Guidelines: Colon Cancer and Rectal Cancer (versões vigentes).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Câncer colorretal';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Câncer colorretal', 'Ciclo Clínico › Gastroenterologia', 'flashcards', 'Revisão rápida de câncer colorretal.', $rs$# Câncer colorretal
Origem da maioria dos CCR :: Adenomas (sequência adenoma-carcinoma)
Pólipo de maior risco :: Viloso, > 1 cm, displasia de alto grau
Rastreio (USPSTF 2021): início :: 45 anos
Métodos de rastreio :: FIT anual ou colonoscopia a cada 10 anos
Síndrome de Lynch: genes :: Reparo de DNA (MLH1, MSH2, MSH6, PMS2)
PAF: gene :: APC
Câncer de cólon direito: apresentação :: Anemia ferropriva
Câncer de cólon esquerdo: apresentação :: Alteração do hábito, obstrução
Exame de estadiamento local do reto :: RM de pelve
CEA serve para rastreio? :: Não (prognóstico e seguimento)
Quimioterapia adjuvante no cólon :: Estádio III (e II de alto risco)
Familiar de 1º grau com CCR < 60 anos :: Colonoscopia a partir de 40 anos, a cada 5 anos$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Câncer colorretal';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Câncer colorretal', 'Ciclo Clínico › Gastroenterologia', 'questoes', 'Questões comentadas de câncer colorretal.', $rs$# Câncer colorretal
1. Homem de 64 anos com anemia ferropriva (Hb 8,5) e astenia, sem sangramento visível. Qual é a principal hipótese e o exame indicado?
*a) Câncer de cólon direito; colonoscopia
b) Câncer de reto; toque retal apenas
c) Anemia de doença crônica; nenhum exame
d) Talassemia; eletroforese
e) Úlcera gástrica; sorologia para H. pylori
> Anemia ferropriva no homem exige investigação do trato gastrointestinal.

2. Pessoa de risco médio, 46 anos, assintomática. Qual é uma estratégia de rastreamento aceita pela USPSTF?
a) CEA anual
*b) Teste imunoquímico de sangue oculto nas fezes anual ou colonoscopia a cada 10 anos
c) TC de abdome anual
d) Colonoscopia anual
e) Nenhum rastreio antes dos 60 anos
> Rastreio a partir dos 45 anos nos EUA; confira a recomendação brasileira vigente.

3. Paciente de 30 anos com centenas de pólipos adenomatosos no cólon e mutação no gene APC. Qual é a conduta?
a) Polipectomia anual indefinidamente
*b) Colectomia profilática
c) Quimioterapia
d) Observação
e) Radioterapia
> Na PAF, o risco de câncer é praticamente 100%.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Hepatites virais';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Hepatites virais', 'Ciclo Clínico › Hepatologia', 'resumo', 'Hepatites A, B, C, D e E: transmissão, sorologia da hepatite B, rastreio, tratamento (PCDT) e prevenção.', $rs$## Visão geral
| Vírus | Transmissão | Cronifica? | Prevenção |
|---|---|---|---|
| **A** | Fecal-oral | Não | Vacina (calendário infantil), saneamento |
| **B** | Sexual, sangue, **vertical** | Sim (90% no RN; < 5% no adulto) | **Vacina**, imunoglobulina |
| **C** | **Sangue** (drogas injetáveis, transfusão antiga, procedimentos); sexual menos | Sim (~70 a 80%) | Sem vacina; redução de danos |
| **D** | Precisa do **HBV** (coinfecção/superinfecção); Amazônia | Sim | Vacina da hepatite B |
| **E** | Fecal-oral; grave em **gestantes** | Raro (imunossuprimidos) | Saneamento |

![Sorologia da hepatite B](img/resumos/hepatites-virais.svg)

## Hepatite aguda
- **Quadro:** pródromo gripal, náuseas, colúria, icterícia, **transaminases muito elevadas** (frequentemente > 1.000).
- **Sinal de gravidade:** **INR alargado e encefalopatia** → insuficiência hepática aguda (transplante).
- **Tratamento:** suporte; antiviral na hepatite B aguda grave.
- **Notificação compulsória** de todas as hepatites virais.

## Hepatite B crônica
- **Janela imunológica:** HBsAg já negativo e anti-HBs ainda negativo → só **anti-HBc IgM** positivo.
- **Indicações de tratamento (linhas gerais — PCDT):** cirrose, HBV-DNA elevado com ALT alterada e/ou fibrose significativa, HBeAg positivo, coinfecção HIV, risco de reativação (quimioterapia, imunossupressão), prevenção da transmissão vertical (carga viral alta no 3º trimestre), história familiar de CHC.
- **Drogas:** **tenofovir (TDF ou TAF)** ou **entecavir** — supressão a longo prazo.
- **Rastreio de CHC:** ultrassom a cada 6 meses em cirróticos e grupos de risco (pode ocorrer sem cirrose na hepatite B).
- **Profilaxia antes de imunossupressão** em HBsAg + ou anti-HBc + (risco de reativação, p. ex. com rituximabe).

## Hepatite C
- **Rastreio:** **anti-HCV ao menos uma vez na vida** em adultos (e em grupos de risco periodicamente); gestantes no pré-natal.
- **Anti-HCV positivo → HCV-RNA** (carga viral) confirma infecção ativa.
- **Tratamento:** **todos os infectados** devem ser tratados; **antivirais de ação direta** (ex.: **sofosbuvir + velpatasvir** ou glecaprevir + pibrentasvir) por 8 a 12 semanas, com **cura (RVS) > 95%**.
- **Resposta virológica sustentada (RVS):** HCV-RNA indetectável 12 semanas após o fim — cura.
- **Manifestações extra-hepáticas:** crioglobulinemia, glomerulonefrite membranoproliferativa, porfiria cutânea tarda, linfoma.

## Transmissão vertical da hepatite B
- **RN de mãe HBsAg +:** **vacina + imunoglobulina nas primeiras 12 a 24 horas** de vida (idealmente na sala de parto).
- **Tenofovir no 3º trimestre** se carga viral alta (ou HBeAg +, conforme PCDT).
- **Aleitamento materno permitido.**

## ⚠️ Pegadinhas
- **Anti-HBc IgM** é o marcador da infecção aguda (e o único na janela).
- **Anti-HBs isolado** = vacinado.
- **Anti-HCV positivo não significa infecção atual:** confirmar com HCV-RNA.
- **Hepatite E em gestante:** risco de insuficiência hepática fulminante.

## 🎯 Como cai na prova
HBsAg negativo, anti-HBc total positivo, anti-HBs positivo. Interpretação: **infecção passada curada**.

## 📚 Referências
- Brasil. Ministério da Saúde. Protocolo Clínico e Diretrizes Terapêuticas para Hepatite B e Coinfecções (versão vigente).
- Brasil. Ministério da Saúde. PCDT para Hepatite C e Coinfecções (versão vigente).
- EASL Clinical Practice Guidelines on the management of hepatitis B virus infection. J Hepatol, 2025 (conferir).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Hepatites virais';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Hepatites virais', 'Ciclo Clínico › Hepatologia', 'flashcards', 'Revisão rápida de hepatites virais.', $rs$# Hepatites virais
Hepatites de transmissão fecal-oral :: A e E
Hepatite que depende do HBV :: D (delta)
Hepatite grave em gestante :: E
Marcador de infecção aguda pelo HBV :: Anti-HBc IgM
Perfil do vacinado :: Anti-HBs + isolado
Perfil de infecção passada curada :: HBsAg −, anti-HBc total +, anti-HBs +
Hepatite B crônica :: HBsAg + por > 6 meses
Drogas para hepatite B :: Tenofovir ou entecavir
Anti-HCV positivo: próximo passo :: HCV-RNA
Tratamento da hepatite C :: Antivirais de ação direta; cura > 95%
RN de mãe HBsAg + :: Vacina + imunoglobulina nas primeiras 12 a 24 h
Rastreio de CHC :: Ultrassom a cada 6 meses$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Hepatites virais';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Hepatites virais', 'Ciclo Clínico › Hepatologia', 'questoes', 'Questões comentadas de hepatites virais.', $rs$# Hepatites virais
1. Paciente com HBsAg negativo, anti-HBc total positivo e anti-HBs positivo. Qual é a interpretação?
a) Hepatite B aguda
b) Hepatite B crônica
*c) Infecção passada com imunidade
d) Vacinação prévia
e) Janela imunológica
> Anti-HBc indica contato com o vírus; anti-HBs indica imunidade.

2. Adulto com anti-HCV positivo em rastreio. Qual é o próximo passo?
a) Iniciar tratamento imediatamente
*b) Solicitar HCV-RNA para confirmar infecção ativa
c) Biópsia hepática
d) Repetir anti-HCV em 5 anos
e) Vacinar contra hepatite C
> O anti-HCV pode permanecer positivo após cura espontânea ou tratamento.

3. Gestante HBsAg positivo. Qual conduta para o recém-nascido?
a) Contraindicar o aleitamento
*b) Vacina contra hepatite B e imunoglobulina nas primeiras 12 a 24 horas
c) Apenas vacina aos 2 meses
d) Cesárea obrigatória
e) Tenofovir no RN
> A imunoprofilaxia ativa e passiva previne a transmissão vertical.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Doença hepática gordurosa associada à disfunção metabólica (MASLD)';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Doença hepática gordurosa associada à disfunção metabólica (MASLD)', 'Ciclo Clínico › Hepatologia', 'resumo', 'Nova nomenclatura, avaliação de fibrose (FIB-4, elastografia), tratamento com perda de peso e novas drogas.', $rs$## Nova nomenclatura (2023)
- **MASLD** (*metabolic dysfunction-associated steatotic liver disease*) substitui **DHGNA/NAFLD**.
- **Definição:** esteatose hepática + **pelo menos 1 fator de risco cardiometabólico** (sobrepeso/obesidade ou cintura aumentada, glicemia alterada/DM2, PA elevada, TG alto, HDL baixo).
- **MASH:** forma com inflamação e dano (esteato-hepatite).
- **MetALD:** MASLD com consumo moderado de álcool.

![MASLD: estratificação de fibrose](img/resumos/doenca-hepatica-gordurosa-associada-a-disfuncao-metabolica-masld.svg)

## Importância
- **Doença hepática crônica mais comum** no mundo; pode evoluir para **cirrose e CHC**.
- **Principal causa de morte:** **cardiovascular** (não hepática).
- **Fibrose** é o principal determinante de prognóstico.

## Avaliação
- **Ultrassom** (esteatose) e exclusão de outras causas (álcool, hepatites virais, drogas como amiodarona e metotrexato, hemocromatose, doença de Wilson, autoimune).
- **FIB-4** como triagem inicial de fibrose avançada.
- **Elastografia** (transitória — FibroScan — ou por ressonância) para estratificar.
- **Biópsia:** casos duvidosos.

## Tratamento
- **Perda de peso** é o pilar:
  - ≥ 5%: reduz esteatose;
  - 7 a 10%: melhora inflamação;
  - **≥ 10%**: pode **regredir fibrose**.
- **Dieta mediterrânea**, redução de açúcares/frutose e ultraprocessados, **atividade física**, evitar álcool.
- **Tratar comorbidades:** DM2 (agonistas de GLP-1, pioglitazona, iSGLT2), dislipidemia (estatinas são seguras e recomendadas), HAS.
- **Drogas com indicação hepática:** **resmetirom** (agonista do receptor β da tireoide) e **semaglutida** para MASH com fibrose moderada a avançada (aprovações FDA 2024/2025 — confira a disponibilidade no Brasil).
- **Cirurgia bariátrica:** obesos elegíveis; melhora MASH e fibrose.
- **Vitamina E:** opção em não diabéticos com MASH comprovada (uso limitado).

## ⚠️ Pegadinhas
- **Estatina não é contraindicada** na MASLD (é benéfica).
- **Transaminases normais não excluem** fibrose avançada.
- **FIB-4 tem menor acurácia** em < 35 anos e > 65 anos.

## 🎯 Como cai na prova
Diabético obeso com esteatose no ultrassom e FIB-4 de 2,1. Próximo passo: **elastografia hepática**.

## 📚 Referências
- Rinella ME et al. A multisociety Delphi consensus statement on new fatty liver disease nomenclature. J Hepatol, 2023.
- Rinella ME et al. AASLD Practice Guidance on the clinical assessment and management of NAFLD. Hepatology, 2023.
- EASL-EASD-EASO Clinical Practice Guidelines on the management of MASLD. J Hepatol, 2024.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Doença hepática gordurosa associada à disfunção metabólica (MASLD)';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Doença hepática gordurosa associada à disfunção metabólica (MASLD)', 'Ciclo Clínico › Hepatologia', 'flashcards', 'Revisão rápida de doença hepática gordurosa associada à disfunção metabólica (masld).', $rs$# Doença hepática gordurosa associada à disfunção metabólica (MASLD)
O que é MASLD :: Esteatose + ≥ 1 fator cardiometabólico
Nome antigo da MASLD :: DHGNA/NAFLD
Principal causa de morte na MASLD :: Cardiovascular
Principal determinante de prognóstico :: Fibrose
Triagem de fibrose :: FIB-4
FIB-4 ≥ 1,3 :: Elastografia
Elastografia > 12 kPa :: Alto risco → hepatologista
Perda de peso que pode regredir fibrose :: ≥ 10%
Estatina na MASLD :: Segura e recomendada
Drogas com indicação para MASH :: Resmetirom e semaglutida (conferir aprovação local)
MetALD :: MASLD com consumo moderado de álcool$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Doença hepática gordurosa associada à disfunção metabólica (MASLD)';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Doença hepática gordurosa associada à disfunção metabólica (MASLD)', 'Ciclo Clínico › Hepatologia', 'questoes', 'Questões comentadas de doença hepática gordurosa associada à disfunção metabólica (masld).', $rs$# Doença hepática gordurosa associada à disfunção metabólica (MASLD)
1. Homem de 55 anos, diabético e obeso, com esteatose no ultrassom, ALT 60, AST 45, plaquetas 180 mil. FIB-4 = 1,9. Qual é o próximo passo?
a) Biópsia hepática imediata
*b) Elastografia hepática
c) Tranquilizar e repetir FIB-4 em 5 anos
d) Suspender a estatina
e) Transplante
> FIB-4 ≥ 1,3 exige estratificação com elastografia.

2. Qual intervenção tem maior impacto na regressão da fibrose na MASLD?
a) Vitamina C
*b) Perda de peso ≥ 10%
c) Suspender estatina
d) Silimarina
e) Ursodesoxicólico
> A perda ponderal robusta é o pilar do tratamento.

3. Paciente com MASLD e LDL de 160 mg/dL pergunta se pode usar estatina. Qual é a orientação?
*a) Pode e deve, pois a estatina é segura e reduz o risco cardiovascular
b) Estatina é contraindicada em doença hepática
c) Só após biópsia
d) Só se as transaminases forem normais
e) Preferir fibrato sempre
> A principal causa de morte na MASLD é cardiovascular.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Hepatite alcoólica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Hepatite alcoólica', 'Ciclo Clínico › Hepatologia', 'resumo', 'Quadro, índice de Maddrey e MELD, critérios de gravidade, corticoide, escore de Lille e abstinência.', $rs$## Quadro
- **Etilista pesado** com **icterícia de início recente** (< 8 semanas), mal-estar, febre baixa, **hepatomegalia dolorosa**, ascite, encefalopatia.
- **Laboratório:** **AST/ALT > 1,5 a 2**, com AST geralmente **< 400 UI/L**; bilirrubina > 3 mg/dL; leucocitose; INR alargado; GGT alta; macrocitose.
- **Diferencial:** hepatite viral, por drogas, isquêmica, obstrução biliar, sepse.

![Hepatite alcoólica](img/resumos/hepatite-alcoolica.svg)

## Gravidade
- **Índice de Maddrey (função discriminante):** 4,6 × (TP do paciente − TP controle) + bilirrubina; **≥ 32 = grave**.
- **MELD > 20** também indica forma grave.
- **Mortalidade em 30 a 90 dias** da forma grave: 20 a 50%.

## Tratamento
- **Abstinência alcoólica** (pilar), tratamento da síndrome de abstinência (benzodiazepínico com cautela; lorazepam/oxazepam preferidos na hepatopatia), **tiamina**.
- **Nutrição:** 35 a 40 kcal/kg/dia, proteína 1,2 a 1,5 g/kg; via enteral se necessário.
- **Prednisolona 40 mg/dia por 28 dias** nas formas graves, **após excluir** infecção ativa, sangramento digestivo, lesão renal, pancreatite.
- **Escore de Lille no 7º dia:** ≥ 0,45 = não respondedor → suspender corticoide.
- **Pentoxifilina:** não mostrou benefício de mortalidade (STOPAH).
- **Transplante hepático precoce:** centros selecionados, pacientes não respondedores criteriosamente avaliados.
- **Rastrear e tratar infecções** (frequentes e fatais).

## Tratamento do uso de álcool
- **Intervenção psicossocial** (CAPS AD, grupos).
- **Medicamentos seguros na hepatopatia:** **baclofeno** e acamprosato; naltrexona e dissulfiram evitados em doença hepática grave.

## ⚠️ Pegadinhas
- **AST > 400** não combina com hepatite alcoólica pura: pense em outra causa associada.
- **Corticoide com infecção ativa não controlada** piora o prognóstico.
- **Paracetamol:** dose máxima reduzida (≤ 2 g/dia) em etilistas.

## 🎯 Como cai na prova
Etilista com icterícia há 3 semanas, febre, hepatomegalia dolorosa, AST 220, ALT 90, Maddrey 45, sem infecção. Conduta: **prednisolona 40 mg/dia**, abstinência, nutrição; Lille no 7º dia.

## 📚 Referências
- Crabb DW et al. Diagnosis and Treatment of Alcohol-Associated Liver Diseases: 2019 Practice Guidance from AASLD. Hepatology, 2020 (e atualização 2024).
- Thursz MR et al. Prednisolone or Pentoxifylline for Alcoholic Hepatitis (STOPAH). N Engl J Med, 2015.
- EASL Clinical Practice Guidelines: Management of alcohol-related liver disease. J Hepatol, 2018.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Hepatite alcoólica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Hepatite alcoólica', 'Ciclo Clínico › Hepatologia', 'flashcards', 'Revisão rápida de hepatite alcoólica.', $rs$# Hepatite alcoólica
Relação AST/ALT na hepatite alcoólica :: > 1,5 a 2
AST típica da hepatite alcoólica :: < 400 UI/L
Maddrey que define gravidade :: ≥ 32
MELD de gravidade :: > 20
Tratamento da forma grave :: Prednisolona 40 mg/dia por 28 dias
Avaliação de resposta ao corticoide :: Escore de Lille no 7º dia
Lille ≥ 0,45 :: Não respondedor: suspender corticoide
Pentoxifilina :: Sem benefício de mortalidade (STOPAH)
Droga para abstinência segura na hepatopatia :: Baclofeno
Vitamina obrigatória no etilista :: Tiamina
Contraindicações ao corticoide :: Infecção ativa, sangramento digestivo, LRA, pancreatite$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Hepatite alcoólica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Hepatite alcoólica', 'Ciclo Clínico › Hepatologia', 'questoes', 'Questões comentadas de hepatite alcoólica.', $rs$# Hepatite alcoólica
1. Etilista com icterícia há 4 semanas, febre baixa, hepatomegalia dolorosa, AST 250, ALT 100, bilirrubina 12, Maddrey 48. Culturas negativas. Qual é o tratamento?
*a) Prednisolona 40 mg/dia, abstinência e suporte nutricional
b) Pentoxifilina isolada como primeira escolha
c) Antibiótico empírico por 28 dias
d) Transplante imediato sem avaliar resposta
e) Apenas orientação
> Hepatite alcoólica grave sem contraindicação: corticoide.

2. No 7º dia de corticoide, o escore de Lille é 0,62. Qual é a conduta?
a) Aumentar a dose de corticoide
*b) Suspender o corticoide (não respondedor)
c) Manter por 3 meses
d) Associar pentoxifilina
e) Iniciar dissulfiram
> Lille ≥ 0,45 indica ausência de resposta.

3. Qual medicamento é mais seguro para ajudar na abstinência alcoólica em paciente com cirrose?
a) Dissulfiram
b) Naltrexona
*c) Baclofeno
d) Topiramato em dose alta
e) Diazepam contínuo
> Baclofeno tem segurança estudada na hepatopatia.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Icterícia: abordagem';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Icterícia: abordagem', 'Ciclo Clínico › Hepatologia', 'resumo', 'Bilirrubina indireta × direta, causas pré-hepáticas, hepáticas e pós-hepáticas, colestase e exames de imagem.', $rs$## Metabolismo
- **Bilirrubina indireta (não conjugada):** produto da hemoglobina; ligada à albumina; **não aparece na urina**.
- **No fígado:** conjugação (glicuroniltransferase) → **direta (conjugada)**, hidrossolúvel → bile.
- **Colúria** (urina escura) = bilirrubina **direta** elevada; **acolia** (fezes claras) = obstrução ao fluxo biliar.
- **Icterícia clínica:** bilirrubina > 2,5 a 3 mg/dL.

![Investigação da icterícia](img/resumos/ictericia-abordagem.svg)

## Hiperbilirrubinemia indireta
- **Hemólise:** anemia, reticulocitose, LDH alta, haptoglobina baixa.
- **Síndrome de Gilbert:** benigna, comum; icterícia leve com **jejum, estresse, infecção**; enzimas normais, sem hemólise. **Não precisa tratar.**
- **Crigler-Najjar:** deficiência grave da conjugação (neonatal).
- **Fármacos:** rifampicina, atazanavir.

## Hiperbilirrubinemia direta
- **Hepatocelular:** hepatites virais, alcoólica, drogas, isquêmica, autoimune, Wilson — **transaminases muito altas**.
- **Colestase intra-hepática:** drogas (amoxicilina-clavulanato, anabolizantes, estrogênio), **colangite biliar primária** (mulher de meia-idade, prurido, **antimitocôndria — AMA**), **colangite esclerosante primária** (associada à RCU; colangiorressonância com "contas de rosário"), sepse, nutrição parenteral, colestase da gravidez, infiltração (linfoma, metástases).
- **Obstrução extra-hepática:** **coledocolitíase** (dor, icterícia flutuante), **câncer de cabeça de pâncreas** (icterícia progressiva **indolor**, **vesícula palpável — sinal de Courvoisier**), colangiocarcinoma, ampuloma, estenoses.
- **Síndromes de Dubin-Johnson e Rotor:** direta, benignas.

## Exames de imagem
- **Ultrassom:** primeiro exame — **vias biliares dilatadas?** (colédoco > 6 mm, maior em idosos e colecistectomizados).
- **Colangiorressonância:** mapeia as vias biliares sem invasão.
- **Ecoendoscopia:** pequenos cálculos e tumores periampulares.
- **CPRE:** **terapêutica** (extração de cálculo, prótese); risco de pancreatite.
- **TC:** tumores e estadiamento.

## ⚠️ Pegadinhas
- **Icterícia indolor + vesícula palpável** = neoplasia periampular até prova em contrário.
- **Colangite aguda:** tríade de Charcot (febre, icterícia, dor) — drenagem biliar urgente.
- **Gilbert** não exige investigação extensa se enzimas normais e sem hemólise.

## 🎯 Como cai na prova
Idoso com icterícia progressiva indolor, colúria, acolia, prurido, perda de peso e vesícula palpável. Diagnóstico provável: **adenocarcinoma de cabeça de pâncreas** (Courvoisier) → TC de abdome.

## 📚 Referências
- Kwo PY, Cohen SM, Lim JK. ACG Clinical Guideline: Evaluation of Abnormal Liver Chemistries. Am J Gastroenterol, 2017.
- Lindor KD et al. Primary Biliary Cholangitis: 2018 Practice Guidance from AASLD. Hepatology, 2019.
- Fauci AS et al. Harrison's Principles of Internal Medicine. 21ª ed. McGraw-Hill, 2022.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Icterícia: abordagem';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Icterícia: abordagem', 'Ciclo Clínico › Hepatologia', 'flashcards', 'Revisão rápida de icterícia: abordagem.', $rs$# Icterícia: abordagem
Colúria indica :: Bilirrubina direta elevada
Bilirrubina indireta alta com enzimas normais e sem hemólise :: Síndrome de Gilbert
Gatilhos da icterícia no Gilbert :: Jejum, estresse, infecção
Primeiro exame de imagem na colestase :: Ultrassom
Sinal de Courvoisier :: Vesícula palpável indolor com icterícia (neoplasia periampular)
Anticorpo da colangite biliar primária :: Antimitocôndria (AMA)
Colangite esclerosante primária: associação :: Retocolite ulcerativa
Tríade de Charcot :: Febre, icterícia, dor em hipocôndrio direito
CPRE é :: Terapêutica (extração de cálculo, prótese)
Exame não invasivo das vias biliares :: Colangiorressonância
Sinais de hemólise :: Reticulócitos e LDH altos, haptoglobina baixa$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Icterícia: abordagem';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Icterícia: abordagem', 'Ciclo Clínico › Hepatologia', 'questoes', 'Questões comentadas de icterícia: abordagem.', $rs$# Icterícia: abordagem
1. Homem de 24 anos com icterícia leve após jejum prolongado. Bilirrubina total 3,0 (indireta 2,6), hemograma, reticulócitos, LDH e enzimas hepáticas normais. Qual é o diagnóstico?
*a) Síndrome de Gilbert
b) Hepatite viral aguda
c) Coledocolitíase
d) Anemia hemolítica
e) Colangite biliar primária
> Hiperbilirrubinemia indireta leve isolada, sem hemólise, desencadeada por jejum.

2. Idosa com icterícia progressiva indolor, colúria, acolia, emagrecimento e vesícula palpável. Qual é a hipótese principal?
a) Coledocolitíase
b) Hepatite alcoólica
*c) Neoplasia periampular (cabeça de pâncreas)
d) Síndrome de Gilbert
e) Colecistite aguda
> Sinal de Courvoisier-Terrier.

3. Mulher de 50 anos com prurido, fadiga, FA e GGT elevadas, ultrassom sem dilatação de vias biliares e antimitocôndria positivo. Qual é o diagnóstico e o tratamento?
a) Colangite esclerosante; CPRE
*b) Colangite biliar primária; ácido ursodesoxicólico
c) Coledocolitíase; colecistectomia
d) Hepatite autoimune; prednisona
e) Esteatose; dieta
> AMA positivo com colestase intra-hepática: CBP, tratada com ácido ursodesoxicólico.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Insuficiência hepática aguda e carcinoma hepatocelular';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Insuficiência hepática aguda e carcinoma hepatocelular', 'Ciclo Clínico › Hepatologia', 'resumo', 'Definição e causas da insuficiência hepática aguda, N-acetilcisteína, transplante; rastreio, diagnóstico (LI-RADS) e tratamento do CHC.', $rs$## Insuficiência hepática aguda (IHA)
- **Definição:** **coagulopatia (INR ≥ 1,5)** + **encefalopatia** em paciente **sem doença hepática prévia**, com início há menos de 26 semanas.
- **Causas:**
  - **paracetamol** (principal em países desenvolvidos);
  - hepatites virais (**A, B, E** — E grave em gestantes);
  - **drogas idiossincrásicas** (isoniazida, antiepilépticos, fitoterápicos, suplementos);
  - hepatite autoimune, **doença de Wilson** (hemólise, FA baixa), isquêmica, **fígado gorduroso agudo da gestação/HELLP**, Budd-Chiari.
- **Complicações:** **edema cerebral e hipertensão intracraniana** (amônia > 150 a 200), infecções, hipoglicemia, insuficiência renal, coagulopatia.

![Fígado grave: dois cenários](img/resumos/insuficiencia-hepatica-aguda-e-carcinoma-hepatocelular.svg)

## Tratamento da IHA
- **UTI** e **contato precoce com centro de transplante**.
- **N-acetilcisteína:** **intoxicação por paracetamol** e também benefício em IHA não paracetamol em estágios iniciais de encefalopatia.
- **Tratar a causa:** antiviral (HBV), corticoide (autoimune), parto (gestação).
- **Medidas para hipertensão intracraniana:** cabeceira elevada, salina hipertônica/manitol, evitar hipotonia.
- **Critérios do King's College:** indicam **transplante hepático** (ex.: paracetamol com pH < 7,3 após ressuscitação, ou INR > 6,5 + creatinina > 3,4 + encefalopatia III/IV).

## Carcinoma hepatocelular (CHC)
- **Fatores de risco:** **cirrose** (qualquer causa), **hepatite B** (mesmo sem cirrose), hepatite C, álcool, MASLD, aflatoxina, hemocromatose.
- **Rastreio:** **ultrassom a cada 6 meses** (± alfafetoproteína) em cirróticos e grupos de risco de hepatite B.
- **Diagnóstico:** em cirrótico, nódulo ≥ 1 cm com **realce arterial (hiperrealce) e lavagem (washout) na fase portal/tardia** na TC ou RM multifásica — **LI-RADS 5** — dispensa biópsia.
- **Estadiamento BCLC** (considera tumor, função hepática — Child-Pugh — e performance status):
  - **muito precoce/precoce (0/A):** **ressecção**, **ablação** (radiofrequência/micro-ondas) ou **transplante** (critérios de Milão: 1 nódulo ≤ 5 cm ou até 3 nódulos ≤ 3 cm, sem invasão vascular);
  - **intermediário (B):** **quimioembolização (TACE)**;
  - **avançado (C):** **imunoterapia** (atezolizumabe + bevacizumabe; durvalumabe + tremelimumabe) ou inibidores de tirosina-quinase;
  - **terminal (D):** cuidados paliativos.

## ⚠️ Pegadinhas
- **IHA ≠ cirrose descompensada:** IHA é em fígado previamente sadio.
- **Hepatite B causa CHC mesmo sem cirrose.**
- **LI-RADS 5 no cirrótico não precisa de biópsia.**

## 🎯 Como cai na prova
Jovem após ingestão de 20 g de paracetamol, com INR 4, encefalopatia e pH 7,2. Conduta: **N-acetilcisteína, UTI e avaliação urgente para transplante** (critérios do King's College).

## 📚 Referências
- Wendon J et al. EASL Clinical Practical Guidelines on the management of acute (fulminant) liver failure. J Hepatol, 2017.
- Reig M et al. BCLC strategy for prognosis prediction and treatment recommendation: The 2022 update. J Hepatol, 2022.
- Singal AG et al. AASLD Practice Guidance on prevention, diagnosis, and treatment of hepatocellular carcinoma. Hepatology, 2023.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Insuficiência hepática aguda e carcinoma hepatocelular';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Insuficiência hepática aguda e carcinoma hepatocelular', 'Ciclo Clínico › Hepatologia', 'flashcards', 'Revisão rápida de insuficiência hepática aguda e carcinoma hepatocelular.', $rs$# Insuficiência hepática aguda e carcinoma hepatocelular
Definição de insuficiência hepática aguda :: INR ≥ 1,5 + encefalopatia sem hepatopatia prévia
Principal causa de IHA em países desenvolvidos :: Paracetamol
Antídoto e tratamento na IHA por paracetamol :: N-acetilcisteína
Complicação mais temida da IHA :: Edema cerebral/hipertensão intracraniana
Critérios de transplante na IHA :: King's College
Rastreio de CHC :: Ultrassom ± AFP a cada 6 meses
Padrão de imagem do CHC :: Realce arterial + washout (LI-RADS 5)
CHC sem cirrose: vírus :: Hepatite B
Critérios de Milão :: 1 nódulo ≤ 5 cm ou até 3 ≤ 3 cm, sem invasão vascular
BCLC B: tratamento :: Quimioembolização (TACE)
BCLC C: tratamento :: Imunoterapia (atezolizumabe + bevacizumabe)
Wilson na IHA: pista :: Hemólise com FA baixa$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Insuficiência hepática aguda e carcinoma hepatocelular';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Insuficiência hepática aguda e carcinoma hepatocelular', 'Ciclo Clínico › Hepatologia', 'questoes', 'Questões comentadas de insuficiência hepática aguda e carcinoma hepatocelular.', $rs$# Insuficiência hepática aguda e carcinoma hepatocelular
1. Jovem sem hepatopatia prévia ingeriu grande dose de paracetamol há 36 horas. Apresenta INR 5, encefalopatia grau III e pH 7,2 após reposição volêmica. Qual é a conduta?
*a) N-acetilcisteína, UTI e avaliação urgente para transplante hepático
b) Carvão ativado e alta
c) Corticoide
d) Lactulose isolada
e) Hemodiálise e alta
> Preenche critérios do King's College.

2. Cirrótico por hepatite C em rastreio tem nódulo de 3 cm com realce arterial e washout na RM. Qual é a conduta diagnóstica?
a) Biópsia obrigatória
*b) Diagnóstico de CHC pela imagem (LI-RADS 5), sem biópsia
c) Repetir ultrassom em 6 meses
d) Dosar CEA
e) PET-CT
> Em cirróticos, o padrão típico na imagem multifásica confirma CHC.

3. Qual é o intervalo recomendado para rastreio de CHC em cirróticos?
a) Anual
*b) A cada 6 meses
c) A cada 3 anos
d) Mensal
e) Não há rastreio
> Ultrassom semestral (± AFP).$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Síndrome nefrótica e síndrome nefrítica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Síndrome nefrótica e síndrome nefrítica', 'Ciclo Clínico › Nefrologia', 'resumo', 'Definições, principais glomerulopatias por idade, exames e tratamento em linhas gerais.', $rs$## Síndrome nefrótica — causas por idade
- **Criança:** **doença de lesões mínimas** (~80%) — responde a corticoide; biópsia só se atípica ou corticorresistente.
- **Adulto:**
  - **glomeruloesclerose segmentar e focal (GESF)** — comum em negros, HIV, obesidade;
  - **nefropatia membranosa** — **anticorpo anti-PLA2R**; associada a neoplasias, hepatite B, LES, drogas; **maior risco de trombose de veia renal**;
  - secundárias: **diabetes** (a causa mais comum no geral), **amiloidose**, lúpus (classe V).

![Nefrótica × nefrítica](img/resumos/sindrome-nefrotica-e-sindrome-nefritica.svg)

## Síndrome nefrítica — causas
- **Glomerulonefrite pós-estreptocócica (GNPE):**
  - criança 1 a 3 semanas após **faringite** ou 3 a 6 semanas após **impetigo**;
  - **C3 baixo** (normaliza em 6 a 8 semanas), ASLO alto;
  - tratamento de **suporte** (restrição de sal e água, diurético, anti-hipertensivo); bom prognóstico.
- **Nefropatia por IgA (doença de Berger):** **a glomerulopatia primária mais comum no mundo**; hematúria macroscópica **concomitante** (1 a 2 dias) à infecção respiratória; complemento normal.
- **Nefrite lúpica** (complemento baixo, anti-DNA), **vasculites ANCA**, **síndrome de Goodpasture (anti-MBG** — hemorragia pulmonar + GN), glomerulonefrite membranoproliferativa (hepatite C, crioglobulinemia — complemento baixo).

## Complemento ajuda a diferenciar
- **Baixo:** GNPE, lúpus, membranoproliferativa/crioglobulinemia, endocardite.
- **Normal:** nefropatia por IgA, vasculites ANCA, anti-MBG.

## Tratamento em linhas gerais
- **Medidas gerais da nefrótica:** **IECA/BRA** (reduz proteinúria), restrição de sal, **diurético**, **estatina**, anticoagulação em selecionados (membranosa com albumina muito baixa), vacinas.
- **Lesões mínimas:** prednisona.
- **Membranosa:** risco alto → **rituximabe** ou ciclofosfamida + corticoide.
- **GESF primária:** corticoide/inibidores de calcineurina.
- **Nefropatia por IgA:** IECA/BRA, iSGLT2; imunossupressão/novas drogas em risco alto.
- **GN rapidamente progressiva:** **pulso de metilprednisolona** + ciclofosfamida ou rituximabe; **plasmaférese** no anti-MBG.
- **iSGLT2** reduzem progressão em DRC proteinúrica de várias causas.

## ⚠️ Pegadinhas
- **Hematúria sincrônica à infecção** = IgA; **após 1 a 3 semanas** = pós-estreptocócica.
- **Síndrome nefrótica em criança**: tratar com corticoide sem biópsia inicial.
- **Membranosa:** lembrar neoplasia oculta em idosos.

## 🎯 Como cai na prova
Criança de 7 anos com edema, urina "cor de coca-cola" e HAS 2 semanas após amigdalite; C3 baixo. Diagnóstico: **GNPE**; tratamento de suporte.

## 📚 Referências
- KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases. Kidney Int, 2021.
- Rovin BH et al. KDIGO 2024 Clinical Practice Guideline for the Management of Lupus Nephritis; KDIGO 2025 IgA Nephropathy (conferir).
- Johnson RJ, Feehally J, Floege J. Comprehensive Clinical Nephrology. 7ª ed. Elsevier, 2023.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Síndrome nefrótica e síndrome nefrítica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Síndrome nefrótica e síndrome nefrítica', 'Ciclo Clínico › Nefrologia', 'flashcards', 'Revisão rápida de síndrome nefrótica e síndrome nefrítica.', $rs$# Síndrome nefrótica e síndrome nefrítica
Proteinúria nefrótica no adulto :: > 3,5 g/dia
Causa de nefrótica mais comum na criança :: Doença de lesões mínimas
Anticorpo da nefropatia membranosa :: Anti-PLA2R
Nefrótica com maior risco de trombose de veia renal :: Nefropatia membranosa
Glomerulopatia primária mais comum no mundo :: Nefropatia por IgA
Hematúria concomitante à infecção respiratória :: Nefropatia por IgA
GNPE: intervalo após faringite :: 1 a 3 semanas
GNPE: complemento :: C3 baixo, normaliza em 6 a 8 semanas
GN com complemento normal :: IgA, ANCA, anti-MBG
Hemorragia pulmonar + GN :: Goodpasture (anti-MBG) ou vasculite ANCA
Tratamento da GNPE :: Suporte (sal, diurético, anti-hipertensivo)
Droga para reduzir proteinúria :: IECA/BRA (e iSGLT2)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Síndrome nefrótica e síndrome nefrítica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Síndrome nefrótica e síndrome nefrítica', 'Ciclo Clínico › Nefrologia', 'questoes', 'Questões comentadas de síndrome nefrótica e síndrome nefrítica.', $rs$# Síndrome nefrótica e síndrome nefrítica
1. Criança de 6 anos com edema periorbital, urina escura e PA elevada, 2 semanas após amigdalite. C3 baixo e ASLO elevado. Qual é o tratamento?
*a) Suporte: restrição de sal e água, diurético e anti-hipertensivo
b) Pulso de metilprednisolona
c) Ciclofosfamida
d) Biópsia renal imediata obrigatória
e) Plasmaférese
> GNPE tem bom prognóstico com tratamento de suporte.

2. Adulto jovem com hematúria macroscópica no segundo dia de uma infecção de vias aéreas superiores, complemento normal. Qual é a hipótese?
a) Glomerulonefrite pós-estreptocócica
*b) Nefropatia por IgA
c) Nefrite lúpica
d) Síndrome de Alport obrigatoriamente
e) Nefropatia membranosa
> A hematúria sincrônica à infecção é típica da IgA.

3. Criança de 4 anos com edema generalizado, proteinúria maciça, albumina 1,8 g/dL, sem hematúria nem HAS. Qual é a conduta?
a) Biópsia renal antes de tratar
*b) Prednisona (provável doença de lesões mínimas)
c) Ciclofosfamida
d) Rituximabe
e) Apenas diurético
> Lesões mínimas responde a corticoide; biópsia se corticorresistente ou atípica.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Infecção do trato urinário no adulto';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Infecção do trato urinário no adulto', 'Ciclo Clínico › Nefrologia', 'resumo', 'Cistite, pielonefrite, bacteriúria assintomática, ITU na gestante e no homem, escolha do antibiótico.', $rs$## Agentes
- **Escherichia coli** (70 a 90%), Staphylococcus saprophyticus (mulher jovem), Klebsiella, Proteus (cálculos de estruvita — urina alcalina), Enterococcus.

## Cistite não complicada (mulher não gestante)
- **Quadro:** disúria, polaciúria, urgência, dor suprapúbica, hematúria; **sem febre nem dor lombar**.
- **Diagnóstico clínico**; urina tipo 1 e urocultura não obrigatórias (pedir se recorrente, dúvida ou falha).
- **Tratamento (exemplos; ajustar à resistência local):**
  - **nitrofurantoína** 100 mg 6/6 h (ou macrocristais 12/12 h) por **5 dias**;
  - **fosfomicina 3 g dose única**;
  - sulfametoxazol-trimetoprima 3 dias se resistência local < 20%;
  - **evitar quinolonas** na cistite simples (reservar; efeitos adversos).

![ITU: quem é quem](img/resumos/infeccao-do-trato-urinario-no-adulto.svg)

## Pielonefrite
- **Febre, calafrios, dor lombar, punho-percussão (Giordano) positiva**, náuseas; pode ter sintomas de cistite.
- **Urocultura** sempre; hemoculturas se grave.
- **Ambulatorial:** ciprofloxacino 7 dias (se resistência baixa) ou cefalosporina/ceftriaxona inicial.
- **Internar:** sepse, vômitos, gestante, falha ambulatorial, obstrução.
- **Imagem (ultrassom/TC):** sem melhora em 48 a 72 h, suspeita de obstrução ou abscesso, sepse.
- **Pielonefrite obstrutiva** (cálculo + febre): **desobstrução urgente** (duplo J ou nefrostomia).

## Bacteriúria assintomática
- **Urocultura ≥ 10⁵ UFC/mL sem sintomas.**
- **Rastrear e tratar somente:** **gestantes** e antes de **procedimento urológico** com sangramento de mucosa.
- **Não tratar:** idosos, diabéticos, lesados medulares, pacientes com sonda vesical (aumenta resistência).

## Situações especiais
- **Gestante:** urocultura no pré-natal; cistite e bacteriúria tratadas com amoxicilina, cefalexina, fosfomicina ou nitrofurantoína (evitar no termo); pielonefrite → internar e ceftriaxona.
- **Homem:** ITU é considerada complicada; investigar próstata (prostatite); tratar 7 a 14 dias.
- **Sonda vesical:** trocar a sonda e tratar só se sintomático.
- **ITU recorrente** (≥ 2 em 6 meses ou ≥ 3 em 1 ano): medidas comportamentais, **estrogênio vaginal** na pós-menopausa, profilaxia antibiótica contínua ou pós-coito, metenamina.

## ⚠️ Pegadinhas
- **Nitrofurantoína não serve para pielonefrite** (não atinge níveis teciduais renais).
- **Idoso com urina turva/cheiro forte sem sintomas** não tem indicação de antibiótico.
- **Fosfomicina:** só cistite.

## 🎯 Como cai na prova
Mulher de 25 anos com disúria e polaciúria há 2 dias, afebril. Conduta: **nitrofurantoína por 5 dias ou fosfomicina dose única**, sem necessidade de urocultura.

## 📚 Referências
- Gupta K et al. International Clinical Practice Guidelines for the Treatment of Acute Uncomplicated Cystitis and Pyelonephritis in Women (IDSA/ESCMID). Clin Infect Dis, 2011.
- Nicolle LE et al. Clinical Practice Guideline for the Management of Asymptomatic Bacteriuria: 2019 Update by IDSA. Clin Infect Dis, 2019.
- European Association of Urology. Guidelines on Urological Infections, 2025.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Infecção do trato urinário no adulto';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Infecção do trato urinário no adulto', 'Ciclo Clínico › Nefrologia', 'flashcards', 'Revisão rápida de infecção do trato urinário no adulto.', $rs$# Infecção do trato urinário no adulto
Agente mais comum de ITU :: E. coli
Cistite: tratamento com dose única :: Fosfomicina 3 g
Duração da nitrofurantoína na cistite :: 5 dias
Nitrofurantoína trata pielonefrite? :: Não
Sinais de pielonefrite :: Febre, dor lombar, Giordano positivo
Pielonefrite: duração com quinolona :: 7 dias
Bacteriúria assintomática: quando tratar :: Gestante e antes de procedimento urológico com sangramento
Bacteriúria em idoso ou com sonda :: Não tratar
Pielonefrite + cálculo obstrutivo :: Desobstrução urgente (duplo J ou nefrostomia)
ITU no homem :: Complicada; 7 a 14 dias
Proteus e cálculo :: Estruvita, urina alcalina$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Infecção do trato urinário no adulto';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Infecção do trato urinário no adulto', 'Ciclo Clínico › Nefrologia', 'questoes', 'Questões comentadas de infecção do trato urinário no adulto.', $rs$# Infecção do trato urinário no adulto
1. Mulher de 28 anos, não gestante, com disúria e polaciúria há 1 dia, sem febre nem dor lombar. Qual é a conduta?
*a) Nitrofurantoína por 5 dias ou fosfomicina em dose única, sem necessidade de exames
b) Ciprofloxacino por 14 dias
c) Urocultura e aguardar o resultado para tratar
d) Internação e ceftriaxona
e) Ultrassom de vias urinárias
> Cistite não complicada: diagnóstico clínico e tratamento curto.

2. Idoso de 82 anos, institucionalizado, assintomático, com urocultura de 10⁵ UFC/mL de E. coli. Qual é a conduta?
a) Ciprofloxacino por 7 dias
b) Nitrofurantoína por 5 dias
*c) Não tratar
d) Internar para antibiótico IV
e) Trocar o antibiótico a cada mês
> Bacteriúria assintomática no idoso não deve ser tratada.

3. Paciente com febre, dor lombar, leucocitose e ultrassom com hidronefrose por cálculo ureteral. Qual é a conduta além do antibiótico?
a) Observação
*b) Desobstrução urgente da via urinária (duplo J ou nefrostomia)
c) Litotripsia extracorpórea imediata
d) Alfabloqueador e alta
e) Aumentar a hidratação e aguardar a eliminação
> Pielonefrite obstrutiva é emergência urológica.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Litíase urinária';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Litíase urinária', 'Ciclo Clínico › Urologia', 'resumo', 'Cólica renal, diagnóstico por TC sem contraste, analgesia, terapia expulsiva, indicações de intervenção e prevenção.', $rs$## Tipos de cálculo
| Tipo | Frequência / causa | Pista |
|---|---|---|
| **Oxalato de cálcio** | ~80%; hipercalciúria, hiperoxalúria (doença de Crohn), hipocitratúria | Radiopaco |
| **Ácido úrico** | Gota, urina ácida, síndrome metabólica | **Radiotransparente** na radiografia (visível na TC); dissolve com alcalinização |
| **Estruvita** | **Infecção por germes produtores de urease (Proteus)** | Cálculo coraliforme, urina alcalina |
| **Cistina** | Cistinúria (genética) | Cristais hexagonais |

![Cólica renal](img/resumos/litiase-urinaria.svg)

## Quadro e diagnóstico
- **Cólica renal:** dor lombar intensa, **em cólica**, irradiada para flanco, virilha, testículo/grande lábio; inquietude; náuseas; **hematúria**.
- **TC de abdome sem contraste** (baixa dose): padrão-ouro.
- **Ultrassom:** gestantes, crianças, seguimento (hidronefrose).
- **Exames:** urina tipo 1, urocultura se suspeita de infecção, creatinina.

## Tratamento da crise
- **AINE** (diclofenaco, cetoprofeno) é a **1ª linha** (se função renal permite); opioide como complemento.
- **Hidratação venosa forçada não acelera** a eliminação.
- **Chance de eliminação espontânea:** alta para cálculos < 5 mm; menor para > 10 mm.
- **Terapia expulsiva:** **tansulosina** (alfabloqueador) para cálculos ureterais distais de 5 a 10 mm.

## Indicações de intervenção urgente
- **Infecção com obstrução** (pielonefrite obstrutiva, sepse) → **desobstrução** (duplo J ou nefrostomia) + antibiótico; tratamento do cálculo depois.
- **Rim único obstruído**, **LRA**, **anúria**, dor ou vômitos refratários.

## Tratamento definitivo
- **Litotripsia extracorpórea (LECO):** cálculos renais < 2 cm.
- **Ureteroscopia flexível/semirrígida com laser:** cálculos ureterais e renais.
- **Nefrolitotripsia percutânea:** cálculos renais > 2 cm, coraliformes.

## Prevenção
- **Ingestão hídrica** para diurese > 2 a 2,5 L/dia.
- **Reduzir sódio e proteína animal**; **não restringir cálcio** da dieta (paradoxalmente aumenta oxalato).
- **Tiazídico** (hipercalciúria), **citrato de potássio** (hipocitratúria, ácido úrico), **alopurinol** (hiperuricosúria).
- **Avaliação metabólica** (urina de 24 h) em recorrentes ou de alto risco.

## ⚠️ Pegadinhas
- **Restringir cálcio aumenta** o risco de litíase por oxalato.
- **Ácido úrico** não aparece na radiografia simples.
- **Febre + cálculo obstrutivo = urgência.**

## 🎯 Como cai na prova
Cólica renal com cálculo de 4 mm no ureter distal, sem febre, função renal normal. Conduta: **AINE, tansulosina e seguimento**.

## 📚 Referências
- European Association of Urology. EAU Guidelines on Urolithiasis, 2025.
- Pearle MS et al. Medical Management of Kidney Stones: AUA Guideline, 2014/2019; Assimos D et al. Surgical Management of Stones: AUA/Endourology Society Guideline, 2016.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Litíase urinária';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Litíase urinária', 'Ciclo Clínico › Urologia', 'flashcards', 'Revisão rápida de litíase urinária.', $rs$# Litíase urinária
Tipo de cálculo mais comum :: Oxalato de cálcio
Cálculo radiotransparente :: Ácido úrico
Cálculo coraliforme por infecção :: Estruvita (Proteus, urease)
Exame padrão-ouro na cólica renal :: TC de abdome sem contraste
Analgesia de 1ª linha :: AINE
Terapia expulsiva :: Tansulosina (cálculos ureterais distais 5 a 10 mm)
Cálculo + febre + obstrução :: Desobstrução urgente + antibiótico
Cálculo renal > 2 cm :: Nefrolitotripsia percutânea
Restringir cálcio na dieta? :: Não (aumenta oxalato)
Droga para hipercalciúria :: Tiazídico
Hidratação venosa forçada acelera eliminação? :: Não$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Litíase urinária';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Litíase urinária', 'Ciclo Clínico › Urologia', 'questoes', 'Questões comentadas de litíase urinária.', $rs$# Litíase urinária
1. Homem com cólica renal à direita. TC: cálculo de 5 mm no ureter distal, sem hidronefrose importante, afebril, creatinina normal. Qual é a conduta?
*a) AINE, tansulosina e seguimento
b) Nefrostomia de urgência
c) Nefrolitotripsia percutânea
d) Hidratação venosa de 4 L para "empurrar" o cálculo
e) Antibiótico por 14 dias
> Cálculo pequeno não complicado: terapia expulsiva.

2. Paciente com cólica renal, febre de 39 °C, calafrios e cálculo obstrutivo de 8 mm. Qual é a conduta?
a) Tansulosina e alta
b) LECO imediata
*c) Antibiótico e desobstrução urgente com cateter duplo J ou nefrostomia
d) Apenas analgesia
e) Ureteroscopia com fragmentação no mesmo momento, sem drenagem
> Infecção com obstrução: drenar primeiro.

3. Paciente com nefrolitíase recorrente por oxalato de cálcio pergunta sobre dieta. Qual orientação é correta?
a) Cortar todos os laticínios
*b) Aumentar a ingestão de água, reduzir sal e proteína animal, manter cálcio dietético normal
c) Aumentar a proteína animal
d) Suplementar vitamina C em altas doses
e) Restringir líquidos
> Restringir cálcio aumenta a absorção de oxalato.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Doença renal do diabetes';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Doença renal do diabetes', 'Ciclo Clínico › Nefrologia', 'resumo', 'Rastreio (TFG e albuminúria), estadiamento e proteção renal com IECA/BRA, iSGLT2, finerenona e agonistas de GLP-1.', $rs$## Conceito
- **Doença renal do diabetes (DRD):** principal causa de DRC e de entrada em diálise no Brasil e no mundo.
- **Definida por:** **albuminúria** persistente e/ou **TFG < 60 mL/min/1,73 m²** por > 3 meses em diabético, sem outra causa aparente.

## Rastreio
- **DM1:** a partir de 5 anos do diagnóstico; **DM2:** **ao diagnóstico**. Depois **anual**.
- **Exames:** **TFG** (CKD-EPI) + **relação albumina/creatinina em amostra isolada (RAC)**.
- **Albuminúria confirmada** em 2 de 3 amostras em 3 a 6 meses (exercício, febre, ITU e descompensação elevam transitoriamente).
- **Classificação (KDIGO):** G1 a G5 pela TFG; A1 (< 30 mg/g), A2 (30 a 300), A3 (> 300).

![Os 4 pilares de proteção renal no DM2](img/resumos/doenca-renal-do-diabetes.svg)

## Quando pensar em outra causa (e biopsiar)
- **Ausência de retinopatia** (especialmente no DM1), **hematúria** com dismorfismo, sedimento ativo, **queda rápida da TFG**, proteinúria de início súbito/síndrome nefrótica abrupta, sinais de doença sistêmica.

## Tratamento
- **Controle glicêmico** individualizado (HbA1c ~7%), **PA < 130/80** (KDIGO: PAS < 120 quando tolerado — confira), **estatina**, cessar tabagismo.
- **IECA ou BRA** em dose máxima tolerada se albuminúria (A2/A3) — **nunca associar** os dois.
- **iSGLT2 (dapagliflozina, empagliflozina, canagliflozina):** para todos com TFG ≥ 20 (manter até diálise); reduzem progressão e IC.
- **Finerenona:** albuminúria persistente (≥ 30 mg/g) apesar de IECA/BRA, com K normal.
- **Agonista de GLP-1 (semaglutida):** reduz eventos renais (estudo FLOW) e cardiovasculares.
- **Metformina:** ajustar dose com TFG 30 a 45; **suspender se < 30**.
- **Evitar nefrotóxicos** (AINE, contraste sem preparo).

## Monitorização
- **Potássio e creatinina** 2 a 4 semanas após iniciar IECA/BRA/finerenona.
- **Queda inicial da TFG até 30%** com IECA/BRA/iSGLT2 é esperada (hemodinâmica) e não exige suspensão.

## ⚠️ Pegadinhas
- **IECA + BRA juntos:** mais hipercalemia e LRA, sem benefício.
- **iSGLT2 reduz a TFG no início** — não suspender por isso.
- **DM1 sem retinopatia com proteinúria:** investigar outra nefropatia.

## 🎯 Como cai na prova
Diabético tipo 2 com TFG 48 e RAC 450 mg/g em uso de losartana em dose máxima. Próximo passo: **associar iSGLT2** (e considerar finerenona/GLP-1).

## 📚 Referências
- KDIGO 2022 Clinical Practice Guideline for Diabetes Management in CKD. Kidney Int, 2022.
- KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD. Kidney Int, 2024.
- Perkovic V et al. Effects of Semaglutide on Chronic Kidney Disease in Patients with Type 2 Diabetes (FLOW). N Engl J Med, 2024.
- American Diabetes Association. Standards of Care in Diabetes — 2026, seção 11.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Doença renal do diabetes';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Doença renal do diabetes', 'Ciclo Clínico › Nefrologia', 'flashcards', 'Revisão rápida de doença renal do diabetes.', $rs$# Doença renal do diabetes
Principal causa de diálise :: Doença renal do diabetes
Rastreio no DM2: quando começar :: Ao diagnóstico, depois anual
Exames de rastreio renal no DM :: TFG + relação albumina/creatinina
Albuminúria A2 :: 30 a 300 mg/g
Albuminúria A3 :: > 300 mg/g
Pilares de proteção renal no DM2 :: IECA/BRA, iSGLT2, finerenona, agonista de GLP-1
iSGLT2: TFG mínima para iniciar :: ≥ 20 mL/min
Associar IECA + BRA? :: Não
Metformina com TFG < 30 :: Suspender
Queda inicial esperada da TFG com IECA/iSGLT2 :: Até 30%
Pista de outra nefropatia no DM :: Ausência de retinopatia, hematúria dismórfica, queda rápida da TFG$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Doença renal do diabetes';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Doença renal do diabetes', 'Ciclo Clínico › Nefrologia', 'questoes', 'Questões comentadas de doença renal do diabetes.', $rs$# Doença renal do diabetes
1. Diabético tipo 2, TFG 52 e relação albumina/creatinina de 380 mg/g, em uso de losartana 100 mg e metformina. Qual medida reduz a progressão da doença renal?
*a) Associar inibidor de SGLT2
b) Associar enalapril à losartana
c) Suspender a metformina
d) Restringir proteína para 0,3 g/kg
e) Iniciar AINE
> iSGLT2 reduz progressão da DRC no diabético.

2. Após iniciar dapagliflozina, a creatinina sobe de 1,4 para 1,6 mg/dL (queda de 15% da TFG). Qual é a conduta?
a) Suspender imediatamente
*b) Manter, pois a queda inicial é esperada e hemodinâmica
c) Associar diurético
d) Iniciar diálise
e) Trocar por sulfonilureia
> Quedas de até 30% são esperadas no início.

3. Em qual situação deve-se suspeitar de nefropatia não diabética em diabético?
a) Albuminúria progressiva com retinopatia
*b) Síndrome nefrótica de início abrupto, hematúria dismórfica e ausência de retinopatia
c) Diabetes há mais de 10 anos
d) HAS associada
e) Obesidade
> Esses achados indicam investigar outra causa (possível biópsia).$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Diabetes tipo 1 e insulinoterapia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Diabetes tipo 1 e insulinoterapia', 'Ciclo Clínico › Endocrinologia e Metabologia', 'resumo', 'Diagnóstico do DM1, esquemas basal-bolus, tipos de insulina, ajuste de dose, hipoglicemia e tecnologia.', $rs$## Diagnóstico
- **Destruição autoimune das células β** → deficiência absoluta de insulina.
- **Quadro típico:** criança/adolescente ou adulto jovem com **poliúria, polidipsia, perda de peso**; frequentemente abre com **cetoacidose diabética**.
- **Autoanticorpos:** anti-GAD, anti-IA2, anti-insulina, anti-ZnT8; **peptídeo C baixo**.
- **LADA:** diabetes autoimune latente do adulto — parece DM2, mas com anticorpos e progressão para insulina.

![Insulinas: perfil de ação](img/resumos/diabetes-tipo-1-e-insulinoterapia.svg)

## Esquema basal-bolus (padrão)
- **Dose total diária inicial:** cerca de **0,4 a 0,5 U/kg/dia** (varia com puberdade, peso, atividade).
- **~50% basal** (glargina, degludeca, detemir ou NPH) + **~50% bolus** divididos nas refeições.
- **Bolus prandial** pela **contagem de carboidratos** (relação insulina/carboidrato, ex.: 1 U para 15 g) + **fator de correção/sensibilidade** (ex.: 1 U reduz 50 mg/dL; regra aproximada 1.800 ÷ dose total com ultrarrápida).
- **Bomba de insulina (SICI)** e **sistemas de alça fechada (pâncreas artificial híbrido)**: melhor controle e menos hipoglicemia em selecionados.
- **Monitorização contínua de glicose (CGM):** meta **tempo no alvo (70 a 180 mg/dL) > 70%**, tempo abaixo de 70 < 4%.

## Metas (linhas gerais)
- **HbA1c < 7%** para a maioria (individualizar; < 6,5% se seguro).
- **Glicemia pré-prandial 80 a 130 mg/dL**; pós-prandial < 180 mg/dL.

## Ajustes
- **Hiperglicemia de jejum:** aumentar basal noturna; afastar **fenômeno do alvorecer** (hormônios contrarreguladores) × **efeito Somogyi** (hipoglicemia de madrugada seguida de rebote — **reduzir** a dose noturna).
- **Exercício:** reduzir bolus anterior, carboidrato extra, monitorizar.
- **Dias de doença:** **nunca suspender a insulina basal**; medir cetonas; hidratar.

## Hipoglicemia
- **Nível 1:** < 70 mg/dL; **nível 2:** < 54; **nível 3:** alteração de consciência que exige ajuda.
- **Regra dos 15:** **15 g de carboidrato rápido**, reavaliar em 15 min.
- **Inconsciente:** **glucagon** (IM, SC ou intranasal) ou **glicose 50% IV**.
- **Hipoglicemia sem aviso:** afrouxar metas, CGM com alarmes.

## Rastreios no DM1
- **Tireoidite autoimune** (TSH), **doença celíaca**, retinopatia, nefropatia, neuropatia, lipídios.
- **Teplizumabe:** retarda o início do DM1 em estágio 2 (anticorpos + disglicemia) — aprovado nos EUA; confira disponibilidade.

## ⚠️ Pegadinhas
- **DM1 não usa antidiabético oral como base** (insulina é obrigatória).
- **Somogyi:** reduzir insulina noturna; **alvorecer:** aumentar/ajustar.
- **Lipodistrofia** por aplicação no mesmo local: rodiziar.

## 🎯 Como cai na prova
Adolescente com DM1 e glicemias de jejum altas; glicemia às 3 h de 50 mg/dL. Diagnóstico: **efeito Somogyi** → **reduzir a insulina basal noturna**.

## 📚 Referências
- Sociedade Brasileira de Diabetes. Diretriz Oficial da SBD, 2025 (capítulos de DM1 e insulinoterapia).
- American Diabetes Association. Standards of Care in Diabetes — 2026. Diabetes Care, 2026.
- Battelino T et al. Clinical Targets for Continuous Glucose Monitoring Data Interpretation. Diabetes Care, 2019.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Diabetes tipo 1 e insulinoterapia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Diabetes tipo 1 e insulinoterapia', 'Ciclo Clínico › Endocrinologia e Metabologia', 'flashcards', 'Revisão rápida de diabetes tipo 1 e insulinoterapia.', $rs$# Diabetes tipo 1 e insulinoterapia
Fisiopatologia do DM1 :: Destruição autoimune das células β
Anticorpos do DM1 :: Anti-GAD, anti-IA2, anti-insulina, anti-ZnT8
Dose inicial de insulina no DM1 :: 0,4 a 0,5 U/kg/dia
Divisão basal-bolus :: ~50% basal e ~50% bolus
Insulinas ultrarrápidas :: Lispro, asparte, glulisina
Única insulina usada IV na CAD :: Regular
Meta de tempo no alvo (CGM) :: > 70% entre 70 e 180 mg/dL
Efeito Somogyi :: Hipoglicemia de madrugada com rebote → reduzir insulina noturna
Fenômeno do alvorecer :: Hiperglicemia matinal por hormônios contrarreguladores
Regra dos 15 :: 15 g de carboidrato, reavaliar em 15 min
Hipoglicemia grave fora do hospital :: Glucagon
Dias de doença no DM1 :: Nunca suspender a insulina basal
Rastreios associados ao DM1 :: Tireoidite autoimune e doença celíaca$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Diabetes tipo 1 e insulinoterapia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Diabetes tipo 1 e insulinoterapia', 'Ciclo Clínico › Endocrinologia e Metabologia', 'questoes', 'Questões comentadas de diabetes tipo 1 e insulinoterapia.', $rs$# Diabetes tipo 1 e insulinoterapia
1. Adolescente com DM1 em uso de NPH à noite apresenta glicemia de jejum de 250 mg/dL; a medida às 3 h mostra 48 mg/dL. Qual é a conduta?
a) Aumentar a NPH noturna
*b) Reduzir a NPH noturna (efeito Somogyi)
c) Suspender a insulina rápida
d) Iniciar metformina
e) Manter e repetir em 1 mês
> Hipoglicemia de madrugada com rebote.

2. Paciente com DM1 encontrado inconsciente em casa pela família, com glicemia capilar de 35 mg/dL. Qual é a conduta domiciliar?
a) Dar suco pela boca
*b) Glucagon IM, SC ou intranasal
c) Insulina rápida
d) Aguardar o SAMU sem intervir
e) Água com açúcar forçada
> Não oferecer nada por via oral a paciente inconsciente.

3. Qual é a recomendação em dias de doença (febre, vômitos) no DM1?
a) Suspender toda a insulina
*b) Manter a insulina basal, monitorizar glicemia e cetonas e hidratar
c) Suspender a basal e manter só a rápida
d) Trocar por antidiabético oral
e) Dobrar a insulina basal sempre
> Suspender a basal precipita cetoacidose.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Nódulo de tireoide';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Nódulo de tireoide', 'Ciclo Clínico › Endocrinologia e Metabologia', 'resumo', 'Avaliação com TSH e ultrassom (TI-RADS), indicação de PAAF, classificação de Bethesda e conduta cirúrgica.', $rs$## Epidemiologia
- **Muito comum** (até 50% em ultrassom); **maioria benigna** (~90 a 95%).
- **Fatores de risco para câncer:** radiação cervical na infância, história familiar (carcinoma medular — NEM 2), extremos de idade, sexo masculino, crescimento rápido, nódulo endurecido e fixo, rouquidão, linfonodos cervicais.

![Nódulo tireoidiano](img/resumos/nodulo-de-tireoide.svg)

## Ultrassom: achados suspeitos (ACR TI-RADS)
- **Sólido hipoecoico**, **microcalcificações**, **margens irregulares/infiltrativas**, **mais alto que largo**, extensão extratireoidiana, linfonodos suspeitos.
- **PAAF conforme TI-RADS:** TR5 ≥ 1 cm; TR4 ≥ 1,5 cm; TR3 ≥ 2,5 cm; TR1-2 não.
- **Cistos puros e espongiformes:** benignos (não puncionar).

## Bethesda (citologia)
| Categoria | Significado | Conduta geral |
|---|---|---|
| I | Não diagnóstica | Repetir PAAF |
| II | Benigna | Seguimento com ultrassom |
| III | Atipia de significado indeterminado | Repetir, teste molecular ou cirurgia |
| IV | Neoplasia folicular | Teste molecular ou lobectomia diagnóstica |
| V | Suspeita de malignidade | Cirurgia |
| VI | Maligna | Cirurgia |

## Câncer de tireoide
- **Papilífero** (~80 a 85%): disseminação **linfática**, excelente prognóstico; corpos psamomatosos, núcleos em "olho da órfã Annie".
- **Folicular:** disseminação **hematogênica** (osso, pulmão); diagnóstico exige **invasão capsular/vascular** (não se faz pela PAAF).
- **Medular:** células C, **calcitonina** e CEA; **NEM 2 (RET)** → rastrear feocromocitoma antes da cirurgia; tireoidectomia total.
- **Anaplásico:** idosos, crescimento rapidíssimo, péssimo prognóstico.

## Tratamento do carcinoma diferenciado
- **Lobectomia** em tumores de baixo risco 1 a 4 cm selecionados; **tireoidectomia total** em tumores maiores, extensão extratireoidiana, metástases ou alto risco.
- **Microcarcinoma papilífero (< 1 cm) de baixo risco:** **vigilância ativa** é opção.
- **Radioiodo (I-131)** conforme risco; **TSH suprimido** nos de maior risco; **tireoglobulina** como marcador de seguimento após tireoidectomia total.

## Complicações da tireoidectomia
- **Hipoparatireoidismo/hipocalcemia** (parestesias, Chvostek, Trousseau) — a mais comum.
- **Lesão do nervo laríngeo recorrente** (rouquidão; bilateral → estridor e insuficiência respiratória).
- **Hematoma cervical** com compressão da via aérea → **abrir a ferida à beira do leito**.

## ⚠️ Pegadinhas
- **TSH baixo → cintilografia antes da PAAF.**
- **Carcinoma folicular** não se diagnostica na PAAF (Bethesda IV).
- **Carcinoma medular:** rastrear feocromocitoma antes de operar.

## 🎯 Como cai na prova
Nódulo de 1,8 cm, sólido, hipoecoico, com microcalcificações, TSH normal. Conduta: **PAAF**; Bethesda VI → **cirurgia**.

## 📚 Referências
- Haugen BR et al. 2015 American Thyroid Association Management Guidelines for Adult Patients with Thyroid Nodules and Differentiated Thyroid Cancer. Thyroid, 2016 (atualização ATA 2025 — conferir).
- Tessler FN et al. ACR Thyroid Imaging, Reporting and Data System (TI-RADS). J Am Coll Radiol, 2017.
- Ali SZ et al. The 2023 Bethesda System for Reporting Thyroid Cytopathology. Thyroid, 2023.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Nódulo de tireoide';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Nódulo de tireoide', 'Ciclo Clínico › Endocrinologia e Metabologia', 'flashcards', 'Revisão rápida de nódulo de tireoide.', $rs$# Nódulo de tireoide
Primeiros exames no nódulo de tireoide :: TSH e ultrassom
TSH baixo com nódulo :: Cintilografia (nódulo quente raramente maligno)
Achados suspeitos no ultrassom :: Hipoecoico, microcalcificações, margens irregulares, mais alto que largo
Sistema de citologia :: Bethesda (I a VI)
Bethesda II :: Benigno → seguimento
Bethesda V e VI :: Cirurgia
Câncer de tireoide mais comum :: Papilífero (disseminação linfática)
Folicular: diagnóstico :: Invasão capsular/vascular na histologia
Carcinoma medular: marcador :: Calcitonina (e CEA)
Antes de operar carcinoma medular :: Rastrear feocromocitoma (NEM 2)
Complicação mais comum da tireoidectomia :: Hipocalcemia por hipoparatireoidismo
Rouquidão após tireoidectomia :: Lesão do nervo laríngeo recorrente
Marcador de seguimento do carcinoma diferenciado :: Tireoglobulina$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Nódulo de tireoide';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Nódulo de tireoide', 'Ciclo Clínico › Endocrinologia e Metabologia', 'questoes', 'Questões comentadas de nódulo de tireoide.', $rs$# Nódulo de tireoide
1. Mulher de 40 anos com nódulo tireoidiano de 2 cm e TSH suprimido. Qual é o próximo passo?
a) PAAF imediata
*b) Cintilografia de tireoide
c) Tireoidectomia total
d) Dosar calcitonina apenas
e) TC cervical
> Com TSH baixo, avalia-se se o nódulo é hiperfuncionante.

2. Nódulo de 1,5 cm, sólido, hipoecoico, com microcalcificações; PAAF Bethesda VI. Qual é a conduta?
a) Repetir a PAAF
b) Seguimento com ultrassom anual
*c) Tratamento cirúrgico
d) Radioiodo sem cirurgia
e) Levotiroxina supressiva isolada
> Bethesda VI: malignidade.

3. Após tireoidectomia total, paciente tem parestesias periorais e sinal de Trousseau positivo. Qual é a causa?
a) Lesão do nervo laríngeo superior
*b) Hipocalcemia por hipoparatireoidismo
c) Hipertireoidismo residual
d) Hipomagnesemia isolada sem relação
e) Crise tireotóxica
> Lesão ou desvascularização das paratireoides.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Obesidade e cirurgia bariátrica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Obesidade e cirurgia bariátrica', 'Ciclo Clínico › Endocrinologia e Metabologia', 'resumo', 'Diagnóstico e classificação, tratamento em etapas, antiobesidade (agonistas de GLP-1/GIP), indicações e complicações da cirurgia bariátrica.', $rs$## Diagnóstico
- **IMC** (kg/m²): sobrepeso 25 a 29,9; obesidade grau I 30 a 34,9; II 35 a 39,9; **III ≥ 40**.
- **Circunferência abdominal** (risco metabólico): ≥ 94 cm em homens e ≥ 80 cm em mulheres (IDF) — ou ≥ 102 e ≥ 88 cm (outros critérios).
- **Conceito atual:** obesidade como **doença crônica**; tendência a definir obesidade "clínica" pela presença de disfunção orgânica, não só pelo IMC (Lancet Commission 2025).
- **Investigar causas secundárias** quando houver pistas: hipotireoidismo, Cushing, drogas (antipsicóticos, corticoide, insulina), síndromes genéticas.

![Tratamento da obesidade em etapas](img/resumos/obesidade-e-cirurgia-bariatrica.svg)

## Tratamento farmacológico (linhas gerais)
- **Indicação:** IMC ≥ 30, ou ≥ 27 com comorbidade, após/junto com mudança de estilo de vida.
- **Agonistas do receptor de GLP-1:** **semaglutida 2,4 mg/semana** (perda média ~15%), liraglutida 3 mg/dia. Semaglutida reduziu eventos cardiovasculares em obesos com DCV sem diabetes (SELECT).
- **Tirzepatida** (agonista GIP/GLP-1): perda média de ~20%.
- **Outros:** orlistate (inibe lipase; esteatorreia), naltrexona-bupropiona, sibutramina (contraindicada em doença cardiovascular).
- **Efeitos adversos dos GLP-1:** náuseas, vômitos, constipação, colelitíase, pancreatite (rara); **contraindicados** em história pessoal/familiar de **carcinoma medular de tireoide/NEM 2** e na gestação.
- **Reganho** de peso ao suspender: tratamento crônico.

## Cirurgia bariátrica
- **Indicações clássicas:** **IMC ≥ 40**, ou **≥ 35 com comorbidades** (DM2, HAS, apneia, MASLD, artrose), após falha de tratamento clínico; **cirurgia metabólica** em DM2 com IMC 30 a 35 conforme critérios do CFM (confira a resolução vigente).
- **Técnicas:**
  - **gastrectomia vertical (sleeve):** restritiva; mais simples; pode piorar refluxo;
  - **bypass gástrico em Y de Roux:** restritiva + disabsortiva; melhor para DM2 e DRGE.
- **Contraindicações:** doença psiquiátrica grave descompensada, uso ativo de álcool/drogas, incapacidade de aderir ao seguimento.

## Complicações
- **Precoces:** **fístula** (taquicardia é o sinal mais precoce), sangramento, TEP.
- **Tardias:**
  - **deficiências nutricionais** (ferro, **B12**, folato, vitamina D, cálcio, **tiamina** — Wernicke com vômitos);
  - **síndrome de dumping** (precoce: sintomas vasomotores após doces; tardio: hipoglicemia);
  - **hérnia interna** (dor abdominal após bypass — pode ser grave), úlcera marginal, colelitíase, estenose.
- **Suplementação vitamínica por toda a vida** e seguimento multiprofissional.
- **Gestação:** aguardar 12 a 18 meses após a cirurgia.

## ⚠️ Pegadinhas
- **Taquicardia inexplicada** no pós-operatório de bariátrica = fístula até prova em contrário.
- **Dor abdominal tardia após bypass** = considerar hérnia interna (TC; laparoscopia).
- **Vômitos persistentes + confusão** após bariátrica = reposição de tiamina antes de glicose.

## 🎯 Como cai na prova
Paciente com IMC 37, DM2 e apneia, sem sucesso no tratamento clínico. Indicação: **cirurgia bariátrica** (IMC ≥ 35 com comorbidades), preferencialmente **bypass** pelo diabetes.

## 📚 Referências
- ABESO/SBEM. Posicionamentos sobre tratamento farmacológico da obesidade (2022-2024).
- Conselho Federal de Medicina. Resolução sobre cirurgia bariátrica e metabólica (versão vigente — conferir Res. CFM 2.429/2025).
- Lincoff AM et al. Semaglutide and Cardiovascular Outcomes in Obesity without Diabetes (SELECT). N Engl J Med, 2023; Jastreboff AM et al. Tirzepatide Once Weekly for the Treatment of Obesity (SURMOUNT-1). N Engl J Med, 2022.
- Rubino F et al. Definition and diagnostic criteria of clinical obesity. Lancet Diabetes Endocrinol, 2025.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Obesidade e cirurgia bariátrica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Obesidade e cirurgia bariátrica', 'Ciclo Clínico › Endocrinologia e Metabologia', 'flashcards', 'Revisão rápida de obesidade e cirurgia bariátrica.', $rs$# Obesidade e cirurgia bariátrica
Obesidade grau III :: IMC ≥ 40
Indicação de farmacoterapia :: IMC ≥ 30, ou ≥ 27 com comorbidade
Semaglutida na obesidade :: 2,4 mg/semana; perda média ~15%
Tirzepatida :: Agonista GIP/GLP-1; perda média ~20%
Contraindicação dos agonistas de GLP-1 :: Carcinoma medular de tireoide/NEM 2; gestação
Indicação clássica de bariátrica :: IMC ≥ 40 ou ≥ 35 com comorbidades
Técnica bariátrica melhor para DM2 e refluxo :: Bypass gástrico em Y de Roux
Sinal precoce de fístula pós-bariátrica :: Taquicardia
Dor abdominal tardia após bypass :: Hérnia interna
Vômitos + confusão após bariátrica :: Encefalopatia de Wernicke: tiamina
Dumping precoce :: Sintomas vasomotores após carboidratos simples
Gestação após bariátrica :: Aguardar 12 a 18 meses$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Obesidade e cirurgia bariátrica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Obesidade e cirurgia bariátrica', 'Ciclo Clínico › Endocrinologia e Metabologia', 'questoes', 'Questões comentadas de obesidade e cirurgia bariátrica.', $rs$# Obesidade e cirurgia bariátrica
1. Paciente com IMC 38, DM2 e apneia do sono, sem resposta a 2 anos de tratamento clínico. Qual é a conduta?
*a) Indicar cirurgia bariátrica, preferencialmente bypass gástrico
b) Nenhuma cirurgia antes do IMC 40
c) Sibutramina como primeira escolha
d) Balão intragástrico definitivo
e) Dieta de 400 kcal por tempo indeterminado
> IMC ≥ 35 com comorbidades tem indicação cirúrgica.

2. No 2º dia após bypass gástrico, paciente tem FC 125 bpm, febre baixa e dor abdominal discreta. Qual é a principal hipótese?
a) Ansiedade
*b) Fístula anastomótica
c) Dumping
d) Deficiência de B12
e) Hérnia incisional
> Taquicardia é o sinal mais precoce de fístula.

3. Paciente com história familiar de carcinoma medular de tireoide quer usar semaglutida para perder peso. Qual é a orientação?
a) Pode usar sem restrição
*b) Contraindicado; considerar outras opções
c) Usar em dose dobrada
d) Dosar TSH e liberar
e) Usar apenas com levotiroxina
> Agonistas de GLP-1 são contraindicados com história de CMT/NEM 2.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Doenças da adrenal: insuficiência adrenal e síndrome de Cushing';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Doenças da adrenal: insuficiência adrenal e síndrome de Cushing', 'Ciclo Clínico › Endocrinologia e Metabologia', 'resumo', 'Insuficiência adrenal primária e secundária, crise adrenal, investigação e tratamento do hipercortisolismo.', $rs$## Insuficiência adrenal
- **Primária (doença de Addison):** lesão da adrenal — **autoimune** (mais comum), **tuberculose** (importante no Brasil), infecções fúngicas (paracoccidioidomicose), HIV, metástases, **hemorragia** (anticoagulação, Waterhouse-Friderichsen na meningococcemia).
  - Falta **cortisol e aldosterona** → **hiperpigmentação**, **hipercalemia**, hiponatremia, avidez por sal.
- **Secundária/terciária:** hipófise/hipotálamo — **causa mais comum: suspensão abrupta de corticoide** de uso crônico.
  - Falta só cortisol (aldosterona preservada) → **sem hiperpigmentação e sem hipercalemia**.

![Adrenal: pouco × muito cortisol](img/resumos/doencas-da-adrenal-insuficiencia-adrenal-e-sindrome-de-cushing.svg)

## Diagnóstico
- **Cortisol basal às 8 h:** < 3 a 5 µg/dL sugere; > 15 a 18 µg/dL praticamente exclui (valores variam com o ensaio).
- **Teste de estímulo com ACTH (cosintropina 250 µg):** cortisol < 18 µg/dL (ou cutoff do ensaio) confirma.
- **ACTH plasmático:** **alto na primária**, baixo/normal na secundária.
- **Crise:** **não atrasar o tratamento** para exames (colher cortisol e tratar).

## Tratamento
- **Crise adrenal:** **hidrocortisona 100 mg IV em bolus**, seguida de 200 mg/24 h (ou 50 mg 6/6 h); **soro fisiológico** e glicose; tratar o desencadeante.
- **Crônico:** **hidrocortisona** 15 a 25 mg/dia em 2 a 3 doses (ou prednisolona); **fludrocortisona** na primária.
- **Educação (regras dos dias de doença):** **dobrar/triplicar a dose** em febre/doença; injetável de emergência; identificação; cobertura em cirurgias.

## Síndrome de Cushing
- **Causa mais comum:** **iatrogênica** (corticoide exógeno).
- **Endógena:**
  - **ACTH-dependente:** **doença de Cushing** (adenoma hipofisário — a mais comum das endógenas), ACTH ectópico (carcinoma de pequenas células, carcinoides — hipocalemia intensa, hiperpigmentação);
  - **ACTH-independente:** adenoma ou carcinoma adrenal.
- **Rastreio (2 de 3 testes alterados):**
  1. **cortisol salivar à meia-noite** (perda do ritmo);
  2. **cortisol livre urinário de 24 h**;
  3. **supressão com 1 mg de dexametasona** (cortisol às 8 h > 1,8 µg/dL = não suprimiu).
- **Localização:** **ACTH** (suprimido = adrenal → TC de adrenais; normal/alto = hipófise ou ectópico → RM de sela, cateterismo de seio petroso inferior).
- **Tratamento:** cirurgia (transesfenoidal na doença de Cushing; adrenalectomia); medicamentos (cetoconazol, metirapona, osilodrostate) se necessário; **reposição de glicocorticoide no pós-operatório**.

## ⚠️ Pegadinhas
- **Hipercalemia e hiperpigmentação** = primária.
- **Suspensão abrupta de prednisona** = insuficiência secundária.
- **Dexametasona não interfere** na dosagem de cortisol (pode ser usada na crise se o teste de ACTH for necessário).
- **Incidentaloma adrenal:** testar para Cushing subclínico, feocromocitoma e (se HAS/hipocalemia) hiperaldosteronismo.

## 🎯 Como cai na prova
Paciente com hiperpigmentação de mucosas, hipotensão, Na 128 e K 6,1. Diagnóstico: **insuficiência adrenal primária**; confirmar com cortisol + teste do ACTH; tratar com hidrocortisona e fludrocortisona.

## 📚 Referências
- Bornstein SR et al. Diagnosis and Treatment of Primary Adrenal Insufficiency: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab, 2016.
- Nieman LK et al. The Diagnosis of Cushing's Syndrome: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab, 2008; Fleseriu M et al. Consensus on diagnosis and management of Cushing's disease. Lancet Diabetes Endocrinol, 2021.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Doenças da adrenal: insuficiência adrenal e síndrome de Cushing';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Doenças da adrenal: insuficiência adrenal e síndrome de Cushing', 'Ciclo Clínico › Endocrinologia e Metabologia', 'flashcards', 'Revisão rápida de doenças da adrenal: insuficiência adrenal e síndrome de cushing.', $rs$# Doenças da adrenal: insuficiência adrenal e síndrome de Cushing
Causa mais comum de Addison :: Autoimune (tuberculose importante no Brasil)
Achados exclusivos da insuficiência primária :: Hiperpigmentação e hipercalemia
Causa mais comum de insuficiência secundária :: Suspensão abrupta de corticoide crônico
Teste confirmatório da insuficiência adrenal :: Estímulo com ACTH (cosintropina)
Tratamento da crise adrenal :: Hidrocortisona 100 mg IV + soro fisiológico
Reposição mineralocorticoide :: Fludrocortisona
Regra dos dias de doença :: Dobrar/triplicar a dose de hidrocortisona
Causa mais comum de Cushing :: Corticoide exógeno
Causa endógena mais comum de Cushing :: Doença de Cushing (adenoma hipofisário)
Testes de rastreio de Cushing :: Cortisol salivar noturno, urinário 24 h, supressão com 1 mg de dexametasona
ACTH suprimido no Cushing :: Causa adrenal → TC de adrenais
Cushing com hipocalemia intensa e hiperpigmentação :: ACTH ectópico (pequenas células)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Doenças da adrenal: insuficiência adrenal e síndrome de Cushing';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Doenças da adrenal: insuficiência adrenal e síndrome de Cushing', 'Ciclo Clínico › Endocrinologia e Metabologia', 'questoes', 'Questões comentadas de doenças da adrenal: insuficiência adrenal e síndrome de cushing.', $rs$# Doenças da adrenal: insuficiência adrenal e síndrome de Cushing
1. Paciente em uso crônico de prednisona, que suspendeu por conta própria, chega em choque refratário a volume, com vômitos e dor abdominal. Qual é a conduta imediata?
*a) Hidrocortisona 100 mg IV e soro fisiológico
b) Noradrenalina isolada e aguardar o cortisol
c) Teste de estímulo com ACTH antes de tratar
d) Fludrocortisona oral
e) Dexametasona 0,5 mg VO
> Crise adrenal: tratar sem atrasar por exames.

2. Mulher com hiperpigmentação, hipotensão, Na 129 e K 6,0. Qual é a hipótese?
a) Insuficiência adrenal secundária
*b) Insuficiência adrenal primária
c) Síndrome de Cushing
d) Hiperaldosteronismo primário
e) SIADH
> Hipercalemia e hiperpigmentação indicam lesão adrenal.

3. Paciente com obesidade central, estrias violáceas e fraqueza proximal. Cortisol não suprime com 1 mg de dexametasona e ACTH está suprimido. Qual exame de imagem é indicado?
*a) TC de adrenais
b) RM de sela túrcica
c) TC de tórax para ACTH ectópico
d) Cateterismo de seio petroso
e) Cintilografia óssea
> ACTH suprimido indica causa adrenal.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Osteoporose';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Osteoporose', 'Ciclo Clínico › Endocrinologia e Metabologia', 'resumo', 'Diagnóstico por densitometria e fratura por fragilidade, FRAX, tratamento com bisfosfonatos, denosumabe e anabólicos.', $rs$## Conceito e fatores de risco
- **Redução da massa e deterioração da microarquitetura óssea** → fraturas por trauma mínimo.
- **Fatores de risco:** **mulher pós-menopausa**, idade, baixo peso, **fratura prévia**, história familiar de fratura de quadril, **corticoide** (≥ 5 mg/dia de prednisona por ≥ 3 meses), tabagismo, álcool, artrite reumatoide, hipogonadismo, hiperparatireoidismo, hipertireoidismo, doença celíaca, inibidores de aromatase.

![Osteoporose: decisão de tratar](img/resumos/osteoporose.svg)

## Diagnóstico
- **Densitometria (DXA)** de coluna lombar e fêmur (colo e total).
- **T-score** (comparação com adulto jovem) em pós-menopausa e homens ≥ 50 anos; **Z-score** (mesma idade) em jovens — Z ≤ −2 = "abaixo do esperado".
- **Indicações de DXA:** mulheres ≥ 65 anos, homens ≥ 70 anos, mais jovens com fatores de risco, fratura por fragilidade, uso de corticoide.
- **FRAX:** risco de fratura em 10 anos (há versão brasileira); ajuda a decidir tratamento na osteopenia.
- **Investigar causas secundárias:** hemograma, cálcio, fósforo, função renal e hepática, **25-OH-vitamina D**, **PTH**, TSH, eletroforese de proteínas (mieloma) e outros conforme o caso.

## Tratamento
- **Medidas gerais:** **cálcio** (1.000 a 1.200 mg/dia, preferir dieta), **vitamina D** (manter 25-OH-D ≥ 30 ng/mL em risco), exercícios resistidos e de equilíbrio, **prevenção de quedas**, cessar tabagismo e álcool.
- **Bisfosfonatos (1ª linha):** alendronato 70 mg/semana ou risedronato (em **jejum**, com água, **ficar em pé 30 min**); **ácido zoledrônico** 5 mg IV anual.
  - Efeitos adversos: esofagite, reação de fase aguda (IV), **osteonecrose de mandíbula** e **fratura atípica de fêmur** (raros, com uso prolongado) → **"férias" do bisfosfonato** após 3 a 5 anos em risco não alto.
  - Evitar se **TFG < 30 a 35**.
- **Denosumabe** 60 mg SC semestral: pode ser usado na DRC; **não suspender sem transição** para bisfosfonato (efeito rebote com fraturas vertebrais múltiplas).
- **Anabólicos:** **teriparatida** (PTH 1-34) e **romosozumabe** (anti-esclerostina; cautela com DCV) — **muito alto risco** (fraturas múltiplas, T-score ≤ −3); depois sequenciar com antirreabsortivo.
- **Terapia hormonal:** opção na pós-menopausa recente com sintomas vasomotores.

## ⚠️ Pegadinhas
- **Fratura vertebral ou de quadril por fragilidade já é osteoporose**, mesmo com T-score > −2,5.
- **Suspender denosumabe abruptamente** causa perda óssea rápida.
- **Bisfosfonato oral:** tomar em jejum, em pé, longe de cálcio e outros medicamentos.

## 🎯 Como cai na prova
Mulher de 68 anos com fratura de colo de fêmur após queda da própria altura. Conduta: **tratar osteoporose** (ex.: ácido zoledrônico após a cirurgia), cálcio, vitamina D, prevenção de quedas.

## 📚 Referências
- Eastell R et al. Pharmacological Management of Osteoporosis in Postmenopausal Women: An Endocrine Society Guideline Update. J Clin Endocrinol Metab, 2019/2020.
- Radominski SC et al. Diretrizes brasileiras para o diagnóstico e tratamento da osteoporose em mulheres na pós-menopausa. Rev Bras Reumatol, 2017.
- Brasil. Ministério da Saúde. PCDT Osteoporose (versão vigente).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Osteoporose';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Osteoporose', 'Ciclo Clínico › Endocrinologia e Metabologia', 'flashcards', 'Revisão rápida de osteoporose.', $rs$# Osteoporose
T-score de osteoporose :: ≤ −2,5
Osteopenia :: T-score entre −1 e −2,5
Fratura de quadril por fragilidade :: Osteoporose, independentemente do T-score
Quando usar Z-score :: Pré-menopausa e homens < 50 anos
Ferramenta de risco de fratura em 10 anos :: FRAX
1ª linha no tratamento :: Bisfosfonatos
Como tomar alendronato :: Jejum, com água, em pé por 30 min
Efeitos raros do uso prolongado de bisfosfonato :: Osteonecrose de mandíbula e fratura atípica de fêmur
Risco ao suspender denosumabe :: Rebote com fraturas vertebrais múltiplas
Anabólicos ósseos :: Teriparatida e romosozumabe
Dose de corticoide que exige atenção óssea :: ≥ 5 mg/dia de prednisona por ≥ 3 meses
Meta de 25-OH-vitamina D em risco :: ≥ 30 ng/mL$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Osteoporose';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Osteoporose', 'Ciclo Clínico › Endocrinologia e Metabologia', 'questoes', 'Questões comentadas de osteoporose.', $rs$# Osteoporose
1. Mulher de 70 anos com fratura vertebral após carregar uma sacola. Densitometria: T-score −2,1. Qual é o diagnóstico?
a) Osteopenia, sem tratamento
*b) Osteoporose (fratura por fragilidade)
c) Densidade normal
d) Osteomalácia obrigatoriamente
e) Doença de Paget
> Fratura vertebral por fragilidade define osteoporose.

2. Qual é a orientação correta para tomar alendronato oral?
a) Junto com o café da manhã e leite
*b) Em jejum, com água, permanecendo em pé por 30 minutos antes de comer
c) À noite, deitado
d) Com suplemento de cálcio no mesmo horário
e) Diariamente com suco de laranja
> Reduz esofagite e garante absorção.

3. Paciente em uso de denosumabe há 4 anos quer parar por conta própria. Qual é a orientação?
a) Pode parar sem problema
*b) Não suspender sem transição para outro antirreabsortivo (bisfosfonato)
c) Trocar por cálcio isolado
d) Substituir por vitamina D em dose alta
e) Parar e repetir densitometria em 10 anos
> Há perda óssea rebote com risco de fraturas vertebrais múltiplas.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Hiperprolactinemia e prolactinoma';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Hiperprolactinemia e prolactinoma', 'Ciclo Clínico › Endocrinologia e Metabologia', 'resumo', 'Causas (fisiológicas, drogas, hipotireoidismo, tumores), quadro clínico, macroprolactina e tratamento com agonista dopaminérgico.', $rs$## Quadro clínico
- **Mulher:** **amenorreia/oligomenorreia**, **galactorreia**, infertilidade, diminuição da libido.
- **Homem:** **diminuição da libido**, disfunção erétil, ginecomastia, infertilidade; diagnóstico mais tardio (macroadenomas).
- **Hipogonadismo** → perda de massa óssea.
- **Macroadenoma:** cefaleia, **hemianopsia bitemporal** (compressão do quiasma), hipopituitarismo.

![Hiperprolactinemia: causas](img/resumos/hiperprolactinemia-e-prolactinoma.svg)

## Investigação
- **Prolactina** (coleta sem estresse; repetir se discreta elevação).
- **Excluir:** **gestação (β-hCG)**, **drogas**, **hipotireoidismo (TSH)**, DRC.
- **Macroprolactinemia:** prolactina "grande" biologicamente inativa — paciente assintomática; **pesquisar com precipitação por polietilenoglicol (PEG)**; não tratar.
- **Efeito gancho (hook):** macroprolactinoma com prolactina falsamente "normal/pouco alta" — pedir **dosagem com diluição** se tumor grande.
- **RM de sela túrcica** quando não há causa secundária.
- **Níveis:** > 200 a 250 ng/mL sugerem fortemente prolactinoma (macro); elevações discretas com macroadenoma sugerem compressão da haste.

## Tratamento
- **Drogas:** suspender/trocar se possível (ex.: antipsicótico por aripiprazol, com o psiquiatra).
- **Prolactinoma:** **agonista dopaminérgico — cabergolina** (1ª escolha: mais eficaz e tolerada) ou bromocriptina (preferida por alguns na gestação pelo maior histórico de uso).
  - Reduz prolactina e **tamanho do tumor** — mesmo em macroadenomas com alteração visual.
  - **Cirurgia transesfenoidal:** intolerância/resistência ao agonista, apoplexia com piora visual.
- **Microprolactinoma assintomático** (sem desejo de gestação nem hipogonadismo): pode ser observado.
- **Gestação:** suspender o agonista ao confirmar gravidez (micro); macroadenomas exigem vigilância de campo visual.

## ⚠️ Pegadinhas
- **Primeiro passo:** β-hCG, drogas e TSH antes da RM.
- **Cirurgia não é primeira linha** no prolactinoma, mesmo com alteração visual.
- **Cabergolina em doses altas (doença de Parkinson)**: valvopatia; nas doses do prolactinoma o risco é baixo (eco se dose alta prolongada).

## 🎯 Como cai na prova
Mulher de 28 anos com amenorreia e galactorreia, β-hCG negativo, TSH normal, sem drogas; prolactina 180 ng/mL; RM com adenoma de 7 mm. Tratamento: **cabergolina**.

## 📚 Referências
- Melmed S et al. Diagnosis and Treatment of Hyperprolactinemia: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab, 2011.
- Petersenn S et al. Diagnosis and management of prolactin-secreting pituitary adenomas: a Pituitary Society international Consensus Statement. Nat Rev Endocrinol, 2023.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Hiperprolactinemia e prolactinoma';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Hiperprolactinemia e prolactinoma', 'Ciclo Clínico › Endocrinologia e Metabologia', 'flashcards', 'Revisão rápida de hiperprolactinemia e prolactinoma.', $rs$# Hiperprolactinemia e prolactinoma
Quadro da hiperprolactinemia na mulher :: Amenorreia e galactorreia
Primeiros exames na hiperprolactinemia :: β-hCG, revisão de drogas e TSH
Drogas que elevam prolactina :: Antipsicóticos, metoclopramida, domperidona, antidepressivos
Hipotireoidismo e prolactina :: TRH elevado estimula prolactina
Macroprolactina :: Forma inativa; pesquisar com PEG; não tratar
Efeito gancho :: Prolactina falsamente baixa em macroprolactinoma → diluir
Microprolactinoma :: < 1 cm
1ª escolha no prolactinoma :: Cabergolina
Prolactinoma com alteração visual :: Ainda assim, agonista dopaminérgico é 1ª linha
Defeito de campo visual :: Hemianopsia bitemporal (quiasma)
Pseudoprolactinoma :: Compressão da haste hipofisária$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Hiperprolactinemia e prolactinoma';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Hiperprolactinemia e prolactinoma', 'Ciclo Clínico › Endocrinologia e Metabologia', 'questoes', 'Questões comentadas de hiperprolactinemia e prolactinoma.', $rs$# Hiperprolactinemia e prolactinoma
1. Mulher de 30 anos com galactorreia e amenorreia. Qual é o primeiro exame a solicitar?
*a) β-hCG
b) RM de sela túrcica
c) Campimetria
d) Dosagem de GH
e) Cateterismo de seio petroso
> Gestação é a causa mais comum de amenorreia.

2. Homem com cefaleia, hemianopsia bitemporal e prolactina de 1.500 ng/mL; RM com macroadenoma de 2,5 cm. Qual é o tratamento inicial?
a) Cirurgia transesfenoidal de urgência
*b) Cabergolina
c) Radioterapia
d) Observação
e) Octreotida
> Mesmo com alteração visual, o agonista dopaminérgico é primeira linha no prolactinoma.

3. Paciente em uso de risperidona com prolactina de 75 ng/mL e galactorreia. Qual é a conduta mais adequada?
a) RM de sela e cirurgia
*b) Discutir com o psiquiatra a troca do antipsicótico (ex.: aripiprazol) e reavaliar
c) Cabergolina em dose alta sem avaliar
d) Suspender a risperidona abruptamente por conta própria
e) Bromocriptina obrigatória
> Hiperprolactinemia induzida por drogas.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Anemias megaloblásticas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Anemias megaloblásticas', 'Ciclo Clínico › Hematologia', 'resumo', 'Deficiência de B12 e folato: causas, manifestações neurológicas, diagnóstico (ácido metilmalônico, homocisteína) e reposição.', $rs$## Conceito
- **Defeito na síntese de DNA** → células grandes e imaturas (**megaloblastos**); eritropoese ineficaz com hemólise intramedular.
- **Macrocitose não megaloblástica** (diferencial): álcool, hepatopatia, hipotireoidismo, reticulocitose, mielodisplasia, drogas (hidroxiureia, zidovudina).

![B12 × folato](img/resumos/anemias-megaloblasticas.svg)

## Deficiência de vitamina B12
- **Causas:**
  - **anemia perniciosa** (gastrite atrófica autoimune; anticorpos **anti-fator intrínseco** e **anticélula parietal**; associação com outras autoimunes e **câncer gástrico**);
  - gastrectomia e **cirurgia bariátrica**; doença/ressecção ileal (**Crohn**);
  - **metformina** e **IBP** de uso prolongado; **dieta vegana** estrita; óxido nitroso; Diphyllobothrium latum.
- **Quadro neurológico:** **degeneração combinada subaguda da medula** (colunas posteriores — perda da sensibilidade vibratória e proprioceptiva, ataxia, Romberg +; tratos corticoespinhais), neuropatia periférica, **demência**, depressão. **Pode ocorrer sem anemia.**
- **Glossite** (língua lisa e vermelha), icterícia leve ("cor de limão").

## Deficiência de folato
- **Causas:** dieta pobre (vegetais folhosos), **etilismo**, **gestação**, hemólise crônica, drogas (**metotrexato**, fenitoína, trimetoprima), má absorção (celíaca).
- **Sem alterações neurológicas.**
- **Prevenção de defeitos do tubo neural:** ácido fólico 0,4 mg/dia antes da concepção e no 1º trimestre (4 a 5 mg se alto risco).

## Diagnóstico
- **Hemograma:** VCM > 100, **neutrófilos hipersegmentados** (≥ 5 lobos), reticulócitos baixos, pode haver pancitopenia.
- **LDH muito alta**, bilirrubina indireta alta, haptoglobina baixa.
- **B12 sérica e folato**; em valores limítrofes, **ácido metilmalônico** (aumenta só na falta de B12) e **homocisteína** (aumenta em ambas).

## Tratamento
- **B12:** **cianocobalamina IM** (ex.: 1.000 µg/dia ou em dias alternados por 1 a 2 semanas, depois semanal e mensal; vitalícia na perniciosa). **B12 oral em dose alta** (1.000 a 2.000 µg/dia) é alternativa eficaz em muitos casos (absorção por difusão passiva).
- **Folato:** ácido fólico 5 mg/dia VO.
- **Nunca repor só folato se houver deficiência de B12:** corrige a anemia, mas **piora/permite progressão do dano neurológico**.
- **Resposta:** reticulocitose em 3 a 7 dias; **risco de hipocalemia** no início do tratamento da anemia grave.

## ⚠️ Pegadinhas
- **Sintoma neurológico = B12**, não folato.
- **Vegano, metformina, bariátrica** = lembrar de B12.
- **Transfusão na anemia megaloblástica grave:** cuidado com sobrecarga de volume (paciente adaptado).

## 🎯 Como cai na prova
Idosa com anemia macrocítica, parestesias, perda de sensibilidade vibratória e Romberg positivo. Diagnóstico: **deficiência de B12** (provável anemia perniciosa); tratar com **B12 IM**.

## 📚 Referências
- Devalia V et al. Guidelines for the diagnosis and treatment of cobalamin and folate disorders. Br J Haematol, 2014.
- NICE Guideline NG239. Vitamin B12 deficiency in over 16s: diagnosis and management, 2024.
- Stabler SP. Vitamin B12 Deficiency. N Engl J Med, 2013.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Anemias megaloblásticas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Anemias megaloblásticas', 'Ciclo Clínico › Hematologia', 'flashcards', 'Revisão rápida de anemias megaloblásticas.', $rs$# Anemias megaloblásticas
VCM da anemia megaloblástica :: > 100 fL
Achado do esfregaço :: Neutrófilos hipersegmentados
Causa autoimune de falta de B12 :: Anemia perniciosa (anti-fator intrínseco)
Drogas que reduzem B12 :: Metformina e IBP
Manifestação neurológica da falta de B12 :: Degeneração combinada subaguda da medula
Folato causa sintoma neurológico? :: Não
Ácido metilmalônico elevado :: Deficiência de B12
Homocisteína elevada :: B12 ou folato
Erro ao repor só folato na falta de B12 :: Progressão do dano neurológico
Drogas que causam falta de folato :: Metotrexato, fenitoína, trimetoprima
Risco eletrolítico no início da reposição :: Hipocalemia
Resposta ao tratamento :: Reticulocitose em 3 a 7 dias$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Anemias megaloblásticas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Anemias megaloblásticas', 'Ciclo Clínico › Hematologia', 'questoes', 'Questões comentadas de anemias megaloblásticas.', $rs$# Anemias megaloblásticas
1. Idosa com Hb 8, VCM 118, neutrófilos hipersegmentados, parestesias em pés e perda da sensibilidade vibratória. Qual é a deficiência mais provável?
*a) Vitamina B12
b) Folato isolado
c) Ferro
d) Vitamina B6
e) Cobre
> Alterações neurológicas apontam para B12.

2. Diabético em uso de metformina há 10 anos com anemia macrocítica e neuropatia. Qual exame deve ser solicitado?
a) Ferritina
*b) Vitamina B12 (e ácido metilmalônico se limítrofe)
c) Eletroforese de hemoglobina
d) Mielograma imediato
e) Coombs direto
> A metformina reduz a absorção de B12.

3. Por que não se deve repor apenas ácido fólico em paciente com deficiência de B12?
a) Porque piora a anemia
*b) Porque corrige a anemia, mas permite a progressão do dano neurológico
c) Porque causa hipercalemia
d) Porque provoca trombose
e) Porque é hepatotóxico
> O folato mascara a anemia da falta de B12.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Anemias hemolíticas e doença falciforme';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Anemias hemolíticas e doença falciforme', 'Ciclo Clínico › Hematologia', 'resumo', 'Sinais laboratoriais de hemólise, causas (autoimune, esferocitose, G6PD, microangiopáticas) e manejo da doença falciforme.', $rs$## Sinais de hemólise
- **Reticulocitose**, **LDH alta**, **bilirrubina indireta alta**, **haptoglobina baixa**.
- **Intravascular:** hemoglobinúria, hemossiderinúria (PTT, G6PD, transfusão incompatível, HPN, valva mecânica).
- **Extravascular (baço):** esplenomegalia (esferocitose, AHAI quente).

![Investigação da hemólise](img/resumos/anemias-hemoliticas-e-doenca-falciforme.svg)

## Principais causas
- **Anemia hemolítica autoimune (AHAI):**
  - **quente (IgG):** idiopática, **lúpus**, **LLC/linfomas**, drogas; esferócitos; **Coombs IgG +**; tratamento com **corticoide**, rituximabe, esplenectomia;
  - **fria (IgM, aglutininas frias):** Mycoplasma, mononucleose, linfoma; piora com frio; acrocianose; **evitar frio**; corticoide pouco eficaz (rituximabe).
- **Esferocitose hereditária:** defeito de membrana (espectrina/anquirina); esferócitos, **CHCM alto**, **Coombs negativo**, esplenomegalia, **litíase biliar** precoce; teste de fragilidade osmótica/EMA; esplenectomia em formas graves; ácido fólico.
- **Deficiência de G6PD:** ligada ao X; hemólise após **oxidantes** (primaquina, dapsona, sulfas, nitrofurantoína, **fava**, infecções); **corpúsculos de Heinz** e "bite cells"; dosar G6PD fora da crise.
- **Microangiopáticas:** **PTT**, **SHU**, CIVD, HELLP, HAS maligna — **esquizócitos**.
- **HPN (hemoglobinúria paroxística noturna):** hemólise + trombose em locais atípicos + citopenias; citometria de fluxo (CD55/CD59); eculizumabe/ravulizumabe.

## Doença falciforme
- **Hemoglobina S** (mutação na β-globina): afoiçamento com hipóxia, desidratação, frio, acidose → **vaso-oclusão** e hemólise.
- **Diagnóstico:** **teste do pezinho**; eletroforese de hemoglobina (HbSS, HbSC, HbS-β-talassemia).
- **Complicações agudas:**
  - **crise vaso-oclusiva dolorosa** (a mais comum) → analgesia agressiva (opioides), hidratação, aquecimento;
  - **síndrome torácica aguda** (dor torácica, febre, infiltrado novo, hipoxemia) → antibiótico (cobrir atípicos), O₂, analgesia, **transfusão**; principal causa de morte;
  - **sequestro esplênico** (crianças: queda brusca de Hb + baço aumentando) → transfusão;
  - **crise aplásica** (**parvovírus B19**: reticulócitos baixos);
  - **AVC** (crianças) → transfusão de troca; **priapismo**; **infecções** (asplenia funcional: pneumococo, Salmonella — osteomielite).
- **Prevenção e tratamento crônico:**
  - **penicilina profilática** dos 3 meses aos 5 anos; **vacinação** ampliada (pneumococo, meningococo, Hib, influenza);
  - **ácido fólico**;
  - **hidroxiureia** (aumenta HbF; reduz crises, síndrome torácica e mortalidade) — indicada a partir dos 9 meses no PCDT;
  - **Doppler transcraniano** anual de 2 a 16 anos (velocidade > 200 cm/s → transfusões crônicas);
  - transplante de medula e terapias gênicas em selecionados.
- **Febre em falciforme = urgência** (risco de sepse pneumocócica).

## ⚠️ Pegadinhas
- **Crise aplásica** tem reticulócitos **baixos** (parvovírus), diferente da crise hemolítica.
- **G6PD:** dosagem logo após a crise pode ser falsamente normal (reticulócitos jovens têm mais enzima).
- **Esferocitose × AHAI quente:** ambos têm esferócitos; **Coombs diferencia**.

## 🎯 Como cai na prova
Criança falciforme com febre, dor torácica, tosse e infiltrado novo na radiografia, SatO₂ 89%. Diagnóstico: **síndrome torácica aguda** → O₂, antibiótico (ceftriaxona + macrolídeo), analgesia, transfusão.

## 📚 Referências
- Hill QA et al. The diagnosis and management of primary autoimmune haemolytic anaemia. Br J Haematol, 2017.
- Brasil. Ministério da Saúde. Doença falciforme: condutas básicas para tratamento; PCDT Doença Falciforme (versões vigentes).
- National Heart, Lung, and Blood Institute. Evidence-Based Management of Sickle Cell Disease: Expert Panel Report, 2014.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Anemias hemolíticas e doença falciforme';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Anemias hemolíticas e doença falciforme', 'Ciclo Clínico › Hematologia', 'flashcards', 'Revisão rápida de anemias hemolíticas e doença falciforme.', $rs$# Anemias hemolíticas e doença falciforme
Laboratório de hemólise :: Reticulócitos, LDH e BI altos; haptoglobina baixa
Exame que define hemólise autoimune :: Coombs direto
AHAI quente: anticorpo :: IgG (lúpus, LLC)
AHAI fria: associações :: Mycoplasma, mononucleose, linfoma (IgM)
Esferocitose: pistas :: Esferócitos, CHCM alto, Coombs negativo, litíase biliar
G6PD: gatilhos :: Oxidantes (primaquina, dapsona, sulfas), fava, infecção
Corpúsculos de Heinz :: Deficiência de G6PD
Esquizócitos :: Anemia microangiopática (PTT, SHU, CIVD)
Principal causa de morte na falciforme :: Síndrome torácica aguda
Crise aplásica na falciforme :: Parvovírus B19 (reticulócitos baixos)
Droga que aumenta HbF :: Hidroxiureia
Rastreio de AVC na falciforme :: Doppler transcraniano anual (2 a 16 anos)
Penicilina profilática na falciforme :: Dos 3 meses aos 5 anos$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Anemias hemolíticas e doença falciforme';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Anemias hemolíticas e doença falciforme', 'Ciclo Clínico › Hematologia', 'questoes', 'Questões comentadas de anemias hemolíticas e doença falciforme.', $rs$# Anemias hemolíticas e doença falciforme
1. Paciente com anemia, reticulocitose, LDH alta, haptoglobina baixa, esferócitos e Coombs direto positivo (IgG), com diagnóstico de lúpus. Qual é o tratamento inicial?
*a) Corticoide
b) Esplenectomia imediata
c) Ferro oral
d) Ácido fólico isolado
e) Hidroxiureia
> AHAI quente: corticoide é primeira linha.

2. Criança com doença falciforme chega com febre de 39 °C. Qual é a conduta?
a) Antitérmico e retorno em 48 h
*b) Avaliação urgente, hemocultura e antibiótico parenteral empírico (ex.: ceftriaxona)
c) Transfusão de rotina
d) Esperar o resultado do hemograma para decidir
e) Apenas hidratação oral
> Asplenia funcional: risco de sepse pneumocócica fulminante.

3. Criança falciforme com palidez súbita, Hb caindo de 8 para 4 e reticulócitos muito baixos, sem esplenomegalia. Qual é a causa provável?
a) Sequestro esplênico
*b) Crise aplásica por parvovírus B19
c) Síndrome torácica aguda
d) Hemólise por G6PD
e) Deficiência de ferro
> Reticulócitos baixos indicam aplasia eritroide.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Leucemias agudas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Leucemias agudas', 'Ciclo Clínico › Hematologia', 'resumo', 'LMA e LLA: quadro, diagnóstico por mielograma e imunofenotipagem, LPA (urgência), síndrome de lise tumoral e leucostase.', $rs$## Quadro clínico
- **Insuficiência medular:** **anemia** (fadiga, palidez), **plaquetopenia** (petéquias, sangramentos), **neutropenia** (infecções, febre).
- **Infiltração:** hepatoesplenomegalia, linfonodos, **dor óssea** (crianças com LLA — pode simular artrite), gengivas (LMA monocítica), pele, **SNC** (LLA), testículo.
- **Hemograma:** leucócitos altos, normais ou baixos; **blastos no sangue periférico**; citopenias.

![LMA × LLA](img/resumos/leucemias-agudas.svg)

## Diagnóstico
- **Mielograma e biópsia de medula:** **blastos ≥ 20%** (LMA pela OMS; algumas alterações genéticas definem LMA com ≥ 10% na ICC 2022).
- **Imunofenotipagem por citometria de fluxo:** define linhagem (mieloide: MPO, CD13, CD33, CD117; B: CD19, CD10, CD22; T: CD3, CD7).
- **Citogenética e biologia molecular:** prognóstico e alvos (FLT3, NPM1, IDH, cromossomo Philadelphia na LLA).
- **Punção lombar** na LLA (doença no SNC).

## Leucemia promielocítica aguda (LPA, antiga M3)
- **t(15;17) — PML-RARA**; promielócitos com muitos bastonetes de Auer ("células em feixe").
- **Coagulopatia (CIVD/hiperfibrinólise)** com alto risco de **hemorragia fatal** precoce.
- **Emergência:** iniciar **ácido transretinoico (ATRA) imediatamente à suspeita**, antes da confirmação molecular; **trióxido de arsênio**; suporte com plaquetas, plasma e crioprecipitado.
- **Síndrome de diferenciação** (febre, dispneia, infiltrados, edema) → dexametasona.
- **Prognóstico excelente** quando sobrevive à fase inicial.

## Tratamento geral
- **Quimioterapia de indução** (LMA: "7+3" — citarabina + antraciclina; pacientes não aptos: venetoclax + azacitidina), consolidação e **transplante alogênico** em risco intermediário/alto.
- **LLA:** protocolos de múltiplas fases (indução, consolidação, profilaxia do SNC, manutenção por ~2 a 3 anos); **inibidor de tirosina-quinase** se Philadelphia +; imunoterapias (blinatumomabe, CAR-T).
- **Suporte:** transfusão, profilaxia antimicrobiana, tratar neutropenia febril.

## Emergências
- **Síndrome de lise tumoral:** hiperuricemia, **hipercalemia**, **hiperfosfatemia**, **hipocalcemia**, LRA → **hidratação vigorosa**, **alopurinol** ou **rasburicase** (risco alto; contraindicada na deficiência de G6PD).
- **Leucostase:** leucócitos > 100.000 (LMA) com sintomas pulmonares/neurológicos → **citorredução** (hidroxiureia, quimioterapia), leucaférese; **evitar transfusão de hemácias** (aumenta viscosidade).

## ⚠️ Pegadinhas
- **LPA:** ATRA já na suspeita (não esperar exame molecular).
- **Criança com dor óssea, palidez e petéquias** = LLA até prova em contrário.
- **Rasburicase** e deficiência de G6PD: hemólise.

## 🎯 Como cai na prova
Adulto com pancitopenia, sangramento gengival, CIVD e promielócitos com bastonetes de Auer. Conduta: **ATRA imediato** + suporte hemoterápico (suspeita de LPA).

## 📚 Referências
- Döhner H et al. Diagnosis and management of AML in adults: 2022 recommendations from an international expert panel on behalf of the ELN. Blood, 2022.
- Khoury JD et al. The 5th edition of the WHO Classification of Haematolymphoid Tumours. Leukemia, 2022; Arber DA et al. International Consensus Classification. Blood, 2022.
- Sanz MA et al. Management of acute promyelocytic leukemia: updated recommendations from an expert panel of the ELN. Blood, 2019.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Leucemias agudas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Leucemias agudas', 'Ciclo Clínico › Hematologia', 'flashcards', 'Revisão rápida de leucemias agudas.', $rs$# Leucemias agudas
Câncer mais comum da infância :: Leucemia linfoblástica aguda
Blastos na medula para LMA (OMS) :: ≥ 20%
Bastonetes de Auer :: LMA (muitos na LPA)
Translocação da LPA :: t(15;17) PML-RARA
Complicação precoce da LPA :: CIVD com hemorragia
Tratamento urgente da LPA :: ATRA na suspeita + trióxido de arsênio
Exame que define a linhagem :: Imunofenotipagem por citometria de fluxo
Esquema clássico de indução da LMA :: 7+3 (citarabina + antraciclina)
LLA Philadelphia + :: Associar inibidor de tirosina-quinase
Alterações da lise tumoral :: Hiperuricemia, hipercalemia, hiperfosfatemia, hipocalcemia
Rasburicase é contraindicada em :: Deficiência de G6PD
Leucostase: evitar :: Transfusão de hemácias$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Leucemias agudas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Leucemias agudas', 'Ciclo Clínico › Hematologia', 'questoes', 'Questões comentadas de leucemias agudas.', $rs$# Leucemias agudas
1. Homem de 35 anos com gengivorragia, equimoses, pancitopenia, fibrinogênio baixo e D-dímero alto. Esfregaço com promielócitos e bastonetes de Auer em feixes. Qual é a conduta imediata?
*a) Iniciar ácido transretinoico (ATRA) e suporte hemoterápico, sem aguardar confirmação molecular
b) Aguardar o PCR para PML-RARA antes de tratar
c) Heparina plena
d) Corticoide isolado
e) Esplenectomia
> LPA é emergência hematológica.

2. Criança de 4 anos com palidez, petéquias, dor nas pernas e hepatoesplenomegalia. Hemograma com blastos. Qual é a hipótese mais provável?
a) LMA
*b) LLA
c) LMC
d) Linfoma de Hodgkin
e) Aplasia de medula
> LLA é a leucemia mais frequente da infância.

3. Após início de quimioterapia para leucemia com alta carga tumoral, paciente desenvolve K 6,8, fósforo 8 e ácido úrico 14. Qual é a síndrome?
a) SIADH
*b) Síndrome de lise tumoral
c) Hipercalcemia maligna
d) Síndrome de diferenciação
e) Crise adrenal
> Liberação de conteúdo intracelular após destruição tumoral.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Linfomas e mieloma múltiplo';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Linfomas e mieloma múltiplo', 'Ciclo Clínico › Hematologia', 'resumo', 'Linfoma de Hodgkin e não Hodgkin, estadiamento (Lugano/PET-CT), sintomas B; mieloma múltiplo (CRAB, SLiM) e gamopatias.', $rs$## Linfomas: quadro geral
- **Linfonodomegalia indolor** persistente (> 2 cm, > 4 a 6 semanas, endurecida) → **biópsia excisional** (preferível à PAAF).
- **Sintomas B:** **febre** > 38 °C, **sudorese noturna**, **perda de peso** > 10% em 6 meses (pior prognóstico).
- **Estadiamento:** **PET-CT** (Lugano/Ann Arbor: I uma região; II duas ou mais do mesmo lado do diafragma; III ambos os lados; IV extranodal difuso/medula).
- **Exames:** hemograma, LDH, função hepática e renal, sorologias (HIV, hepatites B e C antes de rituximabe), eco antes de antraciclina.

![Linfoproliferativos: pistas](img/resumos/linfomas-e-mieloma-multiplo.svg)

## Linfoma de Hodgkin
- **Distribuição bimodal** (jovens e > 55 anos); associação com **EBV**.
- **Células de Reed-Sternberg** (CD15 e CD30 +) em fundo inflamatório.
- **Disseminação contígua**; massa mediastinal (esclerose nodular, o subtipo mais comum).
- **Tratamento:** **ABVD** (± radioterapia) ou esquemas com brentuximabe; **cura em > 80%**.
- **Efeitos tardios:** segundas neoplasias (mama após radioterapia), cardiotoxicidade, hipotireoidismo, infertilidade.

## Linfomas não Hodgkin
- **Difuso de grandes células B (o mais comum):** agressivo, curável — **R-CHOP** (rituximabe + ciclofosfamida, doxorrubicina, vincristina, prednisona) ou pola-R-CHP.
- **Folicular:** indolente, **t(14;18) BCL2**; assintomático pode ser observado ("esperar e observar").
- **Burkitt:** **t(8;14) MYC**, "céu estrelado", crescimento rapidíssimo, **lise tumoral**; endêmico (mandíbula, África, EBV) e associado ao HIV.
- **MALT gástrico:** **H. pylori** — erradicação pode curar.
- **Linfoma T do adulto:** HTLV-1.
- **Linfomas no HIV:** SNC primário (EBV), Burkitt, difuso de grandes células.

## Mieloma múltiplo
- **Neoplasia de plasmócitos** que produzem **proteína monoclonal** (IgG > IgA; ou só cadeias leves).
- **Critérios (IMWG):** plasmócitos clonais ≥ 10% + evento definidor:
  - **CRAB:** **hiperCalcemia**, insuficiência **Renal** (rim do mieloma — cilindros de cadeias leves), **Anemia**, lesões **ósseas líticas** (Bone);
  - **SLiM:** plasmócitos ≥ **60%**, relação de cadeias leves livres ≥ **100**, > 1 lesão focal na **RM**.
- **Exames:** eletroforese de proteínas séricas e urinárias (**pico M**), **imunofixação**, **cadeias leves livres séricas**, β2-microglobulina, albumina (estadiamento ISS/R-ISS), **TC de corpo inteiro de baixa dose**/PET, mielograma.
- **Pistas:** VHS muito alta, **rouleaux**, proteínas totais altas com albumina normal/baixa (gap), dor lombar, fraturas patológicas, **infecções** (hipogamaglobulinemia funcional).
- **Tratamento:** quádruplos com **anti-CD38 (daratumumabe)** + inibidor de proteassoma (bortezomibe) + imunomodulador (lenalidomida) + dexametasona; **transplante autólogo** em elegíveis; bisfosfonato/denosumabe; profilaxia de TEV (imunomoduladores).
- **MGUS:** pico < 3 g/dL, plasmócitos < 10%, **sem CRAB** → só seguimento (risco de progressão ~1% ao ano).
- **Mieloma "smoldering":** pico ≥ 3 g/dL ou plasmócitos 10 a 59%, sem evento definidor.

## ⚠️ Pegadinhas
- **Fosfatase alcalina normal** no mieloma (lesões puramente líticas) → **cintilografia óssea não serve**.
- **Contraste iodado e AINE** pioram o rim do mieloma.
- **Linfonodomegalia:** biópsia excisional, não PAAF.

## 🎯 Como cai na prova
Idoso com dor lombar, anemia, creatinina 2,5, cálcio 12 e VHS 110. Hipótese: **mieloma múltiplo** → eletroforese e imunofixação, cadeias leves livres, mielograma, TC de baixa dose.

## 📚 Referências
- Rajkumar SV et al. International Myeloma Working Group updated criteria for the diagnosis of multiple myeloma. Lancet Oncol, 2014.
- Cheson BD et al. Recommendations for Initial Evaluation, Staging, and Response Assessment of Hodgkin and Non-Hodgkin Lymphoma: The Lugano Classification. J Clin Oncol, 2014.
- Alaggio R et al. The 5th edition of the WHO Classification of Haematolymphoid Tumours: Lymphoid Neoplasms. Leukemia, 2022.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Linfomas e mieloma múltiplo';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Linfomas e mieloma múltiplo', 'Ciclo Clínico › Hematologia', 'flashcards', 'Revisão rápida de linfomas e mieloma múltiplo.', $rs$# Linfomas e mieloma múltiplo
Sintomas B :: Febre, sudorese noturna, perda de peso > 10% em 6 meses
Exame diagnóstico do linfoma :: Biópsia excisional de linfonodo
Exame de estadiamento dos linfomas :: PET-CT
Célula do Hodgkin :: Reed-Sternberg (CD15 e CD30)
Esquema do Hodgkin :: ABVD
Linfoma não Hodgkin mais comum :: Difuso de grandes células B (R-CHOP)
Translocação do linfoma folicular :: t(14;18) BCL2
Translocação do Burkitt :: t(8;14) MYC
Linfoma curável com erradicação de H. pylori :: MALT gástrico
CRAB do mieloma :: Hipercalcemia, insuficiência renal, anemia, lesões ósseas
Critérios SLiM :: Plasmócitos ≥ 60%, relação de cadeias leves ≥ 100, > 1 lesão focal na RM
MGUS :: Pico < 3 g/dL, plasmócitos < 10%, sem CRAB
Cintilografia óssea no mieloma :: Não serve (lesões líticas sem atividade osteoblástica)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Linfomas e mieloma múltiplo';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Linfomas e mieloma múltiplo', 'Ciclo Clínico › Hematologia', 'questoes', 'Questões comentadas de linfomas e mieloma múltiplo.', $rs$# Linfomas e mieloma múltiplo
1. Homem de 70 anos com dor lombar, Hb 9, creatinina 2,4, cálcio 12 mg/dL e VHS de 120 mm. Qual é o principal exame a solicitar?
*a) Eletroforese de proteínas com imunofixação e cadeias leves livres
b) PSA
c) Cintilografia óssea
d) Densitometria
e) Teste ergométrico
> Quadro CRAB sugere mieloma múltiplo.

2. Jovem de 22 anos com adenomegalia cervical indolor, massa mediastinal, sudorese noturna e prurido. Biópsia com células de Reed-Sternberg. Qual é o diagnóstico?
*a) Linfoma de Hodgkin
b) Linfoma de Burkitt
c) Tuberculose ganglionar
d) Leucemia linfoide crônica
e) Sarcoidose
> Reed-Sternberg (CD15/CD30) define o Hodgkin.

3. Idoso assintomático com pico monoclonal de 1,2 g/dL, plasmócitos 5% na medula, sem anemia, hipercalcemia, lesão renal ou óssea. Qual é a conduta?
a) Quimioterapia imediata
*b) Seguimento clínico-laboratorial (MGUS)
c) Transplante autólogo
d) Radioterapia
e) Bisfosfonato obrigatório
> MGUS não é tratada; acompanha-se pela chance de progressão.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Trombocitopenias: PTI, PTT e SHU';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Trombocitopenias: PTI, PTT e SHU', 'Ciclo Clínico › Hematologia', 'resumo', 'Abordagem da plaquetopenia, pseudoplaquetopenia, PTI, microangiopatias trombóticas, trombocitopenia induzida por heparina.', $rs$## Abordagem inicial
- **Plaquetopenia:** < 150.000/mm³. Sangramento espontâneo grave em geral < 10 a 20 mil.
- **Primeiro passo:** **esfregaço de sangue periférico** — afastar **pseudoplaquetopenia** (agregação pelo EDTA → recoletar em **citrato**).
- **Padrão de sangramento plaquetário:** petéquias, equimoses, sangramento de mucosas (gengiva, epistaxe, menorragia).
- **Causas:** consumo (CIVD, microangiopatias), destruição imune (PTI, drogas, TIH), produção reduzida (medula, B12, álcool, quimioterapia), sequestro (hiperesplenismo), diluição, gestação (gestacional, HELLP).

![Plaquetopenias importantes](img/resumos/trombocitopenias-pti-ptt-e-shu.svg)

## Púrpura trombocitopênica imune (PTI)
- **Diagnóstico de exclusão:** plaquetopenia isolada, esfregaço sem outras alterações; pesquisar **HIV, hepatite C, H. pylori**, lúpus, drogas.
- **Criança:** pós-infecção viral, autolimitada → **observação** na maioria, mesmo com plaquetas baixas, se sem sangramento importante.
- **Adulto:** tratar se **< 30.000** ou sangramento:
  - 1ª linha: **corticoide** (prednisona ou dexametasona); **imunoglobulina IV** se sangramento ou necessidade de subida rápida;
  - 2ª linha: **agonistas do receptor de trombopoetina** (eltrombopague, romiplostim), rituximabe, **esplenectomia**.
- **Sangramento grave:** IgIV + corticoide + transfusão de plaquetas.

## Púrpura trombocitopênica trombótica (PTT)
- **Deficiência grave de ADAMTS13** (< 10%) — geralmente autoanticorpo → multímeros grandes de von Willebrand → microtrombos.
- **Quadro:** **anemia hemolítica microangiopática (esquizócitos)** + **plaquetopenia** ± alterações neurológicas, febre, lesão renal (pêntade clássica rara completa).
- **Coagulograma normal** (diferente da CIVD).
- **Escore PLASMIC** estima probabilidade.
- **Emergência:** **plasmaférese** (troca plasmática) urgente + **corticoide** + **caplacizumabe** + rituximabe. **Sem tratamento, mortalidade ~90%**.
- **Evitar transfusão de plaquetas** (exceto sangramento com risco de vida).

## Síndrome hemolítico-urêmica (SHU)
- **Típica:** criança após **diarreia com sangue por E. coli produtora de Shiga-toxina (O157:H7)** → anemia microangiopática + plaquetopenia + **LRA**. Suporte (diálise se necessário); **evitar antibiótico e antidiarreico**.
- **Atípica:** desregulação do complemento → **eculizumabe**.

## Trombocitopenia induzida por heparina (TIH)
- **Anticorpos anti-PF4/heparina** → **ativação plaquetária e trombose** (venosa e arterial), não sangramento.
- **Típica 5 a 10 dias** após início da heparina (mais com HNF); queda > 50%.
- **Escore 4T** (Thrombocytopenia, Timing, Thrombosis, oTher causes); anticorpo anti-PF4 e teste funcional.
- **Conduta:** **suspender toda heparina** (inclusive flush) e iniciar **anticoagulante não heparínico** (argatrobana, fondaparinux, bivalirudina, DOAC); **não transfundir plaquetas** de rotina; varfarina só após recuperação plaquetária.

## ⚠️ Pegadinhas
- **Pseudoplaquetopenia:** recoletar em citrato antes de investigar.
- **PTT: plaquetas pioram o quadro.**
- **TIH:** o problema é trombose; manter heparina é erro grave.

## 🎯 Como cai na prova
Mulher jovem com confusão, febre, anemia com esquizócitos, plaquetas 15 mil, LDH alta, coagulograma normal. Diagnóstico: **PTT** → **plasmaférese urgente** + corticoide.

## 📚 Referências
- Neunert C et al. American Society of Hematology 2019 guidelines for immune thrombocytopenia. Blood Adv, 2019.
- Zheng XL et al. ISTH guidelines for the diagnosis and treatment of thrombotic thrombocytopenic purpura. J Thromb Haemost, 2020.
- Cuker A et al. American Society of Hematology 2018 guidelines for management of VTE: heparin-induced thrombocytopenia. Blood Adv, 2018.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Trombocitopenias: PTI, PTT e SHU';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Trombocitopenias: PTI, PTT e SHU', 'Ciclo Clínico › Hematologia', 'flashcards', 'Revisão rápida de trombocitopenias: pti, ptt e shu.', $rs$# Trombocitopenias: PTI, PTT e SHU
Primeiro passo na plaquetopenia :: Esfregaço para afastar pseudoplaquetopenia (EDTA)
Pseudoplaquetopenia :: Recoletar em citrato
PTI: diagnóstico :: Exclusão; plaquetopenia isolada
PTI na criança :: Geralmente observação
PTI no adulto: quando tratar :: < 30 mil ou sangramento
1ª linha na PTI :: Corticoide (IgIV se sangramento)
Deficiência na PTT :: ADAMTS13
Tratamento da PTT :: Plasmaférese urgente + corticoide + caplacizumabe
Transfundir plaquetas na PTT? :: Evitar
SHU típica :: E. coli Shiga-toxina; anemia microangiopática + plaquetopenia + LRA
TIH: momento típico :: 5 a 10 dias após iniciar heparina
Complicação da TIH :: Trombose
Conduta na TIH :: Suspender heparina e usar anticoagulante não heparínico$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Trombocitopenias: PTI, PTT e SHU';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Trombocitopenias: PTI, PTT e SHU', 'Ciclo Clínico › Hematologia', 'questoes', 'Questões comentadas de trombocitopenias: pti, ptt e shu.', $rs$# Trombocitopenias: PTI, PTT e SHU
1. Criança de 5 anos, 2 semanas após infecção viral, com petéquias e plaquetas de 18.000, sem sangramento mucoso ativo; esfregaço sem outras alterações. Qual é a conduta mais adequada?
*a) Observação com orientação, na maioria dos casos
b) Esplenectomia
c) Transfusão de plaquetas de rotina
d) Plasmaférese
e) Mielograma obrigatório e quimioterapia
> PTI da infância costuma remitir espontaneamente.

2. Mulher com anemia, esquizócitos, plaquetas de 12.000, confusão mental, LDH alta e TP/TTPa normais. Qual é a conduta?
a) Transfusão de plaquetas
*b) Plasmaférese urgente e corticoide
c) Heparina
d) Apenas observação
e) Esplenectomia imediata
> PTT é emergência hematológica.

3. Paciente no 7º dia de heparina não fracionada apresenta queda de plaquetas de 250 mil para 90 mil e TVP nova. Qual é a conduta?
a) Aumentar a heparina
*b) Suspender a heparina e iniciar anticoagulante não heparínico (ex.: argatrobana ou fondaparinux)
c) Transfundir plaquetas
d) Trocar por enoxaparina
e) Iniciar varfarina isolada imediatamente
> Suspeita de TIH; enoxaparina também é contraindicada.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Trombose venosa profunda e trombofilias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Trombose venosa profunda e trombofilias', 'Ciclo Clínico › Hematologia', 'resumo', 'Probabilidade pré-teste (Wells), D-dímero, duplex, anticoagulação, duração, trombofilias e profilaxia.', $rs$## Fatores de risco (tríade de Virchow)
- **Estase:** imobilização, cirurgia, viagem longa, IC.
- **Lesão endotelial:** trauma, cirurgia, cateter.
- **Hipercoagulabilidade:** **câncer**, gestação/puerpério, **estrogênio** (anticoncepcional, terapia hormonal), trombofilias, síndrome antifosfolípide, nefrótica, DII.

![Suspeita de TVP](img/resumos/trombose-venosa-profunda-e-trombofilias.svg)

## Diagnóstico
- **Quadro:** edema unilateral, dor, empastamento da panturrilha, aumento de temperatura; sinal de Homans (pouco útil).
- **Wells** + **D-dímero** (alta sensibilidade, baixa especificidade; ajustado à idade > 50: idade × 10 µg/L).
- **Ultrassom com Doppler (compressão venosa):** exame de escolha.

## Tratamento
- **DOAC** (rivaroxabana, apixabana — início sem heparina; dabigatrana/edoxabana após 5 dias de heparina) são preferidos na maioria.
- **Heparina de baixo peso molecular** → varfarina (INR 2 a 3, sobreposição de ≥ 5 dias até INR no alvo por 24 h).
- **Evitar DOAC:** gestação (usar HBPM), **síndrome antifosfolípide triplo-positiva** (usar varfarina), TFG muito baixa, interações importantes.
- **Câncer:** HBPM ou DOAC (cuidado com tumores gastrointestinais/urológicos pelo sangramento).
- **Filtro de veia cava:** só se anticoagulação contraindicada.
- **Trombólise dirigida por cateter:** flegmasia cerúlea dolens/TVP iliofemoral extensa selecionada.
- **Deambulação precoce** é permitida.

## Duração
- **Provocada por fator transitório** (cirurgia, trauma): **3 meses**.
- **Não provocada** ou fator persistente: considerar **anticoagulação estendida** (pesar risco de sangramento; dose reduzida de DOAC após 6 meses é opção).
- **TVP distal isolada** de baixo risco: anticoagular 3 meses ou vigilância com ultrassom seriado.

## Trombofilias
- **Hereditárias:** **fator V de Leiden** (a mais comum em brancos), mutação da **protrombina G20210A**, deficiências de **antitrombina**, **proteína C** e **proteína S**.
- **Adquirida:** **síndrome antifosfolípide** (anticoagulante lúpico, anticardiolipina, anti-β2GP1; tromboses arteriais/venosas e perdas gestacionais).
- **Quando pesquisar:** trombose em jovem (< 45 a 50 anos) sem causa, local atípico (cerebral, mesentérica), recorrente, história familiar forte, perdas gestacionais (SAF). **Não pesquisar de rotina** nem na fase aguda/em uso de anticoagulante (proteínas C, S e antitrombina alteradas).
- **Necrose cutânea por varfarina:** deficiência de proteína C → iniciar com heparina.

## Profilaxia
- **Pacientes internados:** avaliar risco (Padua clínico; Caprini cirúrgico) × sangramento; **HBPM** (enoxaparina 40 mg/dia) ou HNF; mecânica se contraindicação.

## ⚠️ Pegadinhas
- **D-dímero só exclui** em baixa probabilidade.
- **Síndrome antifosfolípide:** varfarina, não DOAC (sobretudo triplo-positiva).
- **Gestante:** HBPM (varfarina é teratogênica; DOAC não recomendado).

## 🎯 Como cai na prova
Mulher com TVP após cirurgia ortopédica, sem outros fatores. Tratamento: **DOAC por 3 meses** (TVP provocada por fator transitório).

## 📚 Referências
- Ortel TL et al. American Society of Hematology 2020 guidelines for management of VTE: treatment of DVT and PE. Blood Adv, 2020.
- Stevens SM et al. Antithrombotic Therapy for VTE Disease: Second Update of the CHEST Guideline. Chest, 2021.
- Middeldorp S et al. ASH 2023 guidelines for management of VTE: thrombophilia testing. Blood Adv, 2023.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Trombose venosa profunda e trombofilias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Trombose venosa profunda e trombofilias', 'Ciclo Clínico › Hematologia', 'flashcards', 'Revisão rápida de trombose venosa profunda e trombofilias.', $rs$# Trombose venosa profunda e trombofilias
Tríade de Virchow :: Estase, lesão endotelial, hipercoagulabilidade
Exame de escolha na TVP :: Ultrassom com Doppler (compressão)
D-dímero normal em baixa probabilidade :: Exclui TVP
D-dímero ajustado à idade :: Idade × 10 µg/L (> 50 anos)
Anticoagulantes preferidos :: DOAC (rivaroxabana, apixabana)
TVP na gestação :: HBPM
TVP provocada por fator transitório: duração :: 3 meses
SAF triplo-positiva: anticoagulante :: Varfarina
Trombofilia hereditária mais comum :: Fator V de Leiden
Quando não pesquisar trombofilia :: Fase aguda e em uso de anticoagulante
Necrose cutânea por varfarina :: Deficiência de proteína C
Filtro de veia cava: indicação :: Contraindicação à anticoagulação$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Trombose venosa profunda e trombofilias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Trombose venosa profunda e trombofilias', 'Ciclo Clínico › Hematologia', 'questoes', 'Questões comentadas de trombose venosa profunda e trombofilias.', $rs$# Trombose venosa profunda e trombofilias
1. Homem de 45 anos com TVP femoral 3 semanas após artroplastia de joelho, sem outros fatores de risco. Qual é o tratamento e a duração?
*a) Anticoagulação (ex.: DOAC) por 3 meses
b) Anticoagulação por toda a vida
c) Filtro de veia cava isolado
d) AAS por 1 mês
e) Sem tratamento
> TVP provocada por fator transitório: 3 meses.

2. Gestante de 20 semanas com TVP confirmada. Qual é o anticoagulante indicado?
a) Varfarina
b) Rivaroxabana
*c) Heparina de baixo peso molecular
d) Dabigatrana
e) AAS
> Varfarina é teratogênica e DOAC não é recomendado na gestação.

3. Paciente com TVP e anticorpos antifosfolípides triplo-positivos. Qual anticoagulante de longo prazo é preferido?
a) Rivaroxabana
*b) Varfarina
c) Apixabana
d) AAS isolado
e) Clopidogrel
> DOAC tem mais eventos trombóticos na SAF de alto risco.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Transfusão de hemocomponentes';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Transfusão de hemocomponentes', 'Ciclo Clínico › Hematologia', 'resumo', 'Indicações de concentrado de hemácias, plaquetas, plasma e crioprecipitado, gatilhos transfusionais e reações transfusionais.', $rs$## Princípios
- **Transfundir pelo quadro clínico, não só pelo número.**
- **Estratégia restritiva** é segura na maioria dos pacientes (menos transfusões sem piora de desfechos).
- **Consentimento**, identificação correta (dupla checagem) e **tipagem ABO/Rh + prova cruzada**.
- **Urgência extrema:** hemácias **O negativo** (mulheres em idade fértil) ou O positivo (homens) sem prova cruzada.

![Hemocomponentes: indicações](img/resumos/transfusao-de-hemocomponentes.svg)

## Concentrado de hemácias
- **Hb < 7 g/dL** na maioria dos adultos estáveis (inclusive UTI e sangramento digestivo — TRICS/TRISS/Villanueva).
- **Hb < 8 g/dL** em cirurgia cardíaca/ortopédica e doença cardiovascular; **IAM**: estratégia mais liberal pode ser razoável (MINT sugeriu benefício com Hb < 10 — conferir).
- **Sangramento maciço:** protocolo de transfusão maciça (hemácias:plasma:plaquetas ~1:1:1), ácido tranexâmico, correção de hipotermia, acidose e cálcio.
- **Irradiados:** imunossupressão grave, transplante de medula, transfusão entre parentes (prevenir doença do enxerto contra hospedeiro).
- **Leucorreduzidos:** reduzem reações febris, aloimunização e CMV.

## Plaquetas
- **Profilática < 10.000** em pacientes estáveis (ex.: leucemia em quimioterapia); < 20.000 com febre/infecção.
- **Procedimentos:** < 50.000 (cirurgias, punção lombar ~40 a 50 mil); **< 100.000 em neurocirurgia/oftálmica**.
- **Contraindicação relativa:** PTT e TIH (pioram a trombose).
- **Dose:** 1 U de plaquetas randômicas por 10 kg ou 1 aférese.

## Plasma e crioprecipitado
- **Plasma fresco congelado:** sangramento com coagulopatia, reposição de fatores sem concentrado específico, **PTT** (plasmaférese); 10 a 20 mL/kg.
- **Reversão de varfarina com sangramento grave:** **complexo protrombínico** + **vitamina K IV** (preferível ao plasma).
- **Crioprecipitado:** fibrinogênio, fator VIII, von Willebrand, fator XIII — fibrinogênio < 150 mg/dL com sangramento (**hemorragia pós-parto**, CIVD).

## Reações transfusionais
| Reação | Pista | Conduta |
|---|---|---|
| **Hemolítica aguda** (ABO) | Febre, calafrios, dor lombar, hipotensão, hemoglobinúria, CIVD — minutos | **Parar a transfusão**, manter acesso com SF, diurese, notificar |
| **Febril não hemolítica** | Febre sem instabilidade | Parar, investigar, antitérmico |
| **Alérgica** | Urticária | Anti-histamínico; reiniciar se leve |
| **Anafilática** | Choque, broncoespasmo (deficiência de IgA) | Adrenalina; hemocomponentes lavados |
| **TRALI** | Edema pulmonar **não cardiogênico** até 6 h, febre, hipotensão | Suporte ventilatório; sem diurético |
| **TACO** | Sobrecarga de volume: HAS, turgência jugular, BNP alto | **Diurético**, reduzir velocidade |
| **Hemolítica tardia** | 3 a 14 dias; queda de Hb, icterícia, Coombs + | Identificar anticorpo |
| **Contaminação bacteriana** | Febre alta e choque (mais com plaquetas) | Culturas, antibiótico |

- **Toda reação:** parar a transfusão, manter acesso venoso, comunicar ao banco de sangue e **notificar à hemovigilância**.

## ⚠️ Pegadinhas
- **TRALI × TACO:** TRALI hipotensão e sem sobrecarga; TACO hipertensão e sobrecarga.
- **Plasma para corrigir INR sem sangramento** não é indicado.
- **Deficiência de IgA:** anafilaxia → componentes lavados.

## 🎯 Como cai na prova
Paciente estável na UTI, sem cardiopatia, com Hb 7,8. Conduta: **não transfundir** (estratégia restritiva; gatilho 7 g/dL).

## 📚 Referências
- Brasil. Ministério da Saúde. Guia para uso de hemocomponentes. 2ª ed., 2015; Portaria de Consolidação nº 5/2017 (regulamento técnico de procedimentos hemoterápicos).
- Carson JL et al. Red Blood Cell Transfusion: 2023 AABB International Guidelines. JAMA, 2023.
- Carson JL et al. Restrictive or Liberal Transfusion Strategy in Myocardial Infarction and Anemia (MINT). N Engl J Med, 2023.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Transfusão de hemocomponentes';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Transfusão de hemocomponentes', 'Ciclo Clínico › Hematologia', 'flashcards', 'Revisão rápida de transfusão de hemocomponentes.', $rs$# Transfusão de hemocomponentes
Gatilho restritivo de hemácias :: Hb < 7 g/dL
Gatilho em cirurgia cardíaca/ortopédica :: Hb < 8 g/dL
Quanto 1 U de hemácias eleva a Hb :: ~1 g/dL
Plaquetas profiláticas :: < 10.000 em paciente estável
Plaquetas para neurocirurgia :: ≥ 100.000
Reversão de varfarina com sangramento grave :: Complexo protrombínico + vitamina K IV
Crioprecipitado: indicação :: Fibrinogênio < 150 mg/dL com sangramento
Sangue em urgência extrema sem tipagem :: O negativo (mulheres em idade fértil)
TRALI :: Edema pulmonar não cardiogênico até 6 h, hipotensão
TACO :: Sobrecarga de volume com hipertensão → diurético
Anafilaxia transfusional: causa clássica :: Deficiência de IgA
Prevenir doença do enxerto contra hospedeiro transfusional :: Hemocomponentes irradiados
Primeira medida em qualquer reação :: Parar a transfusão e manter acesso$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Transfusão de hemocomponentes';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Transfusão de hemocomponentes', 'Ciclo Clínico › Hematologia', 'questoes', 'Questões comentadas de transfusão de hemocomponentes.', $rs$# Transfusão de hemocomponentes
1. Paciente na UTI com sepse, estável, sem doença coronariana, com Hb de 7,6 g/dL. Qual é a conduta?
a) Transfundir 2 unidades de hemácias
*b) Não transfundir; manter estratégia restritiva
c) Transfundir plasma
d) Eritropoetina em dose alta
e) Transfundir até Hb 10
> O gatilho restritivo é Hb < 7 g/dL na maioria dos pacientes.

2. Durante a transfusão, o paciente apresenta febre, calafrios, dor lombar, hipotensão e urina escura. Qual é a primeira conduta?
*a) Interromper a transfusão, manter acesso com soro fisiológico e comunicar o banco de sangue
b) Reduzir a velocidade e continuar
c) Dar antitérmico e seguir a transfusão
d) Administrar furosemida e continuar
e) Trocar por outra bolsa imediatamente
> Suspeita de reação hemolítica aguda (incompatibilidade ABO).

3. Três horas após transfusão, paciente tem dispneia, hipoxemia, infiltrado bilateral, hipotensão e pressões de enchimento normais. Qual é o diagnóstico?
a) TACO
*b) TRALI
c) Reação alérgica leve
d) Reação febril não hemolítica
e) Hemólise tardia
> Edema pulmonar não cardiogênico com hipotensão.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Emergências oncológicas e neutropenia febril';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Emergências oncológicas e neutropenia febril', 'Ciclo Clínico › Oncologia', 'resumo', 'Neutropenia febril, síndrome de lise tumoral, compressão medular, síndrome da veia cava superior, hipercalcemia maligna.', $rs$## Neutropenia febril
- **Definição:** febre ≥ 38,3 °C (ou ≥ 38 °C sustentada por 1 h) com **neutrófilos < 500/mm³** (ou < 1.000 com queda prevista).
- **Emergência:** **hemoculturas (2 pares, incluindo cateter)** e **antibiótico em até 60 minutos**.
- **Empírico:** betalactâmico antipseudomonas — **cefepima**, **piperacilina-tazobactam** ou carbapenêmico.
- **Vancomicina** só se: instabilidade, infecção de cateter/pele, pneumonia, colonização por MRSA, mucosite grave com profilaxia por quinolona.
- **Antifúngico** empírico se febre persistente após 4 a 7 dias.
- **Escore MASCC ≥ 21:** baixo risco → tratamento oral (amoxicilina-clavulanato + ciprofloxacino) em ambulatório selecionado.
- **Sinais inflamatórios podem estar ausentes** (sem neutrófilos, sem pus).

![Emergências oncológicas](img/resumos/emergencias-oncologicas-e-neutropenia-febril.svg)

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
- Higdon ML, Atkinson CJ, Lawrence KV. Oncologic Emergencies: Recognition and Initial Management. Am Fam Physician, 2018.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Emergências oncológicas e neutropenia febril';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Emergências oncológicas e neutropenia febril', 'Ciclo Clínico › Oncologia', 'flashcards', 'Revisão rápida de emergências oncológicas e neutropenia febril.', $rs$# Emergências oncológicas e neutropenia febril
Neutropenia febril: definição :: Febre ≥ 38,3 °C + neutrófilos < 500
Tempo para antibiótico na neutropenia febril :: Até 60 minutos
Antibiótico empírico :: Cefepima ou piperacilina-tazobactam
Quando associar vancomicina :: Instabilidade, cateter/pele, pneumonia, MRSA
Baixo risco na neutropenia febril :: MASCC ≥ 21
Prevenção da lise tumoral em alto risco :: Hidratação + rasburicase
Compressão medular: exame :: RM de toda a coluna
Compressão medular: tratamento inicial :: Dexametasona + radioterapia/cirurgia
Causas de síndrome da veia cava superior :: Câncer de pulmão e linfoma
Tratamento da hipercalcemia maligna :: Soro fisiológico + zoledronato (calcitonina como ponte)
Mediador humoral da hipercalcemia maligna :: PTHrP$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Emergências oncológicas e neutropenia febril';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Emergências oncológicas e neutropenia febril', 'Ciclo Clínico › Oncologia', 'questoes', 'Questões comentadas de emergências oncológicas e neutropenia febril.', $rs$# Emergências oncológicas e neutropenia febril
1. Mulher em quimioterapia para câncer de mama com febre de 38,8 °C e neutrófilos de 300/mm³, PA normal. Qual é a conduta?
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
> Hipercalcemia maligna (PTHrP).$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Síndromes paraneoplásicas e princípios de quimioterapia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Síndromes paraneoplásicas e princípios de quimioterapia', 'Ciclo Clínico › Oncologia', 'resumo', 'Síndromes endócrinas, neurológicas, hematológicas e dermatológicas associadas ao câncer; classes de quimioterápicos, toxicidades e performance status.', $rs$## Síndromes paraneoplásicas
- **Efeitos à distância** do tumor mediados por hormônios, citocinas ou **anticorpos** (não por invasão local/metástase).
- **Podem preceder** o diagnóstico do câncer → investigar neoplasia oculta.

![Paraneoplásicas clássicas](img/resumos/sindromes-paraneoplasicas-e-principios-de-quimioterapia.svg)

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
- Schneider BJ et al. Management of Immune-Related Adverse Events in Patients Treated With Immune Checkpoint Inhibitor Therapy: ASCO Guideline Update. J Clin Oncol, 2021.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Síndromes paraneoplásicas e princípios de quimioterapia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Síndromes paraneoplásicas e princípios de quimioterapia', 'Ciclo Clínico › Oncologia', 'flashcards', 'Revisão rápida de síndromes paraneoplásicas e princípios de quimioterapia.', $rs$# Síndromes paraneoplásicas e princípios de quimioterapia
SIADH paraneoplásica :: Carcinoma de pequenas células
Lambert-Eaton :: Anticorpo contra canal de cálcio; melhora com esforço
Síndrome de Trousseau :: Tromboflebite migratória (pâncreas)
Dermatomiosite no adulto :: Rastrear câncer (ovário, pulmão, GI)
Leser-Trélat :: Ceratoses seborreicas súbitas (adenocarcinoma gástrico)
Quimioterapia adjuvante :: Após cirurgia para micrometástases
Quimioterapia neoadjuvante :: Antes da cirurgia
Cardiotoxicidade cumulativa :: Antraciclinas (doxorrubicina)
Cistite hemorrágica: prevenção :: Mesna (ciclofosfamida/ifosfamida)
Fibrose pulmonar por quimioterápico :: Bleomicina
Neuropatia e constipação :: Vincristina
Nefrotoxicidade e ototoxicidade :: Cisplatina
Tratamento de eventos imunomediados graves :: Corticoide
ECOG 3 a 4 :: Geralmente sem benefício de quimioterapia citotóxica$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Síndromes paraneoplásicas e princípios de quimioterapia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Síndromes paraneoplásicas e princípios de quimioterapia', 'Ciclo Clínico › Oncologia', 'questoes', 'Questões comentadas de síndromes paraneoplásicas e princípios de quimioterapia.', $rs$# Síndromes paraneoplásicas e princípios de quimioterapia
1. Paciente em tratamento com doxorrubicina desenvolve dispneia e edema. Qual é a toxicidade mais provável?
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
> SIADH é típica do pequenas células.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Artrite reumatoide';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Artrite reumatoide', 'Ciclo Clínico › Reumatologia', 'resumo', 'Critérios ACR/EULAR 2010, anti-CCP, manifestações extra-articulares, metotrexato como âncora e estratégia treat-to-target.', $rs$## Quadro
- **Mulher 30 a 50 anos**; **poliartrite simétrica** de pequenas articulações — **metacarpofalângicas**, **interfalângicas proximais**, punhos, metatarsofalângicas; **poupa interfalângicas distais**.
- **Rigidez matinal > 1 hora**, melhora com movimento.
- **Deformidades tardias:** desvio ulnar, **pescoço de cisne**, **botoeira**, "Z" do polegar.
- **Coluna cervical:** **instabilidade atlantoaxial** (cuidado na intubação).

![Artrite reumatoide: tratar para o alvo](img/resumos/artrite-reumatoide.svg)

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
- Sociedade Brasileira de Reumatologia. Recomendações para o tratamento da artrite reumatoide (versão vigente); Brasil. PCDT Artrite Reumatoide.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Artrite reumatoide';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Artrite reumatoide', 'Ciclo Clínico › Reumatologia', 'flashcards', 'Revisão rápida de artrite reumatoide.', $rs$# Artrite reumatoide
Articulações típicas da AR :: MCF, IFP, punhos, MTF (poupa IFD)
Rigidez matinal na AR :: > 1 hora
Marcador mais específico da AR :: Anti-CCP
Critérios diagnósticos :: ACR/EULAR 2010 (≥ 6 pontos)
Droga âncora na AR :: Metotrexato semanal + ácido fólico
Estratégia de tratamento :: Treat-to-target (remissão ou baixa atividade)
Síndrome de Felty :: AR + esplenomegalia + neutropenia
Risco na intubação do paciente com AR :: Instabilidade atlantoaxial
Antes de biológico :: Rastrear tuberculose latente e hepatites
Cautela com inibidores de JAK :: > 65 anos, tabagismo, risco cardiovascular/trombótico
Derrame pleural da AR :: Exsudato com glicose muito baixa
DMARDs compatíveis com gestação :: Hidroxicloroquina, sulfassalazina$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Artrite reumatoide';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Artrite reumatoide', 'Ciclo Clínico › Reumatologia', 'questoes', 'Questões comentadas de artrite reumatoide.', $rs$# Artrite reumatoide
1. Mulher de 38 anos com dor e edema simétricos nas MCF, IFP e punhos há 4 meses, rigidez matinal de 90 minutos, anti-CCP positivo e PCR elevada. Qual é a conduta inicial?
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
> AR poupa IFD; nódulos de Heberden indicam osteoartrite.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Gota';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Gota', 'Ciclo Clínico › Reumatologia', 'resumo', 'Crise aguda, diagnóstico por cristais, tratamento da crise e terapia redutora de urato com meta < 6 mg/dL.', $rs$## Conceito
- **Depósito de cristais de urato monossódico** por **hiperuricemia** crônica (> 6,8 mg/dL = ponto de saturação).
- **Hiperuricemia assintomática** é muito mais comum que gota e, em geral, **não se trata**.

![Gota: crise × prevenção](img/resumos/gota.svg)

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
- White WB et al. Cardiovascular Safety of Febuxostat or Allopurinol in Patients with Gout (CARES). N Engl J Med, 2018.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Gota';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Gota', 'Ciclo Clínico › Reumatologia', 'flashcards', 'Revisão rápida de gota.', $rs$# Gota
Articulação clássica da gota :: 1ª metatarsofalângica (podagra)
Cristal da gota :: Urato monossódico: agulha, birrefringência negativa
Cristal da pseudogota :: Pirofosfato de cálcio: romboide, birrefringência positiva
Ácido úrico na crise :: Pode estar normal
Tratamento da crise :: AINE, colchicina em dose baixa ou corticoide
Alopurinol em uso durante a crise :: Manter
Indicações de hipouricemiante :: ≥ 2 crises/ano, tofos, dano articular
Meta de ácido úrico :: < 6 mg/dL (< 5 com tofos)
Como iniciar alopurinol :: Dose baixa e titular
Alelo de risco para reação grave ao alopurinol :: HLA-B*58:01
Profilaxia ao iniciar hipouricemiante :: Colchicina por 3 a 6 meses
Interação grave do alopurinol :: Azatioprina
Sinal ultrassonográfico da gota :: Duplo contorno$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Gota';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Gota', 'Ciclo Clínico › Reumatologia', 'questoes', 'Questões comentadas de gota.', $rs$# Gota
1. Homem de 52 anos com dor súbita, edema e rubor na 1ª metatarsofalângica, sem febre. Artrocentese: cristais em agulha com birrefringência negativa. Qual é o tratamento da crise?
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
> Suspender causa flutuação do urato e piora.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Espondiloartrites';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Espondiloartrites', 'Ciclo Clínico › Reumatologia', 'resumo', 'Lombalgia inflamatória, critérios ASAS, espondilite anquilosante, artrite psoriásica, reativa e enteropática; tratamento.', $rs$## Características comuns
- **Seronegativas** (FR negativo), associação com **HLA-B27**.
- **Entesite** (calcâneo — fáscia plantar, tendão de Aquiles), **dactilite**, **uveíte anterior aguda**, oligoartrite assimétrica de membros inferiores, **sacroiliíte**.

![Espondiloartrites](img/resumos/espondiloartrites.svg)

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
- Coates LC et al. Group for Research and Assessment of Psoriasis and Psoriatic Arthritis (GRAPPA): updated treatment recommendations 2021. Nat Rev Rheumatol, 2022.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Espondiloartrites';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Espondiloartrites', 'Ciclo Clínico › Reumatologia', 'flashcards', 'Revisão rápida de espondiloartrites.', $rs$# Espondiloartrites
Marcador genético das espondiloartrites :: HLA-B27
Características da lombalgia inflamatória :: Início < 40 anos, insidioso, melhora com exercício, dor noturna
Manifestação ocular típica :: Uveíte anterior aguda
Achado radiológico tardio da espondilite :: Coluna em bambu (sindesmófitos)
Teste de mobilidade lombar :: Schober
Dedo em salsicha :: Dactilite (artrite psoriásica, espondiloartrites)
Lápis na xícara :: Artrite psoriásica
Artrite reativa: gatilhos :: Chlamydia ou infecção entérica
1ª linha na forma axial :: AINE + exercício
Axial refratária :: Anti-TNF ou anti-IL-17
Metotrexato na forma axial? :: Não funciona
Anti-IL-17 e DII :: Pode piorar a DII$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Espondiloartrites';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Espondiloartrites', 'Ciclo Clínico › Reumatologia', 'questoes', 'Questões comentadas de espondiloartrites.', $rs$# Espondiloartrites
1. Homem de 24 anos com lombalgia há 8 meses, rigidez matinal de 1 hora, melhora com exercício e piora em repouso. RM: edema ósseo em sacroilíacas. Qual é o tratamento inicial?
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
> Achados clássicos da artrite psoriásica.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Vasculites';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Vasculites', 'Ciclo Clínico › Reumatologia', 'resumo', 'Classificação por tamanho de vaso (Chapel Hill), arterite de células gigantes, Takayasu, poliarterite nodosa, ANCA-associadas, IgA, Kawasaki e Behçet.', $rs$## Princípios
- **Inflamação da parede vascular** → isquemia, aneurisma ou sangramento.
- **Sinais de alerta:** febre/constitucionais + acometimento de múltiplos órgãos, **púrpura palpável**, **mononeurite múltipla**, glomerulonefrite, hemorragia alveolar.
- **Biópsia** do órgão acometido confirma; angiografia nas de médios/grandes vasos.

![Vasculites por tamanho de vaso](img/resumos/vasculites.svg)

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
- Hellmich B et al. 2018 Update of the EULAR recommendations for the management of large vessel vasculitis. Ann Rheum Dis, 2020.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Vasculites';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Vasculites', 'Ciclo Clínico › Reumatologia', 'flashcards', 'Revisão rápida de vasculites.', $rs$# Vasculites
Classificação das vasculites :: Chapel Hill 2012 (tamanho do vaso)
Arterite de células gigantes: quadro :: > 50 anos, cefaleia nova, claudicação de mandíbula, VHS alta
ACG: complicação temida :: Cegueira
ACG: quando iniciar corticoide :: Imediatamente, antes da biópsia
Takayasu :: Mulher jovem, pulsos reduzidos, diferença de PA entre braços
PAN: associação viral :: Hepatite B
PAN poupa qual órgão :: Pulmão (e é ANCA negativa)
c-ANCA/anti-PR3 :: Granulomatose com poliangiite
p-ANCA/anti-MPO :: Poliangiite microscópica (e EGPA)
Asma + eosinofilia + vasculite :: Granulomatose eosinofílica com poliangiite
Vasculite por IgA :: Púrpura palpável, dor abdominal, artrite, nefrite em criança
Tratamento da vasculite ANCA grave :: Corticoide + rituximabe ou ciclofosfamida
Behçet :: Aftas orais e genitais, uveíte, patergia$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Vasculites';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Vasculites', 'Ciclo Clínico › Reumatologia', 'questoes', 'Questões comentadas de vasculites.', $rs$# Vasculites
1. Mulher de 74 anos com cefaleia temporal nova, claudicação mandibular, VHS de 100 mm/h e visão turva no olho direito. Qual é a conduta?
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
> Tétrade clássica com plaquetas normais.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Osteoartrite e fibromialgia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Osteoartrite e fibromialgia', 'Ciclo Clínico › Reumatologia', 'resumo', 'Osteoartrite: quadro, radiografia e tratamento escalonado; fibromialgia: critérios ACR 2016 e tratamento multimodal.', $rs$## Osteoartrite (OA)
- **Doença da articulação inteira** (cartilagem, osso subcondral, sinóvia); a doença articular mais comum.
- **Fatores de risco:** idade, **obesidade**, sexo feminino, trauma/lesão prévia (menisco, LCA), sobrecarga ocupacional, desalinhamento, genética.
- **Quadro:** **dor mecânica** (piora com uso, melhora com repouso), **rigidez matinal < 30 minutos**, crepitação, aumento ósseo, limitação.
- **Mãos:** **IFD (nódulos de Heberden)**, IFP (Bouchard), base do polegar (rizartrose); **poupa MCF e punho** (se acometidos, pensar em hemocromatose/pirofosfato).
- **Radiografia:** **redução assimétrica do espaço articular, osteófitos, esclerose subcondral, cistos**; não correlaciona bem com dor.
- **Exames laboratoriais normais** (PCR/VHS normais; líquido sinovial não inflamatório < 2.000 leucócitos).

![Dor crônica musculoesquelética](img/resumos/osteoartrite-e-fibromialgia.svg)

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
- Wolfe F et al. 2016 Revisions to the 2010/2011 fibromyalgia diagnostic criteria. Semin Arthritis Rheum, 2016; Macfarlane GJ et al. EULAR revised recommendations for the management of fibromyalgia. Ann Rheum Dis, 2017.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Osteoartrite e fibromialgia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Osteoartrite e fibromialgia', 'Ciclo Clínico › Reumatologia', 'flashcards', 'Revisão rápida de osteoartrite e fibromialgia.', $rs$# Osteoartrite e fibromialgia
Dor da osteoartrite :: Mecânica: piora com uso, melhora com repouso
Rigidez matinal na OA :: < 30 minutos
Nódulos de Heberden :: IFD (osteoartrite)
Nódulos de Bouchard :: IFP (osteoartrite)
Achados radiográficos da OA :: Osteófitos, redução assimétrica do espaço, esclerose, cistos
Base do tratamento da OA :: Exercício, perda de peso, educação
1ª linha farmacológica na OA de joelho/mãos :: AINE tópico
Opioide forte na OA :: Não recomendado
Critérios da fibromialgia :: ACR 2016 (WPI + SSS, ≥ 3 meses)
Tratamento com maior evidência na fibromialgia :: Exercício aeróbico
Fármacos na fibromialgia :: Amitriptilina, duloxetina, pregabalina
OA em MCF: pensar em :: Hemocromatose ou doença por pirofosfato$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Osteoartrite e fibromialgia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Osteoartrite e fibromialgia', 'Ciclo Clínico › Reumatologia', 'questoes', 'Questões comentadas de osteoartrite e fibromialgia.', $rs$# Osteoartrite e fibromialgia
1. Mulher de 65 anos, IMC 32, com dor no joelho que piora ao subir escadas, rigidez matinal de 15 minutos e osteófitos na radiografia. Qual é a medida inicial com maior benefício?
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
> Rigidez prolongada e marcadores inflamatórios sugerem artrite inflamatória.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Febre reumática';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Febre reumática', 'Ciclo Clínico › Reumatologia', 'resumo', 'Critérios de Jones revisados (2015), cardite, coreia, tratamento e profilaxia secundária com penicilina benzatina.', $rs$## Conceito
- **Complicação não supurativa** da **faringoamigdalite por Streptococcus pyogenes (grupo A)**, 2 a 4 semanas depois; reação cruzada (mimetismo molecular).
- **5 a 15 anos**; ainda relevante no Brasil — principal causa de **valvopatia** em jovens.

![Critérios de Jones (revisão AHA 2015)](img/resumos/febre-reumatica.svg)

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
- World Heart Federation. Guidelines for the echocardiographic diagnosis of rheumatic heart disease, 2012/2023.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Febre reumática';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Febre reumática', 'Ciclo Clínico › Reumatologia', 'flashcards', 'Revisão rápida de febre reumática.', $rs$# Febre reumática
Agente da febre reumática :: Streptococcus pyogenes (grupo A)
Intervalo após faringite :: 2 a 4 semanas
Critérios maiores de Jones :: Cardite, artrite, coreia, eritema marginado, nódulos subcutâneos
Manifestação com sequela crônica :: Cardite
Valva mais acometida :: Mitral (insuficiência na fase aguda)
Artrite da febre reumática :: Poliartrite migratória de grandes articulações, responde ao AAS
Manifestação que sozinha permite diagnóstico :: Coreia de Sydenham
Evidência de estreptococo :: ASLO, anti-DNase B, cultura ou teste rápido
Profilaxia secundária :: Penicilina benzatina a cada 21 dias
Duração da profilaxia sem cardite :: Até 21 anos ou 5 anos após o surto
Duração com lesão valvar moderada/grave :: Até 40 anos ou por toda a vida
Cardite moderada/grave :: Corticoide$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Febre reumática';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Febre reumática', 'Ciclo Clínico › Reumatologia', 'questoes', 'Questões comentadas de febre reumática.', $rs$# Febre reumática
1. Criança de 10 anos com poliartrite migratória de joelhos e tornozelos, febre, sopro sistólico apical novo e ASLO elevada, 3 semanas após faringite. Qual é o diagnóstico?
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
> A coreia pode aparecer isolada e tardiamente.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Artrite séptica e osteomielite';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Artrite séptica e osteomielite', 'Ciclo Clínico › Reumatologia', 'resumo', 'Monoartrite aguda: punção obrigatória, agentes por idade, antibiótico e drenagem; osteomielite aguda e crônica.', $rs$## Artrite séptica
- **Emergência:** destruição da cartilagem em dias.
- **Fatores de risco:** idade, AR, prótese articular, DM, imunossupressão, uso de drogas IV, infiltração recente, **gota** (podem coexistir).
- **Agentes:**
  - **S. aureus** (o mais comum em todas as idades);
  - **Neisseria gonorrhoeae:** adulto jovem sexualmente ativo — tenossinovite, lesões pustulares na pele, poliartralgia migratória;
  - **Kingella kingae:** crianças < 4 anos;
  - **Salmonella:** falciformes (osteomielite);
  - gram-negativos: idosos, imunossuprimidos, usuários de drogas (Pseudomonas).
- **Quadro:** monoartrite aguda (**joelho** o mais comum; quadril em crianças), dor intensa à mobilização, febre (nem sempre).

![Monoartrite aguda](img/resumos/artrite-septica-e-osteomielite.svg)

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
- Li HK et al. Oral versus Intravenous Antibiotics for Bone and Joint Infection (OVIVA). N Engl J Med, 2019.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Artrite séptica e osteomielite';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Artrite séptica e osteomielite', 'Ciclo Clínico › Reumatologia', 'flashcards', 'Revisão rápida de artrite séptica e osteomielite.', $rs$# Artrite séptica e osteomielite
Agente mais comum de artrite séptica :: Staphylococcus aureus
Artrite séptica no jovem sexualmente ativo :: Gonococo (tenossinovite, pústulas)
Agente em criança < 4 anos :: Kingella kingae
Osteomielite em falciforme :: Salmonella (também S. aureus)
Exame obrigatório na monoartrite aguda :: Artrocentese antes do antibiótico
Celularidade sugestiva de séptica :: > 50.000 leucócitos, > 90% PMN
Articulação mais acometida :: Joelho
Critérios de Kocher :: Febre, recusa a apoiar, VHS > 40, leucócitos > 12.000
Local da osteomielite hematogênica na criança :: Metáfise de ossos longos
Exame de imagem mais sensível precoce :: RM
Padrão-ouro na osteomielite :: Biópsia óssea com cultura
Osso necrótico na osteomielite crônica :: Sequestro
Duração do antibiótico na osteomielite :: 4 a 6 semanas$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Artrite séptica e osteomielite';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Artrite séptica e osteomielite', 'Ciclo Clínico › Reumatologia', 'questoes', 'Questões comentadas de artrite séptica e osteomielite.', $rs$# Artrite séptica e osteomielite
1. Paciente de 68 anos com joelho quente, edemaciado, dor intensa à mobilização e febre de 38,5 °C. Qual é o primeiro passo?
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
> A radiografia só se altera após 10 a 14 dias.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Hanseníase';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Hanseníase', 'Ciclo Clínico › Infectologia', 'resumo', 'Diagnóstico clínico (lesão com alteração de sensibilidade, espessamento neural), classificação operacional, PQT-U, reações hansênicas e contatos.', $rs$## Conceito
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

![Hanseníase: classificação e tratamento (PCDT)](img/resumos/hanseniase.svg)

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
- World Health Organization. Guidelines for the diagnosis, treatment and prevention of leprosy, 2018.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Hanseníase';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Hanseníase', 'Ciclo Clínico › Infectologia', 'flashcards', 'Revisão rápida de hanseníase.', $rs$# Hanseníase
Agente da hanseníase :: Mycobacterium leprae
Sinal cardinal mais importante :: Lesão de pele com alteração de sensibilidade
Paucibacilar :: Até 5 lesões e baciloscopia negativa
Multibacilar :: > 5 lesões ou baciloscopia positiva
Tratamento atual :: PQT-U: rifampicina + dapsona + clofazimina
Duração PB × MB :: 6 doses × 12 doses
Efeito adverso da clofazimina :: Hiperpigmentação da pele
Efeito adverso da dapsona :: Hemólise (G6PD) e meta-hemoglobinemia
Reação tipo 1: tratamento :: Prednisona
Reação tipo 2 :: Eritema nodoso hansênico → talidomida e/ou prednisona
PQT durante reação hansênica :: Manter
Contatos :: Exame dermatoneurológico e BCG conforme cicatriz
Virchowiana: achados :: Infiltração difusa, madarose, fácies leonina$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Hanseníase';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Hanseníase', 'Ciclo Clínico › Infectologia', 'questoes', 'Questões comentadas de hanseníase.', $rs$# Hanseníase
1. Paciente com 3 manchas hipocrômicas com perda de sensibilidade térmica e baciloscopia negativa. Qual é a classificação e o tratamento?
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
> Busca ativa de casos e proteção com BCG.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Infecções relacionadas à assistência à saúde';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Infecções relacionadas à assistência à saúde', 'Ciclo Clínico › Infectologia', 'resumo', 'IRAS principais (ICS-CVC, PAV, ITU-SVD, sítio cirúrgico), bundles de prevenção, precauções e uso racional de antimicrobianos.', $rs$## Conceito
- **IRAS:** infecção adquirida após a admissão (em geral > 48 h) ou relacionada a procedimento, que não estava incubada na entrada.
- **Principais:** **infecção primária de corrente sanguínea associada a cateter**, **pneumonia associada à ventilação**, **ITU associada a sonda**, **infecção de sítio cirúrgico**; também C. difficile.
- **Higiene das mãos** é a medida isolada mais importante (**5 momentos da OMS**: antes do contato, antes de procedimento asséptico, após risco de fluidos, após contato, após contato com o ambiente).

![Bundles de prevenção (ANVISA)](img/resumos/infeccoes-relacionadas-a-assistencia-a-saude.svg)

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
- Siegel JD et al. 2007 Guideline for Isolation Precautions (CDC/HICPAC, atualizado 2023).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Infecções relacionadas à assistência à saúde';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Infecções relacionadas à assistência à saúde', 'Ciclo Clínico › Infectologia', 'flashcards', 'Revisão rápida de infecções relacionadas à assistência à saúde.', $rs$# Infecções relacionadas à assistência à saúde
Medida isolada mais importante contra IRAS :: Higiene das mãos
5 momentos da OMS :: Antes do contato, antes de procedimento asséptico, após fluidos, após contato, após ambiente
Precaução para TB, sarampo e varicela :: Aerossóis (N95, pressão negativa)
Precaução para meningococo :: Gotículas até 24 h de antibiótico
Precaução para multirresistentes :: Contato (avental e luvas)
C. difficile: higiene das mãos :: Água e sabão
Bundle da PAV :: Cabeceira 30 a 45°, despertar diário, higiene oral, cuff
Antisséptico na inserção de CVC :: Clorexidina alcoólica > 0,5%
Profilaxia cirúrgica: quando :: Até 60 min antes da incisão
Droga para KPC :: Ceftazidima-avibactam
Reavaliar antibiótico empírico :: Em 48 a 72 h (descalonar)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Infecções relacionadas à assistência à saúde';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Infecções relacionadas à assistência à saúde', 'Ciclo Clínico › Infectologia', 'questoes', 'Questões comentadas de infecções relacionadas à assistência à saúde.', $rs$# Infecções relacionadas à assistência à saúde
1. Criança internada com varicela. Qual precaução deve ser adotada?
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
> Esporos resistem ao álcool.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Leishmanioses';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Leishmanioses', 'Ciclo Clínico › Infectologia', 'resumo', 'Leishmaniose tegumentar e visceral (calazar): quadro, diagnóstico e tratamento no Brasil.', $rs$## Transmissão
- **Flebotomíneos** (Lutzomyia — mosquito-palha, birigui); **não há transmissão pessoa a pessoa** habitual.
- **Reservatórios:** animais silvestres (LTA); **cão doméstico** (LV urbana).
- **Notificação compulsória** de ambas.

![Leishmanioses no Brasil](img/resumos/leishmanioses.svg)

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
- Organização Pan-Americana da Saúde. Diretrizes para o tratamento das leishmanioses na Região das Américas. 2ª ed., 2022.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Leishmanioses';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Leishmanioses', 'Ciclo Clínico › Infectologia', 'flashcards', 'Revisão rápida de leishmanioses.', $rs$# Leishmanioses
Vetor das leishmanioses :: Flebotomíneo (mosquito-palha)
Úlcera da LTA :: Indolor, bordas elevadas em moldura, fundo granuloso
Forma mucosa: quadro :: Obstrução nasal e perfuração de septo
Reservatório urbano da leishmaniose visceral :: Cão doméstico
Tríade do calazar :: Febre prolongada, esplenomegalia volumosa, pancitopenia
Alteração proteica do calazar :: Hipergamaglobulinemia policlonal
Teste rápido do calazar :: rK39
Exame parasitológico de referência na LV :: Aspirado de medula óssea
1ª escolha histórica na LTA :: Antimoniato de meglumina
Toxicidade do antimonial :: Cardiotoxicidade (ECG), pancreatite
LV em gestante ou HIV :: Anfotericina B lipossomal
Notificação :: Compulsória$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Leishmanioses';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Leishmanioses', 'Ciclo Clínico › Infectologia', 'questoes', 'Questões comentadas de leishmanioses.', $rs$# Leishmanioses
1. Agricultor com úlcera indolor no antebraço há 2 meses, arredondada, com bordas elevadas e fundo granuloso. Qual é a hipótese principal?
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
> Antimonial e miltefosina são contraindicados na gestação.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Malária';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Malária', 'Ciclo Clínico › Infectologia', 'resumo', 'Plasmódios no Brasil, quadro, gota espessa e teste rápido, tratamento de vivax e falciparum, malária grave com artesunato.', $rs$## Epidemiologia
- **Amazônia Legal** concentra > 99% dos casos autóctones no Brasil; casos importados (África) e surtos extra-amazônicos (Mata Atlântica — P. vivax/simium).
- **P. vivax** (~80 a 85% no Brasil), **P. falciparum** (mais grave), P. malariae.
- **Vetor:** mosquito **Anopheles** (fêmea). **Notificação compulsória** (imediata fora da Amazônia).

![Febre em quem esteve em área de malária](img/resumos/malaria.svg)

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
- Brasil. Ministério da Saúde. Guia de Vigilância em Saúde, 6ª ed., 2024.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Malária';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Malária', 'Ciclo Clínico › Infectologia', 'flashcards', 'Revisão rápida de malária.', $rs$# Malária
Vetor da malária :: Anopheles (fêmea)
Espécie mais comum no Brasil :: Plasmodium vivax
Espécie que causa malária grave :: P. falciparum (principalmente)
Causa das recaídas do vivax :: Hipnozoítos hepáticos
Padrão-ouro diagnóstico no Brasil :: Gota espessa
Tratamento do vivax :: Cloroquina 3 dias + primaquina (ou tafenoquina)
Exame antes de primaquina/tafenoquina :: G6PD
Primaquina na gestação :: Contraindicada
Falciparum não complicada :: Derivado de artemisinina (ACT) + primaquina dose única
Malária grave :: Artesunato IV + UTI
Gestante com vivax :: Cloroquina e profilaxia semanal com cloroquina$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Malária';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Malária', 'Ciclo Clínico › Infectologia', 'questoes', 'Questões comentadas de malária.', $rs$# Malária
1. Homem que voltou de Moçambique há 10 dias tem febre alta, confusão mental e icterícia. Qual é o exame prioritário?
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
> Primaquina causa hemólise fetal (G6PD).$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Leptospirose';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Leptospirose', 'Ciclo Clínico › Infectologia', 'resumo', 'Exposição a enchentes e roedores, fases da doença, síndrome de Weil e hemorragia pulmonar, diagnóstico e tratamento.', $rs$## Transmissão
- **Leptospira interrogans**; reservatório principal: **ratos** (urina).
- **Contato da pele/mucosas com água ou lama contaminada** — **enchentes**, esgoto, limpeza de caixas-d'água, atividades ocupacionais (garis, agricultores).
- **Incubação:** 1 a 30 dias (média 5 a 14).
- **Notificação compulsória.**

![Leptospirose](img/resumos/leptospirose.svg)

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
- Haake DA, Levett PN. Leptospirosis in humans. Curr Top Microbiol Immunol, 2015.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Leptospirose';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Leptospirose', 'Ciclo Clínico › Infectologia', 'flashcards', 'Revisão rápida de leptospirose.', $rs$# Leptospirose
Reservatório da leptospirose :: Ratos (urina)
Exposição típica :: Água ou lama de enchente
Sinal clássico da fase precoce :: Mialgia intensa em panturrilhas
Achado ocular :: Sufusão conjuntival
Síndrome de Weil :: Icterícia rubínica + LRA + hemorragias
Potássio na LRA da leptospirose :: Normal ou baixo (hipocalemia)
Complicação de maior letalidade :: Hemorragia pulmonar
Transaminases na leptospirose :: Pouco elevadas (< 5× LSN)
Sorologia: quando positiva :: A partir do 7º dia (ELISA IgM)
Tratamento leve :: Doxiciclina ou amoxicilina
Tratamento grave :: Penicilina cristalina ou ceftriaxona IV
Diferença com dengue no hemograma :: Leptospirose: leucocitose$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Leptospirose';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Leptospirose', 'Ciclo Clínico › Infectologia', 'questoes', 'Questões comentadas de leptospirose.', $rs$# Leptospirose
1. Gari com febre súbita, cefaleia, dor intensa nas panturrilhas e sufusão conjuntival, 10 dias após enchente. Sem sinais de gravidade. Qual é a conduta?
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
> Hemorragia pulmonar exige UTI e ventilação protetora.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Vacinação do adulto e do idoso';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Vacinação do adulto e do idoso', 'Ciclo Clínico › Infectologia', 'resumo', 'Calendário do PNI para adultos, idosos e gestantes, vacinas especiais (CRIE) e contraindicações.', $rs$## Princípios
- **Verificar a caderneta em toda consulta**; dose aplicada é dose válida (não reiniciar esquemas interrompidos).
- **Vacinas vivas atenuadas** (tríplice viral, varicela, febre amarela, BCG, dengue atenuada): **contraindicadas na gestação e em imunossupressão grave**.
- **Intervalo entre vivas injetáveis** não simultâneas: 30 dias (tríplice viral e febre amarela não devem ser feitas no mesmo dia em < 2 anos).

![Calendário do adulto (PNI — conferir vigente)](img/resumos/vacinacao-do-adulto-e-do-idoso.svg)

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
- Sociedade Brasileira de Imunizações (SBIm). Calendários de vacinação 2025-2026.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Vacinação do adulto e do idoso';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Vacinação do adulto e do idoso', 'Ciclo Clínico › Infectologia', 'flashcards', 'Revisão rápida de vacinação do adulto e do idoso.', $rs$# Vacinação do adulto e do idoso
Reforço da dT :: A cada 10 anos
dTpa na gestação :: A partir de 20 semanas, em cada gestação
Tríplice viral até 29 anos :: 2 doses
Tríplice viral de 30 a 59 anos :: 1 dose
Esquema da hepatite B :: 3 doses: 0, 1 e 6 meses
Vacinas vivas :: Tríplice viral, varicela, febre amarela, BCG
Vacina viva na gestação :: Contraindicada
Esquema vacinal interrompido :: Não reiniciar; completar
Centros para imunobiológicos especiais :: CRIE
Vacinas para asplênicos :: Pneumococo, meningococo, Hib, influenza
Vacina contra zóster recomendada :: Recombinante (≥ 50 anos; SUS para grupos específicos — conferir)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Vacinação do adulto e do idoso';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Vacinação do adulto e do idoso', 'Ciclo Clínico › Infectologia', 'questoes', 'Questões comentadas de vacinação do adulto e do idoso.', $rs$# Vacinação do adulto e do idoso
1. Gestante de 22 semanas, com dT completa há 3 anos. Qual vacina deve receber?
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
> Vacina de vírus vivo atenuado.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Lesões elementares da pele';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Lesões elementares da pele', 'Ciclo Clínico › Dermatologia', 'resumo', 'Vocabulário dermatológico: lesões primárias e secundárias, como descrever uma lesão e exemplos clássicos.', $rs$## Como descrever uma lesão
1. **Tipo** (lesão elementar).
2. **Cor, tamanho, forma, limites** (nítidos/imprecisos), superfície.
3. **Número e distribuição** (localizada, disseminada, generalizada; simétrica; áreas expostas, dobras, extensoras).
4. **Arranjo** (linear, anular, agrupada "em cacho", zosteriforme, reticulada).
5. **Sintomas** (prurido, dor) e **evolução**.

![Lesões elementares](img/resumos/lesoes-elementares-da-pele.svg)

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
- Bolognia JL, Schaffer JV, Cerroni L. Dermatology. 5ª ed. Elsevier, 2024.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Lesões elementares da pele';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Lesões elementares da pele', 'Ciclo Clínico › Dermatologia', 'flashcards', 'Revisão rápida de lesões elementares da pele.', $rs$# Lesões elementares da pele
Mácula × mancha :: Sem relevo; < 1 cm × ≥ 1 cm
Eritema à vitropressão :: Desaparece
Púrpura à vitropressão :: Não desaparece
Petéquia :: Púrpura puntiforme
Pápula × placa :: Elevada < 1 cm × > 1 cm plana
Urtica :: Edema dérmico fugaz, pruriginoso
Vesícula × bolha :: < 1 cm × > 1 cm
Bolha flácida intraepidérmica :: Pênfigo
Bolha tensa subepidérmica :: Penfigoide bolhoso
Crosta melicérica :: Impetigo
Liquenificação :: Espessamento por coçadura crônica
Goma :: Nódulo que amolece e ulcera
Sinal de Nikolsky positivo :: Pênfigo vulgar, SSJ/NET, SSSS$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Lesões elementares da pele';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Lesões elementares da pele', 'Ciclo Clínico › Dermatologia', 'questoes', 'Questões comentadas de lesões elementares da pele.', $rs$# Lesões elementares da pele
1. Lesões puntiformes vermelhas nos membros inferiores que não desaparecem à digitopressão. Como se denominam?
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
> Pênfigo: bolha intraepidérmica, flácida, com acometimento mucoso.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Câncer de pele';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Câncer de pele', 'Ciclo Clínico › Dermatologia', 'resumo', 'Carcinoma basocelular, espinocelular e melanoma: fatores de risco, ABCDE, dermatoscopia, tratamento e prevenção.', $rs$## Epidemiologia
- **Câncer de pele não melanoma** é o **mais frequente no Brasil** (cerca de 30% dos tumores malignos).
- **Fatores de risco:** **radiação UV** (cumulativa para CEC; intermitente com queimaduras na infância para CBC e melanoma), **fototipos claros**, múltiplos nevos, nevos atípicos, história familiar, imunossupressão (transplantados — CEC), xeroderma pigmentoso, arsênio, bronzeamento artificial (proibido no Brasil — ANVISA 2009).

![Cânceres de pele](img/resumos/cancer-de-pele.svg)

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
- Sociedade Brasileira de Dermatologia. Consenso de melanoma cutâneo e de câncer de pele não melanoma (conferir versões).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Câncer de pele';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Câncer de pele', 'Ciclo Clínico › Dermatologia', 'flashcards', 'Revisão rápida de câncer de pele.', $rs$# Câncer de pele
Câncer mais frequente no Brasil :: Pele não melanoma
Câncer de pele mais comum :: Carcinoma basocelular
CBC: aspecto :: Pápula perolada com telangiectasias
CEC: precursor :: Ceratose actínica
Úlcera de Marjolin :: CEC em cicatriz/úlcera crônica
Câncer de pele mais letal :: Melanoma
ABCDE :: Assimetria, Bordas, Cores, Diâmetro > 6 mm, Evolução
Melanoma mais comum :: Extensivo superficial
Melanoma mais comum em negros :: Acral lentiginoso
Principal fator prognóstico do melanoma :: Espessura de Breslow
Biópsia de lesão suspeita de melanoma :: Excisional
Linfonodo sentinela no melanoma :: Breslow > 0,8 mm ou ulceração
Cirurgia de Mohs :: CBC/CEC em face, recidivas, subtipos agressivos$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Câncer de pele';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Câncer de pele', 'Ciclo Clínico › Dermatologia', 'questoes', 'Questões comentadas de câncer de pele.', $rs$# Câncer de pele
1. Idoso com pápula perolada de bordas elevadas, telangiectasias e ulceração central na asa do nariz, de crescimento lento. Qual é o diagnóstico mais provável?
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
> Breslow é o principal preditor.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Dermatites: atópica, de contato e seborreica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Dermatites: atópica, de contato e seborreica', 'Ciclo Clínico › Dermatologia', 'resumo', 'Dermatite atópica, de contato irritativa e alérgica e seborreica: quadro, diagnóstico e tratamento.', $rs$## Dermatite atópica (DA)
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

![Dermatites (eczemas)](img/resumos/dermatites-atopica-de-contato-e-seborreica.svg)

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
- Rivitti EA. Dermatologia de Sampaio e Rivitti. 4ª ed., 2018.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Dermatites: atópica, de contato e seborreica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Dermatites: atópica, de contato e seborreica', 'Ciclo Clínico › Dermatologia', 'flashcards', 'Revisão rápida de dermatites: atópica, de contato e seborreica.', $rs$# Dermatites: atópica, de contato e seborreica
Sintoma obrigatório na dermatite atópica :: Prurido
DA no lactente: locais :: Face e superfícies extensoras
DA no adulto: locais :: Flexuras
Base do tratamento da DA :: Hidratação diária (emolientes)
Crise de DA :: Corticoide tópico
DA em face/pálpebras :: Inibidor de calcineurina tópico (tacrolimo, pimecrolimo)
Biológico para DA grave :: Dupilumabe (anti-IL-4Rα)
Eczema herpético :: Urgência: aciclovir
Dermatite de contato mais comum :: Irritativa
Mecanismo da dermatite de contato alérgica :: Hipersensibilidade tipo IV
Alérgeno clássico de bijuterias :: Níquel
Exame para dermatite de contato alérgica :: Teste de contato (patch test)
Fungo da dermatite seborreica :: Malassezia
Seborreica grave em adulto :: Pensar em HIV e Parkinson$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Dermatites: atópica, de contato e seborreica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Dermatites: atópica, de contato e seborreica', 'Ciclo Clínico › Dermatologia', 'questoes', 'Questões comentadas de dermatites: atópica, de contato e seborreica.', $rs$# Dermatites: atópica, de contato e seborreica
1. Criança de 6 anos com prurido intenso, pele seca e placas liquenificadas em fossas antecubitais e poplíteas; asma. Qual é o tratamento de base?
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
> Dermatite seborreica relacionada à Malassezia.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Infecções de pele: piodermites e micoses superficiais';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Infecções de pele: piodermites e micoses superficiais', 'Ciclo Clínico › Dermatologia', 'resumo', 'Impetigo, erisipela, celulite, foliculite, abscesso; tinhas, candidíase, pitiríase versicolor e esporotricose.', $rs$## Piodermites (bacterianas)
- **Impetigo:** crianças; **crostas melicéricas** (cor de mel) em face; bolhoso (S. aureus).
  - Localizado: **mupirocina** ou ácido fusídico tópico; extenso: **cefalexina** oral.
  - Complicação: **glomerulonefrite pós-estreptocócica** (não previne com antibiótico).
- **Erisipela:** derme superficial/linfáticos; **Streptococcus pyogenes**; placa eritematosa, quente, **bordas nítidas e elevadas**, febre; membros inferiores (porta de entrada: **intertrigo/tinha interdigital**, úlcera).
  - **Penicilina/amoxicilina** (cefalexina); penicilina benzatina profilática em recorrências; tratar a porta de entrada.
- **Celulite:** derme profunda e subcutâneo; **bordas mal definidas**; estreptococo e S. aureus → **cefalexina**/oxacilina; cobrir MRSA se purulenta/risco.
- **Abscesso/furúnculo:** **drenagem** é o tratamento principal; antibiótico se extenso, febre, imunossupressão.
- **Fasceíte necrosante:** dor desproporcional, rápida progressão, crepitação, bolhas hemorrágicas, toxemia → **cirurgia (desbridamento) urgente** + antibiótico amplo (incluindo clindamicina).

![Infecções de pele](img/resumos/infeccoes-de-pele-piodermites-e-micoses-superficiais.svg)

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
- Rivitti EA. Dermatologia de Sampaio e Rivitti. 4ª ed., 2018.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Infecções de pele: piodermites e micoses superficiais';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Infecções de pele: piodermites e micoses superficiais', 'Ciclo Clínico › Dermatologia', 'flashcards', 'Revisão rápida de infecções de pele: piodermites e micoses superficiais.', $rs$# Infecções de pele: piodermites e micoses superficiais
Crostas melicéricas :: Impetigo
Impetigo localizado: tratamento :: Mupirocina tópica
Agente da erisipela :: Streptococcus pyogenes
Erisipela × celulite :: Bordas nítidas e elevadas × imprecisas
Porta de entrada clássica da erisipela :: Tinha interdigital (frieira)
Abscesso: tratamento principal :: Drenagem
Fasceíte necrosante: pista :: Dor desproporcional ao exame, progressão rápida
Tinea corporis :: Placa anular com borda ativa e centro claro
Tinea capitis :: Tratamento oral (griseofulvina ou terbinafina)
Pitiríase versicolor: agente :: Malassezia
Sinal de Zileri :: Descamação furfurácea ao estirar a pele (pitiríase versicolor)
Esporotricose: transmissão atual :: Arranhão/mordida de gatos (S. brasiliensis)
Tratamento da esporotricose :: Itraconazol
Candidíase intertriginosa :: Lesões satélites$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Infecções de pele: piodermites e micoses superficiais';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Infecções de pele: piodermites e micoses superficiais', 'Ciclo Clínico › Dermatologia', 'questoes', 'Questões comentadas de infecções de pele: piodermites e micoses superficiais.', $rs$# Infecções de pele: piodermites e micoses superficiais
1. Paciente com placa eritematosa, quente e dolorosa na perna, bordas nítidas e elevadas, febre e frieira entre os dedos. Qual é o tratamento?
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
> Forma linfocutânea da esporotricose.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Psoríase';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Psoríase', 'Ciclo Clínico › Dermatologia', 'resumo', 'Formas clínicas, fenômeno de Koebner, comorbidades, avaliação de gravidade (PASI/BSA) e tratamento escalonado.', $rs$## Conceito
- **Doença inflamatória crônica imunomediada** (eixo IL-23/IL-17), multissistêmica; ~1 a 3% da população.
- **Gatilhos:** estresse, infecções (estreptococo — forma gutata), trauma (**fenômeno de Koebner**), drogas (**lítio, betabloqueadores, antimaláricos**, **suspensão de corticoide sistêmico** — pode desencadear pustulosa), álcool, tabagismo.

![Tratamento da psoríase](img/resumos/psoriase.svg)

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
- Brasil. Ministério da Saúde. PCDT Psoríase (versão vigente).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Psoríase';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Psoríase', 'Ciclo Clínico › Dermatologia', 'flashcards', 'Revisão rápida de psoríase.', $rs$# Psoríase
Lesão típica da psoríase :: Placa eritematosa com escamas prateadas em extensoras
Fenômeno de Koebner :: Lesões no local de trauma
Sinal de Auspitz :: Orvalho sangrante após raspagem
Psoríase gutata: gatilho :: Faringite estreptocócica
Achado ungueal :: Pitting, onicólise, mancha de óleo
Drogas que pioram psoríase :: Lítio, betabloqueadores, antimaláricos
Suspensão de corticoide sistêmico :: Pode desencadear psoríase pustulosa
Tópico clássico combinado :: Corticoide + calcipotriol
Fototerapia de escolha :: UVB de banda estreita
Acitretina :: Teratogênica: evitar gestação por 3 anos após
Eixo imunológico da psoríase :: IL-23/IL-17
Comorbidades a rastrear :: Artrite psoriásica, síndrome metabólica, doença cardiovascular, depressão$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Psoríase';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Psoríase', 'Ciclo Clínico › Dermatologia', 'questoes', 'Questões comentadas de psoríase.', $rs$# Psoríase
1. Paciente com placas eritematosas com escamas prateadas em cotovelos e joelhos, 5% da superfície corporal, sem artrite. Qual é o tratamento inicial?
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
> Acitretina exige contracepção por 3 anos após o uso.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Farmacodermias graves: SSJ, NET e DRESS';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Farmacodermias graves: SSJ, NET e DRESS', 'Ciclo Clínico › Dermatologia', 'resumo', 'Reconhecimento, drogas culpadas, SCORTEN, suspensão imediata e suporte; DRESS e anafilaxia cutânea.', $rs$## Síndrome de Stevens-Johnson (SSJ) e necrólise epidérmica tóxica (NET)
- **Espectro da mesma doença:** necrose de queratinócitos mediada por linfócitos T citotóxicos.
- **Classificação pela área de destacamento:** **SSJ < 10%**, sobreposição 10 a 30%, **NET > 30%**.
- **Início 4 a 28 dias** após a droga; pródromo gripal (febre, odinofagia), depois **máculas purpúricas**, lesões em alvo atípicas, **bolhas e erosões** com **Nikolsky positivo**, **acometimento de mucosas** (oral, ocular, genital).
- **Drogas mais associadas:** **alopurinol**, **anticonvulsivantes aromáticos** (**carbamazepina**, fenitoína, lamotrigina, fenobarbital), **sulfonamidas** (sulfametoxazol-trimetoprima), **nevirapina**, **AINE oxicam**, dipirona (relatos); **HLA-B*15:02** (carbamazepina em asiáticos) e **HLA-B*58:01** (alopurinol).
- **Infecção por Mycoplasma** pode causar quadro semelhante (sobretudo em crianças — MIRM).

![Farmacodermias graves](img/resumos/farmacodermias-graves-ssj-net-e-dress.svg)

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
- Bastuji-Garin S et al. SCORTEN: a severity-of-illness score for toxic epidermal necrolysis. J Invest Dermatol, 2000.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Farmacodermias graves: SSJ, NET e DRESS';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Farmacodermias graves: SSJ, NET e DRESS', 'Ciclo Clínico › Dermatologia', 'flashcards', 'Revisão rápida de farmacodermias graves: ssj, net e dress.', $rs$# Farmacodermias graves: SSJ, NET e DRESS
SSJ × NET :: Destacamento < 10% × > 30%
Latência da SSJ/NET :: 4 a 28 dias após a droga
Drogas clássicas de SSJ/NET :: Alopurinol, carbamazepina, fenitoína, lamotrigina, sulfas, nevirapina
Medida mais importante na SSJ/NET :: Suspender a droga imediatamente
Avaliação obrigatória na SSJ/NET :: Oftalmológica precoce
Escore prognóstico da NET :: SCORTEN
Latência do DRESS :: 2 a 8 semanas
Achados do DRESS :: Febre, exantema, edema facial, eosinofilia, hepatite
Principal causa de morte no DRESS :: Hepatite
Tratamento do DRESS com acometimento orgânico :: Corticoide sistêmico com redução lenta
Farmacodermia mais comum :: Exantema morbiliforme
Eritema pigmentar fixo :: Lesão na mesma localização a cada exposição
HLA e carbamazepina :: HLA-B*15:02 (asiáticos)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Farmacodermias graves: SSJ, NET e DRESS';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Farmacodermias graves: SSJ, NET e DRESS', 'Ciclo Clínico › Dermatologia', 'questoes', 'Questões comentadas de farmacodermias graves: ssj, net e dress.', $rs$# Farmacodermias graves: SSJ, NET e DRESS
1. Paciente iniciou alopurinol há 3 semanas e apresenta febre, lesões purpúricas dolorosas, bolhas com Nikolsky positivo em 35% da superfície e erosões orais. Qual é a conduta mais importante?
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
> O acometimento ocular pode levar à cegueira.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Cefaleias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Cefaleias', 'Ciclo Clínico › Neurologia', 'resumo', 'Sinais de alarme (SNOOP), enxaqueca, cefaleia tensional e em salvas: diagnóstico, crise e profilaxia.', $rs$## Primeiro: primária ou secundária?
- **Sinais de alarme (SNOOP4):**
  - **S**istêmicos (febre, perda de peso, câncer, HIV, imunossupressão);
  - **N**eurológicos (déficit focal, confusão, crise convulsiva, papiledema);
  - **O**nset súbito — **"pior dor da vida", em trovoada** (HSA);
  - **O**lder — início após 50 anos (arterite temporal, tumor);
  - **P**adrão: mudança de padrão, progressiva, **piora com Valsalva/decúbito** (hipertensão intracraniana), posicional (hipotensão liquórica), gestação/puerpério (trombose venosa, pré-eclâmpsia), desencadeada por esforço.
- **Com alarme:** neuroimagem (TC; RM), punção lombar conforme o caso.

![Cefaleias primárias](img/resumos/cefaleias.svg)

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
- Ailani J et al. The American Headache Society Consensus Statement: Update on integrating new migraine treatments into clinical practice. Headache, 2021 (e atualização 2024).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Cefaleias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Cefaleias', 'Ciclo Clínico › Neurologia', 'flashcards', 'Revisão rápida de cefaleias.', $rs$# Cefaleias
Cefaleia em trovoada :: HSA até prova em contrário → TC urgente
Cefaleia nova > 50 anos :: Investigar arterite temporal (VHS/PCR)
Critérios da enxaqueca :: Unilateral, pulsátil, moderada/forte, piora com esforço + náusea ou foto/fonofobia
Duração da aura :: 5 a 60 min
Enxaqueca com aura :: Contraindica anticoncepcional combinado
Contraindicação dos triptanos :: Doença coronariana/cerebrovascular, HAS não controlada
Profiláticos da enxaqueca :: Propranolol, amitriptilina, topiramato, anti-CGRP
Cefaleia primária mais prevalente :: Tensional
Crise da cefaleia em salvas :: O₂ 100% 12 a 15 L/min e sumatriptano SC
Profilaxia da cefaleia em salvas :: Verapamil
Comportamento na salvas × enxaqueca :: Inquieto × prefere repouso no escuro
Cefaleia por uso excessivo de analgésico :: ≥ 10 a 15 dias/mês de uso$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Cefaleias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Cefaleias', 'Ciclo Clínico › Neurologia', 'questoes', 'Questões comentadas de cefaleias.', $rs$# Cefaleias
1. Mulher de 28 anos com cefaleia unilateral pulsátil, fotofobia e náuseas, precedida por escotomas cintilantes. Quer iniciar contraceptivo. Qual é a orientação?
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
> Cefaleia em salvas responde a O₂ e sumatriptano SC.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Coma e rebaixamento do nível de consciência';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Coma e rebaixamento do nível de consciência', 'Ciclo Clínico › Neurologia', 'resumo', 'Avaliação inicial (ABC, glicemia), escalas de Glasgow e FOUR, causas estruturais × metabólicas, herniação e abordagem.', $rs$## Conceitos
- **Coma:** ausência de abertura ocular e de resposta a estímulos — falência do **sistema reticular ativador ascendente** ou de **ambos os hemisférios**.
- **Escala de Coma de Glasgow** (3 a 15): abertura ocular (4), resposta verbal (5), motora (6); **≤ 8 = coma/proteger via aérea**. Versão com **reatividade pupilar** (GCS-P).
- **Escala FOUR:** avalia reflexos de tronco e respiração (útil em intubados).

![Paciente em coma](img/resumos/coma-e-rebaixamento-do-nivel-de-consciencia.svg)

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
- Teasdale G et al. The Glasgow Coma Scale at 40 years. Lancet Neurol, 2014.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Coma e rebaixamento do nível de consciência';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Coma e rebaixamento do nível de consciência', 'Ciclo Clínico › Neurologia', 'flashcards', 'Revisão rápida de coma e rebaixamento do nível de consciência.', $rs$# Coma e rebaixamento do nível de consciência
Primeiro exame no rebaixamento :: Glicemia capilar
Glasgow que indica IOT :: ≤ 8
Componentes de Glasgow :: Ocular 4, verbal 5, motora 6
Tiamina antes da glicose :: Etilistas e desnutridos (prevenir Wernicke)
Pupilas puntiformes :: Opioide ou lesão pontina
Midríase unilateral fixa :: Herniação uncal (III nervo)
Pupilas reativas e simétricas no coma :: Sugere causa metabólica/tóxica
Decorticação :: Flexão de MMSS; lesão acima do mesencéfalo
Descerebração :: Extensão; lesão de tronco (pior)
Tríade de Cushing :: HAS, bradicardia, respiração irregular
Síndrome locked-in :: Lesão pontina ventral; consciente, só movimentos oculares verticais
Coma sem causa aparente com EEG alterado :: Estado de mal não convulsivo$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Coma e rebaixamento do nível de consciência';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Coma e rebaixamento do nível de consciência', 'Ciclo Clínico › Neurologia', 'questoes', 'Questões comentadas de coma e rebaixamento do nível de consciência.', $rs$# Coma e rebaixamento do nível de consciência
1. Paciente encontrado inconsciente na rua, com pupilas puntiformes e frequência respiratória de 6 irpm. Qual é a conduta imediata, além do suporte ventilatório?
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
> Sinal clássico de herniação transtentorial lateral.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Demências';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Demências', 'Ciclo Clínico › Neurologia', 'resumo', 'Comprometimento cognitivo, causas reversíveis, Alzheimer, vascular, corpos de Lewy, frontotemporal; diagnóstico e tratamento.', $rs$## Conceitos
- **Demência (transtorno neurocognitivo maior):** declínio cognitivo em ≥ 1 domínio que **compromete a independência** nas atividades de vida diária.
- **Comprometimento cognitivo leve:** declínio objetivo sem perda funcional.
- **Diferenciar de delirium** (agudo, flutuante, atenção) e de **depressão** ("pseudodemência").

![Principais demências](img/resumos/demencias.svg)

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
- McKeith IG et al. Diagnosis and management of dementia with Lewy bodies: Fourth consensus report. Neurology, 2017.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Demências';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Demências', 'Ciclo Clínico › Neurologia', 'flashcards', 'Revisão rápida de demências.', $rs$# Demências
Demência × comprometimento leve :: Demência compromete a independência
Exames para causas reversíveis :: B12, TSH, VDRL, neuroimagem
Tríade da hidrocefalia de pressão normal :: Demência, marcha magnética, incontinência urinária
Demência mais comum :: Alzheimer
Sintoma inicial do Alzheimer :: Memória episódica recente
Anticolinesterásicos :: Donepezila, rivastigmina, galantamina
Efeito cardíaco dos anticolinesterásicos :: Bradicardia/síncope
Memantina :: Antagonista NMDA; Alzheimer moderado/grave
Demência com alucinações visuais e flutuação :: Corpos de Lewy
Corpos de Lewy: evitar :: Antipsicóticos típicos
Demência frontotemporal :: Comportamento/linguagem, início < 65 anos
Demência em degraus com sinais focais :: Vascular
Demência rápida com mioclonias :: Creutzfeldt-Jakob$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Demências';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Demências', 'Ciclo Clínico › Neurologia', 'questoes', 'Questões comentadas de demências.', $rs$# Demências
1. Idoso com declínio cognitivo progressivo há 6 meses, marcha com dificuldade em levantar os pés e incontinência urinária. TC: ventrículos dilatados desproporcionais à atrofia. Qual é o diagnóstico?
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
> Rastreiam-se deficiência de B12, hipotireoidismo, neurossífilis e lesões estruturais.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Doença de Parkinson';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Doença de Parkinson', 'Ciclo Clínico › Neurologia', 'resumo', 'Critérios clínicos, parkinsonismo secundário, tratamento dopaminérgico, complicações motoras e sintomas não motores.', $rs$## Conceito
- **Degeneração dos neurônios dopaminérgicos da substância negra** com corpos de Lewy (α-sinucleína).
- **Segunda doença neurodegenerativa mais comum**; idade média de início ~60 anos.

![Parkinson: diagnóstico e tratamento](img/resumos/doenca-de-parkinson.svg)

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
- Bloem BR, Okun MS, Klein C. Parkinson's disease. Lancet, 2021.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Doença de Parkinson';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Doença de Parkinson', 'Ciclo Clínico › Neurologia', 'flashcards', 'Revisão rápida de doença de parkinson.', $rs$# Doença de Parkinson
Sinal obrigatório do parkinsonismo :: Bradicinesia
Tremor do Parkinson :: De repouso, 4 a 6 Hz, "contar moedas"
Rigidez do Parkinson :: Roda denteada
Sintomas não motores precoces :: Hiposmia, constipação, distúrbio do sono REM, depressão
Droga mais eficaz :: Levodopa + inibidor da descarboxilase
Efeito dos agonistas dopaminérgicos :: Transtorno do controle de impulsos, sonolência súbita
Droga para discinesias :: Amantadina
Tremor essencial :: Postural/de ação, bilateral, melhora com álcool
Drogas que causam parkinsonismo :: Antipsicóticos, metoclopramida, flunarizina
Quedas precoces + paralisia do olhar vertical :: Paralisia supranuclear progressiva
Antipsicótico na psicose do Parkinson :: Quetiapina ou clozapina
Suspensão abrupta da levodopa :: Síndrome de hiperpirexia-parkinsonismo
Antiemético seguro no Parkinson :: Domperidona$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Doença de Parkinson';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Doença de Parkinson', 'Ciclo Clínico › Neurologia', 'questoes', 'Questões comentadas de doença de parkinson.', $rs$# Doença de Parkinson
1. Homem de 65 anos com tremor de repouso na mão esquerda, lentidão para abotoar roupas e rigidez em roda denteada à esquerda. Qual é o tratamento mais eficaz para os sintomas motores?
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
> Tremor postural/cinético familiar que melhora com álcool.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Síndrome de Guillain-Barré e miastenia gravis';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Síndrome de Guillain-Barré e miastenia gravis', 'Ciclo Clínico › Neurologia', 'resumo', 'Fraqueza neuromuscular aguda: GBS (arreflexia ascendente, líquor, IgIV/plasmaférese) e miastenia (fatigabilidade, crise miastênica).', $rs$## Síndrome de Guillain-Barré (GBS)
- **Polirradiculoneuropatia inflamatória aguda** imunomediada; **2 a 4 semanas após infecção** (**Campylobacter jejuni**, CMV, EBV, **Zika**, influenza, covid) ou vacinação (raro).
- **Quadro:** **fraqueza simétrica ascendente**, **hiporreflexia/arreflexia**, parestesias distais, **dor lombar**; progressão até 4 semanas; **paralisia facial** bilateral; **disautonomia** (arritmias, labilidade pressórica); **insuficiência respiratória** em ~20 a 30%.
- **Variantes:** **Miller Fisher** (oftalmoplegia, ataxia, arreflexia — anti-GQ1b), axonal (AMAN — Campylobacter).
- **Diagnóstico:**
  - **líquor:** **dissociação proteíno-citológica** (proteína alta com células < 50; pode ser normal na 1ª semana);
  - **eletroneuromiografia:** desmielinizante ou axonal.
- **Tratamento:** **imunoglobulina IV (0,4 g/kg/dia por 5 dias)** ou **plasmaférese** (equivalentes; não associar); **corticoide não funciona**.
- **Monitorizar:** **capacidade vital forçada** (regra **20/30/40**: CVF < 20 mL/kg, PImáx > −30, PEmáx < 40 → IOT), disfagia, arritmias; profilaxia de TEV; dor neuropática.
- **Prognóstico:** maioria recupera; ~5% de mortalidade.

![GBS × miastenia](img/resumos/sindrome-de-guillain-barre-e-miastenia-gravis.svg)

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
- Narayanaswami P et al. International Consensus Guidance for Management of Myasthenia Gravis: 2020 Update. Neurology, 2021.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Síndrome de Guillain-Barré e miastenia gravis';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Síndrome de Guillain-Barré e miastenia gravis', 'Ciclo Clínico › Neurologia', 'flashcards', 'Revisão rápida de síndrome de guillain-barré e miastenia gravis.', $rs$# Síndrome de Guillain-Barré e miastenia gravis
GBS: quadro :: Fraqueza ascendente simétrica + arreflexia
Infecção clássica antes da GBS :: Campylobacter jejuni
Líquor na GBS :: Dissociação proteíno-citológica
Tratamento da GBS :: Imunoglobulina IV ou plasmaférese
Corticoide na GBS :: Não funciona
Regra 20/30/40 :: CVF < 20 mL/kg, PImáx > −30, PEmáx < 40 → IOT
Miller Fisher :: Oftalmoplegia, ataxia, arreflexia (anti-GQ1b)
Miastenia: característica :: Fraqueza fatigável, piora ao longo do dia
Anticorpo da miastenia :: Antirreceptor de acetilcolina (ou MuSK)
Tumor associado à miastenia :: Timoma
Sintomático da miastenia :: Piridostigmina
Antibióticos que pioram miastenia :: Aminoglicosídeos, fluoroquinolonas, macrolídeos
Crise miastênica: tratamento :: UTI, IgIV ou plasmaférese$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Síndrome de Guillain-Barré e miastenia gravis';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Síndrome de Guillain-Barré e miastenia gravis', 'Ciclo Clínico › Neurologia', 'questoes', 'Questões comentadas de síndrome de guillain-barré e miastenia gravis.', $rs$# Síndrome de Guillain-Barré e miastenia gravis
1. Homem de 30 anos com fraqueza em pernas que ascendeu para braços em 5 dias, arreflexia global, 3 semanas após diarreia. Qual é o tratamento?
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
> Fluoroquinolonas podem precipitar crise miastênica.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Esclerose múltipla';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Esclerose múltipla', 'Ciclo Clínico › Neurologia', 'resumo', 'Doença desmielinizante do SNC: surtos, critérios de McDonald 2017, RM, tratamento do surto e modificadores de doença.', $rs$## Conceito
- **Doença inflamatória desmielinizante e neurodegenerativa do SNC**, autoimune; **mulheres jovens**; fatores: baixa vitamina D, EBV, tabagismo, obesidade na adolescência, latitude.
- **Formas:** **remitente-recorrente** (85% no início), secundariamente progressiva, primariamente progressiva.

![Esclerose múltipla](img/resumos/esclerose-multipla.svg)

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
- Brasil. Ministério da Saúde. PCDT Esclerose Múltipla (versão vigente).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Esclerose múltipla';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Esclerose múltipla', 'Ciclo Clínico › Neurologia', 'flashcards', 'Revisão rápida de esclerose múltipla.', $rs$# Esclerose múltipla
Perfil típico da EM :: Mulher jovem (20 a 40 anos)
Forma mais comum no início :: Remitente-recorrente
Neurite óptica: dor :: À movimentação ocular
Sinal de Lhermitte :: Choque ao fletir o pescoço
Fenômeno de Uhthoff :: Piora com calor/exercício
Oftalmoplegia internuclear bilateral em jovem :: Esclerose múltipla
Critérios diagnósticos :: McDonald 2017: disseminação no espaço e no tempo
Líquor na EM :: Bandas oligoclonais
Tratamento do surto :: Metilprednisolona 1 g/dia IV por 3 a 5 dias
Risco do natalizumabe :: LEMP (vírus JC)
Anti-CD20 aprovado na forma primariamente progressiva :: Ocrelizumabe
Mielite extensa ≥ 3 segmentos + neurite óptica grave :: Neuromielite óptica (anti-AQP4)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Esclerose múltipla';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Esclerose múltipla', 'Ciclo Clínico › Neurologia', 'questoes', 'Questões comentadas de esclerose múltipla.', $rs$# Esclerose múltipla
1. Mulher de 26 anos com perda visual subaguda no olho esquerdo e dor ao movimentar o olho. RM com lesões periventriculares e infratentoriais, algumas com realce. Qual é o tratamento do episódio agudo?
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
> LEMP é a principal complicação do natalizumabe.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Transtornos de ansiedade';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Transtornos de ansiedade', 'Ciclo Clínico › Psiquiatria', 'resumo', 'Transtorno de ansiedade generalizada, pânico, fobias e TOC: critérios, diferenciais orgânicos e tratamento (ISRS + TCC).', $rs$## Avaliação inicial
- **Excluir causas orgânicas e substâncias:** **hipertireoidismo**, hipoglicemia, arritmias, asma/DPOC, **feocromocitoma**, cafeína, **abstinência** (álcool, benzodiazepínicos), estimulantes, corticoides, broncodilatadores.
- **Avaliar comorbidades:** depressão (muito frequente), uso de álcool, **risco de suicídio**.
- **Escalas:** GAD-7, PHQ-9.

![Transtornos de ansiedade](img/resumos/transtornos-de-ansiedade.svg)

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
- Bandelow B et al. World Federation of Societies of Biological Psychiatry guidelines for anxiety, obsessive-compulsive and posttraumatic stress disorders. Int J Psychiatry Clin Pract, 2023.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Transtornos de ansiedade';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Transtornos de ansiedade', 'Ciclo Clínico › Psiquiatria', 'flashcards', 'Revisão rápida de transtornos de ansiedade.', $rs$# Transtornos de ansiedade
Duração mínima do TAG :: 6 meses
Ataque de pânico: pico :: Em minutos (~10 min)
Causas orgânicas a excluir na ansiedade :: Hipertireoidismo, arritmias, hipoglicemia, feocromocitoma, substâncias
1ª linha farmacológica na ansiedade :: ISRS ou IRSN
Tempo para efeito do ISRS :: 4 a 6 semanas
Duração do tratamento após remissão :: 6 a 12 meses
Papel do benzodiazepínico :: Curto prazo (2 a 4 semanas)
Psicoterapia de escolha :: Terapia cognitivo-comportamental
Fobia específica: tratamento :: Terapia de exposição
TOC: farmacoterapia :: ISRS em doses altas ou clomipramina
Escala de rastreio de ansiedade :: GAD-7
Antidepressivo em < 25 anos :: Monitorar ideação suicida no início$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Transtornos de ansiedade';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Transtornos de ansiedade', 'Ciclo Clínico › Psiquiatria', 'questoes', 'Questões comentadas de transtornos de ansiedade.', $rs$# Transtornos de ansiedade
1. Mulher de 32 anos com preocupação excessiva com trabalho, saúde e família há 1 ano, tensão muscular, insônia e irritabilidade. TSH normal. Qual é o tratamento de primeira linha?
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
> Risco de dependência e tolerância.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Dependência química e síndrome de abstinência alcoólica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Dependência química e síndrome de abstinência alcoólica', 'Ciclo Clínico › Psiquiatria', 'resumo', 'Transtorno por uso de álcool e outras substâncias, AUDIT, abstinência (CIWA-Ar), delirium tremens, Wernicke e tratamento.', $rs$## Transtorno por uso de substâncias
- **DSM-5:** padrão problemático com ≥ 2 de 11 critérios em 12 meses (perda de controle, fissura, prejuízo social, uso arriscado, **tolerância**, **abstinência**). Gravidade: leve (2 a 3), moderado (4 a 5), grave (≥ 6).
- **Rastreio de álcool:** **AUDIT** ou AUDIT-C; **CAGE** (Cut down, Annoyed, Guilty, Eye-opener).
- **Intervenção breve** na APS (modelo FRAMES) e **entrevista motivacional**; estágios de mudança (pré-contemplação → manutenção).
- **Rede de atenção:** **CAPS AD**, grupos de mútua ajuda, redução de danos.

![Abstinência alcoólica](img/resumos/dependencia-quimica-e-sindrome-de-abstinencia-alcoolica.svg)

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
- Brasil. Ministério da Saúde. PCDT do Tabagismo (2020) e Guia de cuidado em álcool e outras drogas (CAPS AD).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Dependência química e síndrome de abstinência alcoólica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Dependência química e síndrome de abstinência alcoólica', 'Ciclo Clínico › Psiquiatria', 'flashcards', 'Revisão rápida de dependência química e síndrome de abstinência alcoólica.', $rs$# Dependência química e síndrome de abstinência alcoólica
Rastreio do uso de álcool :: AUDIT/AUDIT-C; CAGE
Escala de gravidade da abstinência :: CIWA-Ar
Tratamento da abstinência alcoólica :: Benzodiazepínico
BZD na hepatopatia grave/idoso :: Lorazepam ou oxazepam
Janela do delirium tremens :: 48 a 96 h após a última dose
Tríade de Wernicke :: Confusão, oftalmoparesia/nistagmo, ataxia
Tiamina e glicose :: Tiamina antes da glicose
Korsakoff :: Amnésia anterógrada com confabulação
Convulsão por abstinência: tratar com :: Benzodiazepínico (não fenitoína)
Fármacos para manter abstinência de álcool :: Naltrexona, acamprosato, dissulfiram, topiramato
Dissulfiram :: Aversivo; só com consentimento
Fármacos para cessar tabagismo :: TRN, bupropiona, vareniclina
Serviço de referência no SUS :: CAPS AD$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Dependência química e síndrome de abstinência alcoólica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Dependência química e síndrome de abstinência alcoólica', 'Ciclo Clínico › Psiquiatria', 'questoes', 'Questões comentadas de dependência química e síndrome de abstinência alcoólica.', $rs$# Dependência química e síndrome de abstinência alcoólica
1. Etilista internado há 2 dias apresenta tremor, sudorese, taquicardia, ansiedade e CIWA-Ar de 18. Qual é o tratamento?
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
> Metabolizado por conjugação, sem metabólitos ativos.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Delirium';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Delirium', 'Ciclo Clínico › Psiquiatria', 'resumo', 'Síndrome confusional aguda no adulto e no idoso: CAM, causas, prevenção não farmacológica e uso criterioso de antipsicóticos.', $rs$## Conceito
- **Distúrbio agudo da atenção e da consciência**, **flutuante**, causado por condição médica, substância ou abstinência.
- **Muito comum** em idosos internados, UTI e pós-operatório; associado a **maior mortalidade**, institucionalização e declínio cognitivo.
- **Subtipos:** **hiperativo** (agitado), **hipoativo** (o mais comum em idosos e o mais subdiagnosticado — quieto, sonolento), misto.

![Delirium (CAM)](img/resumos/delirium.svg)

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
- Inouye SK, Westendorp RGJ, Saczynski JS. Delirium in elderly people. Lancet, 2014.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Delirium';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Delirium', 'Ciclo Clínico › Psiquiatria', 'flashcards', 'Revisão rápida de delirium.', $rs$# Delirium
Definição de delirium :: Distúrbio agudo e flutuante da atenção e da consciência
Critérios da CAM :: Início agudo/flutuação + desatenção + (desorganização ou alteração de consciência)
Subtipo mais comum em idosos :: Hipoativo
Principal fator predisponente :: Demência/idade avançada
Drogas que precipitam delirium :: Anticolinérgicos, benzodiazepínicos, opioides, anti-histamínicos
Causas esquecidas :: Retenção urinária e fecaloma
Base do tratamento :: Tratar a causa + medidas não farmacológicas
Antipsicótico no delirium :: Dose baixa, curto prazo, só com agitação de risco
Benzodiazepínico no delirium :: Evitar, exceto abstinência
Escala para UTI :: CAM-ICU
Delirium × demência :: Delirium: agudo, flutuante, desatenção
Programa de prevenção :: HELP (reorientação, óculos, mobilização, sono)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Delirium';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Delirium', 'Ciclo Clínico › Psiquiatria', 'questoes', 'Questões comentadas de delirium.', $rs$# Delirium
1. Idoso de 82 anos internado por ITU torna-se desatento, com fala desorganizada e sonolência que flutua ao longo do dia. Qual é o diagnóstico?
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
> Antipsicótico em dose baixa quando há risco; evitar BZD.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Transtorno bipolar';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Transtorno bipolar', 'Ciclo Clínico › Psiquiatria', 'resumo', 'Episódios maníacos, hipomaníacos e depressivos, diagnóstico diferencial, estabilizadores de humor e cuidados com lítio e valproato.', $rs$## Conceitos
- **Tipo I:** pelo menos **1 episódio maníaco** (depressão frequente, mas não obrigatória).
- **Tipo II:** **hipomania + depressão maior** (sem mania).
- **Ciclotimia:** oscilações sub-limiares por ≥ 2 anos.
- **Início:** adulto jovem; forte componente genético; **alto risco de suicídio**.

![Transtorno bipolar](img/resumos/transtorno-bipolar.svg)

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
- Malhi GS et al. The 2020 Royal Australian and New Zealand College of Psychiatrists clinical practice guidelines for mood disorders. Aust N Z J Psychiatry, 2021.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Transtorno bipolar';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Transtorno bipolar', 'Ciclo Clínico › Psiquiatria', 'flashcards', 'Revisão rápida de transtorno bipolar.', $rs$# Transtorno bipolar
Bipolar tipo I :: ≥ 1 episódio maníaco
Bipolar tipo II :: Hipomania + depressão maior
Duração mínima da mania :: 7 dias (ou internação)
Duração mínima da hipomania :: 4 dias
Antidepressivo em monoterapia no bipolar :: Evitar (virada maníaca)
Padrão-ouro na manutenção :: Lítio (reduz suicídio)
Litemia terapêutica :: 0,6 a 1,2 mEq/L
Efeitos do lítio :: Tremor, diabetes insípido nefrogênico, hipotireoidismo, hipercalcemia
Drogas que elevam o lítio :: Tiazídicos, IECA/BRA, AINE
Teratogenicidade do lítio :: Anomalia de Ebstein
Valproato na mulher em idade fértil :: Evitar (teratogênico)
Depressão bipolar: opções :: Quetiapina, lurasidona, lamotrigina
Risco da lamotrigina :: SSJ (titular lentamente)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Transtorno bipolar';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Transtorno bipolar', 'Ciclo Clínico › Psiquiatria', 'questoes', 'Questões comentadas de transtorno bipolar.', $rs$# Transtorno bipolar
1. Jovem de 23 anos há 10 dias dormindo 2 horas por noite, eufórico, com gastos excessivos, fala acelerada e ideias de grandeza. Qual é o tratamento?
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
> Risco de virada maníaca e ciclagem rápida.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Esquizofrenia e psicoses';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Esquizofrenia e psicoses', 'Ciclo Clínico › Psiquiatria', 'resumo', 'Sintomas positivos e negativos, primeiro episódio psicótico, causas secundárias, antipsicóticos e clozapina.', $rs$## Epidemiologia
- ~**1%** da população; início no fim da adolescência/início da vida adulta (homens mais cedo).
- **Fatores:** genética, complicações obstétricas, **uso de cannabis** na adolescência, urbanicidade, migração.
- **Suicídio** (5 a 10%) e **mortalidade cardiovascular** elevados.

![Esquizofrenia](img/resumos/esquizofrenia-e-psicoses.svg)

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
- Howes OD et al. Treatment-Resistant Schizophrenia: TRRIP Working Group Consensus Guidelines. Am J Psychiatry, 2017.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Esquizofrenia e psicoses';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Esquizofrenia e psicoses', 'Ciclo Clínico › Psiquiatria', 'flashcards', 'Revisão rápida de esquizofrenia e psicoses.', $rs$# Esquizofrenia e psicoses
Sintomas positivos :: Delírios, alucinações, desorganização
Sintomas negativos :: Embotamento, alogia, avolição, isolamento
Duração para esquizofrenia :: ≥ 6 meses de sinais contínuos
Psicótico breve × esquizofreniforme :: < 1 mês × 1 a 6 meses
Droga associada a psicose em jovens :: Cannabis
Esquizofrenia resistente :: Clozapina
Risco da clozapina :: Agranulocitose (hemograma periódico)
Distonia aguda: tratamento :: Biperideno
Discinesia tardia :: Movimentos orofaciais involuntários com uso crônico
SNM: quadro :: Febre, rigidez em cano de chumbo, confusão, disautonomia, CPK alta
SNM: tratamento :: Suspender antipsicótico, suporte, dantroleno/bromocriptina
Antipsicóticos com mais efeito metabólico :: Olanzapina e clozapina
Antipsicótico injetável de longa ação :: Para má adesão$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Esquizofrenia e psicoses';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Esquizofrenia e psicoses', 'Ciclo Clínico › Psiquiatria', 'questoes', 'Questões comentadas de esquizofrenia e psicoses.', $rs$# Esquizofrenia e psicoses
1. Jovem de 20 anos com alucinações auditivas, delírios persecutórios e isolamento social há 8 meses. Antes de confirmar esquizofrenia, o que deve ser feito?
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
> Distonia aguda.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Psicofármacos: antidepressivos, ansiolíticos e estabilizadores';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Psicofármacos: antidepressivos, ansiolíticos e estabilizadores', 'Ciclo Clínico › Psiquiatria', 'resumo', 'Classes, escolha e efeitos adversos de antidepressivos, benzodiazepínicos e estabilizadores; síndrome serotoninérgica e interações.', $rs$## Antidepressivos — princípios
- **Eficácia semelhante** entre classes; escolha por **perfil de efeitos**, comorbidades, interações, custo, resposta prévia.
- **Latência de 2 a 4 semanas** (resposta plena em 6 a 8); **adequar dose antes de trocar**.
- **Duração:** 6 a 12 meses após remissão no 1º episódio; prolongada se recorrente.
- **Suspensão gradual** (síndrome de descontinuação — paroxetina e venlafaxina principalmente).
- **< 25 anos:** alerta de ideação suicida no início.

![Antidepressivos: perfis](img/resumos/psicofarmacos-antidepressivos-ansioliticos-e-estabilizadores.svg)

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
- Boyer EW, Shannon M. The Serotonin Syndrome. N Engl J Med, 2005.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Psicofármacos: antidepressivos, ansiolíticos e estabilizadores';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Psicofármacos: antidepressivos, ansiolíticos e estabilizadores', 'Ciclo Clínico › Psiquiatria', 'flashcards', 'Revisão rápida de psicofármacos: antidepressivos, ansiolíticos e estabilizadores.', $rs$# Psicofármacos: antidepressivos, ansiolíticos e estabilizadores
Latência dos antidepressivos :: 2 a 4 semanas (pleno em 6 a 8)
1ª linha na depressão/ansiedade :: ISRS
ISRS em idoso: eletrólito :: Hiponatremia (SIADH)
Antidepressivo sem disfunção sexual :: Bupropiona
Contraindicação da bupropiona :: Epilepsia e transtornos alimentares
Antidepressivo que aumenta sono e apetite :: Mirtazapina
IRSN útil em dor neuropática :: Duloxetina
Overdose de tricíclico :: QRS largo → bicarbonato de sódio
IMAO + tiramina :: Crise hipertensiva
Síndrome serotoninérgica: achado central :: Clônus e hiper-reflexia
Tratamento da síndrome serotoninérgica :: Suspender, benzodiazepínico, ciproeptadina
Insônia crônica: 1ª linha :: TCC para insônia
Antidepressivo preferido na lactação :: Sertralina$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Psicofármacos: antidepressivos, ansiolíticos e estabilizadores';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Psicofármacos: antidepressivos, ansiolíticos e estabilizadores', 'Ciclo Clínico › Psiquiatria', 'questoes', 'Questões comentadas de psicofármacos: antidepressivos, ansiolíticos e estabilizadores.', $rs$# Psicofármacos: antidepressivos, ansiolíticos e estabilizadores
1. Paciente em uso de sertralina recebe tramadol para dor e evolui com agitação, febre de 39 °C, sudorese, clônus e hiper-reflexia. Qual é o diagnóstico?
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
> Bloqueio de canais de sódio na intoxicação por tricíclicos.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Transtornos alimentares';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Transtornos alimentares', 'Ciclo Clínico › Psiquiatria', 'resumo', 'Anorexia nervosa, bulimia e compulsão alimentar: critérios, complicações clínicas, critérios de internação e síndrome de realimentação.', $rs$## Anorexia nervosa
- **Restrição alimentar** com **peso significativamente baixo**, **medo intenso de ganhar peso**, **distorção da imagem corporal**; subtipos **restritivo** e **compulsão/purgação**.
- **Gravidade (adultos, IMC):** leve ≥ 17; moderada 16 a 16,99; grave 15 a 15,99; extrema < 15.
- **Complicações:** **bradicardia**, hipotensão, **QT longo/arritmias**, hipotermia, **amenorreia** (hipogonadismo hipotalâmico), **osteopenia/osteoporose**, lanugo, pele seca, anemia/leucopenia, hipoglicemia, elevação de transaminases, constipação; **mortalidade mais alta** entre transtornos psiquiátricos (inanição e suicídio).

![Transtornos alimentares](img/resumos/transtornos-alimentares.svg)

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
- Treasure J, Duarte TA, Schmidt U. Eating disorders. Lancet, 2020.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Transtornos alimentares';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Transtornos alimentares', 'Ciclo Clínico › Psiquiatria', 'flashcards', 'Revisão rápida de transtornos alimentares.', $rs$# Transtornos alimentares
Anorexia nervosa: critérios :: Restrição com peso baixo, medo de engordar, distorção de imagem
Gravidade extrema da anorexia :: IMC < 15
Transtorno psiquiátrico com maior mortalidade :: Anorexia nervosa
Bulimia: peso :: Geralmente normal
Sinal de Russell :: Calosidade no dorso das mãos (vômitos)
Distúrbio ácido-base da bulimia :: Alcalose metabólica hipoclorêmica com hipocalemia
Transtorno alimentar mais prevalente :: Compulsão alimentar
Fármaco aprovado na bulimia :: Fluoxetina 60 mg/dia
Terapia na anorexia do adolescente :: Terapia familiar (Maudsley)
Eletrólito chave da realimentação :: Fósforo (hipofosfatemia)
Antidepressivo contraindicado :: Bupropiona
Critérios de internação :: IMC < 15, FC < 40 a 50, hipotensão, hipotermia, eletrólitos, risco de suicídio$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Transtornos alimentares';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Transtornos alimentares', 'Ciclo Clínico › Psiquiatria', 'questoes', 'Questões comentadas de transtornos alimentares.', $rs$# Transtornos alimentares
1. Jovem de 19 anos com peso normal, episódios de compulsão seguidos de vômitos autoinduzidos, calosidades no dorso das mãos e K 2,9. Qual é o tratamento de primeira linha?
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
> Instabilidade hemodinâmica indica internação.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Avaliação geriátrica ampla e síndrome de fragilidade';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Avaliação geriátrica ampla e síndrome de fragilidade', 'Ciclo Clínico › Geriatria', 'resumo', 'Domínios da AGA, instrumentos (Katz, Lawton, MEEM, GDS, TUG), síndromes geriátricas e fenótipo de fragilidade.', $rs$## Avaliação geriátrica ampla (AGA)
- **Avaliação multidimensional e interdisciplinar** que identifica problemas e orienta um **plano de cuidados**; reduz institucionalização e melhora funcionalidade.
- **Foco na funcionalidade**, não apenas em doenças.
- **Síndromes geriátricas ("gigantes da geriatria"):** **incapacidade cognitiva**, **instabilidade postural/quedas**, **imobilidade**, **incontinência**, **iatrogenia**, insuficiência familiar.

![AGA: domínios e instrumentos](img/resumos/avaliacao-geriatrica-ampla-e-sindrome-de-fragilidade.svg)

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
- Cruz-Jentoft AJ et al. Sarcopenia: revised European consensus on definition and diagnosis (EWGSOP2). Age Ageing, 2019; Brasil. Ministério da Saúde. Caderneta de Saúde da Pessoa Idosa.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Avaliação geriátrica ampla e síndrome de fragilidade';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Avaliação geriátrica ampla e síndrome de fragilidade', 'Ciclo Clínico › Geriatria', 'flashcards', 'Revisão rápida de avaliação geriátrica ampla e síndrome de fragilidade.', $rs$# Avaliação geriátrica ampla e síndrome de fragilidade
Objetivo da AGA :: Avaliação multidimensional com foco na funcionalidade
Escala de AVD básicas :: Katz
Escala de AVD instrumentais :: Lawton
Quais AVD declinam primeiro :: Instrumentais
Escala de depressão geriátrica :: GDS-15
TUG alterado :: > 12 a 14 s (risco de quedas)
Fenótipo de Fried :: Perda de peso, exaustão, baixa atividade, marcha lenta, preensão fraca
Frágil × pré-frágil :: ≥ 3 × 1 a 2 critérios
Intervenção mais eficaz na fragilidade :: Exercício multicomponente
Circunferência da panturrilha baixa :: < 31 cm
Gigantes da geriatria :: Incapacidade cognitiva, instabilidade, imobilidade, incontinência, iatrogenia
Triagem rápida de vulnerabilidade na APS :: IVCF-20$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Avaliação geriátrica ampla e síndrome de fragilidade';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Avaliação geriátrica ampla e síndrome de fragilidade', 'Ciclo Clínico › Geriatria', 'questoes', 'Questões comentadas de avaliação geriátrica ampla e síndrome de fragilidade.', $rs$# Avaliação geriátrica ampla e síndrome de fragilidade
1. Idosa de 80 anos perdeu 5 kg sem intenção no último ano, refere cansaço, caminha lentamente e tem força de preensão reduzida. Como é classificada pelo fenótipo de Fried?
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
> Tarefas complexas de vida independente.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Quedas no idoso';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Quedas no idoso', 'Ciclo Clínico › Geriatria', 'resumo', 'Epidemiologia, fatores de risco, avaliação após queda, prevenção multifatorial e medicamentos de risco.', $rs$## Importância
- **~30% dos idosos > 65 anos caem por ano**; 50% acima de 80.
- **Consequências:** fraturas (**quadril** — alta mortalidade em 1 ano), TCE, **medo de cair** (síndrome pós-queda), imobilidade, institucionalização.
- **Idoso no chão por horas:** rabdomiólise, desidratação, hipotermia, úlceras de pressão.

![Idoso que caiu](img/resumos/quedas-no-idoso.svg)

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
- Brasil. Ministério da Saúde. Caderneta de Saúde da Pessoa Idosa (avaliação de risco de quedas).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Quedas no idoso';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Quedas no idoso', 'Ciclo Clínico › Geriatria', 'flashcards', 'Revisão rápida de quedas no idoso.', $rs$# Quedas no idoso
Proporção de idosos > 65 anos que caem por ano :: ~30%
Maior preditor de queda :: Queda prévia
Classe de droga mais associada a quedas :: Benzodiazepínicos (e psicotrópicos)
Exame obrigatório após queda :: PA deitado e em pé
Teste de marcha :: Timed Up and Go (TUG)
Intervenção isolada mais eficaz :: Exercício de equilíbrio e força
Vitamina D universal previne quedas? :: Não; repor se deficiente
Síndrome pós-queda :: Medo de cair com restrição de atividade
Complicações de ficar horas no chão :: Rabdomiólise, desidratação, hipotermia, úlceras
Adaptação do domicílio :: Barras, iluminação, retirar tapetes
Fratura mais grave por queda :: Quadril$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Quedas no idoso';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Quedas no idoso', 'Ciclo Clínico › Geriatria', 'questoes', 'Questões comentadas de quedas no idoso.', $rs$# Quedas no idoso
1. Idosa de 79 anos com 2 quedas no último ano, em uso de lorazepam à noite. Qual medida tem impacto importante na prevenção de novas quedas?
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
> História de queda é o principal preditor.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Polifarmácia e critérios de Beers';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Polifarmácia e critérios de Beers', 'Ciclo Clínico › Geriatria', 'resumo', 'Iatrogenia no idoso, mudanças farmacocinéticas, medicamentos potencialmente inapropriados (Beers 2023, STOPP/START) e desprescrição.', $rs$## Conceitos
- **Polifarmácia:** uso de **≥ 5 medicamentos** (polifarmácia excessiva ≥ 10).
- **Riscos:** interações, **reações adversas** (quedas, delirium, sangramentos, hipoglicemia, IRA), não adesão, custo, **cascata de prescrição** (tratar efeito adverso como nova doença — ex.: anlodipino → edema → furosemida).
- **Iatrogenia** é uma das síndromes geriátricas.

![Beers 2023: exemplos a evitar](img/resumos/polifarmacia-e-criterios-de-beers.svg)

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
- Oliveira MG et al. Consenso brasileiro de medicamentos potencialmente inapropriados para idosos. Geriatr Gerontol Aging, 2016.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Polifarmácia e critérios de Beers';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Polifarmácia e critérios de Beers', 'Ciclo Clínico › Geriatria', 'flashcards', 'Revisão rápida de polifarmácia e critérios de beers.', $rs$# Polifarmácia e critérios de Beers
Polifarmácia :: ≥ 5 medicamentos
Cascata de prescrição :: Efeito adverso tratado como nova doença
Regra de prescrição no idoso :: Start low, go slow
Critérios de medicamentos inapropriados :: Beers (AGS 2023), STOPP/START
START :: Omissões de tratamentos indicados
Anticolinérgicos a evitar :: Prometazina, hidroxizina, amitriptilina, oxibutinina
Sulfonilureia em idoso :: Evitar (hipoglicemia)
Benzodiazepínico em idoso :: Evitar (quedas, delirium)
AAS em prevenção primária no idoso :: Evitar
IBP no idoso :: Evitar > 8 semanas sem indicação
Função renal do idoso :: Calcular TFG; creatinina engana
Retirada de BZD :: Gradual$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Polifarmácia e critérios de Beers';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Polifarmácia e critérios de Beers', 'Ciclo Clínico › Geriatria', 'questoes', 'Questões comentadas de polifarmácia e critérios de beers.', $rs$# Polifarmácia e critérios de Beers
1. Idoso de 84 anos em uso de prometazina para dormir apresenta confusão, boca seca e retenção urinária. Qual é a explicação mais provável?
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
> Sulfonilureias de longa ação causam hipoglicemia prolongada.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Rinite alérgica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Rinite alérgica', 'Ciclo Clínico › Alergia e Imunologia Clínica', 'resumo', 'Classificação ARIA, diagnóstico (IgE específica, teste cutâneo), tratamento escalonado e imunoterapia.', $rs$## Conceito
- **Inflamação da mucosa nasal mediada por IgE** após exposição a alérgenos.
- **Muito prevalente** (20 a 30%); forte associação com **asma** ("via aérea única"), conjuntivite, dermatite atópica, rinossinusite.
- **Alérgenos no Brasil:** **ácaros da poeira** (Dermatophagoides, Blomia — os principais), baratas, epitélios de animais, fungos; pólen (Sul).

![Rinite alérgica: tratamento (ARIA)](img/resumos/rinite-alergica.svg)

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
- Wise SK et al. International consensus statement on allergy and rhinology: Allergic rhinitis – 2023. Int Forum Allergy Rhinol, 2023.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Rinite alérgica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Rinite alérgica', 'Ciclo Clínico › Alergia e Imunologia Clínica', 'flashcards', 'Revisão rápida de rinite alérgica.', $rs$# Rinite alérgica
Alérgeno mais comum no Brasil :: Ácaros da poeira
Classificação ARIA :: Intermitente/persistente e leve/moderada-grave
Achado da mucosa :: Pálida e edemaciada
Exame para sensibilização :: Prick test ou IgE específica
Tratamento mais eficaz da rinite :: Corticoide intranasal
Anti-histamínico preferido :: 2ª geração (loratadina, fexofenadina...)
Limite do descongestionante tópico :: 3 a 5 dias (rinite medicamentosa)
Tratamento que modifica a história natural :: Imunoterapia alérgeno-específica
Comorbidade a investigar :: Asma
Obstrução unilateral fétida em criança :: Corpo estranho
Rinite com pólipos e asma piorando com AAS :: Doença respiratória exacerbada por AINE
Corticoide nasal na gestação :: Budesonida$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Rinite alérgica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Rinite alérgica', 'Ciclo Clínico › Alergia e Imunologia Clínica', 'questoes', 'Questões comentadas de rinite alérgica.', $rs$# Rinite alérgica
1. Adulto com espirros, prurido, rinorreia e obstrução nasal diários há meses, atrapalhando o sono. Qual é o tratamento farmacológico mais eficaz?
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
> Induz tolerância ao alérgeno.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Alergia alimentar';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Alergia alimentar', 'Ciclo Clínico › Alergia e Imunologia Clínica', 'resumo', 'Mecanismos IgE e não IgE mediados, APLV, anafilaxia alimentar, diagnóstico (provocação oral) e introdução precoce de alérgenos.', $rs$## Conceitos
- **Alergia alimentar:** reação imunológica reprodutível a um alimento. ≠ **intolerância** (não imunológica — ex.: **intolerância à lactose**).
- **Mais comuns em crianças:** **leite de vaca**, **ovo**, soja, trigo, **amendoim**, castanhas, peixe, **crustáceos**.
- **Leite e ovo:** a maioria desenvolve tolerância na infância; **amendoim, castanhas e crustáceos** tendem a persistir.

![Alergia alimentar: tipos](img/resumos/alergia-alimentar.svg)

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
- Du Toit G et al. Randomized Trial of Peanut Consumption in Infants at Risk for Peanut Allergy (LEAP). N Engl J Med, 2015.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Alergia alimentar';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Alergia alimentar', 'Ciclo Clínico › Alergia e Imunologia Clínica', 'flashcards', 'Revisão rápida de alergia alimentar.', $rs$# Alergia alimentar
Alergia × intolerância :: Imunológica × não imunológica (ex.: lactose)
Alergia alimentar mais comum no lactente :: Proteína do leite de vaca
Alergias que tendem a persistir :: Amendoim, castanhas, crustáceos
Proctocolite alérgica :: Lactente bem, com sangue e muco nas fezes
FPIES :: Vômitos repetidos 1 a 4 h após, letargia, risco de choque
APLV em aleitamento materno :: Manter com exclusão de leite da dieta materna
1ª escolha de fórmula na APLV :: Extensamente hidrolisada
Fórmula para casos graves :: Aminoácidos
Padrão-ouro diagnóstico :: Teste de provocação oral
IgG para alimentos :: Sem valor diagnóstico
Prevenção de alergia ao amendoim :: Introdução precoce (estudo LEAP)
Leite de cabra na APLV :: Não usar$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Alergia alimentar';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Alergia alimentar', 'Ciclo Clínico › Alergia e Imunologia Clínica', 'questoes', 'Questões comentadas de alergia alimentar.', $rs$# Alergia alimentar
1. Lactente de 6 semanas em aleitamento materno exclusivo, ativo e ganhando peso, com estrias de sangue e muco nas fezes. Qual é a conduta?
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
> Estudo LEAP.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Imunodeficiências primárias (erros inatos da imunidade)';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Imunodeficiências primárias (erros inatos da imunidade)', 'Ciclo Clínico › Alergia e Imunologia Clínica', 'resumo', 'Sinais de alerta, classificação por tipo de defeito, exames iniciais e princípios de tratamento.', $rs$## Quando suspeitar (10 sinais de alerta — adaptados)
- **≥ 2 pneumonias** no último ano; **≥ 4 otites novas** no ano (crianças); estomatites de repetição ou monilíase > 2 meses; **abscessos de repetição**; **1 episódio de infecção sistêmica grave** (meningite, sepse); infecções intestinais de repetição/diarreia crônica; **asma grave, doença autoimune ou do colágeno**; **efeito adverso ao BCG** e/ou infecção por micobactéria; fenótipo clínico sugestivo de síndrome associada; **história familiar** de imunodeficiência ou óbito precoce por infecção.
- **Regra:** infecções **graves, recorrentes, persistentes, por germes incomuns** ou que exigem antibiótico IV.

![Erros inatos da imunidade: pistas](img/resumos/imunodeficiencias-primarias-erros-inatos-da-imunidade.svg)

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
- Bonilla FA et al. Practice parameter for the diagnosis and management of primary immunodeficiency. J Allergy Clin Immunol, 2015.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Imunodeficiências primárias (erros inatos da imunidade)';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Imunodeficiências primárias (erros inatos da imunidade)', 'Ciclo Clínico › Alergia e Imunologia Clínica', 'flashcards', 'Revisão rápida de imunodeficiências primárias (erros inatos da imunidade).', $rs$# Imunodeficiências primárias (erros inatos da imunidade)
Grupo mais comum de erros inatos da imunidade :: Deficiências de anticorpos
Imunodeficiência primária mais comum :: Deficiência seletiva de IgA
Risco transfusional na deficiência de IgA :: Anafilaxia
Agamaglobulinemia de Bruton :: Meninos, sem linfócitos B, amígdalas ausentes, após 6 meses
SCID :: Infecções oportunistas, diarreia, déficit de crescimento em lactente; emergência
Triagem neonatal de SCID :: TREC
Vacina contraindicada na suspeita de SCID :: BCG (e demais vivas)
Doença granulomatosa crônica :: Abscessos por germes catalase-positivos; teste DHR
Queda tardia do coto umbilical :: Defeito de adesão leucocitária
Neisseria de repetição :: Deficiência de complemento terminal (C5-C9)
DiGeorge :: 22q11: cardiopatia, hipocalcemia, timo ausente
Tratamento das deficiências de anticorpos :: Reposição de imunoglobulina
Exames iniciais :: Hemograma com linfócitos, imunoglobulinas, resposta vacinal, HIV$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Imunodeficiências primárias (erros inatos da imunidade)';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Imunodeficiências primárias (erros inatos da imunidade)', 'Ciclo Clínico › Alergia e Imunologia Clínica', 'questoes', 'Questões comentadas de imunodeficiências primárias (erros inatos da imunidade).', $rs$# Imunodeficiências primárias (erros inatos da imunidade)
1. Menino de 10 meses com pneumonias e otites de repetição desde os 6 meses, amígdalas ausentes, imunoglobulinas muito baixas e ausência de linfócitos B. Qual é o tratamento?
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
> Neisseria recorrente sugere deficiência do complexo de ataque à membrana.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Avaliação nutricional e deficiências de vitaminas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Avaliação nutricional e deficiências de vitaminas', 'Ciclo Clínico › Nutrologia', 'resumo', 'Triagem (NRS-2002, MAN), antropometria, critérios GLIM de desnutrição, e deficiências vitamínicas clássicas.', $rs$## Triagem e avaliação nutricional
- **Triagem em até 48 h** da internação: **NRS-2002** (hospitalizados), **MUST**, **MAN** (idosos), **STRONGkids** (pediatria).
- **Avaliação:** história de ingestão e perda de peso, **exame físico** (perda de gordura e massa muscular, edema), **Avaliação Subjetiva Global (ASG)**.
- **Antropometria:** **IMC** (adulto: baixo peso < 18,5; idoso < 22 pela referência de Lipschitz), **perda de peso** (significativa: > 5% em 1 mês ou > 10% em 6 meses), circunferência do braço e da panturrilha, pregas cutâneas; bioimpedância, dinamometria.
- **Laboratório:** **albumina e pré-albumina são marcadores de inflamação/gravidade**, não de estado nutricional isolado (caem na fase aguda).

![Deficiências de vitaminas clássicas](img/resumos/avaliacao-nutricional-e-deficiencias-de-vitaminas.svg)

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
- Sociedade Brasileira de Nutrição Parenteral e Enteral (BRASPEN). Diretrizes BRASPEN de Terapia Nutricional, 2023 (conferir).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Avaliação nutricional e deficiências de vitaminas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Avaliação nutricional e deficiências de vitaminas', 'Ciclo Clínico › Nutrologia', 'flashcards', 'Revisão rápida de avaliação nutricional e deficiências de vitaminas.', $rs$# Avaliação nutricional e deficiências de vitaminas
Triagem nutricional hospitalar :: NRS-2002 (em até 48 h)
Triagem nutricional no idoso :: MAN
Perda de peso significativa :: > 5% em 1 mês ou > 10% em 6 meses
Critérios de desnutrição :: GLIM: 1 fenotípico + 1 etiológico
Albumina baixa indica :: Inflamação/gravidade (não só nutrição)
Proteína no doente grave :: 1,2 a 2,0 g/kg/dia
Deficiência de tiamina :: Wernicke e beribéri
Pelagra :: Niacina: dermatite, diarreia, demência
Escorbuto :: Vitamina C: sangramento gengival, petéquias perifoliculares
Cegueira noturna :: Vitamina A
Raquitismo/osteomalácia :: Vitamina D
TP alargado por deficiência vitamínica :: Vitamina K
Isoniazida e vitamina :: Piridoxina (B6)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Avaliação nutricional e deficiências de vitaminas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Avaliação nutricional e deficiências de vitaminas', 'Ciclo Clínico › Nutrologia', 'questoes', 'Questões comentadas de avaliação nutricional e deficiências de vitaminas.', $rs$# Avaliação nutricional e deficiências de vitaminas
1. Etilista crônico com lesões hiperpigmentadas descamativas em áreas expostas ao sol, diarreia e confusão mental. Qual deficiência é mais provável?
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
> É proteína de fase aguda negativa.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Terapia nutricional enteral e parenteral e síndrome de realimentação';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Terapia nutricional enteral e parenteral e síndrome de realimentação', 'Ciclo Clínico › Nutrologia', 'resumo', 'Indicações, vias e complicações da nutrição enteral e parenteral; prevenção e manejo da síndrome de realimentação.', $rs$## Princípios
- **"Se o intestino funciona, use-o":** a **nutrição enteral** é preferível (mais fisiológica, mantém a barreira intestinal, menos infecções e mais barata).
- **Indicação:** risco nutricional com ingestão insuficiente; na **UTI**, iniciar **enteral precoce (24 a 48 h)** após estabilização hemodinâmica.

![Escolha da via de nutrição](img/resumos/terapia-nutricional-enteral-e-parenteral-e-sindrome-de-realimentacao.svg)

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
- National Institute for Health and Care Excellence. Nutrition support for adults (CG32), atualizado 2017.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Terapia nutricional enteral e parenteral e síndrome de realimentação';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Terapia nutricional enteral e parenteral e síndrome de realimentação', 'Ciclo Clínico › Nutrologia', 'flashcards', 'Revisão rápida de terapia nutricional enteral e parenteral e síndrome de realimentação.', $rs$# Terapia nutricional enteral e parenteral e síndrome de realimentação
Via de nutrição preferida :: Enteral (se o TGI funciona)
Nutrição enteral na UTI :: Precoce, em 24 a 48 h após estabilização
Via enteral de longo prazo :: Gastrostomia (> 4 a 6 semanas)
Confirmar posição da sonda :: Radiografia
Prevenção de aspiração :: Cabeceira 30 a 45°
Indicações de parenteral :: TGI não funcionante (obstrução, intestino curto, fístula alta, íleo)
Complicação infecciosa da NP :: Infecção de cateter (Candida, estafilococos)
Eletrólito-chave da realimentação :: Fósforo
Vitamina na prevenção da realimentação :: Tiamina
Aporte inicial no risco de realimentação :: ~10 a 20 kcal/kg/dia
Gastrostomia na demência avançada :: Não melhora sobrevida nem evita aspiração
Período de maior risco de realimentação :: Primeiros 2 a 5 dias$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Terapia nutricional enteral e parenteral e síndrome de realimentação';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Terapia nutricional enteral e parenteral e síndrome de realimentação', 'Ciclo Clínico › Nutrologia', 'questoes', 'Questões comentadas de terapia nutricional enteral e parenteral e síndrome de realimentação.', $rs$# Terapia nutricional enteral e parenteral e síndrome de realimentação
1. Paciente com AVC e disfagia grave, TGI funcionante, com previsão de dieta por via alternativa por 2 semanas. Qual é a via de escolha?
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
> Síndrome de realimentação.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Cuidados paliativos: princípios e comunicação de más notícias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Cuidados paliativos: princípios e comunicação de más notícias', 'Ciclo Clínico › Cuidados Paliativos', 'resumo', 'Definição, indicação precoce, escalas de funcionalidade (PPS, KPS), protocolo SPIKES e diretivas antecipadas.', $rs$## Conceito (OMS)
- **Abordagem que melhora a qualidade de vida** de pacientes e familiares diante de **doença que ameaça a vida**, pela **prevenção e alívio do sofrimento** físico, psicossocial e espiritual.
- **Não é só para fim de vida:** deve começar **precocemente**, junto com tratamentos modificadores da doença (estudo de Temel 2010: paliativo precoce no câncer de pulmão melhorou qualidade de vida e humor).
- **Indicações:** câncer avançado, IC, DPOC, DRC, demência, doenças neurológicas progressivas (ELA), cirrose, fragilidade.
- **Pergunta-surpresa:** "Você se surpreenderia se este paciente morresse nos próximos 12 meses?" — se não, considerar paliativos.

![Protocolo SPIKES](img/resumos/cuidados-paliativos-principios-e-comunicacao-de-mas-noticias.svg)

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
- Conselho Federal de Medicina. Resolução 1.805/2006 (ortotanásia) e Resolução 1.995/2012 (diretivas antecipadas de vontade); Academia Nacional de Cuidados Paliativos. Manual de Cuidados Paliativos, 2ª ed., 2012.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Cuidados paliativos: princípios e comunicação de más notícias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Cuidados paliativos: princípios e comunicação de más notícias', 'Ciclo Clínico › Cuidados Paliativos', 'flashcards', 'Revisão rápida de cuidados paliativos: princípios e comunicação de más notícias.', $rs$# Cuidados paliativos: princípios e comunicação de más notícias
Quando iniciar cuidados paliativos :: Precocemente, junto ao tratamento da doença
Pergunta-surpresa :: Você se surpreenderia se morresse em 12 meses?
Estudo do paliativo precoce :: Temel 2010 (câncer de pulmão)
Ortotanásia no Brasil :: Permitida (Res. CFM 1.805/2006)
Eutanásia no Brasil :: Proibida
Diretivas antecipadas de vontade :: Res. CFM 1.995/2012
SPIKES :: Setting, Perception, Invitation, Knowledge, Emotions, Strategy
Primeiro passo após preparar o ambiente :: Perguntar o que o paciente já sabe
Escala de funcionalidade paliativa :: PPS (Palliative Performance Scale)
Escala de sintomas :: ESAS (Edmonton)
Frase a evitar :: "Não há mais nada a fazer"
Conspiração do silêncio :: Família pede para ocultar; direito à informação é do paciente$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Cuidados paliativos: princípios e comunicação de más notícias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Cuidados paliativos: princípios e comunicação de más notícias', 'Ciclo Clínico › Cuidados Paliativos', 'questoes', 'Questões comentadas de cuidados paliativos: princípios e comunicação de más notícias.', $rs$# Cuidados paliativos: princípios e comunicação de más notícias
1. Ao comunicar um diagnóstico grave segundo o protocolo SPIKES, após preparar o ambiente, qual é o próximo passo?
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
> Res. CFM 1.805/2006.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Controle da dor em cuidados paliativos';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Controle da dor em cuidados paliativos', 'Ciclo Clínico › Cuidados Paliativos', 'resumo', 'Avaliação da dor, escada analgésica da OMS, opioides (equivalência, rotação, efeitos adversos) e adjuvantes.', $rs$## Avaliação
- **Dor total** (física, emocional, social, espiritual).
- **Intensidade:** escala numérica (0 a 10), visual analógica, de faces; **PAINAD** em demência.
- **Tipo:**
  - **nociceptiva somática** (localizada, óssea);
  - **visceral** (mal localizada, cólica);
  - **neuropática** (queimação, choque, alodinia — exige **adjuvantes**).
- **Dor irruptiva (breakthrough):** exacerbações transitórias sobre dor controlada.

![Escada analgésica da OMS](img/resumos/controle-da-dor-em-cuidados-paliativos.svg)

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
- Academia Nacional de Cuidados Paliativos. Manual de Cuidados Paliativos, 2ª ed., 2012.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Controle da dor em cuidados paliativos';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Controle da dor em cuidados paliativos', 'Ciclo Clínico › Cuidados Paliativos', 'flashcards', 'Revisão rápida de controle da dor em cuidados paliativos.', $rs$# Controle da dor em cuidados paliativos
Degrau 1 da escada :: Não opioide (dipirona, paracetamol, AINE)
Degrau 2 :: Opioide fraco (codeína, tramadol) ou morfina em dose baixa
Degrau 3 :: Opioide forte (morfina, oxicodona, metadona, fentanil)
Princípio do horário :: Pelo relógio (dose fixa) + resgate
Dose de resgate :: ~10 a 15% da dose diária
Efeito adverso sem tolerância :: Constipação (laxante sempre)
Morfina oral : parenteral :: 3 : 1
Opioides seguros na DRC :: Metadona e fentanil
Rotação de opioide :: Reduzir 25 a 50% da dose equianalgésica
Fentanil transdérmico :: Só em dor estável e paciente não virgem de opioide
Adjuvantes na dor neuropática :: Gabapentinoides, tricíclicos, duloxetina
Dor óssea metastática localizada :: Radioterapia (dose única eficaz)
Neurotoxicidade por opioide :: Mioclonias, delirium, hiperalgesia$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Controle da dor em cuidados paliativos';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Controle da dor em cuidados paliativos', 'Ciclo Clínico › Cuidados Paliativos', 'questoes', 'Questões comentadas de controle da dor em cuidados paliativos.', $rs$# Controle da dor em cuidados paliativos
1. Paciente com câncer avançado inicia morfina oral em horário fixo. Qual medida deve ser prescrita junto?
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
> Dor neuropática exige adjuvantes.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Controle de sintomas e últimos dias de vida';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Controle de sintomas e últimos dias de vida', 'Ciclo Clínico › Cuidados Paliativos', 'resumo', 'Dispneia, náuseas, constipação, delirium e hipersecreção; reconhecimento da fase final, prescrição antecipada e sedação paliativa.', $rs$## Dispneia
- **Tratar causas reversíveis:** derrame pleural (toracocentese/cateter), anemia, broncoespasmo, infecção, congestão.
- **Opioides em dose baixa** (morfina oral 2,5 a 5 mg ou SC) são os **mais eficazes** para a sensação de dispneia.
- **Medidas não farmacológicas:** **ventilador direcionado ao rosto**, posicionamento, ambiente calmo.
- **Oxigênio:** benefício principalmente se **hipoxemia**.
- **Ansiedade associada:** benzodiazepínico (midazolam, lorazepam) como adjuvante.

![Sintomas comuns e manejo](img/resumos/controle-de-sintomas-e-ultimos-dias-de-vida.svg)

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
- Academia Nacional de Cuidados Paliativos. Manual de Cuidados Paliativos, 2ª ed., 2012.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Controle de sintomas e últimos dias de vida';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Controle de sintomas e últimos dias de vida', 'Ciclo Clínico › Cuidados Paliativos', 'flashcards', 'Revisão rápida de controle de sintomas e últimos dias de vida.', $rs$# Controle de sintomas e últimos dias de vida
Droga mais eficaz para dispneia refratária em paliativos :: Opioide em dose baixa (morfina)
Medida não farmacológica na dispneia :: Ventilador direcionado ao rosto
Oxigênio na dispneia paliativa :: Benefício principalmente se hipoxemia
Náusea por estase gástrica :: Metoclopramida
Náusea por causa química (opioide, uremia) :: Haloperidol
Obstrução intestinal maligna :: Octreotida, escopolamina, dexametasona
Sinais de fase final :: Acamado, sonolento, ingestão mínima, Cheyne-Stokes, livedo
Secreção terminal ("sororoca") :: Reposicionar + escopolamina
Via prática no fim de vida :: Subcutânea (hipodermóclise)
Droga de escolha na sedação paliativa :: Midazolam
Sedação paliativa × eutanásia :: Intenção de aliviar sintoma refratário, proporcional
Hidratação artificial na fase final :: Geralmente sem benefício; pode piorar secreções$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Controle de sintomas e últimos dias de vida';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Controle de sintomas e últimos dias de vida', 'Ciclo Clínico › Cuidados Paliativos', 'questoes', 'Questões comentadas de controle de sintomas e últimos dias de vida.', $rs$# Controle de sintomas e últimos dias de vida
1. Paciente com câncer de pulmão avançado e dispneia em repouso, SatO₂ 95%, sem derrame ou broncoespasmo. Qual é a medida farmacológica mais eficaz?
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
> Intenção e proporcionalidade a diferenciam da eutanásia.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Padrões de herança e aconselhamento genético';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Padrões de herança e aconselhamento genético', 'Ciclo Clínico › Genética Médica', 'resumo', 'Herança autossômica dominante e recessiva, ligada ao X, mitocondrial, multifatorial; heredograma, conceitos e aconselhamento.', $rs$## Conceitos
- **Penetrância:** proporção de portadores do genótipo que manifestam o fenótipo (incompleta → "pula" geração em dominantes).
- **Expressividade variável:** gravidade diferente entre afetados (ex.: NF1).
- **Antecipação:** doença mais precoce/grave nas gerações seguintes — **expansão de trinucleotídeos** (Huntington — via paterna; distrofia miotônica, X frágil — via materna).
- **Mosaicismo**, **imprinting genômico** (Prader-Willi — deleção paterna 15q11-13; Angelman — materna), **dissomia uniparental**.
- **Heterogeneidade genética:** mesmo fenótipo por genes diferentes.

![Padrões de herança mendeliana](img/resumos/padroes-de-heranca-e-aconselhamento-genetico.svg)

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
- Miller DT et al. Consensus statement: chromosomal microarray is a first-tier clinical diagnostic test for individuals with developmental disabilities or congenital anomalies. Am J Hum Genet, 2010.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Padrões de herança e aconselhamento genético';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Padrões de herança e aconselhamento genético', 'Ciclo Clínico › Genética Médica', 'flashcards', 'Revisão rápida de padrões de herança e aconselhamento genético.', $rs$# Padrões de herança e aconselhamento genético
Risco de filho afetado na autossômica dominante :: 50%
Risco na autossômica recessiva com pais portadores :: 25%
Irmão não afetado de afetado (AR): chance de portador :: 2/3
Pai afetado por doença ligada ao X recessiva :: Filhas portadoras; filhos não afetados
Herança mitocondrial :: Só pela mãe
Antecipação :: Expansão de trinucleotídeos (Huntington, distrofia miotônica, X frágil)
Prader-Willi × Angelman :: Deleção 15q11-13 paterna × materna (imprinting)
Consanguinidade aumenta risco de :: Doenças autossômicas recessivas
Exemplos de AD :: Huntington, Marfan, NF1, hipercolesterolemia familiar
Exemplos ligados ao X :: Hemofilias, Duchenne, G6PD
Aconselhamento genético :: Não diretivo, respeitando autonomia
1ª linha em deficiência intelectual/malformações :: Microarray cromossômico
Herança multifatorial :: Fendas, defeitos do tubo neural, estenose pilórica$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Padrões de herança e aconselhamento genético';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Padrões de herança e aconselhamento genético', 'Ciclo Clínico › Genética Médica', 'questoes', 'Questões comentadas de padrões de herança e aconselhamento genético.', $rs$# Padrões de herança e aconselhamento genético
1. Casal saudável tem um filho com fibrose cística. Qual é o risco de um próximo filho ser afetado?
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
> DNA mitocondrial é herdado do óvulo.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Síndrome de Down';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Síndrome de Down', 'Ciclo Clínico › Genética Médica', 'resumo', 'Trissomia 21: mecanismos, fenótipo, rastreio pré-natal, comorbidades e cuidados de saúde ao longo da vida.', $rs$## Genética
- **Trissomia do cromossomo 21** — a cromossomopatia viável mais comum (~1:700 nascidos vivos).
- **Mecanismos:**
  - **trissomia livre (~95%)** — **não disjunção meiótica materna**; risco aumenta com **idade materna**;
  - **translocação robertsoniana (~3 a 4%)** — investigar cariótipo dos pais (risco de recorrência maior se um genitor é portador);
  - **mosaicismo (~1 a 2%)** — fenótipo mais leve.
- **Cariótipo** confirma e define o mecanismo (importante para o aconselhamento).

![Síndrome de Down: comorbidades a rastrear](img/resumos/sindrome-de-down.svg)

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
- Antonarakis SE et al. Down syndrome. Nat Rev Dis Primers, 2020.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Síndrome de Down';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Síndrome de Down', 'Ciclo Clínico › Genética Médica', 'flashcards', 'Revisão rápida de síndrome de down.', $rs$# Síndrome de Down
Causa mais comum da síndrome de Down :: Trissomia livre por não disjunção meiótica materna
Fator de risco principal :: Idade materna avançada
Quando pedir cariótipo dos pais :: Translocação robertsoniana
Cardiopatia mais característica :: Defeito do septo atrioventricular
Exame cardíaco obrigatório ao nascer :: Ecocardiograma
Dupla bolha :: Atresia duodenal
Endocrinopatia a rastrear :: Hipotireoidismo (TSH periódico)
Leucemia típica < 4 anos :: LMA megacarioblástica
Demência associada :: Alzheimer precoce (gene APP no cromossomo 21)
Rastreio combinado do 1º trimestre :: TN + β-hCG livre ↑ + PAPP-A ↓
Exames diagnósticos pré-natais :: Biópsia de vilo corial ou amniocentese
Sinal nos pés :: Afastamento entre 1º e 2º pododáctilos$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Síndrome de Down';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Síndrome de Down', 'Ciclo Clínico › Genética Médica', 'questoes', 'Questões comentadas de síndrome de down.', $rs$# Síndrome de Down
1. RN com síndrome de Down. Qual exame deve ser realizado em todos, mesmo sem sopro?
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
> Se um genitor for portador balanceado, o risco de recorrência é maior.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Triagem neonatal (teste do pezinho e demais testes)';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Triagem neonatal (teste do pezinho e demais testes)', 'Ciclo Clínico › Genética Médica', 'resumo', 'Teste do pezinho (PNTN e ampliação pela Lei 14.154/2021), coleta, doenças triadas e condutas; testes do coraçãozinho, olhinho, orelhinha e linguinha.', $rs$## Teste do pezinho (PNTN)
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

![Triagem neonatal no Brasil](img/resumos/triagem-neonatal-teste-do-pezinho-e-demais-testes.svg)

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
- Brasil. Ministério da Saúde. Diretrizes de Atenção da Triagem Auditiva Neonatal, 2012; Lei nº 13.002/2014 (teste da linguinha).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Triagem neonatal (teste do pezinho e demais testes)';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Triagem neonatal (teste do pezinho e demais testes)', 'Ciclo Clínico › Genética Médica', 'flashcards', 'Revisão rápida de triagem neonatal (teste do pezinho e demais testes).', $rs$# Triagem neonatal (teste do pezinho e demais testes)
Período ideal do teste do pezinho :: Do 3º ao 5º dia de vida
Doenças do painel básico :: Fenilcetonúria, hipotireoidismo, hemoglobinopatias, fibrose cística, HAC, biotinidase
Lei que amplia o pezinho :: Lei 14.154/2021
Tratamento do hipotireoidismo congênito :: Levotiroxina o quanto antes (primeiras 2 semanas)
Marcador da HAC :: 17-OH-progesterona
Confirmação da fibrose cística :: Teste do suor (cloro ≥ 60)
Teste do coraçãozinho: quando :: 24 a 48 h de vida
Coraçãozinho normal :: ≥ 95% em MSD e pé com diferença ≤ 3%
Triagem auditiva em RN de risco :: PEATE
Meta da triagem auditiva :: 1-3-6 meses
Reflexo vermelho alterado :: Oftalmologista com urgência (retinoblastoma, catarata)
Teste da linguinha :: Protocolo de Bristol (Lei 13.002/2014)
Triagem de imunodeficiência grave :: TREC$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Triagem neonatal (teste do pezinho e demais testes)';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Triagem neonatal (teste do pezinho e demais testes)', 'Ciclo Clínico › Genética Médica', 'questoes', 'Questões comentadas de triagem neonatal (teste do pezinho e demais testes).', $rs$# Triagem neonatal (teste do pezinho e demais testes)
1. Qual é o período ideal para a coleta do teste do pezinho?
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
> Leucocoria: retinoblastoma e catarata devem ser descartados.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Diabetes mellitus tipo 2';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Diabetes mellitus tipo 2', 'Ciclo Clínico › Endocrinologia e Metabologia', 'resumo', 'Diagnóstico, metas e escolha do tratamento conforme as comorbidades.', $rs$## Diagnóstico
| Exame | Pré-diabetes | Diabetes |
|---|---|---|
| Glicemia de jejum | 100 a 125 mg/dL | ≥ 126 mg/dL |
| HbA1c | 5,7 a 6,4% | ≥ 6,5% |
| TOTG (2 h após 75 g) | 140 a 199 mg/dL | ≥ 200 mg/dL |
| Glicemia ao acaso + sintomas | — | ≥ 200 mg/dL |

- **Sem sintomas:** confirme com um **segundo exame alterado**, que pode ser o mesmo repetido ou outro.
- **Glicemia de 1 hora no TOTG:** a SBD passou a aceitar esse critério. Confira os pontos de corte na diretriz vigente.
- **Rastreamento:** adultos com sobrepeso e fator de risco, e todos a partir dos **35 anos** (ADA).

![DM2: escolha do tratamento](img/resumos/diabetes-mellitus-tipo-2.svg)

## Tratamento
- **Estilo de vida:** dieta, atividade física, perda de peso e cessação do tabagismo.
- **Metformina:** primeira linha na maioria.
  - Efeitos adversos: gastrointestinais e deficiência de **vitamina B12**.
  - **Suspender se TFG < 30**; reduzir a dose entre 30 e 45.
- **Proteção cardiorrenal (ADA e SBD):** use **iSGLT2** (dapagliflozina, empagliflozina) ou **aGLP-1** (semaglutida, liraglutida, dulaglutida) **independentemente da HbA1c** quando houver:
  - doença cardiovascular aterosclerótica;
  - insuficiência cardíaca (iSGLT2);
  - doença renal crônica (iSGLT2; aGLP-1 como alternativa ou associação).
- **Obesidade:** aGLP-1 ou agonista duplo GIP/GLP-1 (tirzepatida) têm grande efeito no peso.
- **Insulina:** considerar quando:
  - **HbA1c ≥ 10%** ou glicemia ≥ 300 mg/dL com sintomas;
  - **catabolismo** (perda de peso, cetose);
  - falha das outras classes.
  Geralmente começa com **insulina basal** à noite (ex.: 10 UI ou 0,1 a 0,2 UI/kg) e ajuste pela glicemia de jejum.

### Classes e o que cai
| Classe | Ponto-chave |
|---|---|
| Sulfonilureias | Baratas; risco de **hipoglicemia** e ganho de peso |
| iSGLT2 | Infecção genital, risco de **cetoacidose euglicêmica**; protegem coração e rim |
| aGLP-1 | Náusea; perda de peso; evitar se houver história pessoal ou familiar de carcinoma medular de tireoide ou NEM 2 |
| Pioglitazona | Retenção hídrica; **contraindicada na IC** |
| iDPP-4 | Neutros no peso; saxagliptina associada a internação por IC |

## Metas e acompanhamento
- **HbA1c < 7%** para a maioria, individualizando (metas menos rígidas em idosos frágeis ou com hipoglicemias).
- **PA < 130/80** e LDL conforme o risco (estatina para a maioria dos diabéticos de 40 a 75 anos).
- **Rastreio anual das complicações:**
  - fundo de olho;
  - TFG e relação albumina/creatinina;
  - exame dos pés com monofilamento.

## ⚠️ Pegadinhas
- **Metformina e contraste iodado:** suspenda em TFG reduzida ou em risco de lesão renal aguda, conforme o protocolo.
- **Cetoacidose em usuário de iSGLT2** pode ocorrer com **glicemia quase normal**.
- **HbA1c não é confiável** em anemias, hemoglobinopatias, gestação e DRC avançada.

## 🎯 Como cai na prova
Diabético de 60 anos com infarto prévio, HbA1c de 7,2% e em uso de metformina. Resposta: **associar iSGLT2 ou aGLP-1 com benefício cardiovascular**, mesmo com HbA1c perto da meta.

## 📚 Referências
- American Diabetes Association. Standards of Care in Diabetes — 2026 e 2027. Diabetes Care (suplemento anual).
- Diretriz da Sociedade Brasileira de Diabetes (edição vigente, diretriz.diabetes.org.br).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Diabetes mellitus tipo 2';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Diabetes mellitus tipo 2', 'Ciclo Clínico › Endocrinologia e Metabologia', 'flashcards', 'Revisão rápida de diabetes mellitus tipo 2.', $rs$# Diabetes mellitus tipo 2
Glicemia de jejum diagnóstica de DM :: ≥ 126 mg/dL
HbA1c diagnóstica de DM :: ≥ 6,5%
TOTG de 2 h diagnóstico de DM :: ≥ 200 mg/dL
Faixa de pré-diabetes na HbA1c :: 5,7 a 6,4%
Primeira linha no DM2 (maioria) :: Metformina + estilo de vida
Metformina: quando suspender :: TFG < 30 mL/min
DM2 com infarto prévio: o que associar :: iSGLT2 ou aGLP-1 com benefício cardiovascular
DM2 com IC: classe preferida :: iSGLT2
Efeito adverso grave e raro do iSGLT2 :: Cetoacidose euglicêmica
Antidiabético contraindicado na IC :: Pioglitazona
Meta geral de HbA1c :: < 7%
Quando considerar insulina no DM2 :: HbA1c ≥ 10%, glicemia ≥ 300 com sintomas ou catabolismo$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Diabetes mellitus tipo 2';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Diabetes mellitus tipo 2', 'Ciclo Clínico › Endocrinologia e Metabologia', 'questoes', 'Questões comentadas de diabetes mellitus tipo 2.', $rs$# Diabetes mellitus tipo 2
1. Mulher de 52 anos, assintomática, tem glicemia de jejum de 132 mg/dL. Qual é a conduta diagnóstica?
a) Diagnosticar DM e iniciar insulina
*b) Confirmar com um segundo exame (repetir a glicemia ou dosar HbA1c)
c) Diagnosticar pré-diabetes
d) Nenhuma, o valor é normal
e) Pedir apenas peptídeo C
> Em assintomáticos, o diagnóstico exige dois resultados alterados, no mesmo exame repetido ou em exames diferentes.

2. Homem de 63 anos com DM2, IC com FEVE de 35% e HbA1c de 7,6%, em uso de metformina. Qual medicamento traz benefício adicional na IC?
a) Glibenclamida
b) Pioglitazona
*c) Dapagliflozina
d) Saxagliptina
e) Insulina NPH
> O iSGLT2 reduz hospitalização por IC e mortalidade cardiovascular.
> A pioglitazona é contraindicada na IC, e a saxagliptina foi associada a internação por IC.

3. Paciente com DM2, glicemias acima de 350 mg/dL, poliúria, perda de 6 kg e HbA1c de 12%. Qual é a melhor conduta?
a) Apenas metformina
b) Apenas dieta por 3 meses
*c) Iniciar insulina, além das outras medidas
d) Sulfonilureia isolada
e) Acarbose
> HbA1c muito elevada com sintomas e catabolismo indica insulinoterapia.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Cetoacidose diabética e estado hiperosmolar';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Cetoacidose diabética e estado hiperosmolar', 'Ciclo Clínico › Endocrinologia e Metabologia', 'resumo', 'Critérios, hidratação, potássio e insulina: a ordem que salva.', $rs$## Critérios (adulto)
| | Cetoacidose (CAD) | Estado hiperosmolar (EHH) |
|---|---|---|
| Glicemia | ≥ 200 mg/dL ou diabetes conhecido* | > 600 mg/dL |
| pH | < 7,3 | > 7,3 |
| HCO₃⁻ | < 18 mEq/L | > 18 mEq/L |
| Cetonas | Positivas (β-hidroxibutirato ≥ 3 mmol/L) | Ausentes ou discretas |
| Osmolalidade | Variável | > 300 a 320 mOsm/kg |
| Perfil típico | Jovem com DM1, instalação rápida | Idoso com DM2, instalação lenta, mais desidratado |

*O consenso de 2024 incluiu a **cetoacidose euglicêmica**, como a associada ao iSGLT2.

## Gatilhos
- **Infecção:** o mais comum.
- Omissão de insulina.
- Abertura do quadro de DM1.
- Infarto, AVC, pancreatite.
- Drogas: corticoide e iSGLT2.

![Cetoacidose: ordem do tratamento](img/resumos/cetoacidose-diabetica-e-estado-hiperosmolar.svg)

## Tratamento em detalhe
1. **Volume:** cristaloide isotônico na 1ª hora e depois conforme a volemia e o sódio corrigido.
2. **Potássio:** a insulina leva o K para dentro da célula e pode causar **hipocalemia fatal**.
   - Com K < 3,3, **reponha antes** de iniciar a insulina.
3. **Insulina regular IV:** infusão contínua.
   - Quando a glicemia cair abaixo de cerca de 250 mg/dL (CAD), **acrescente glicose** e reduza a infusão.
   - **Não suspenda a insulina** enquanto a cetose não resolver.
4. **Bicarbonato:** **não é rotina**. Fica reservado para acidose extrema (pH < 7,0 no consenso de 2024).
5. **Resolução da CAD:** pH ≥ 7,3, HCO₃⁻ ≥ 18 e cetonemia < 0,6 mmol/L.
   - Transição para insulina subcutânea: dê a basal **1 a 2 h antes** de desligar a bomba.
6. **Ânion gap:** costuma estar **elevado**. Acompanhe a queda junto com a cetonemia.

## ⚠️ Pegadinhas
- **Sódio corrigido:** some cerca de **1,6 mEq/L para cada 100 mg/dL** de glicose acima de 100. Algumas referências usam 2,4.
- **Dor abdominal** é comum na CAD e pode ser só da acidose. Investigue se não melhorar.
- **Criança com CAD:** risco de **edema cerebral**. Hidratação mais cautelosa, sem bolus de insulina. Sinais: cefaleia, bradicardia, rebaixamento.
- **No EHH**, a prioridade é a **hidratação**. A queda da glicemia deve ser gradual.

## 🎯 Como cai na prova
CAD com K = 3,0 mEq/L. A pergunta é o que fazer antes da insulina. Resposta: **repor potássio**.

## 📚 Referências
- Umpierrez GE et al. Hyperglycemic crises in adults with diabetes: a consensus report (ADA, EASD, JBDS, AACE, DTS). Diabetes Care, 2024. Conferir doses no texto oficial.
- Diretriz da Sociedade Brasileira de Diabetes, capítulo de complicações agudas (edição vigente).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Cetoacidose diabética e estado hiperosmolar';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Cetoacidose diabética e estado hiperosmolar', 'Ciclo Clínico › Endocrinologia e Metabologia', 'flashcards', 'Revisão rápida de cetoacidose diabética e estado hiperosmolar.', $rs$# Cetoacidose diabética e estado hiperosmolar
Critérios de CAD (pH e HCO₃⁻) :: pH < 7,3 e HCO₃⁻ < 18 mEq/L
Glicemia típica do estado hiperosmolar :: > 600 mg/dL
Primeiro passo no tratamento da CAD :: Hidratação com cristaloide isotônico
K < 3,3 na CAD :: Repor potássio e adiar a insulina
K > 5,2 na CAD :: Não repor; dosar a cada 2 h
Quando acrescentar glicose ao soro na CAD :: Glicemia abaixo de cerca de 250 mg/dL
Bicarbonato na CAD :: Não é rotina; só em acidose extrema (pH < 7,0)
Gatilho mais comum da CAD :: Infecção
Complicação temida da CAD na criança :: Edema cerebral
Droga associada à cetoacidose euglicêmica :: iSGLT2$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Cetoacidose diabética e estado hiperosmolar';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Cetoacidose diabética e estado hiperosmolar', 'Ciclo Clínico › Endocrinologia e Metabologia', 'questoes', 'Questões comentadas de cetoacidose diabética e estado hiperosmolar.', $rs$# Cetoacidose diabética e estado hiperosmolar
1. Jovem com DM1 chega com vômitos e taquipneia. Glicemia 480, pH 7,12, HCO₃⁻ 8, cetonas positivas e K 3,0 mEq/L. Após iniciar soro fisiológico, qual é o próximo passo?
a) Insulina regular 0,1 UI/kg em bolus imediatamente
*b) Repor potássio e adiar a insulina até K ≥ 3,3
c) Bicarbonato de sódio
d) Glicose 5% imediatamente
e) Furosemida
> A insulina leva o potássio para dentro da célula. Com K < 3,3, o risco de arritmia fatal obriga a repor antes.

2. Sobre o estado hiperosmolar hiperglicêmico, é correto afirmar:
a) É típico de jovens com DM1 e pH muito baixo
*b) Cursa com glicemia muito alta, hiperosmolaridade e desidratação intensa, sem cetoacidose importante
c) O tratamento inicial é bicarbonato
d) A glicemia deve cair o mais rápido possível
e) Não exige hidratação
> No EHH predominam a desidratação e a hiperosmolaridade, geralmente em idosos com DM2.

3. Na CAD, quando a glicemia chega a 230 mg/dL e o pH ainda é 7,20, a conduta é:
a) Suspender a insulina
*b) Manter a insulina (em taxa menor) e acrescentar glicose ao soro
c) Aumentar a insulina
d) Dar alta com insulina subcutânea
e) Iniciar bicarbonato
> A insulina é mantida até a cetoacidose resolver. A glicose no soro evita a hipoglicemia.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Hipotireoidismo e hipertireoidismo';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Hipotireoidismo e hipertireoidismo', 'Ciclo Clínico › Endocrinologia e Metabologia', 'resumo', 'TSH como ponto de partida, causas principais e tratamento.', $rs$## Comece pelo TSH
O TSH é o melhor exame inicial para a **disfunção primária**. O T4 livre confirma e classifica.

![Tireoide: como ler TSH e T4 livre](img/resumos/hipotireoidismo-e-hipertireoidismo.svg)

## Hipotireoidismo
- **Causa mais comum (em áreas com iodo suficiente):** tireoidite de **Hashimoto**, com **anti-TPO** positivo.
- **Quadro:** cansaço, frio, ganho de peso, constipação, pele seca, bradicardia, hiporreflexia e alteração menstrual.
- **Laboratório:** pode haver hipercolesterolemia, anemia, hiponatremia e CK elevada.
- **Tratamento: levotiroxina.**
  - Dose plena de cerca de **1,6 µg/kg/dia** em adultos jovens.
  - Em **idosos e coronariopatas**, comece com **12,5 a 25 µg** e aumente devagar.
  - Tome **em jejum**, 30 a 60 min antes do café, longe de cálcio, ferro e omeprazol.
  - Reavalie o TSH em **6 a 8 semanas**.
- **Gestação:** costuma exigir **aumento de cerca de 25 a 30%** da dose logo no início.
- **Subclínico (TSH alto com T4L normal):** trate se TSH ≥ 10, na gestação ou se houver desejo de engravidar. Nos demais casos, individualize.
- **Coma mixedematoso:**
  - quadro: hipotermia, rebaixamento, bradicardia e hiponatremia;
  - tratamento: levotiroxina IV e **hidrocortisona** (até afastar insuficiência adrenal).

## Hipertireoidismo
| Causa | Pistas | Captação do iodo radioativo |
|---|---|---|
| Doença de Graves | Bócio difuso, **oftalmopatia**, dermopatia, **TRAb** positivo | Alta e difusa |
| Bócio multinodular tóxico | Idoso, nódulos | Alta e heterogênea |
| Adenoma tóxico (Plummer) | Nódulo único "quente" | Alta no nódulo |
| Tireoidite subaguda (de Quervain) | **Dor** na tireoide, pós-viral, VHS alto | **Baixa** |
| Tireoidite pós-parto ou silenciosa | Indolor, transitória | **Baixa** |

### Tratamento
- **Betabloqueador** para os sintomas adrenérgicos, em quase todos.
- **Antitireoidianos:**
  - **metimazol** é o preferido;
  - **propiltiouracil (PTU)** no **1º trimestre da gestação** e na **crise tireotóxica**.
  - Efeito grave: **agranulocitose**. Febre ou dor de garganta obrigam a fazer hemograma e suspender.
- **Iodo radioativo:** contraindicado na gestação e na amamentação. Pode piorar a oftalmopatia.
- **Cirurgia:** bócios grandes, suspeita de câncer, oftalmopatia grave e gestantes que não toleram a medicação.
- **Tireoidites com captação baixa:** **não use antitireoidiano**. Trate com betabloqueador (e anti-inflamatório na subaguda).

### Crise tireotóxica
- **Quadro:** febre alta, taquiarritmia, agitação e disfunção de órgãos.
- **Tratamento:**
  - PTU;
  - **iodo só 1 h depois** do antitireoidiano;
  - corticoide;
  - betabloqueador;
  - suporte.

## ⚠️ Pegadinhas
- Na **tireoidite**, o hormônio "vaza" da glândula inflamada. Antitireoidiano **não funciona**.
- **Hipotireoidismo central:** o TSH pode ser normal. Siga pelo **T4 livre**.
- **Amiodarona** pode causar hipo ou hipertireoidismo.

## 🎯 Como cai na prova
Mulher com hipertireoidismo, dor cervical após gripe e VHS elevado. Resposta:
- **tireoidite subaguda**;
- captação baixa;
- tratamento com **AINE e betabloqueador**, sem metimazol.

## 📚 Referências
- American Thyroid Association. Guidelines for the diagnosis and management of hyperthyroidism and other causes of thyrotoxicosis, 2016.
- Jonklaas J et al. Guidelines for the treatment of hypothyroidism (ATA). Thyroid, 2014.
- Consensos da SBEM (conferir atualizações vigentes).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Hipotireoidismo e hipertireoidismo';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Hipotireoidismo e hipertireoidismo', 'Ciclo Clínico › Endocrinologia e Metabologia', 'flashcards', 'Revisão rápida de hipotireoidismo e hipertireoidismo.', $rs$# Hipotireoidismo e hipertireoidismo
Melhor exame inicial para disfunção tireoidiana primária :: TSH
Causa mais comum de hipotireoidismo :: Tireoidite de Hashimoto (anti-TPO)
Dose plena de levotiroxina (adulto jovem) :: Cerca de 1,6 µg/kg/dia
Levotiroxina em idoso coronariopata :: Começar com 12,5 a 25 µg e subir devagar
Quando tratar hipotireoidismo subclínico :: TSH ≥ 10, gestação ou desejo de gestar
Anticorpo típico da doença de Graves :: TRAb (anticorpo antirreceptor de TSH)
Antitireoidiano no 1º trimestre da gestação :: Propiltiouracil
Efeito adverso grave dos antitireoidianos :: Agranulocitose
Captação baixa com hipertireoidismo e dor cervical :: Tireoidite subaguda (de Quervain)
Na crise tireotóxica, quando dar iodo :: 1 h após o antitireoidiano$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Hipotireoidismo e hipertireoidismo';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Hipotireoidismo e hipertireoidismo', 'Ciclo Clínico › Endocrinologia e Metabologia', 'questoes', 'Questões comentadas de hipotireoidismo e hipertireoidismo.', $rs$# Hipotireoidismo e hipertireoidismo
1. Mulher de 34 anos com palpitação, perda de peso, exoftalmia e bócio difuso. TSH suprimido e T4L elevado. Qual é o diagnóstico mais provável?
*a) Doença de Graves
b) Tireoidite de Hashimoto
c) Adenoma tóxico
d) Tireoidite subaguda
e) Hipotireoidismo central
> Bócio difuso com oftalmopatia é típico de Graves, doença autoimune com TRAb positivo.

2. Paciente em uso de metimazol apresenta febre de 38,8 °C e dor de garganta. Qual é a conduta?
a) Manter a dose e prescrever antitérmico
*b) Suspender o metimazol e solicitar hemograma com urgência
c) Dobrar a dose
d) Trocar por iodo radioativo no mesmo dia
e) Iniciar corticoide
> Febre e odinofagia em usuário de antitireoidiano sugerem agranulocitose até prova em contrário.

3. Mulher de 70 anos, coronariopata, com hipotireoidismo primário recém-diagnosticado (TSH 38). Como iniciar a levotiroxina?
a) Dose plena de 1,6 µg/kg/dia
*b) Dose baixa (12,5 a 25 µg/dia), com aumentos lentos
c) Não tratar, pois é idosa
d) Iniciar T3 isolado
e) Levotiroxina IV
> Em idosos e coronariopatas, a reposição rápida pode precipitar isquemia. Comece com dose baixa.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Lesão renal aguda';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Lesão renal aguda', 'Ciclo Clínico › Nefrologia', 'resumo', 'Critérios KDIGO, pré-renal × renal × pós-renal e indicações de diálise.', $rs$## Definição (KDIGO)
Há LRA se houver **qualquer um** destes critérios:
- aumento da creatinina **≥ 0,3 mg/dL em 48 h**;
- aumento **≥ 1,5 vez o basal** em 7 dias;
- diurese **< 0,5 mL/kg/h por 6 h**.

| Estágio | Creatinina | Diurese |
|---|---|---|
| 1 | 1,5 a 1,9 × basal ou ↑ ≥ 0,3 | < 0,5 mL/kg/h por 6 a 12 h |
| 2 | 2,0 a 2,9 × basal | < 0,5 mL/kg/h por ≥ 12 h |
| 3 | ≥ 3,0 × basal, ou ≥ 4,0 mg/dL, ou início de diálise | < 0,3 mL/kg/h por ≥ 24 h ou anúria ≥ 12 h |

![LRA: onde está o problema?](img/resumos/lesao-renal-aguda.svg)

## Abordagem
1. **Volemia e hemodinâmica:** o paciente está desidratado, congesto ou em choque?
2. **Remédios:** suspenda os nefrotóxicos e ajuste as doses.
   - Nefrotóxicos: AINE, aminoglicosídeo, vancomicina, contraste.
   - Em contexto de LRA, avalie também IECA, BRA e diurético.
3. **Urina tipo 1 e sedimento:**
   - **cilindros hemáticos** sugerem glomerulonefrite;
   - **cilindros leucocitários** sugerem nefrite intersticial ou pielonefrite.
4. **Ultrassom de vias urinárias:** afasta obstrução.
5. **Índices urinários:** FENa e FEureia ajudam a separar pré-renal de NTA.

## Indicações de diálise de urgência ("AEIOU")
- **A**cidose metabólica grave refratária.
- **E**letrólitos: **hipercalemia** refratária.
- **I**ntoxicação dialisável (lítio, metanol, etilenoglicol, salicilato).
- **O**verload: **hipervolemia** refratária, como edema agudo de pulmão que não responde a diurético.
- **U**remia sintomática: **pericardite**, encefalopatia, sangramento.

## ⚠️ Pegadinhas
- **FENa engana em quem usa diurético.** Use a **FEureia** (< 35% sugere pré-renal).
- **Rabdomiólise:** urina com sangue na fita e poucas hemácias no sedimento (mioglobina), com CK muito alta. Tratamento: **volume vigoroso**.
- **Nefropatia por contraste:** a prevenção é **hidratação** em quem tem risco. N-acetilcisteína não tem benefício consistente.
- **Sonda vesical:** resolve só a obstrução baixa. Cálculo ureteral bilateral exige desobstrução alta.

## 🎯 Como cai na prova
Idoso com HPB, oligúria e bexiga palpável. Resposta:
- **pós-renal**;
- sondagem vesical;
- ultrassom.

## 📚 Referências
- KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl, 2012 (conferir atualização em andamento).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Lesão renal aguda';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Lesão renal aguda', 'Ciclo Clínico › Nefrologia', 'flashcards', 'Revisão rápida de lesão renal aguda.', $rs$# Lesão renal aguda
Critério KDIGO de LRA pela creatinina em 48 h :: Aumento ≥ 0,3 mg/dL
Critério KDIGO pela diurese :: < 0,5 mL/kg/h por 6 h
FENa do pré-renal :: < 1%
FENa na necrose tubular aguda :: > 2%
Índice urinário em quem usa diurético :: FEureia (< 35% sugere pré-renal)
Cilindros da NTA :: Granulosos "marrom-barrento"
Cilindros hemáticos sugerem :: Glomerulonefrite
Indicações de diálise de urgência (AEIOU) :: Acidose, eletrólitos (K), intoxicação, hipervolemia, uremia
Prevenção da nefropatia por contraste :: Hidratação em pacientes de risco
Urina com sangue na fita e sedimento sem hemácias :: Mioglobinúria (rabdomiólise)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Lesão renal aguda';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Lesão renal aguda', 'Ciclo Clínico › Nefrologia', 'questoes', 'Questões comentadas de lesão renal aguda.', $rs$# Lesão renal aguda
1. Idoso com diarreia há 3 dias, creatinina de 2,4 mg/dL (basal 1,0), ureia elevada, urina concentrada e FENa de 0,5%. Qual é o tipo de LRA e a conduta?
*a) Pré-renal: reposição volêmica
b) NTA: diálise imediata
c) Pós-renal: nefrostomia
d) Glomerulonefrite: corticoide
e) Nefrite intersticial: suspender antibiótico
> Perda de volume com FENa < 1% e urina concentrada indica pré-renal, que costuma reverter com volume.

2. Paciente com LRA tem K de 7,2 mEq/L refratário ao tratamento clínico, pH 7,08 e oligúria. Qual é a conduta?
a) Apenas furosemida em dose alta
*b) Diálise de urgência
c) Bicarbonato e alta
d) Aguardar 24 h
e) Restrição hídrica isolada
> Hipercalemia e acidose refratárias são indicações de diálise de urgência.

3. Homem de 72 anos com dificuldade para urinar, anúria há 12 h, dor suprapúbica e globo vesical palpável. Qual é a conduta inicial?
a) Hidratação vigorosa
*b) Sondagem vesical de alívio
c) Diurético de alça
d) Biópsia renal
e) Diálise imediata
> É LRA pós-renal por obstrução infravesical (provavelmente HPB). A desobstrução é a prioridade.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Doença renal crônica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Doença renal crônica', 'Ciclo Clínico › Nefrologia', 'resumo', 'Estadiamento por TFG e albuminúria, proteção renal e complicações.', $rs$## Definição
Alteração da **estrutura ou da função renal por mais de 3 meses**, com implicação para a saúde. Por exemplo:
- TFG < 60 mL/min/1,73 m²;
- albuminúria ≥ 30 mg/g;
- alterações no sedimento ou na imagem.

- **Causas principais:** **diabetes** e **hipertensão**.
- **Estimativa da TFG:** **CKD-EPI 2021** (sem fator de raça). A cistatina C ajuda em casos duvidosos.

![DRC: estadiamento KDIGO](img/resumos/doenca-renal-cronica.svg)

## Tratamento para frear a progressão
- **PA:** meta rígida conforme a tolerância (KDIGO sugere PAS < 120 quando tolerado; diretrizes brasileiras usam < 130/80).
- **IECA ou BRA** na dose máxima tolerada se houver **albuminúria**. Creatinina que sobe até **30%** é aceitável.
- **iSGLT2:** a KDIGO 2024 recomenda para a maioria dos pacientes com DRC e TFG ≥ 20.
- **Finerenona:** no DM2 com albuminúria, apesar de IECA ou BRA.
- **Estatina** e controle glicêmico.
- **Evite AINE e contraste desnecessário**, e ajuste as doses dos medicamentos.

## Complicações e o que fazer
| Complicação | Conduta |
|---|---|
| Anemia (falta de eritropoetina) | Repor ferro primeiro; depois agente estimulador da eritropoese |
| Distúrbio mineral e ósseo | Fósforo alto, PTH alto, vitamina D baixa: dieta, quelantes, vitamina D |
| Acidose metabólica | Bicarbonato oral se HCO₃⁻ < 18 (ou conforme a diretriz) |
| Hipercalemia | Dieta, revisar remédios, quelantes de potássio |
| Hipervolemia | Restrição de sal e diurético |

## Terapia renal substitutiva
- **Encaminhe ao nefrologista** com TFG < 30, albuminúria A3 ou progressão rápida.
- **Prepare a fístula arteriovenosa com antecedência**, com TFG próxima de 15 a 20.
- **Diálise:** indicada por **sintomas ou complicações refratárias** (em geral com TFG < 10 a 15), não por um número isolado.
- **Opções:** hemodiálise, diálise peritoneal e **transplante**. O transplante é o melhor para quem pode.

## ⚠️ Pegadinhas
- **Metformina:** suspender com TFG < 30.
- **Gadolínio** na DRC avançada: risco de fibrose nefrogênica sistêmica.
- **Rins pequenos no ultrassom** sugerem cronicidade. Exceções com rins normais ou grandes: diabetes, amiloidose e doença policística.

## 🎯 Como cai na prova
Diabético com TFG de 50 e albuminúria de 400 mg/g. Classificação **G3a A3**. Resposta:
- IECA ou BRA;
- iSGLT2;
- considerar finerenona.

## 📚 Referências
- KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int, 2024.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Doença renal crônica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Doença renal crônica', 'Ciclo Clínico › Nefrologia', 'flashcards', 'Revisão rápida de doença renal crônica.', $rs$# Doença renal crônica
Definição de DRC :: Alteração renal estrutural ou funcional por mais de 3 meses
Equação recomendada para TFG :: CKD-EPI 2021, sem fator de raça
Estágio G3b :: TFG de 30 a 44
Albuminúria A3 :: > 300 mg/g
Causas principais de DRC :: Diabetes e hipertensão
Aumento aceitável da creatinina após IECA/BRA :: Até 30%
iSGLT2 na DRC (KDIGO 2024) :: Para a maioria com TFG ≥ 20
Primeiro passo na anemia da DRC :: Repor ferro e depois agente estimulador da eritropoese
Quando encaminhar ao nefrologista :: TFG < 30, albuminúria A3 ou progressão rápida
Melhor terapia renal substitutiva para quem pode :: Transplante renal$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Doença renal crônica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Doença renal crônica', 'Ciclo Clínico › Nefrologia', 'questoes', 'Questões comentadas de doença renal crônica.', $rs$# Doença renal crônica
1. Diabético de 58 anos com TFG de 52 mL/min e relação albumina/creatinina de 420 mg/g, em uso de losartana em dose máxima. O que acrescentar para proteção renal?
a) AINE para dor lombar
*b) Inibidor de SGLT2
c) Enalapril junto com a losartana
d) Espironolactona em dose alta sem monitorização
e) Nada, pois a TFG é > 30
> O iSGLT2 reduz a progressão da DRC. IECA com BRA não deve ser associado.

2. Após iniciar IECA, a creatinina de um paciente com DRC passou de 1,8 para 2,1 mg/dL (17%), com K de 4,8. Qual é a conduta?
*a) Manter o IECA e monitorar
b) Suspender o IECA definitivamente
c) Iniciar diálise
d) Trocar por AINE
e) Associar BRA
> Aumento de até 30% da creatinina é esperado pela redução da pressão intraglomerular e não indica suspensão.

3. Qual é a causa da anemia na DRC e o primeiro passo do tratamento?
a) Hemólise; corticoide
*b) Deficiência de eritropoetina; corrigir a reserva de ferro antes do agente estimulador
c) Deficiência de B12; vitamina B12 IM
d) Sangramento oculto; colonoscopia em todos
e) Aplasia; transplante de medula
> A anemia da DRC decorre principalmente da menor produção de eritropoetina.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Distúrbios do sódio e do potássio';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Distúrbios do sódio e do potássio', 'Ciclo Clínico › Nefrologia', 'resumo', 'Hiponatremia e hipercalemia: classificação, urgência e velocidade de correção.', $rs$## Hiponatremia (Na < 135 mEq/L)
### Passo a passo
1. **Osmolalidade sérica:**
   - **normal** (pseudo-hiponatremia por lipídeos ou proteínas);
   - **alta** (hiperglicemia, manitol);
   - **baixa:** é a hiponatremia verdadeira (hipotônica).
2. **Osmolalidade urinária:**
   - **< 100 mOsm/kg:** o rim está diluindo. Causas: polidipsia primária, dieta pobre em solutos ("potomania").
   - **> 100 mOsm/kg:** há ação de ADH.
3. **Volemia e sódio urinário:**
   - **Hipovolêmica:**
     - Na urinário < 20: perdas extrarrenais (vômitos, diarreia);
     - Na urinário > 20: perda renal (diurético, insuficiência adrenal).
   - **Euvolêmica:** **SIADH**, hipotireoidismo, insuficiência adrenal (déficit de cortisol).
   - **Hipervolêmica:** **IC, cirrose, síndrome nefrótica.**

### Tratamento
- **Sintomas graves** (convulsão, rebaixamento, vômitos):
  - **salina hipertônica 3%** em bolus (ex.: 150 mL em 20 min, repetir se preciso);
  - objetivo inicial: **subir 4 a 6 mEq/L**.
- **Limite de correção: não subir mais que 8 a 10 mEq/L em 24 h** (8 nos pacientes de risco).
  - Risco de **síndrome de desmielinização osmótica**.
  - Pacientes de risco: alcoolistas, desnutridos, hipocalêmicos e hepatopatas.
- **SIADH:**
  - **restrição hídrica**;
  - trate a causa (pulmão, SNC, drogas como ISRS e carbamazepina, dor, pós-operatório);
  - opções: ureia oral e tolvaptana.
- **Hipovolêmica:** soro fisiológico. **Hipervolêmica:** restrição e diurético de alça.

## Hipercalemia (K > 5,5 mEq/L)
- **Causas:**
  - DRC e LRA;
  - drogas (IECA, BRA, espironolactona, AINE, trimetoprima, heparina);
  - insuficiência adrenal;
  - acidose;
  - rabdomiólise e lise tumoral.
- **ECG, em ordem de gravidade:**
  1. onda T apiculada;
  2. PR longo e perda da onda P;
  3. QRS largo;
  4. onda sinusoidal;
  5. FV ou assistolia.

![Hipercalemia: tratamento em 3 tempos](img/resumos/disturbios-do-sodio-e-do-potassio.svg)

- **Gluconato de cálcio 10%:** age em minutos e **não baixa o potássio**, só protege o coração. Repita se o ECG não melhorar.
- **Insulina regular + glicose:** o efeito aparece em 15 a 30 min. Monitore a glicemia.

## Hipocalemia (K < 3,5)
- **Causas:** perdas digestivas, diuréticos, alcalose, insulina e hipomagnesemia.
- **ECG:** onda U, achatamento de T e arritmias.
- **Tratamento:**
  - reponha por via oral se possível;
  - IV com limite de velocidade (em geral até 10 a 20 mEq/h, conforme o acesso e a monitorização);
  - **corrija o magnésio**, senão o potássio não sobe.

## ⚠️ Pegadinhas
- **Pseudo-hipercalemia:** hemólise na coleta, leucocitose ou plaquetose extremas. **Repita o exame** se não combinar com o quadro.
- **Hiperglicemia "dilui" o sódio.** Corrija: cerca de +1,6 a 2,4 para cada 100 mg/dL de glicose acima de 100.
- **Corrigir hiponatremia crônica rápido demais** é erro grave de prova e de plantão.

## 🎯 Como cai na prova
- **Pós-operatório com Na de 118 e convulsão:** salina 3% em bolus, subindo 4 a 6 mEq/L, com limite de 8 a 10 em 24 h.
- **K de 7,5 com QRS largo:** **gluconato de cálcio primeiro**.

## 📚 Referências
- Spasovski G et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia (ESE/ESICM/ERBP). Eur J Endocrinol, 2014.
- KDIGO Controversies Conference on potassium management (2020) e protocolos institucionais (conferir doses do serviço).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Distúrbios do sódio e do potássio';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Distúrbios do sódio e do potássio', 'Ciclo Clínico › Nefrologia', 'flashcards', 'Revisão rápida de distúrbios do sódio e do potássio.', $rs$# Distúrbios do sódio e do potássio
Primeiro passo na hiponatremia :: Medir a osmolalidade sérica
Causas de hiponatremia hipervolêmica :: IC, cirrose e síndrome nefrótica
Tratamento da hiponatremia com convulsão :: Salina 3% em bolus, subindo 4 a 6 mEq/L
Limite de correção do sódio em 24 h :: 8 a 10 mEq/L (8 nos pacientes de risco)
Complicação da correção rápida do sódio :: Síndrome de desmielinização osmótica
Tratamento base da SIADH :: Restrição hídrica e tratar a causa
Primeiro achado de hipercalemia no ECG :: Onda T apiculada
Primeira droga na hipercalemia com ECG alterado :: Gluconato de cálcio IV
Gluconato de cálcio baixa o potássio? :: Não, só estabiliza a membrana
Hipocalemia que não corrige: pensar em :: Hipomagnesemia
Onda U no ECG sugere :: Hipocalemia$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Distúrbios do sódio e do potássio';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Distúrbios do sódio e do potássio', 'Ciclo Clínico › Nefrologia', 'questoes', 'Questões comentadas de distúrbios do sódio e do potássio.', $rs$# Distúrbios do sódio e do potássio
1. Mulher de 45 anos no 2º dia de pós-operatório apresenta convulsão. Na = 116 mEq/L. Qual é a conduta inicial?
a) Restrição hídrica isolada
*b) Salina hipertônica 3% em bolus, buscando elevar o sódio em 4 a 6 mEq/L
c) Soro fisiológico 0,9% a 250 mL/h até normalizar o sódio
d) Tolvaptana oral
e) Aguardar correção espontânea
> Hiponatremia com sintomas graves pede salina 3% em bolus. O objetivo inicial é modesto, respeitando o limite de 24 h.

2. Homem com DRC e K de 7,4 mEq/L, com QRS alargado no ECG. Qual é a primeira medida?
a) Poliestirenossulfonato de cálcio oral
b) Furosemida
*c) Gluconato de cálcio intravenoso
d) Diálise antes de qualquer medicação
e) Repetir o exame em 24 h
> Com alteração no ECG, a prioridade é proteger o miocárdio com cálcio IV. Depois, desloque e retire o potássio.

3. Paciente com câncer de pulmão, euvolêmico, com Na de 126, osmolalidade sérica baixa, osmolalidade urinária de 480 mOsm/kg e Na urinário de 60. Qual é o diagnóstico mais provável?
a) Polidipsia primária
b) Desidratação por vômitos
*c) SIADH
d) Insuficiência cardíaca
e) Pseudo-hiponatremia
> Euvolemia, urina inapropriadamente concentrada e Na urinário alto em paciente com câncer de pulmão indicam SIADH.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Sepse e choque séptico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Sepse e choque séptico', 'Ciclo Clínico › Infectologia', 'resumo', 'Sepse-3, pacote da primeira hora e o que mudou na Surviving Sepsis 2026.', $rs$## Definições (Sepse-3)
- **Sepse:** disfunção orgânica ameaçadora à vida causada por resposta desregulada à infecção. Operacionalmente, **aumento ≥ 2 pontos no SOFA**.
- **Choque séptico:** sepse que precisa de **vasopressor para manter PAM ≥ 65 mmHg**, com **lactato > 2 mmol/L** apesar de volume adequado.
- **qSOFA (FR ≥ 22, confusão, PAS ≤ 100):** prevê pior desfecho. A Surviving Sepsis **não recomenda usá-lo isolado como triagem**.

![Sepse: primeiras horas (adulto)](img/resumos/sepse-e-choque-septico.svg)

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
- Singer M et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA, 2016.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Sepse e choque séptico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Sepse e choque séptico', 'Ciclo Clínico › Infectologia', 'flashcards', 'Revisão rápida de sepse e choque séptico.', $rs$# Sepse e choque séptico
Definição operacional de sepse (Sepse-3) :: Infecção com aumento ≥ 2 pontos no SOFA
Definição de choque séptico :: Vasopressor para PAM ≥ 65 e lactato > 2 apesar de volume
Triagem preferida pela SSC 2026 :: NEWS/NEWS2, MEWS ou SIRS, não o qSOFA isolado
Tempo do antibiótico na sepse provável ou choque :: Imediato, idealmente ≤ 1 h
Volume inicial na hipoperfusão :: ≥ 30 mL/kg de cristaloide nas 3 primeiras horas
Vasopressor de primeira escolha :: Noradrenalina
Pode iniciar noradrenalina em acesso periférico? :: Sim, sem atrasar por falta de acesso central
Meta de PAM em ≥ 65 anos (SSC 2026) :: 60 a 65 mmHg
Prazo ideal para controle do foco :: Até 6 h
Antifúngico empírico de rotina na sepse? :: Não$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Sepse e choque séptico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Sepse e choque séptico', 'Ciclo Clínico › Infectologia', 'questoes', 'Questões comentadas de sepse e choque séptico.', $rs$# Sepse e choque séptico
1. Homem de 67 anos com pneumonia, PA 78/42 mmHg e lactato 5 mmol/L. Após 30 mL/kg de cristaloide, mantém PAM de 55 mmHg. O acesso central só ficará pronto em 1 h. Qual é a conduta?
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
> A meta inicial é PAM de 65 mmHg. Nos idosos (≥ 65 anos), a diretriz sugere uma faixa de 60 a 65.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Dengue';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Dengue', 'Ciclo Clínico › Infectologia', 'resumo', 'Classificação em grupos A a D e hidratação pelo guia do Ministério da Saúde.', $rs$## Fases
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

![Dengue: grupos do Ministério da Saúde](img/resumos/dengue.svg)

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
- Brasil. Ministério da Saúde. Dengue: diagnóstico e manejo clínico — adulto e criança. 6ª ed. Brasília, 2024, e fluxograma oficial de manejo clínico (conferir atualizações).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Dengue';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Dengue', 'Ciclo Clínico › Infectologia', 'flashcards', 'Revisão rápida de dengue.', $rs$# Dengue
Fase de maior risco na dengue :: Fase crítica, na defervescência (3º ao 7º dia)
Grupo com sinal de alarme :: Grupo C
Grupo da dengue grave :: Grupo D
Gestante com dengue sem alarme entra em qual grupo? :: No mínimo grupo B
Hidratação dos grupos A e B :: Oral (adulto: cerca de 60 mL/kg/dia)
Medicamentos proibidos na dengue :: AAS e anti-inflamatórios (AINEs)
Exame até o 5º dia de sintomas :: NS1 ou RT-PCR
Sorologia IgM na dengue :: A partir do 6º dia
Cite 4 sinais de alarme :: Dor abdominal intensa, vômitos persistentes, sangramento de mucosa, hematócrito subindo
Sinal de choque: PA diferencial :: ≤ 20 mmHg (PA convergente)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Dengue';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Dengue', 'Ciclo Clínico › Infectologia', 'questoes', 'Questões comentadas de dengue.', $rs$# Dengue
1. Homem de 30 anos no 5º dia de febre, que cessou ontem, com dor abdominal intensa e contínua e dois episódios de vômito na última hora. PA 110/80 sem hipotensão postural. Em qual grupo ele se classifica?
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
> AINEs e AAS aumentam o risco de sangramento. Use dipirona ou paracetamol.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Sífilis';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Sífilis', 'Ciclo Clínico › Infectologia', 'resumo', 'Fases, testes treponêmicos e não treponêmicos, penicilina e seguimento.', $rs$## Agente e transmissão
- **Agente:** *Treponema pallidum*.
- **Transmissão:** sexual, vertical e transfusional (rara).
- **Notificação compulsória:** sífilis adquirida, em gestante e congênita.

![Sífilis: fase e tratamento (PCDT IST)](img/resumos/sifilis.svg)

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
- Brasil. Ministério da Saúde. PCDT para Prevenção da Transmissão Vertical de HIV, Sífilis e Hepatites Virais (edição vigente).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Sífilis';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Sífilis', 'Ciclo Clínico › Infectologia', 'flashcards', 'Revisão rápida de sífilis.', $rs$# Sífilis
Tratamento da sífilis recente :: Penicilina G benzatina 2,4 milhões UI IM, dose única
Tratamento da sífilis tardia ou de duração indeterminada :: Benzatina 2,4 milhões UI IM semanal por 3 semanas
Tratamento da neurossífilis :: Penicilina cristalina IV por 14 dias
Teste usado para seguimento :: Não treponêmico (VDRL/RPR)
Resposta adequada ao tratamento :: Queda de 2 diluições do VDRL
Gestante alérgica à penicilina :: Dessensibilização e tratar com penicilina
Intervalo máximo entre doses na gestante :: 7 dias (se passar, reiniciar)
Febre nas primeiras 24 h após penicilina :: Reação de Jarisch-Herxheimer (não é alergia)
VDRL falso negativo com títulos altos :: Efeito prozona
Lesão da sífilis primária :: Cancro duro: úlcera única, indolor, de base endurecida
Seguimento do VDRL na gestante :: Mensal$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Sífilis';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Sífilis', 'Ciclo Clínico › Infectologia', 'questoes', 'Questões comentadas de sífilis.', $rs$# Sífilis
1. Gestante de 14 semanas com teste rápido para sífilis positivo na 1ª consulta, sem história de tratamento. Qual é a conduta?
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
> De 1:64 para 1:16 são duas diluições: é a resposta esperada. Mantenha o seguimento.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Meningites bacterianas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Meningites bacterianas', 'Ciclo Clínico › Infectologia', 'resumo', 'Quando fazer tomografia, líquor, antibiótico empírico, corticoide e quimioprofilaxia.', $rs$## Quadro clínico
- **Tríade clássica:** febre, rigidez de nuca e alteração do estado mental. Está presente em menos da metade dos casos, mas quase todos têm pelo menos dois de quatro: **cefaleia**, febre, rigidez de nuca e alteração mental.
- **Sinais de irritação meníngea:** Kernig e Brudzinski.
- **Meningococcemia:** petéquias e púrpura, com risco de choque fulminante.

![Suspeita de meningite bacteriana (adulto)](img/resumos/meningites-bacterianas.svg)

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
- Brasil. Ministério da Saúde. Guia de Vigilância em Saúde (edição vigente), capítulo de meningites.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Meningites bacterianas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Meningites bacterianas', 'Ciclo Clínico › Infectologia', 'flashcards', 'Revisão rápida de meningites bacterianas.', $rs$# Meningites bacterianas
Líquor da meningite bacteriana :: Turvo, neutrófilos, glicose baixa e proteína alta
Líquor da meningite viral :: Límpido, linfócitos, glicose normal
Quando adicionar ampicilina :: > 50 anos, imunossupressão, alcoolismo ou gestação (Listeria)
Quando fazer TC antes da punção :: Imunossupressão, convulsão nova, papiledema, déficit focal, rebaixamento, lesão prévia do SNC
O antibiótico pode esperar a TC? :: Não
Dexametasona: quando iniciar :: Antes ou junto da 1ª dose de antibiótico
Maior benefício da dexametasona :: Meningite pneumocócica
Quimioprofilaxia de contatos no meningococo :: Rifampicina por 2 dias (ou ceftriaxona ou ciprofloxacino em dose única)
Pneumococo tem quimioprofilaxia de contatos? :: Não
Notificação da meningite :: Compulsória e imediata$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Meningites bacterianas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Meningites bacterianas', 'Ciclo Clínico › Infectologia', 'questoes', 'Questões comentadas de meningites bacterianas.', $rs$# Meningites bacterianas
1. Homem de 35 anos com febre, cefaleia intensa, rigidez de nuca e confusão, com escala de Glasgow de 12. Qual é a sequência correta?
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
> Contatos íntimos de doença meningocócica recebem quimioprofilaxia o quanto antes.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Tuberculose';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Tuberculose', 'Ciclo Clínico › Infectologia', 'resumo', 'Busca do sintomático respiratório, teste rápido molecular, RIPE e infecção latente.', $rs$## Quando suspeitar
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

![Tuberculose pulmonar no adulto](img/resumos/tuberculose.svg)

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
- WHO consolidated guidelines on tuberculosis (módulos de tratamento, atualizações recentes).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Tuberculose';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Tuberculose', 'Ciclo Clínico › Infectologia', 'flashcards', 'Revisão rápida de tuberculose.', $rs$# Tuberculose
Definição de sintomático respiratório :: Tosse por 3 semanas ou mais
Exame de escolha para diagnóstico de TB pulmonar :: Teste rápido molecular (TRM-TB)
O que o TRM-TB detecta além do bacilo :: Resistência à rifampicina
Esquema básico de TB :: 2RHZE/4RH (6 meses)
Duração na TB meningoencefálica :: 12 meses (2RHZE/10RH)
Droga que causa neurite óptica :: Etambutol
Droga que causa neuropatia periférica :: Isoniazida (prevenir com piridoxina)
Droga que deixa a urina alaranjada :: Rifampicina
Esquema curto para infecção latente :: 3HP (rifapentina + isoniazida, 12 doses semanais)
Exame obrigatório em todo paciente com TB :: Teste de HIV$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Tuberculose';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Tuberculose', 'Ciclo Clínico › Infectologia', 'questoes', 'Questões comentadas de tuberculose.', $rs$# Tuberculose
1. Homem de 40 anos com tosse produtiva há 5 semanas, febre vespertina e perda de 7 kg. O TRM-TB no escarro detectou M. tuberculosis sem resistência à rifampicina. Qual é o tratamento?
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
> A rifampicina é indutora enzimática e reduz os níveis dos hormônios.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'HIV: diagnóstico, tratamento e profilaxias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('HIV: diagnóstico, tratamento e profilaxias', 'Ciclo Clínico › Infectologia', 'resumo', 'Testagem, TARV para todos, esquema inicial, infecções oportunistas, PEP e PrEP.', $rs$## Diagnóstico
- **Fluxo com dois testes rápidos** de fabricantes diferentes, com resultados concordantes.
- **Ou:** imunoensaio laboratorial seguido de teste complementar (Western blot, imunoblot ou **carga viral**).
- **Janela imunológica:** cerca de 30 dias na maioria dos testes atuais.
- **Infecção aguda:** sintomas semelhantes aos da mononucleose 2 a 4 semanas após a exposição. A carga viral já detecta.

![HIV: do diagnóstico ao acompanhamento](img/resumos/hiv-diagnostico-tratamento-e-profilaxias.svg)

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
- Brasil. Ministério da Saúde. PCDT de Profilaxia Pós-Exposição (PEP) e de Profilaxia Pré-Exposição (PrEP) ao HIV (edições vigentes).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: HIV: diagnóstico, tratamento e profilaxias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: HIV: diagnóstico, tratamento e profilaxias', 'Ciclo Clínico › Infectologia', 'flashcards', 'Revisão rápida de hiv: diagnóstico, tratamento e profilaxias.', $rs$# HIV: diagnóstico, tratamento e profilaxias
Quem deve receber TARV :: Todas as pessoas vivendo com HIV, independentemente do CD4
Esquema inicial preferencial no Brasil (adulto) :: Tenofovir + lamivudina + dolutegravir
Profilaxia para pneumocistose :: SMX-TMP se CD4 < 200
Prazo máximo para iniciar PEP :: 72 h
Duração da PEP :: 28 dias
O que significa I = I :: Carga viral indetectável é intransmissível por via sexual
Quando adiar a TARV :: Meningite criptocócica ou tuberculosa
Achado laboratorial típico da pneumocistose :: DHL elevado com hipoxemia
Imagem da neurotoxoplasmose :: Lesões com realce anelar
Amamentação na mãe com HIV (Brasil) :: Contraindicada
Ajuste do dolutegravir com rifampicina :: Dobrar a dose do DTG$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: HIV: diagnóstico, tratamento e profilaxias';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: HIV: diagnóstico, tratamento e profilaxias', 'Ciclo Clínico › Infectologia', 'questoes', 'Questões comentadas de hiv: diagnóstico, tratamento e profilaxias.', $rs$# HIV: diagnóstico, tratamento e profilaxias
1. Homem de 30 anos recém-diagnosticado com HIV, CD4 de 480, carga viral de 45.000 cópias e assintomático. Qual é a conduta?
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
> Na meningite criptocócica, a TARV imediata aumenta a mortalidade por reconstituição imune. Adia-se por cerca de 4 a 6 semanas.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Hemorragia digestiva alta';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Hemorragia digestiva alta', 'Ciclo Clínico › Gastroenterologia', 'resumo', 'Estabilização, escores, endoscopia (Forrest) e diferenças na hemorragia varicosa.', $rs$## Quadro clínico
- **Sinais:** **hematêmese** (vômito com sangue ou "borra de café") e **melena**.
- **Origem:** acima do ângulo de Treitz.
- **Causas principais:**
  - **úlcera péptica** (a mais comum);
  - varizes esofagogástricas;
  - Mallory-Weiss;
  - esofagite;
  - neoplasia.

![Hemorragia digestiva alta](img/resumos/hemorragia-digestiva-alta.svg)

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
- de Franchis R et al. Baveno VII — Renewing consensus in portal hypertension. J Hepatol, 2022.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Hemorragia digestiva alta';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Hemorragia digestiva alta', 'Ciclo Clínico › Gastroenterologia', 'flashcards', 'Revisão rápida de hemorragia digestiva alta.', $rs$# Hemorragia digestiva alta
Causa mais comum de HDA :: Úlcera péptica
Limiar de transfusão na HDA :: Hb < 7 g/dL (< 8 em cardiopata)
Escore para alta ambulatorial na HDA :: Glasgow-Blatchford ≤ 1
Forrest Ia :: Sangramento em jato
Forrest IIa :: Vaso visível
Forrest com indicação de terapia endoscópica :: Ia, Ib e IIa (IIb: considerar)
Adrenalina isolada na úlcera de alto risco? :: Não; associar método térmico ou mecânico
Vasoativo na hemorragia varicosa :: Terlipressina (ou octreotida/somatostatina)
Antibiótico na HDA do cirrótico :: Ceftriaxona por até 7 dias
Prazo da EDA na suspeita varicosa :: Até 12 h$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Hemorragia digestiva alta';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Hemorragia digestiva alta', 'Ciclo Clínico › Gastroenterologia', 'questoes', 'Questões comentadas de hemorragia digestiva alta.', $rs$# Hemorragia digestiva alta
1. Homem de 55 anos com cirrose alcoólica chega com hematêmese volumosa, FC 118 e PA 92/60. Além da reposição volêmica cuidadosa, qual conduta deve ser iniciada antes da endoscopia?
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
> A erradicação do H. pylori e a suspensão dos AINEs são as principais medidas contra a recidiva.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Pancreatite aguda';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Pancreatite aguda', 'Ciclo Clínico › Gastroenterologia', 'resumo', 'Critérios diagnósticos, gravidade de Atlanta, hidratação e dieta precoce.', $rs$## Diagnóstico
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

![Pancreatite aguda: gravidade (Atlanta revisado)](img/resumos/pancreatite-aguda.svg)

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
- de-Madaria E et al. Aggressive or Moderate Fluid Resuscitation in Acute Pancreatitis (WATERFALL). N Engl J Med, 2022.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Pancreatite aguda';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Pancreatite aguda', 'Ciclo Clínico › Gastroenterologia', 'flashcards', 'Revisão rápida de pancreatite aguda.', $rs$# Pancreatite aguda
Critérios diagnósticos de pancreatite (2 de 3) :: Dor típica, lipase/amilase ≥ 3× o limite, imagem compatível
Causa mais comum de pancreatite :: Biliar
Triglicerídeos que causam pancreatite :: Em geral > 1.000 mg/dL
TC com contraste na admissão? :: Não de rotina; após 48 a 72 h se não melhorar ou se houver dúvida
Pancreatite grave (Atlanta) :: Falência orgânica persistente > 48 h
Fluido preferido :: Ringer lactato, em hidratação moderada
Dieta na pancreatite leve :: Oral precoce (24 a 48 h) assim que tolerar
Antibiótico profilático na necrose estéril? :: Não
Pancreatite biliar leve: quando operar a vesícula :: Na mesma internação
Indicação de CPRE urgente :: Colangite associada$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Pancreatite aguda';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Pancreatite aguda', 'Ciclo Clínico › Gastroenterologia', 'questoes', 'Questões comentadas de pancreatite aguda.', $rs$# Pancreatite aguda
1. Mulher de 45 anos com dor epigástrica em faixa, lipase 8 vezes o limite e ultrassom com colelitíase. Está estável, sem falência orgânica. Qual é a conduta mais adequada?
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
> Necrose estéril não recebe antibiótico profilático. Intervenção, se necessária, é tardia e escalonada.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Cirrose e suas complicações';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Cirrose e suas complicações', 'Ciclo Clínico › Hepatologia', 'resumo', 'Ascite, peritonite bacteriana espontânea, encefalopatia, síndrome hepatorrenal e rastreios.', $rs$## Avaliação de gravidade
- **Child-Pugh:**
  - bilirrubina;
  - albumina;
  - INR (ou tempo de protrombina);
  - ascite;
  - encefalopatia.
  Classes A, B e C.
- **MELD (ou MELD-Na / MELD 3.0):** bilirrubina, INR, creatinina e sódio. Prioriza a **fila de transplante**.

![Cirrose descompensada: complicações e condutas](img/resumos/cirrose-e-suas-complicacoes.svg)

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
- de Franchis R et al. Baveno VII. J Hepatol, 2022.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Cirrose e suas complicações';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Cirrose e suas complicações', 'Ciclo Clínico › Hepatologia', 'flashcards', 'Revisão rápida de cirrose e suas complicações.', $rs$# Cirrose e suas complicações
GASA que indica hipertensão portal :: ≥ 1,1 g/dL
Diagnóstico de PBE :: PMN ≥ 250/mm³ no líquido ascítico
Tratamento da PBE :: Cefalosporina de 3ª geração + albumina nos dias 1 e 3
Albumina na paracentese de alívio :: Acima de 5 L: 6 a 8 g por litro retirado
Diuréticos da ascite (proporção) :: Espironolactona + furosemida (100:40)
Tratamento da encefalopatia hepática :: Corrigir o gatilho + lactulose (rifaximina na recorrência)
Tratamento da síndrome hepatorrenal :: Terlipressina + albumina
Rastreio de CHC no cirrótico :: Ultrassom a cada 6 meses (± alfafetoproteína)
Escore da fila de transplante hepático :: MELD (MELD-Na / MELD 3.0)
Betabloqueador na profilaxia de varizes :: Carvedilol ou propranolol$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Cirrose e suas complicações';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Cirrose e suas complicações', 'Ciclo Clínico › Hepatologia', 'questoes', 'Questões comentadas de cirrose e suas complicações.', $rs$# Cirrose e suas complicações
1. Cirrótico com ascite apresenta febre de 37,9 °C e discreta confusão. Paracentese: 420 PMN/mm³, proteína de 1,0 g/dL e Gram sem bactérias. Qual é a conduta?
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
> O rastreio semestral com ultrassom detecta tumores em fase tratável.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'AVC isquêmico agudo';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('AVC isquêmico agudo', 'Ciclo Clínico › Neurologia', 'resumo', 'Tempo é cérebro: TC sem contraste, trombólise, trombectomia e controle da pressão.', $rs$## Reconhecimento
- **Sinais:** déficit focal súbito, como hemiparesia, desvio de rima, afasia, hemianopsia e ataxia.
- **Escala SAMU/BE-FAST:** equilíbrio, olhos, face, braço, fala, tempo.
- **Defina a hora do "último momento visto bem".** Quem acorda com o déficit tem essa hora igual à de dormir.
- **Glicemia capilar:** sempre. A hipoglicemia imita AVC.

![AVC isquêmico: primeira hora](img/resumos/avc-isquemico-agudo.svg)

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
- Diretrizes brasileiras para tratamento do AVC isquêmico agudo (Academia Brasileira de Neurologia / SBDCV), conferir versão vigente.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: AVC isquêmico agudo';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: AVC isquêmico agudo', 'Ciclo Clínico › Neurologia', 'flashcards', 'Revisão rápida de avc isquêmico agudo.', $rs$# AVC isquêmico agudo
Exame inicial no AVC agudo :: TC de crânio sem contraste (para excluir hemorragia)
Janela da trombólise IV :: Até 4,5 h
Dose da alteplase no AVC :: 0,9 mg/kg (máximo 90 mg), 10% em bolus
PA máxima para trombolisar :: < 185/110 mmHg
PA nas 24 h após a trombólise :: < 180/105 mmHg
PA permissiva sem trombólise :: Tratar só se > 220/120
Janela da trombectomia :: Até 6 h; até 24 h com seleção por imagem
AVC menor ou AIT de alto risco :: AAS + clopidogrel por 21 dias
Estenose carotídea sintomática 70–99% :: Endarterectomia precoce
Exame obrigatório que pode imitar AVC :: Glicemia capilar (hipoglicemia)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: AVC isquêmico agudo';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: AVC isquêmico agudo', 'Ciclo Clínico › Neurologia', 'questoes', 'Questões comentadas de avc isquêmico agudo.', $rs$# AVC isquêmico agudo
1. Homem de 66 anos com hemiparesia direita e afasia iniciadas há 1 h 40 min. Glicemia 124, TC sem hemorragia, PA 196/108. Qual é a conduta?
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
> Sem trombólise, a PA é permissiva para preservar a perfusão da penumbra.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Anemias: abordagem pelo VCM';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Anemias: abordagem pelo VCM', 'Ciclo Clínico › Hematologia', 'resumo', 'Microcíticas, normocíticas e macrocíticas, ferropriva, doença crônica, B12 e hemólise.', $rs$## Primeiros exames
- Hemograma com **VCM, HCM e RDW**.
- **Reticulócitos:**
  - altos: hemólise ou sangramento;
  - baixos: problema de produção.
- **Ferritina**, ferro sérico, transferrina e saturação.
- **B12 e folato**, quando macrocítica.

![Anemia: comece pelo VCM](img/resumos/anemias-abordagem-pelo-vcm.svg)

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
- Stoffel NU et al. Iron absorption from supplements is greater with alternate day than with consecutive day dosing. Lancet Haematol, 2020.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Anemias: abordagem pelo VCM';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Anemias: abordagem pelo VCM', 'Ciclo Clínico › Hematologia', 'flashcards', 'Revisão rápida de anemias: abordagem pelo vcm.', $rs$# Anemias: abordagem pelo VCM
Primeiro parâmetro para classificar anemia :: VCM
Ferritina que confirma ferropenia :: < 15 ng/mL (< 30 sugere)
RDW na ferropriva × talassemia :: Alto na ferropriva, normal na talassemia
Homem com anemia ferropriva: investigar :: Sangramento digestivo (EDA e colonoscopia)
Ferritina na anemia de doença crônica :: Normal ou alta
Deficiência que causa sintomas neurológicos :: Vitamina B12
Remédio para diabetes associado à falta de B12 :: Metformina
Marcadores de hemólise :: DHL alto, bilirrubina indireta alta, haptoglobina baixa, reticulócitos altos
Coombs direto positivo indica :: Hemólise autoimune
Ferro oral em dias alternados :: Melhora absorção e tolerância$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Anemias: abordagem pelo VCM';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Anemias: abordagem pelo VCM', 'Ciclo Clínico › Hematologia', 'questoes', 'Questões comentadas de anemias: abordagem pelo vcm.', $rs$# Anemias: abordagem pelo VCM
1. Homem de 62 anos com fadiga, Hb 8,8 g/dL, VCM 70 fL, RDW alto e ferritina 6 ng/mL. Qual é a conduta mais importante além de repor ferro?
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
> A metformina reduz a absorção de B12. Os sintomas neurológicos falam a favor de B12, não de folato.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Lúpus eritematoso sistêmico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Lúpus eritematoso sistêmico', 'Ciclo Clínico › Reumatologia', 'resumo', 'Critérios EULAR/ACR 2019, autoanticorpos e tratamento com hidroxicloroquina.', $rs$## Quem tem
- **Perfil típico:** mulheres jovens (cerca de 9 mulheres para cada homem).
- **Doença autoimune multissistêmica**, com surtos e remissões.

![LES: critérios EULAR/ACR 2019](img/resumos/lupus-eritematoso-sistemico.svg)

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
- Fanouriakis A et al. EULAR recommendations for the management of systemic lupus erythematosus: 2023 update. Ann Rheum Dis, 2024.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Lúpus eritematoso sistêmico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Lúpus eritematoso sistêmico', 'Ciclo Clínico › Reumatologia', 'flashcards', 'Revisão rápida de lúpus eritematoso sistêmico.', $rs$# Lúpus eritematoso sistêmico
Critério de entrada EULAR/ACR 2019 :: FAN ≥ 1:80
Pontuação para classificar LES :: ≥ 10 pontos, com ao menos 1 critério clínico
Anticorpo mais específico do LES :: Anti-Sm
Anticorpo que acompanha atividade e nefrite :: Anti-dsDNA
Anticorpo do lúpus neonatal e BAV congênito :: Anti-Ro (SSA)
Anticorpo do lúpus induzido por drogas :: Anti-histona
Droga indicada para quase todos com LES :: Hidroxicloroquina
Exame que classifica a nefrite lúpica :: Biópsia renal
Drogas teratogênicas no LES :: Micofenolato e ciclofosfamida
Artrite do LES é erosiva? :: Não (deformidade redutível: Jaccoud)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Lúpus eritematoso sistêmico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Lúpus eritematoso sistêmico', 'Ciclo Clínico › Reumatologia', 'questoes', 'Questões comentadas de lúpus eritematoso sistêmico.', $rs$# Lúpus eritematoso sistêmico
1. Mulher de 24 anos com artralgia, eritema malar, úlceras orais, FAN 1:640 e anti-dsDNA positivo. Qual medicamento deve fazer parte do tratamento de base, salvo contraindicação?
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
> É lúpus induzido por drogas. Costuma melhorar com a suspensão do medicamento.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Bronquiolite viral aguda';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Bronquiolite viral aguda', 'Ciclo Clínico › Pediatria', 'resumo', 'Diagnóstico clínico, tratamento de suporte, o que não fazer e prevenção do VSR.', $rs$## O que é
- **Definição:** primeiro episódio de sibilância em criança **menor de 2 anos** (sobretudo < 1 ano), por infecção viral das vias aéreas inferiores.
- **Agente principal:** **vírus sincicial respiratório (VSR)**, com pico no outono e no inverno.

## Quadro clínico
- **Pródromo** de 2 a 3 dias: coriza, tosse e febre baixa.
- **Depois:** taquipneia, tiragem, **sibilos** e **crepitações difusas**.
- **Pico:** 3º a 5º dia.
- **Sinal de alerta:** **apneia**, sobretudo em menores de 2 meses e prematuros.
- **O diagnóstico é clínico.** Exames e radiografia só em casos graves ou atípicos.

![Bronquiolite: o que fazer e o que evitar](img/resumos/bronquiolite-viral-aguda.svg)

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
- Brasil. Ministério da Saúde. Protocolo de uso do nirsevimabe (Portaria SCTIE/MS nº 14/2026) e notas técnicas do PNI sobre VSR.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Bronquiolite viral aguda';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Bronquiolite viral aguda', 'Ciclo Clínico › Pediatria', 'flashcards', 'Revisão rápida de bronquiolite viral aguda.', $rs$# Bronquiolite viral aguda
Agente principal da bronquiolite :: Vírus sincicial respiratório (VSR)
Faixa etária da bronquiolite :: Menores de 2 anos (sobretudo < 1 ano)
Diagnóstico da bronquiolite :: Clínico
Tratamento da bronquiolite :: Suporte: hidratação, aspiração nasal e O₂ se necessário
Broncodilatador de rotina na bronquiolite? :: Não
Corticoide na bronquiolite? :: Não
Sinal de alerta em menores de 2 meses :: Apneia
Anticorpo monoclonal de dose única contra VSR :: Nirsevimabe
Vacina contra VSR no SUS :: Para gestantes
Quando internar :: < 3 meses, prematuro, apneia, desconforto grave, SatO₂ baixa ou não se alimenta$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Bronquiolite viral aguda';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Bronquiolite viral aguda', 'Ciclo Clínico › Pediatria', 'questoes', 'Questões comentadas de bronquiolite viral aguda.', $rs$# Bronquiolite viral aguda
1. Lactente de 5 meses com coriza há 3 dias, tosse e sibilância. FR 48, tiragem leve, SatO₂ 96% em ar ambiente, aceitando bem o peito. Qual é a conduta?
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
> A vacina materna e o nirsevimabe foram incorporados ao SUS. Confira os critérios vigentes.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Diarreia aguda e desidratação na criança';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Diarreia aguda e desidratação na criança', 'Ciclo Clínico › Pediatria', 'resumo', 'Avaliação do estado de hidratação e planos A, B e C do Ministério da Saúde.', $rs$## Avaliação
- **Diarreia aguda:** 3 ou mais evacuações amolecidas por dia, com **menos de 14 dias** de duração.
- **Agentes:** a maioria é **viral** (rotavírus, norovírus).
- **Sinais de desidratação:** estado geral, olhos, sede, sinal da prega, pulso e enchimento capilar.

![Desidratação: planos do Ministério da Saúde](img/resumos/diarreia-aguda-e-desidratacao-na-crianca.svg)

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
- World Health Organization. The treatment of diarrhoea: a manual for physicians and other senior health workers. 4th rev., 2005.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Diarreia aguda e desidratação na criança';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Diarreia aguda e desidratação na criança', 'Ciclo Clínico › Pediatria', 'flashcards', 'Revisão rápida de diarreia aguda e desidratação na criança.', $rs$# Diarreia aguda e desidratação na criança
Definição de diarreia aguda :: ≥ 3 evacuações amolecidas/dia por menos de 14 dias
Plano A :: Sem desidratação: SRO em casa, zinco e manter alimentação
Plano B :: Com desidratação: SRO 50 a 100 mL/kg em 4 a 6 h na unidade
Plano C :: Desidratação grave: hidratação venosa
Dose de zinco a partir de 6 meses :: 20 mg/dia por 10 a 14 dias
SRO após cada evacuação em menores de 1 ano :: 50 a 100 mL
Suspender alimentação na diarreia? :: Não
Antibiótico na diarreia infantil: quando :: Disenteria com comprometimento, cólera grave, imunossupressão
Loperamida em crianças :: Contraindicada
Sinal de desidratação grave :: Letargia, não consegue beber, prega muito lenta, pulso fraco$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Diarreia aguda e desidratação na criança';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Diarreia aguda e desidratação na criança', 'Ciclo Clínico › Pediatria', 'questoes', 'Questões comentadas de diarreia aguda e desidratação na criança.', $rs$# Diarreia aguda e desidratação na criança
1. Criança de 2 anos com diarreia há 2 dias está irritada, com olhos fundos, bebe avidamente e o sinal da prega desaparece lentamente. Qual é o plano de hidratação?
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
> A base do plano A é SRO, alimentação mantida, zinco e orientação de sinais de alarme.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Reanimação neonatal';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Reanimação neonatal', 'Ciclo Clínico › Neonatologia', 'resumo', 'As três perguntas, o minuto de ouro, ventilação, massagem e adrenalina (SBP 2022).', $rs$## Antes do parto
- **Equipe treinada** e **material testado.**
- **Sala aquecida** (23 a 26 °C).
- **Anamnese** materna e da gestação.

![Reanimação do RN ≥ 34 semanas (SBP)](img/resumos/reanimacao-neonatal.svg)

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
- ILCOR. Consensus on Science with Treatment Recommendations, Neonatal Life Support (atualizações anuais).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Reanimação neonatal';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Reanimação neonatal', 'Ciclo Clínico › Neonatologia', 'flashcards', 'Revisão rápida de reanimação neonatal.', $rs$# Reanimação neonatal
As 3 perguntas ao nascer :: A termo? Respira ou chora? Tônus bom?
O que é o minuto de ouro :: Iniciar VPP nos primeiros 60 s quando indicada
Indicação de VPP :: FC < 100 bpm ou apneia/respiração irregular
FiO₂ inicial da VPP no RN ≥ 34 semanas :: 21% (ar ambiente)
Indicação de massagem cardíaca :: FC < 60 após 30 s de VPP efetiva
Relação compressão:ventilação no RN :: 3:1
Dose de adrenalina IV no RN :: 0,02 mg/kg (0,01 a 0,03)
Via preferida para adrenalina :: Veia umbilical
Onde colocar o oxímetro :: Mão ou pulso direito (pré-ductal)
Aspiração traqueal de rotina no mecônio? :: Não
Principal indicador de resposta na reanimação :: Frequência cardíaca$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Reanimação neonatal';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Reanimação neonatal', 'Ciclo Clínico › Neonatologia', 'questoes', 'Questões comentadas de reanimação neonatal.', $rs$# Reanimação neonatal
1. RN a termo nasce hipotônico e sem respirar. Após os passos iniciais, continua em apneia, com FC de 80 bpm. Qual é a conduta?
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
> As diretrizes atuais não recomendam aspiração traqueal de rotina. A prioridade é ventilar.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Pré-eclâmpsia e eclâmpsia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Pré-eclâmpsia e eclâmpsia', 'Ciclo Clínico › Obstetrícia', 'resumo', 'Critérios, sinais de gravidade, sulfato de magnésio, anti-hipertensivos e momento do parto.', $rs$## Definições
- **Hipertensão gestacional:** PA ≥ 140/90 após 20 semanas, sem proteinúria nem disfunção orgânica.
- **Pré-eclâmpsia:** hipertensão após **20 semanas** com **proteinúria** ou com **disfunção de órgão**, mesmo sem proteinúria.
  - Proteinúria: ≥ 300 mg em 24 h, relação proteína/creatinina ≥ 0,3 ou fita ++.
  - Disfunção de órgão: renal, hepática, neurológica, hematológica ou uteroplacentária.
- **Eclâmpsia:** convulsão tônico-clônica em gestante com pré-eclâmpsia, sem outra causa.
- **Síndrome HELLP:**
  - **H**emólise;
  - **E**nzimas hepáticas **E**levadas;
  - p**L**aquetas baixas (*Low Platelets*).

![Pré-eclâmpsia com sinais de gravidade](img/resumos/pre-eclampsia-e-eclampsia.svg)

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
- Magee LA et al. The 2021 ISSHP classification, diagnosis & management recommendations. Pregnancy Hypertens, 2022.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Pré-eclâmpsia e eclâmpsia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Pré-eclâmpsia e eclâmpsia', 'Ciclo Clínico › Obstetrícia', 'flashcards', 'Revisão rápida de pré-eclâmpsia e eclâmpsia.', $rs$# Pré-eclâmpsia e eclâmpsia
Quando surge a pré-eclâmpsia :: Após 20 semanas de gestação
Pré-eclâmpsia sem proteinúria existe? :: Sim, se houver disfunção de órgão
PA que define gravidade :: ≥ 160/110 mmHg
Droga para prevenir e tratar eclâmpsia :: Sulfato de magnésio
Esquema de Zuspan :: 4 g IV em 20 min + 1 g/h
Sinais de intoxicação por magnésio :: Reflexo patelar abolido, FR < 16, diurese < 25 mL/h
Antídoto do sulfato de magnésio :: Gluconato de cálcio 10%, 1 g IV
Anti-hipertensivos na crise hipertensiva da gestante :: Hidralazina IV ou nifedipino oral
Parto na pré-eclâmpsia grave :: A partir de 34 semanas (ou antes se instável)
Prevenção em gestante de alto risco :: AAS 100 a 150 mg/noite a partir de 12 a 16 semanas
O que é HELLP :: Hemólise, enzimas hepáticas elevadas e plaquetas baixas$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Pré-eclâmpsia e eclâmpsia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Pré-eclâmpsia e eclâmpsia', 'Ciclo Clínico › Obstetrícia', 'questoes', 'Questões comentadas de pré-eclâmpsia e eclâmpsia.', $rs$# Pré-eclâmpsia e eclâmpsia
1. Gestante de 36 semanas com PA 172/114 mmHg, cefaleia intensa e escotomas. Qual é a conduta inicial?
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
> O AAS em baixa dose, iniciado precocemente em gestantes de alto risco, reduz a incidência de pré-eclâmpsia.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Hemorragia pós-parto';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Hemorragia pós-parto', 'Ciclo Clínico › Obstetrícia', 'resumo', 'Os 4 Ts, prevenção com ocitocina, ácido tranexâmico e sequência de tratamento.', $rs$## Definição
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

![Hemorragia pós-parto: sequência](img/resumos/hemorragia-pos-parto.svg)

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
- FIGO. Recommendations for the prevention and treatment of postpartum haemorrhage (atualizações 2022/2023).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Hemorragia pós-parto';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Hemorragia pós-parto', 'Ciclo Clínico › Obstetrícia', 'flashcards', 'Revisão rápida de hemorragia pós-parto.', $rs$# Hemorragia pós-parto
Definição de HPP no parto vaginal :: Perda ≥ 500 mL em 24 h
Definição de HPP na cesárea :: Perda ≥ 1.000 mL
Causa mais comum de HPP :: Atonia uterina (tônus)
Os 4 Ts da HPP :: Tônus, trauma, tecido, trombina
Prevenção universal da HPP :: Ocitocina 10 UI IM após o nascimento
Índice de choque de alerta :: ≥ 0,9
Prazo do ácido tranexâmico :: Até 3 h do parto, o quanto antes
Uterotônico contraindicado na hipertensão :: Metilergometrina
Dose de misoprostol na HPP :: 800 µg via retal
Procedimento após falha dos uterotônicos :: Balão de tamponamento intrauterino$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Hemorragia pós-parto';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Hemorragia pós-parto', 'Ciclo Clínico › Obstetrícia', 'questoes', 'Questões comentadas de hemorragia pós-parto.', $rs$# Hemorragia pós-parto
1. Puérpera com 20 minutos de pós-parto vaginal apresenta sangramento volumoso e útero amolecido acima da cicatriz umbilical. Qual é a causa mais provável e a primeira conduta?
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
> O estudo WOMAN mostrou redução de morte por sangramento quando dado precocemente, até 3 h.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Rastreamento do câncer do colo do útero';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Rastreamento do câncer do colo do útero', 'Ciclo Clínico › Ginecologia', 'resumo', 'Nova diretriz brasileira com teste de DNA-HPV (INCA 2025) e citologia onde ainda não há o teste.', $rs$## Base
- **Causa:** infecção **persistente** por **HPV oncogênico**, sobretudo os tipos 16 e 18 (cerca de 70% dos casos).
- **Prevenção primária:** **vacina contra HPV**, conforme o calendário do PNI.

## O que mudou no Brasil (INCA 2025)
- **Teste de DNA-HPV oncogênico** como método **primário** de rastreamento organizado:
  - faixa etária: **25 a 64 anos**;
  - intervalo: **a cada 5 anos** se negativo.
- **Implantação gradual.** Onde o teste ainda não está disponível, segue a **citologia (Papanicolau)**.
- **Condutas para resultados positivos:** estão na **Parte II** das diretrizes (2025). O fluxograma ao lado resume a lógica geral. Confira os detalhes no documento oficial.

![Rastreio com DNA-HPV (INCA 2025)](img/resumos/rastreamento-do-cancer-do-colo-do-utero.svg)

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
- INCA. Diretrizes brasileiras para o rastreamento do câncer do colo do útero, 2ª ed., 2016 (citologia).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Rastreamento do câncer do colo do útero';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Rastreamento do câncer do colo do útero', 'Ciclo Clínico › Ginecologia', 'flashcards', 'Revisão rápida de rastreamento do câncer do colo do útero.', $rs$# Rastreamento do câncer do colo do útero
Método primário de rastreio no Brasil (INCA 2025) :: Teste de DNA-HPV oncogênico
Faixa etária do rastreio :: 25 a 64 anos
Intervalo após DNA-HPV negativo :: 5 anos
DNA-HPV positivo para 16/18 :: Colposcopia
DNA-HPV positivo para outros tipos :: Citologia reflexa
Intervalo da citologia :: Dois primeiros anuais; depois a cada 3 anos se normais
Rastreio em menores de 25 anos? :: Não
Tipos de HPV mais oncogênicos :: 16 e 18
Citologia HSIL: conduta :: Colposcopia
Mulher vacinada contra HPV deve rastrear? :: Sim$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Rastreamento do câncer do colo do útero';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Rastreamento do câncer do colo do útero', 'Ciclo Clínico › Ginecologia', 'questoes', 'Questões comentadas de rastreamento do câncer do colo do útero.', $rs$# Rastreamento do câncer do colo do útero
1. Mulher de 32 anos realiza teste de DNA-HPV no rastreamento, com resultado positivo para HPV 16. Qual é a conduta?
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
> O alto valor preditivo negativo do teste de HPV permite o intervalo de 5 anos.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Apendicite aguda';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Apendicite aguda', 'Ciclo Clínico › Cirurgia Geral', 'resumo', 'Quadro clínico, escore de Alvarado, exame de imagem por perfil e tratamento.', $rs$## Quadro clínico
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

![Suspeita de apendicite](img/resumos/apendicite-aguda.svg)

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
- CODA Collaborative. A Randomized Trial Comparing Antibiotics with Appendectomy for Appendicitis. N Engl J Med, 2020.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Apendicite aguda';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Apendicite aguda', 'Ciclo Clínico › Cirurgia Geral', 'flashcards', 'Revisão rápida de apendicite aguda.', $rs$# Apendicite aguda
Sequência clássica da dor na apendicite :: Periumbilical que migra para a fossa ilíaca direita
Sinal de Blumberg :: Dor à descompressão brusca em McBurney
Sinal de Rovsing :: Dor na FID ao comprimir a FIE
Sinal do psoas sugere apêndice :: Retrocecal
Sinal do obturador sugere apêndice :: Pélvico
Alvarado ≥ 7 :: Apendicite muito provável
Exame de imagem inicial na criança e na gestante :: Ultrassom
Exame de imagem no adulto com dúvida :: Tomografia de abdome
Plastrão apendicular :: Antibiótico ± drenagem percutânea
Exame obrigatório em mulher jovem com dor na FID :: β-hCG$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Apendicite aguda';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Apendicite aguda', 'Ciclo Clínico › Cirurgia Geral', 'questoes', 'Questões comentadas de apendicite aguda.', $rs$# Apendicite aguda
1. Homem de 22 anos com dor periumbilical há 18 h que migrou para a FID, anorexia, febre de 37,9 °C, Blumberg positivo e leucocitose com desvio. Qual é a conduta?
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
> Abscesso apendicular bem localizado costuma ser tratado com antibiótico e drenagem percutânea.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Queimaduras';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Queimaduras', 'Ciclo Clínico › Cirurgia Plástica e Queimados', 'resumo', 'Profundidade, superfície queimada (regra dos 9), reposição volêmica e via aérea.', $rs$## Profundidade
| Grau | Camada | Aspecto | Dor |
|---|---|---|---|
| 1º (superficial) | Epiderme | Eritema, sem bolhas (ex.: sol) | Sim |
| 2º superficial | Derme superficial | **Bolhas**, leito rosado e úmido | **Muita** |
| 2º profundo | Derme profunda | Leito pálido, menos úmido | Menor |
| 3º (espessura total) | Toda a derme | **Branco nacarado ou marrom, seco, coriáceo** | **Indolor** |

- **Queimadura de 1º grau não entra no cálculo da superfície corporal queimada (SCQ).**

![Regra dos 9 (adulto)](img/resumos/queimaduras.svg)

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
- Brasil. Ministério da Saúde. Cartilha para tratamento de emergência das queimaduras, 2012.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Queimaduras';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Queimaduras', 'Ciclo Clínico › Cirurgia Plástica e Queimados', 'flashcards', 'Revisão rápida de queimaduras.', $rs$# Queimaduras
Queimadura de 2º grau superficial :: Bolhas, leito rosado, muita dor
Queimadura de 3º grau :: Branca ou marrom, seca, coriácea e indolor
1º grau entra no %SCQ? :: Não
Regra dos 9: cada membro superior :: 9%
Regra dos 9: cada membro inferior :: 18%
Palma da mão do paciente :: Cerca de 1% da superfície corporal
Fórmula de Parkland :: 4 mL × kg × %SCQ de Ringer lactato em 24 h
Distribuição da Parkland :: Metade nas 8 h após a queimadura, metade nas 16 h seguintes
Meta de diurese no adulto queimado :: 0,5 mL/kg/h
Sinais de lesão inalatória :: Vibrissas queimadas, escarro carbonáceo, rouquidão, queimadura de face
Intoxicação por CO: tratamento :: Oxigênio a 100%
Queimadura circunferencial com isquemia :: Escarotomia$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Queimaduras';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Queimaduras', 'Ciclo Clínico › Cirurgia Plástica e Queimados', 'questoes', 'Questões comentadas de queimaduras.', $rs$# Queimaduras
1. Homem de 80 kg sofreu queimadura de 2º e 3º graus em 25% da superfície corporal. Pela fórmula de Parkland, qual é o volume total nas primeiras 24 h?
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
> Água corrente (sem gelo) nos primeiros minutos. 1º grau não entra no %SCQ. O tempo conta a partir da queimadura, e a diurese guia a reposição.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Parada cardiorrespiratória no adulto';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Parada cardiorrespiratória no adulto', 'Ciclo Clínico › Urgência e Emergência', 'resumo', 'RCP de alta qualidade, ritmos chocáveis e não chocáveis, drogas e causas reversíveis.', $rs$## Reconhecimento e SBV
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

![PCR no adulto: algoritmo](img/resumos/parada-cardiorrespiratoria-no-adulto.svg)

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
- Sociedade Brasileira de Cardiologia. Atualização da Diretriz de Ressuscitação Cardiopulmonar e Cuidados Cardiovasculares de Emergência (conferir versão vigente).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Parada cardiorrespiratória no adulto';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Parada cardiorrespiratória no adulto', 'Ciclo Clínico › Urgência e Emergência', 'flashcards', 'Revisão rápida de parada cardiorrespiratória no adulto.', $rs$# Parada cardiorrespiratória no adulto
Frequência das compressões :: 100 a 120/min
Profundidade das compressões no adulto :: 5 a 6 cm
Relação sem via aérea avançada :: 30:2
Ventilação com via aérea avançada :: 1 a cada 6 s (10/min), compressões contínuas
Ritmos chocáveis :: Fibrilação ventricular e taquicardia ventricular sem pulso
Adrenalina na PCR :: 1 mg a cada 3 a 5 min
Quando dar adrenalina no ritmo chocável :: Após o 2º choque
Dose de amiodarona na FV refratária :: 300 mg, depois 150 mg
EtCO₂ que sugere RCP ruim :: < 10 mmHg
Os 5 T :: Tensão no tórax, tamponamento, toxinas, trombose pulmonar, trombose coronariana
Choque na assistolia? :: Não$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Parada cardiorrespiratória no adulto';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Parada cardiorrespiratória no adulto', 'Ciclo Clínico › Urgência e Emergência', 'questoes', 'Questões comentadas de parada cardiorrespiratória no adulto.', $rs$# Parada cardiorrespiratória no adulto
1. Paciente em PCR com ritmo de fibrilação ventricular recebeu o 1º choque e 2 minutos de RCP. O ritmo persiste. Qual é a sequência correta?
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
> Um aumento súbito e sustentado do EtCO₂ é um forte indicador de RCE. Cheque pulso e ritmo.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Depressão e risco de suicídio';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Depressão e risco de suicídio', 'Ciclo Clínico › Psiquiatria', 'resumo', 'Critérios diagnósticos, tratamento com antidepressivos e avaliação do risco de suicídio.', $rs$## Diagnóstico (DSM-5-TR)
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

![Depressão: do rastreio ao tratamento](img/resumos/depressao-e-risco-de-suicidio.svg)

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
- Brasil. Ministério da Saúde. Notificação de violência interpessoal e autoprovocada (instrutivo vigente).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Depressão e risco de suicídio';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Depressão e risco de suicídio', 'Ciclo Clínico › Psiquiatria', 'flashcards', 'Revisão rápida de depressão e risco de suicídio.', $rs$# Depressão e risco de suicídio
Critério temporal da depressão maior :: ≥ 2 semanas
Sintomas obrigatórios (pelo menos um) :: Humor deprimido ou anedonia
Número mínimo de sintomas :: 5
Primeira linha farmacológica :: ISRS (sertralina, escitalopram, fluoxetina)
Tempo para começar a resposta ao antidepressivo :: 2 a 4 semanas
Duração após a remissão no 1º episódio :: 6 a 12 meses
Maior fator de risco para suicídio :: Tentativa prévia
Perguntar sobre suicídio aumenta o risco? :: Não
O que investigar antes de iniciar antidepressivo :: História de mania ou hipomania
Telefone do CVV :: 188
Tentativa de suicídio é de notificação? :: Sim, compulsória$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Depressão e risco de suicídio';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Depressão e risco de suicídio', 'Ciclo Clínico › Psiquiatria', 'questoes', 'Questões comentadas de depressão e risco de suicídio.', $rs$# Depressão e risco de suicídio
1. Mulher de 35 anos com humor deprimido, anedonia, insônia, fadiga e culpa há 4 semanas, com prejuízo no trabalho. Nega episódios de euforia. Sem ideação suicida. Qual é a conduta?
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
> Na depressão bipolar, antidepressivo isolado pode desencadear mania. Investigue sempre a bipolaridade.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Trauma cranioencefálico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Trauma cranioencefálico', 'Ciclo Clínico › Neurocirurgia', 'resumo', 'Glasgow, indicação de tomografia, hematomas extra e subdural e medidas contra lesão secundária.', $rs$## Classificação pela escala de coma de Glasgow
| Gravidade | Glasgow |
|---|---|
| Leve | 13 a 15 |
| Moderado | 9 a 12 |
| Grave | **3 a 8**: proteger a via aérea (intubação) |

- **Componentes:** abertura ocular (1 a 4), resposta verbal (1 a 5) e resposta motora (1 a 6).
- **Glasgow-P:** subtrai a reatividade pupilar (0 a 2). Use a melhor resposta motora.

![Hematoma extradural × subdural](img/resumos/trauma-cranioencefalico.svg)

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
- American College of Surgeons. ATLS, 10ª ed.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Trauma cranioencefálico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Trauma cranioencefálico', 'Ciclo Clínico › Neurocirurgia', 'flashcards', 'Revisão rápida de trauma cranioencefálico.', $rs$# Trauma cranioencefálico
TCE grave pelo Glasgow :: 3 a 8
Conduta no TCE com Glasgow ≤ 8 :: Via aérea definitiva (intubação)
Hematoma com intervalo lúcido :: Extradural
Vaso do hematoma extradural :: Artéria meníngea média
Imagem do hematoma extradural :: Lente biconvexa que não cruza suturas
Imagem do hematoma subdural :: Crescente côncavo-convexo que cruza suturas
Tríade de Cushing :: Hipertensão, bradicardia e respiração irregular
Corticoide no TCE? :: Contraindicado
Midríase unilateral no TCE :: Herniação uncal (III nervo) do mesmo lado
Hiperventilação no TCE :: Só transitória na herniação iminente
Sinais de fratura de base do crânio :: Olhos de guaxinim, sinal de Battle, rinorreia ou otorreia de líquor$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Trauma cranioencefálico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Trauma cranioencefálico', 'Ciclo Clínico › Neurocirurgia', 'questoes', 'Questões comentadas de trauma cranioencefálico.', $rs$# Trauma cranioencefálico
1. Motociclista com trauma na região temporal perde a consciência, recupera-se e conversa normalmente. Duas horas depois, apresenta rebaixamento e midríase à direita. Qual é o diagnóstico mais provável?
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
> O corticoide aumentou a mortalidade no TCE (estudo CRASH) e está contraindicado.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Testes diagnósticos: sensibilidade, especificidade e valores preditivos';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Testes diagnósticos: sensibilidade, especificidade e valores preditivos', 'Ciclo Clínico › Medicina Baseada em Evidências', 'resumo', 'Tabela 2×2, razões de verossimilhança e efeito da prevalência, com exemplos numéricos.', $rs$## Definições
- **Sensibilidade:** probabilidade de o teste ser **positivo nos doentes**. Teste sensível **negativo afasta** a doença (**SnNout**).
- **Especificidade:** probabilidade de o teste ser **negativo nos não doentes**. Teste específico **positivo confirma** (**SpPin**).
- **Valor preditivo positivo (VPP):** dado um teste positivo, a chance de ter a doença.
- **Valor preditivo negativo (VPN):** dado um teste negativo, a chance de não ter a doença.

![Tabela 2 × 2](img/resumos/testes-diagnosticos-sensibilidade-especificidade-e-valores-preditivos.svg)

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
- Medronho RA et al. Epidemiologia. 2ª ed. Atheneu, 2009.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Testes diagnósticos: sensibilidade, especificidade e valores preditivos';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Testes diagnósticos: sensibilidade, especificidade e valores preditivos', 'Ciclo Clínico › Medicina Baseada em Evidências', 'flashcards', 'Revisão rápida de testes diagnósticos: sensibilidade, especificidade e valores preditivos.', $rs$# Testes diagnósticos: sensibilidade, especificidade e valores preditivos
Fórmula da sensibilidade :: VP ÷ (VP + FN)
Fórmula da especificidade :: VN ÷ (VN + FP)
Fórmula do VPP :: VP ÷ (VP + FP)
O que significa SnNout :: Teste muito sensível, quando negativo, afasta a doença
O que significa SpPin :: Teste muito específico, quando positivo, confirma a doença
O que varia com a prevalência :: VPP e VPN
Fórmula da RV+ :: Sensibilidade ÷ (1 − especificidade)
Testes em paralelo aumentam :: A sensibilidade
Testes em série aumentam :: A especificidade
Teste ideal para rastreamento :: Alta sensibilidade
Doença rara: o VPP tende a ser :: Baixo$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Testes diagnósticos: sensibilidade, especificidade e valores preditivos';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Testes diagnósticos: sensibilidade, especificidade e valores preditivos', 'Ciclo Clínico › Medicina Baseada em Evidências', 'questoes', 'Questões comentadas de testes diagnósticos: sensibilidade, especificidade e valores preditivos.', $rs$# Testes diagnósticos: sensibilidade, especificidade e valores preditivos
1. Um teste tem sensibilidade de 90% e especificidade de 90%. Aplicado em população com prevalência de 1%, qual é o comportamento esperado do VPP?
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
> Testes em série aumentam a especificidade, reduzindo falso-positivos antes de uma decisão arriscada.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Atendimento inicial ao politraumatizado';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Atendimento inicial ao politraumatizado', 'Ciclo Clínico › Urgência e Emergência', 'resumo', 'Avaliação primária XABCDE, lesões que matam na primeira hora, exames adjuntos e avaliação secundária.', $rs$## Princípios
- **Tratar primeiro o que mata primeiro:** a avaliação primária identifica e trata ameaças à vida na ordem em que matam.
- **Reavaliar sempre** após cada intervenção e a qualquer piora.
- **XABCDE:** o "X" (hemorragia externa exsanguinante) foi incorporado ao pré-hospitalar (PHTLS) e às edições recentes do ATLS.

![Avaliação primária do trauma (XABCDE)](img/resumos/atendimento-inicial-ao-politraumatizado.svg)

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
- CRASH-2 Collaborators. Effects of tranexamic acid on death in trauma patients. Lancet, 2010.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Atendimento inicial ao politraumatizado';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Atendimento inicial ao politraumatizado', 'Ciclo Clínico › Urgência e Emergência', 'flashcards', 'Revisão rápida de atendimento inicial ao politraumatizado.', $rs$# Atendimento inicial ao politraumatizado
Ordem da avaliação primária :: XABCDE
O que é o X :: Hemorragia externa exsanguinante
Indicação clássica de via aérea definitiva :: Glasgow ≤ 8
Via aérea cirúrgica em menor de 12 anos :: Cricotireoidostomia por punção
Diagnóstico do pneumotórax hipertensivo :: Clínico, sem esperar radiografia
Hemotórax maciço :: > 1.500 mL na drenagem ou > 200 mL/h
Causa do choque no trauma até prova em contrário :: Hemorragia
Ácido tranexâmico no trauma :: 1 g IV em até 3 h
Tríade letal :: Hipotermia, acidose, coagulopatia
Contraindicação à sonda vesical no trauma :: Sangue no meato, hematoma perineal, próstata alta
Choque hemorrágico classe III :: Perda de 30 a 40%, com hipotensão$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Atendimento inicial ao politraumatizado';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Atendimento inicial ao politraumatizado', 'Ciclo Clínico › Urgência e Emergência', 'questoes', 'Questões comentadas de atendimento inicial ao politraumatizado.', $rs$# Atendimento inicial ao politraumatizado
1. Vítima de colisão automobilística chega com FR 34, SatO₂ 82%, desvio da traqueia para a esquerda, turgência jugular, murmúrio abolido à direita e PA 70/40. Qual é a conduta imediata?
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
> Sangue no meato sugere lesão uretral: faça uretrografia retrógrada antes.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Trauma torácico e pneumotórax';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Trauma torácico e pneumotórax', 'Ciclo Clínico › Cirurgia Torácica', 'resumo', 'Pneumotórax espontâneo e traumático, hemotórax, tamponamento, tórax instável e drenagem torácica.', $rs$## Pneumotórax espontâneo
- **Primário:** sem doença pulmonar; homem jovem, alto, magro, tabagista (rotura de blebs apicais).
- **Secundário:** com doença pulmonar (DPOC, fibrose cística, pneumocistose); mais grave.
- **Quadro:** dor torácica súbita ventilatório-dependente e dispneia; MV reduzido e timpanismo.
- **Diagnóstico:** radiografia (linha pleural) ou ultrassom (ausência de deslizamento pleural, "ponto pulmonar").
- **Tratamento (linhas gerais):**
  - pequeno e pouco sintomático: **observação** com oxigênio e nova radiografia;
  - sintomático ou grande: **aspiração por agulha** ou **dreno de pequeno calibre**;
  - diretrizes recentes (BTS 2023) valorizam os sintomas mais que o tamanho e admitem manejo ambulatorial em casos selecionados;
  - **cirurgia (videotoracoscopia)** na recorrência, fístula persistente, pneumotórax bilateral ou profissões de risco (piloto, mergulhador).

![Lesões torácicas que matam rápido](img/resumos/trauma-toracico-e-pneumotorax.svg)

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
- American College of Surgeons. ATLS, 10ª ed., 2018.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Trauma torácico e pneumotórax';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Trauma torácico e pneumotórax', 'Ciclo Clínico › Cirurgia Torácica', 'flashcards', 'Revisão rápida de trauma torácico e pneumotórax.', $rs$# Trauma torácico e pneumotórax
Perfil do pneumotórax espontâneo primário :: Homem jovem, alto, magro, tabagista
Sinal ultrassonográfico de pneumotórax :: Ausência de deslizamento pleural; ponto pulmonar
Tríade de Beck :: Hipotensão, turgência jugular, bulhas abafadas
Definição de tórax instável :: ≥ 2 costelas fraturadas em ≥ 2 pontos
Local da drenagem torácica :: 4º/5º espaço intercostal entre linha axilar anterior e média
Por que entrar na borda superior da costela :: O feixe vasculonervoso passa na borda inferior
Indicação de toracotomia no hemotórax :: > 1.500 mL inicial ou > 200 mL/h por 2 a 4 h
Borbulhamento persistente no selo d'água :: Fístula aérea
Pneumotórax aberto: conduta inicial :: Curativo de 3 pontas e drenagem
Cirurgia no pneumotórax espontâneo :: Recorrência, fístula persistente, bilateral, profissões de risco$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Trauma torácico e pneumotórax';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Trauma torácico e pneumotórax', 'Ciclo Clínico › Cirurgia Torácica', 'questoes', 'Questões comentadas de trauma torácico e pneumotórax.', $rs$# Trauma torácico e pneumotórax
1. Homem de 21 anos, alto e magro, tabagista, com dor torácica súbita à esquerda e dispneia leve. SatO₂ 96%. Radiografia: pneumotórax pequeno. Qual é a conduta?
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
> Evita lesão da artéria, veia e nervo intercostais.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Choque e drogas vasoativas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Choque e drogas vasoativas', 'Ciclo Clínico › Urgência e Emergência', 'resumo', 'Tipos de choque, como diferenciar à beira do leito, reposição volêmica e escolha de vasopressor e inotrópico.', $rs$## Definição
- **Choque:** falência circulatória com **hipoperfusão tecidual** — oferta de oxigênio insuficiente para a demanda.
- **Sinais de hipoperfusão (as "janelas"):**
  - pele: tempo de enchimento capilar > 3 s, livedo;
  - rim: diurese < 0,5 mL/kg/h;
  - cérebro: confusão, rebaixamento;
  - **lactato > 2 mmol/L**.
- **Hipotensão** (PAS < 90 ou PAM < 65) é comum, mas **não obrigatória** no início.

![Tipos de choque](img/resumos/choque-e-drogas-vasoativas.svg)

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
- De Backer D et al. Comparison of dopamine and norepinephrine in the treatment of shock (SOAP II). N Engl J Med, 2010.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Choque e drogas vasoativas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Choque e drogas vasoativas', 'Ciclo Clínico › Urgência e Emergência', 'flashcards', 'Revisão rápida de choque e drogas vasoativas.', $rs$# Choque e drogas vasoativas
Definição de choque :: Hipoperfusão tecidual por falência circulatória
Lactato que indica hipoperfusão :: > 2 mmol/L
Vasopressor de 1ª escolha no choque séptico :: Noradrenalina
Segunda droga no choque séptico :: Vasopressina
Inotrópico do choque cardiogênico :: Dobutamina
Droga de escolha na anafilaxia :: Adrenalina
Choque com bradicardia e pele quente após trauma medular :: Choque neurogênico
Meta de PAM habitual :: ≥ 65 mmHg
Choque obstrutivo: causas :: Tamponamento, pneumotórax hipertensivo, TEP maciço
Por que evitar dopamina :: Mais arritmias e sem benefício (SOAP II)
Teste de fluidorresponsividade à beira do leito :: Elevação passiva das pernas$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Choque e drogas vasoativas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Choque e drogas vasoativas', 'Ciclo Clínico › Urgência e Emergência', 'questoes', 'Questões comentadas de choque e drogas vasoativas.', $rs$# Choque e drogas vasoativas
1. Paciente com pneumonia, PA 80/45 após 30 mL/kg de Ringer lactato, lactato 5 mmol/L. Qual é o próximo passo?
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
> Perda do tônus simpático: hipotensão com bradicardia e vasodilatação. Exclua hemorragia associada.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Anafilaxia, urticária e angioedema';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Anafilaxia, urticária e angioedema', 'Ciclo Clínico › Urgência e Emergência', 'resumo', 'Critérios diagnósticos, adrenalina IM, doses, observação e diferenças entre urticária, angioedema histaminérgico e bradicinérgico.', $rs$## Definição e critérios (WAO 2020)
- **Anafilaxia:** reação de hipersensibilidade sistêmica grave, de início rápido, potencialmente fatal.
- **É provável quando:**
  1. início agudo (minutos a horas) com **pele/mucosa** (urticária, prurido, angioedema) **e** pelo menos um de: comprometimento **respiratório**, **hipotensão/disfunção orgânica** ou sintomas **gastrointestinais graves**;
  2. ou início agudo de **hipotensão, broncoespasmo ou envolvimento laríngeo** após exposição a alérgeno conhecido ou muito provável, **mesmo sem pele**.
- **Causas:** alimentos (crianças), medicamentos (adultos: antibióticos, AINE), picada de himenópteros, látex, contrastes.

![Anafilaxia: conduta](img/resumos/anafilaxia-urticaria-e-angioedema.svg)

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
- Zuberbier T et al. EAACI/GA²LEN/EuroGuiDerm/APAAACI guideline for urticaria. Allergy, 2022.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Anafilaxia, urticária e angioedema';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Anafilaxia, urticária e angioedema', 'Ciclo Clínico › Urgência e Emergência', 'flashcards', 'Revisão rápida de anafilaxia, urticária e angioedema.', $rs$# Anafilaxia, urticária e angioedema
Tratamento de 1ª linha da anafilaxia :: Adrenalina IM
Dose de adrenalina IM :: 0,01 mg/kg (máx. 0,5 mg adulto; 0,3 mg criança)
Local da adrenalina IM :: Face anterolateral da coxa
Intervalo para repetir adrenalina :: 5 a 15 min
Anti-histamínico na anafilaxia :: Adjuvante; não substitui adrenalina
Anafilaxia em usuário de betabloqueador refratária :: Glucagon
Exame que confirma anafilaxia depois :: Triptase sérica
Angioedema sem urticária por IECA :: Bradicinérgico
Tratamento do angioedema hereditário :: Icatibanto ou concentrado de C1-INH
Urticária crônica :: Mais de 6 semanas
1ª linha na urticária :: Anti-H1 de 2ª geração$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Anafilaxia, urticária e angioedema';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Anafilaxia, urticária e angioedema', 'Ciclo Clínico › Urgência e Emergência', 'questoes', 'Questões comentadas de anafilaxia, urticária e angioedema.', $rs$# Anafilaxia, urticária e angioedema
1. Mulher come camarão e, 15 minutos depois, tem urticária difusa, rouquidão, sibilância e PA 82/50. Qual é a primeira medida?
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
> A prevenção de novos episódios e o tratamento rápido na recorrência salvam vidas.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Intoxicações exógenas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Intoxicações exógenas', 'Ciclo Clínico › Urgência e Emergência', 'resumo', 'Abordagem inicial, síndromes toxicológicas, antídotos principais e medidas de descontaminação.', $rs$## Abordagem inicial
1. **ABCDE** e estabilização (via aérea, glicemia capilar, ECG).
2. **Identificar o agente:** o que, quanto, quando, por qual via; embalagens; testemunhas.
3. **Reconhecer a síndrome** (toxíndrome) pelo exame.
4. **Descontaminar** quando indicado.
5. **Antídoto** específico.
6. **Ligar para o CIATox:** Disque-Intoxicação **0800 722 6001**.
7. **Notificação compulsória** (intoxicação exógena) e avaliação psiquiátrica nas tentativas de suicídio.

![Síndromes toxicológicas](img/resumos/intoxicacoes-exogenas.svg)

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
- Brasil. Ministério da Saúde/ANVISA. Rede Nacional de Centros de Informação e Assistência Toxicológica (RENACIAT) — Disque-Intoxicação 0800 722 6001.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Intoxicações exógenas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Intoxicações exógenas', 'Ciclo Clínico › Urgência e Emergência', 'flashcards', 'Revisão rápida de intoxicações exógenas.', $rs$# Intoxicações exógenas
Antídoto do paracetamol :: N-acetilcisteína
Antídoto dos opioides :: Naloxona
Tratamento da intoxicação por organofosforado :: Atropina ± pralidoxima
Tricíclico com QRS > 100 ms :: Bicarbonato de sódio
Antídoto do cianeto :: Hidroxocobalamina
Antídoto da metemoglobinemia :: Azul de metileno
Carvão ativado: janela ideal :: Até 1 h após a ingestão
Substâncias que o carvão não adsorve :: Álcoois, metais (ferro, lítio), cáusticos, hidrocarbonetos
Síndrome com pele seca, midríase e retenção urinária :: Anticolinérgica
Disque-Intoxicação :: 0800 722 6001
Miose + depressão respiratória :: Opioide
Intoxicação por betabloqueador :: Glucagon; insulina em altas doses$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Intoxicações exógenas';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Intoxicações exógenas', 'Ciclo Clínico › Urgência e Emergência', 'questoes', 'Questões comentadas de intoxicações exógenas.', $rs$# Intoxicações exógenas
1. Agricultor chega com miose, sudorese, sialorreia, broncorreia, bradicardia e fasciculações após aplicar agrotóxico. Qual é o tratamento principal?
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
> O carvão não adsorve metais, álcoois nem cáusticos e tem benefício maior quando precoce.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Crise convulsiva, epilepsia e estado de mal epiléptico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Crise convulsiva, epilepsia e estado de mal epiléptico', 'Ciclo Clínico › Urgência e Emergência', 'resumo', 'Primeira crise, classificação ILAE, escolha de anticrisiógeno e protocolo do estado de mal.', $rs$## Definições
- **Crise epiléptica:** sinais e sintomas transitórios por atividade neuronal anormal excessiva.
- **Epilepsia (ILAE):** pelo menos 2 crises não provocadas com > 24 h de intervalo; ou 1 crise não provocada com risco de recorrência ≥ 60% (ex.: lesão estrutural, EEG epileptiforme); ou síndrome epiléptica.
- **Crise provocada (sintomática aguda):** hipoglicemia, hiponatremia, abstinência alcoólica, AVC agudo, TCE, infecção do SNC. Trata-se a causa.
- **Estado de mal epiléptico:** crise tônico-clônica ≥ **5 minutos** ou crises repetidas sem recuperação da consciência entre elas.

## Classificação ILAE 2017
- **Início focal** (com ou sem perda de percepção; pode evoluir para tônico-clônica bilateral).
- **Início generalizado** (tônico-clônica, ausência, mioclônica, atônica).
- **Início desconhecido.**

![Estado de mal epiléptico convulsivo](img/resumos/crise-convulsiva-epilepsia-e-estado-de-mal-epileptico.svg)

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
- Kapur J et al. Randomized Trial of Three Anticonvulsant Medications for Status Epilepticus (ESETT). N Engl J Med, 2019.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Crise convulsiva, epilepsia e estado de mal epiléptico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Crise convulsiva, epilepsia e estado de mal epiléptico', 'Ciclo Clínico › Urgência e Emergência', 'flashcards', 'Revisão rápida de crise convulsiva, epilepsia e estado de mal epiléptico.', $rs$# Crise convulsiva, epilepsia e estado de mal epiléptico
Tempo que define estado de mal convulsivo :: ≥ 5 minutos
1ª linha no estado de mal :: Benzodiazepínico
Benzodiazepínico sem acesso venoso :: Midazolam IM (ou intranasal/bucal)
Drogas de 2ª linha no estado de mal :: Fenitoína/fosfenitoína, valproato ou levetiracetam (equivalentes no ESETT)
Estado de mal refratário :: Intubação + infusão (midazolam, propofol, tiopental) com EEG
Definição de epilepsia :: 2 crises não provocadas > 24 h de intervalo, ou 1 com alto risco de recorrência
Anticrisiógeno a evitar em mulher em idade fértil :: Valproato
Droga de escolha na ausência :: Etossuximida (ou valproato)
Drogas que pioram ausência :: Carbamazepina e fenitoína
Etilista convulsionando com hipoglicemia :: Tiamina + glicose
Exame para estado de mal não convulsivo :: EEG$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Crise convulsiva, epilepsia e estado de mal epiléptico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Crise convulsiva, epilepsia e estado de mal epiléptico', 'Ciclo Clínico › Urgência e Emergência', 'questoes', 'Questões comentadas de crise convulsiva, epilepsia e estado de mal epiléptico.', $rs$# Crise convulsiva, epilepsia e estado de mal epiléptico
1. Homem em crise tônico-clônica generalizada há 8 minutos, sem acesso venoso. Glicemia 110. Qual é a conduta?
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
> O valproato tem alto risco de malformações e de prejuízo do neurodesenvolvimento.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Via aérea e intubação em sequência rápida';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Via aérea e intubação em sequência rápida', 'Ciclo Clínico › Urgência e Emergência', 'resumo', 'Indicações, preditores de via aérea difícil, os 7 Ps, drogas de indução e bloqueio e plano de resgate.', $rs$## Indicações de via aérea definitiva
- **Falha em proteger** a via aérea (Glasgow ≤ 8, ausência de reflexos).
- **Falha em oxigenar ou ventilar.**
- **Curso clínico previsto** (queimadura de via aérea, angioedema progressivo, trauma cervical em expansão).

## Preditores de via aérea difícil
- **LEMON:** Look (aparência), Evaluate 3-3-2 (abertura de boca, mento-hioide, tireoide-assoalho), **Mallampati**, Obstrução, Neck (mobilidade cervical).
- **Ventilação com máscara difícil (ROMAN/MOANS):** barba, obesidade, idade, sem dentes, rigidez pulmonar, apneia do sono.
- **Fisiologicamente difícil:** hipoxemia, hipotensão, acidose grave — risco de PCR na intubação.

![Sequência rápida de intubação (7 Ps)](img/resumos/via-aerea-e-intubacao-em-sequencia-rapida.svg)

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
- Brown CA, Sakles JC, Mick NW. The Walls Manual of Emergency Airway Management. 6ª ed., 2022.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Via aérea e intubação em sequência rápida';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Via aérea e intubação em sequência rápida', 'Ciclo Clínico › Urgência e Emergência', 'flashcards', 'Revisão rápida de via aérea e intubação em sequência rápida.', $rs$# Via aérea e intubação em sequência rápida
Padrão para confirmar a intubação :: Capnografia em forma de onda
Mnemônico de intubação difícil :: LEMON
Regra 3-3-2 :: Abertura de boca, distância mento-hioide, distância tireoide-assoalho (dedos)
Indutor preferido no choque e na asma :: Cetamina
Efeito adverso do etomidato :: Supressão adrenal transitória
Dose de succinilcolina :: 1 a 1,5 mg/kg
Contraindicações da succinilcolina :: Hipercalemia, queimado/esmagamento após 24 a 72 h, doença neuromuscular, hipertermia maligna
Reversor do rocurônio :: Sugamadex
Situação CICO :: Não intubo, não oxigeno: cricotireoidostomia
Dispositivo de resgate após falha de intubação :: Supraglótico (máscara laríngea)
Pré-oxigenação :: O₂ a 100% por 3 min ou 8 capacidades vitais$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Via aérea e intubação em sequência rápida';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Via aérea e intubação em sequência rápida', 'Ciclo Clínico › Urgência e Emergência', 'questoes', 'Questões comentadas de via aérea e intubação em sequência rápida.', $rs$# Via aérea e intubação em sequência rápida
1. Paciente em choque séptico, PA 78/40, precisa ser intubado. Qual indutor é mais adequado?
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
> A radiografia avalia a altura do tubo, mas não confirma que está na traqueia.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Acidentes por animais peçonhentos';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Acidentes por animais peçonhentos', 'Ciclo Clínico › Urgência e Emergência', 'resumo', 'Serpentes (botrópico, crotálico, laquético, elapídico), escorpiões e aranhas: quadro, classificação e soroterapia.', $rs$## Primeiros cuidados (todos)
- **Lavar** o local com água e sabão; manter o membro elevado e o paciente em repouso.
- **Não fazer:** torniquete ou garrote, cortar, furar, sugar o local, aplicar substâncias.
- **Levar ao serviço de saúde** rapidamente; se possível, foto do animal (sem arriscar nova picada).
- **Notificação compulsória** no SINAN.
- **Soro:** disponível na rede pública (unidades de referência). Faça em ambiente com suporte para reação anafilática.

![Acidentes ofídicos no Brasil](img/resumos/acidentes-por-animais-peconhentos.svg)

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
- Brasil. Ministério da Saúde. Manual de Diagnóstico e Tratamento de Acidentes por Animais Peçonhentos, 2ª ed. (conferir edição vigente).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Acidentes por animais peçonhentos';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Acidentes por animais peçonhentos', 'Ciclo Clínico › Urgência e Emergência', 'flashcards', 'Revisão rápida de acidentes por animais peçonhentos.', $rs$# Acidentes por animais peçonhentos
Acidente ofídico mais comum no Brasil :: Botrópico (jararaca)
Exame que avalia envenenamento ofídico :: Tempo de coagulação
Acidente com fácies miastênica e urina escura :: Crotálico
Complicação renal do crotálico :: Lesão renal aguda por rabdomiólise
Acidente com sintomas vagais :: Laquético
Acidente com paralisia respiratória :: Elapídico (coral)
Torniquete em picada de cobra? :: Nunca
Maior gravidade no escorpionismo :: Crianças: edema pulmonar e choque
Aranha com necrose e hemólise :: Loxosceles (marrom)
Aranha com dor imediata intensa :: Phoneutria (armadeira)
Acidente com animal peçonhento é de notificação? :: Sim, compulsória$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Acidentes por animais peçonhentos';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Acidentes por animais peçonhentos', 'Ciclo Clínico › Urgência e Emergência', 'questoes', 'Questões comentadas de acidentes por animais peçonhentos.', $rs$# Acidentes por animais peçonhentos
1. Lavrador picado no pé há 3 horas apresenta edema e equimose locais importantes, gengivorragia e tempo de coagulação incoagulável. Qual é o diagnóstico e a conduta?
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
> Torniquete agrava a lesão local e não impede o envenenamento.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Ventilação mecânica e SDRA';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Ventilação mecânica e SDRA', 'Ciclo Clínico › Medicina Intensiva', 'resumo', 'Modos básicos, ajuste inicial, ventilação protetora, critérios de Berlim e terapias na SDRA.', $rs$## Modos básicos
- **Volume controlado (VCV):** você fixa o volume; a pressão varia — monitore **pico** e **platô**.
- **Pressão controlada (PCV):** você fixa a pressão; o volume varia com complacência e resistência.
- **Pressão de suporte (PSV):** modo espontâneo; usado no **desmame** (teste de respiração espontânea).

## Mecânica
- **Pressão de pico alta com platô normal:** problema de **resistência** (broncoespasmo, secreção, tubo dobrado).
- **Pico e platô altos:** problema de **complacência** (SDRA, pneumotórax, intubação seletiva, distensão abdominal).
- **Driving pressure** = platô − PEEP; associada à mortalidade na SDRA.

![Ajuste inicial e SDRA](img/resumos/ventilacao-mecanica-e-sdra.svg)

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
- Qadir N et al. An Update on Management of Adult Patients with ARDS: ATS Clinical Practice Guideline. Am J Respir Crit Care Med, 2024.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Ventilação mecânica e SDRA';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Ventilação mecânica e SDRA', 'Ciclo Clínico › Medicina Intensiva', 'flashcards', 'Revisão rápida de ventilação mecânica e sdra.', $rs$# Ventilação mecânica e SDRA
Volume corrente protetor :: 6 mL/kg de peso predito
Limite de pressão de platô :: ≤ 30 cmH₂O
Driving pressure :: Platô − PEEP; meta ≤ 15
Pico alto com platô normal :: Problema de resistência (broncoespasmo, secreção)
SDRA grave (Berlim) :: P/F < 100 com PEEP ≥ 5
Indicação de prona :: SDRA com P/F < 150, ≥ 16 h/dia
Peso predito do homem :: 50 + 0,91 × (altura − 152,4)
Modo usado no desmame :: Pressão de suporte (ou tubo T)
Índice de Tobin favorável :: FR/VC < 105
Mnemônico da piora súbita no ventilador :: DOPE
Hipercapnia permissiva: pH aceitável :: > 7,20$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Ventilação mecânica e SDRA';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Ventilação mecânica e SDRA', 'Ciclo Clínico › Medicina Intensiva', 'questoes', 'Questões comentadas de ventilação mecânica e sdra.', $rs$# Ventilação mecânica e SDRA
1. Homem de 1,80 m com SDRA. Qual é o volume corrente inicial adequado?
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
> O estudo PROSEVA mostrou redução de mortalidade com prona precoce e prolongada.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Sedação, analgesia e delirium na UTI';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Sedação, analgesia e delirium na UTI', 'Ciclo Clínico › Medicina Intensiva', 'resumo', 'Analgesia primeiro, sedação leve, escalas (RASS, CAM-ICU), drogas e pacote ABCDEF.', $rs$## Princípios (diretriz PADIS)
- **Analgesia primeiro** (analgossedação): muita agitação é dor não tratada.
- **Sedação leve** na maioria dos pacientes ventilados: mais rápido desmame e menos delirium.
- **Sedação profunda** só em indicações específicas: SDRA grave com bloqueio neuromuscular, hipertensão intracraniana, estado de mal.
- **Interrupção diária** da sedação com teste de respiração espontânea.

## Escalas
- **Dor:** EVN quando o paciente fala; **BPS** ou **CPOT** quando não.
- **Sedação:** **RASS** de +4 (combativo) a −5 (não despertável); meta habitual **0 a −2**.
- **Delirium:** **CAM-ICU** — alteração aguda/flutuante do estado mental + desatenção + (pensamento desorganizado **ou** nível de consciência alterado).

![Sedoanalgesia na UTI (PADIS)](img/resumos/sedacao-analgesia-e-delirium-na-uti.svg)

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
- Girard TD et al. Haloperidol and Ziprasidone for Treatment of Delirium in Critical Illness (MIND-USA). N Engl J Med, 2018.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Sedação, analgesia e delirium na UTI';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Sedação, analgesia e delirium na UTI', 'Ciclo Clínico › Medicina Intensiva', 'flashcards', 'Revisão rápida de sedação, analgesia e delirium na uti.', $rs$# Sedação, analgesia e delirium na UTI
Princípio da sedoanalgesia na UTI :: Analgesia primeiro, sedação leve
Meta habitual de RASS :: 0 a −2
Escala de dor no paciente que não fala :: BPS ou CPOT
Escala de delirium na UTI :: CAM-ICU
Sedativo que menos causa delirium :: Dexmedetomidina
Sedativo a evitar de rotina :: Benzodiazepínico (midazolam)
Tipo de delirium mais comum :: Hipoativo
Antipsicótico previne delirium? :: Não de forma consistente
Efeito adverso do propofol em infusão prolongada :: Síndrome de infusão do propofol; hipertrigliceridemia
Efeito adverso da dexmedetomidina :: Bradicardia e hipotensão
O que é o pacote ABCDEF :: Analgesia, despertar/respiração, escolha do sedativo, delirium, mobilização precoce, família$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Sedação, analgesia e delirium na UTI';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Sedação, analgesia e delirium na UTI', 'Ciclo Clínico › Medicina Intensiva', 'questoes', 'Questões comentadas de sedação, analgesia e delirium na uti.', $rs$# Sedação, analgesia e delirium na UTI
1. Paciente em ventilação mecânica por pneumonia está agitado (RASS +2), taquicárdico e com expressão de dor. Qual é a primeira medida?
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
> O delirium hipoativo é o mais comum e o mais subdiagnosticado.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Morte encefálica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Morte encefálica', 'Ciclo Clínico › Medicina Intensiva', 'resumo', 'Pré-requisitos, exames clínicos, teste de apneia e exame complementar segundo a Resolução CFM 2.173/2017.', $rs$## Base legal
- **Resolução CFM nº 2.173/2017** define os critérios.
- **Lei nº 9.434/1997** (transplantes) obriga a **notificação** de morte encefálica à Central Estadual de Transplantes, independentemente da doação.
- **Morte encefálica é morte.** A hora do óbito é a da **conclusão** do último procedimento do protocolo.

![Diagnóstico de morte encefálica (CFM 2.173/2017)](img/resumos/morte-encefalica.svg)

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
- Brasil. Lei nº 9.434, de 4 de fevereiro de 1997 (e alterações).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Morte encefálica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Morte encefálica', 'Ciclo Clínico › Medicina Intensiva', 'flashcards', 'Revisão rápida de morte encefálica.', $rs$# Morte encefálica
Norma brasileira sobre morte encefálica :: Resolução CFM 2.173/2017
Tempo mínimo de observação :: 6 h (24 h na encefalopatia hipóxico-isquêmica)
Número de exames clínicos :: 2, por médicos diferentes
Intervalo entre exames em > 2 anos :: 1 h
PaCO₂ que confirma teste de apneia :: > 55 mmHg
Exame complementar é obrigatório? :: Sim
Reflexos medulares invalidam o diagnóstico? :: Não
Hora do óbito :: Conclusão do último procedimento do protocolo
Notificação obrigatória :: Central Estadual de Transplantes
Quem autoriza a doação de órgãos :: A família (cônjuge ou parente até o 2º grau)
Temperatura mínima para o protocolo :: > 35 °C$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Morte encefálica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Morte encefálica', 'Ciclo Clínico › Medicina Intensiva', 'questoes', 'Questões comentadas de morte encefálica.', $rs$# Morte encefálica
1. Sobre o diagnóstico de morte encefálica no Brasil, é correto:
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
> A notificação é obrigatória, e o suporte pode ser retirado após o diagnóstico.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Afogamento';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Afogamento', 'Ciclo Clínico › Urgência e Emergência', 'resumo', 'Classificação de Szpilman, cadeia de sobrevivência, prioridade da ventilação e cuidados hospitalares.', $rs$## Conceitos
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

![Afogamento: atendimento](img/resumos/afogamento.svg)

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
- American Heart Association. 2025 Guidelines for CPR and ECC (circunstâncias especiais).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Afogamento';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Afogamento', 'Ciclo Clínico › Urgência e Emergência', 'flashcards', 'Revisão rápida de afogamento.', $rs$# Afogamento
Evento central no afogamento :: Hipóxia
Primeiro passo na RCP do afogado :: Ventilações de resgate
Manobra de Heimlich no afogado? :: Não
Grau 3 de Szpilman :: Edema pulmonar sem hipotensão
Grau 4 de Szpilman :: Edema pulmonar com hipotensão
Grau 5 de Szpilman :: Parada respiratória isolada
Imobilizar a coluna sempre? :: Só se houver mecanismo de trauma (mergulho em água rasa)
Água doce × salgada :: Diferença pouco relevante clinicamente
Antibiótico profilático no afogamento? :: Não de rotina
Prevenção em crianças :: Supervisão ao alcance do braço, cercas, colete, natação$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Afogamento';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Afogamento', 'Ciclo Clínico › Urgência e Emergência', 'questoes', 'Questões comentadas de afogamento.', $rs$# Afogamento
1. Criança de 4 anos retirada da piscina inconsciente, sem respirar, com pulso central palpável. Qual é a conduta?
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
> A fisiopatologia central é hipóxica; ventilação e oxigenação são prioridade.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Princípios do SUS e atributos da APS';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Princípios do SUS e atributos da APS', 'Ciclo Clínico › Medicina de Família e Comunidade', 'resumo', 'Princípios doutrinários e organizativos do SUS, atributos de Starfield e organização da Atenção Primária.', $rs$## Base legal
- **Constituição Federal de 1988, art. 196:** a saúde é **direito de todos e dever do Estado**.
- **Lei nº 8.080/1990 (Lei Orgânica da Saúde):** organização e funcionamento do SUS, princípios e diretrizes.
- **Lei nº 8.142/1990:** **participação da comunidade** (conselhos e conferências de saúde) e transferências intergovernamentais (fundo a fundo).
- **Decreto nº 7.508/2011:** regiões de saúde, portas de entrada, RENASES, RENAME, Contrato Organizativo da Ação Pública (COAP).
- **PNAB (Portaria nº 2.436/2017):** Política Nacional de Atenção Básica; Estratégia Saúde da Família como prioritária.

![SUS e Atenção Primária](img/resumos/principios-do-sus-e-atributos-da-aps.svg)

## Princípios
- **Universalidade:** acesso a todos, sem contribuição prévia.
- **Integralidade:** ações de promoção, prevenção, tratamento e reabilitação; ver a pessoa como um todo; articulação entre níveis.
- **Equidade:** tratar desigualmente os desiguais — mais recursos para quem mais precisa (não confundir com igualdade).
- **Descentralização** com direção única em cada esfera; **municipalização**.
- **Regionalização e hierarquização:** rede organizada por complexidade crescente em regiões.
- **Participação social:** conselhos (permanentes, deliberativos, paritários — 50% usuários) e conferências (a cada 4 anos).

## Atenção Primária à Saúde (APS)
- **Porta de entrada preferencial** e **ordenadora** da rede; resolve cerca de 80 a 85% dos problemas.
- **Equipe de Saúde da Família:** médico, enfermeiro, técnico/auxiliar de enfermagem e agentes comunitários de saúde; equipe de saúde bucal pode compor.
- **Território adscrito:** a PNAB 2017 recomenda população de 2.000 a 3.500 pessoas por equipe (ajustada por vulnerabilidade).
- **Atributos de Barbara Starfield:**
  - **acesso de primeiro contato:** a APS é o primeiro recurso procurado;
  - **longitudinalidade:** vínculo e acompanhamento ao longo do tempo (não é continuidade de um episódio);
  - **integralidade:** oferta ampla de serviços e reconhecimento das necessidades;
  - **coordenação:** integra cuidados de diferentes pontos da rede (referência e contrarreferência);
  - derivados: **orientação familiar, comunitária e competência cultural**.
- **Financiamento da APS:** mudou nos últimos anos (Previne Brasil, depois novo modelo de cofinanciamento); confira a normativa vigente.

## ⚠️ Pegadinhas
- **Equidade ≠ igualdade.**
- **Longitudinalidade ≠ continuidade:** longitudinalidade é a relação ao longo do tempo, mesmo entre problemas diferentes.
- **Lei 8.142** trata de participação social e financiamento; **Lei 8.080** trata da organização geral.
- **Saúde suplementar** (planos) é regulada pela ANS, fora do SUS; a iniciativa privada participa do SUS de forma **complementar**.

## 🎯 Como cai na prova
"Paciente acompanhado pela mesma equipe há 10 anos, por diferentes problemas." Qual atributo? **Longitudinalidade.**

## 📚 Referências
- Brasil. Constituição Federal de 1988, arts. 196 a 200; Lei nº 8.080/1990; Lei nº 8.142/1990; Decreto nº 7.508/2011.
- Brasil. Ministério da Saúde. Portaria nº 2.436/2017 (PNAB).
- Starfield B. Atenção primária: equilíbrio entre necessidades de saúde, serviços e tecnologia. UNESCO/Ministério da Saúde, 2002.
- Gusso G, Lopes JMC, Dias LC. Tratado de Medicina de Família e Comunidade. 2ª ed. Artmed, 2019.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Princípios do SUS e atributos da APS';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Princípios do SUS e atributos da APS', 'Ciclo Clínico › Medicina de Família e Comunidade', 'flashcards', 'Revisão rápida de princípios do sus e atributos da aps.', $rs$# Princípios do SUS e atributos da APS
Princípios doutrinários do SUS :: Universalidade, integralidade, equidade
Lei que organiza o SUS :: Lei 8.080/1990
Lei da participação social no SUS :: Lei 8.142/1990
Proporção de usuários nos conselhos de saúde :: 50% (paritário)
Periodicidade das conferências de saúde :: A cada 4 anos
Equidade significa :: Tratar desigualmente os desiguais
Atributos essenciais da APS (Starfield) :: Primeiro contato, longitudinalidade, integralidade, coordenação
Atributos derivados da APS :: Orientação familiar, comunitária, competência cultural
Longitudinalidade :: Vínculo e acompanhamento ao longo do tempo
População recomendada por equipe (PNAB 2017) :: 2.000 a 3.500 pessoas
Papel da iniciativa privada no SUS :: Complementar$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Princípios do SUS e atributos da APS';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Princípios do SUS e atributos da APS', 'Ciclo Clínico › Medicina de Família e Comunidade', 'questoes', 'Questões comentadas de princípios do sus e atributos da aps.', $rs$# Princípios do SUS e atributos da APS
1. A destinação de mais recursos a uma população ribeirinha com piores indicadores de saúde é exemplo de qual princípio do SUS?
a) Universalidade
*b) Equidade
c) Hierarquização
d) Descentralização
e) Integralidade
> Equidade é tratar desigualmente os desiguais, conforme a necessidade.

2. Uma médica de família acompanha a mesma família há 8 anos, atendendo pré-natal, hipertensão e puericultura. Qual atributo da APS está em destaque?
a) Acesso de primeiro contato
*b) Longitudinalidade
c) Competência cultural
d) Coordenação
e) Orientação comunitária
> Longitudinalidade é a relação contínua ao longo do tempo, independentemente do problema.

3. Qual lei dispõe sobre a participação da comunidade na gestão do SUS?
a) Lei 8.080/1990
*b) Lei 8.142/1990
c) Lei 9.434/1997
d) Lei 12.845/2013
e) Decreto 7.508/2011
> A Lei 8.142/1990 criou os conselhos e as conferências de saúde.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Ferramentas da Medicina de Família: MCCP, genograma, ecomapa e visita domiciliar';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Ferramentas da Medicina de Família: MCCP, genograma, ecomapa e visita domiciliar', 'Ciclo Clínico › Medicina de Família e Comunidade', 'resumo', 'Método clínico centrado na pessoa, abordagem familiar (genograma, ecomapa, ciclo de vida, APGAR, FIRO, PRACTICE) e visita domiciliar.', $rs$## Método clínico centrado na pessoa (MCCP)
- **Proposto por Moira Stewart e colaboradores** (escola canadense de MFC).
- **Componentes (4 na versão atual):**
  1. **Explorar a saúde, a doença e a experiência da doença** — a experiência do paciente pelo **SIFE**: **S**entimentos, **I**deias, **F**unções (impacto no dia a dia) e **E**xpectativas;
  2. **Entender a pessoa como um todo** (história de vida, família, contexto);
  3. **Elaborar um plano conjunto** de manejo (problemas, metas, papéis);
  4. **Intensificar a relação** entre a pessoa e o médico.
- **Benefícios:** maior adesão, satisfação, menos exames desnecessários e melhores desfechos.

![Ferramentas da MFC](img/resumos/ferramentas-da-medicina-de-familia-mccp-genograma-ecomapa-e-visita-domiciliar.svg)

## Abordagem familiar
- **Genograma:** representa a família em **pelo menos 3 gerações**, com símbolos padronizados (quadrado = homem; círculo = mulher; X = falecido), doenças, relações e eventos.
- **Ecomapa:** mostra as **conexões da família com a comunidade** e recursos externos, com linhas que indicam vínculos fortes, frágeis ou estressantes.
- **Ciclo de vida familiar:** fases (casal, filhos pequenos, adolescentes, saída dos filhos, velhice) e crises esperadas de transição; crises **não esperadas** (morte precoce, doença grave, desemprego).
- **APGAR familiar:** questionário de percepção da funcionalidade (Adaptação, Participação, Crescimento — *Growth*, Afeição, Resolução).
- **FIRO:** inclusão, controle e intimidade nas relações familiares.
- **PRACTICE:** roteiro de entrevista familiar (Problema, Papéis, Afeto, Comunicação, Tempo no ciclo de vida, Doenças, Enfrentamento — *Coping*, Ecologia).

## Visita domiciliar
- **Indicações:** pessoas restritas ao domicílio (acamados, pós-alta, cuidados paliativos), avaliação do contexto, busca ativa, situações de risco.
- **Planejamento:** objetivo definido, agendamento, registro e participação da equipe (ACS tem papel central no cadastro e na visita mensal).
- **Atenção Domiciliar:** modalidades AD1 (APS), AD2 e AD3 (Serviço de Atenção Domiciliar — Melhor em Casa), conforme complexidade.

## ⚠️ Pegadinhas
- **Genograma ≠ heredograma:** o genograma inclui relações e contexto; o heredograma foca herança genética.
- **Ecomapa** é sobre **relações externas**; genograma é sobre a **estrutura interna** da família.
- **SIFE** é da experiência da doença, não do exame físico.

## 🎯 Como cai na prova
"Médico pergunta à paciente o que ela acha que está causando a dor e o que espera da consulta." Qual componente do MCCP? **Explorar a experiência da doença (ideias e expectativas — SIFE).**

## 📚 Referências
- Stewart M et al. Medicina centrada na pessoa: transformando o método clínico. 3ª ed. Artmed, 2017.
- Gusso G, Lopes JMC, Dias LC. Tratado de Medicina de Família e Comunidade. 2ª ed. Artmed, 2019.
- Brasil. Ministério da Saúde. Caderno de Atenção Domiciliar (conferir edição vigente).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Ferramentas da Medicina de Família: MCCP, genograma, ecomapa e visita domiciliar';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Ferramentas da Medicina de Família: MCCP, genograma, ecomapa e visita domiciliar', 'Ciclo Clínico › Medicina de Família e Comunidade', 'flashcards', 'Revisão rápida de ferramentas da medicina de família: mccp, genograma, ecomapa e visita domiciliar.', $rs$# Ferramentas da Medicina de Família: MCCP, genograma, ecomapa e visita domiciliar
O que é SIFE :: Sentimentos, Ideias, Funções, Expectativas
Componentes do MCCP :: Experiência da doença; pessoa como um todo; plano conjunto; relação médico-pessoa
Genograma: mínimo de gerações :: 3
O que o ecomapa mostra :: Relações da família com o meio externo
APGAR familiar avalia :: Funcionalidade familiar percebida
PRACTICE :: Roteiro de entrevista familiar
Crise normativa :: Transição esperada do ciclo de vida familiar
Quem faz visita mensal às famílias :: Agente comunitário de saúde
Atenção domiciliar pela APS :: AD1
Programa de atenção domiciliar AD2/AD3 :: Melhor em Casa (SAD)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Ferramentas da Medicina de Família: MCCP, genograma, ecomapa e visita domiciliar';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Ferramentas da Medicina de Família: MCCP, genograma, ecomapa e visita domiciliar', 'Ciclo Clínico › Medicina de Família e Comunidade', 'questoes', 'Questões comentadas de ferramentas da medicina de família: mccp, genograma, ecomapa e visita domiciliar.', $rs$# Ferramentas da Medicina de Família: MCCP, genograma, ecomapa e visita domiciliar
1. Na consulta, o médico pergunta: "O que o senhor acha que está causando isso? Como isso tem afetado seu trabalho? O que espera de hoje?". Qual componente do MCCP está sendo aplicado?
*a) Explorar a saúde, a doença e a experiência da doença
b) Elaborar um plano conjunto
c) Incorporar prevenção
d) Ser realista
e) Intensificar a relação médico-pessoa
> São perguntas do SIFE (ideias, funções e expectativas).

2. Qual ferramenta representa as relações da família com escola, trabalho, igreja e serviços de saúde?
a) Genograma
*b) Ecomapa
c) APGAR familiar
d) Heredograma
e) FIRO
> O ecomapa mostra as conexões externas da família.

3. Sobre o genograma, é correto:
a) Representa apenas doenças genéticas
*b) Inclui ao menos 3 gerações, com doenças, eventos e relações familiares
c) Substitui a anamnese
d) Só é usado em pediatria
e) Mostra a rede social externa da família
> O genograma é a estrutura interna da família ao longo das gerações.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Níveis de prevenção e prevenção quaternária';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Níveis de prevenção e prevenção quaternária', 'Ciclo Clínico › Medicina de Família e Comunidade', 'resumo', 'Prevenção primordial, primária, secundária, terciária e quaternária, com exemplos e o modelo de Jamoulle.', $rs$## Modelo clássico (Leavell e Clark)
- **Primordial:** evitar que os fatores de risco surjam (políticas públicas, ambiente saudável).
- **Primária:** impedir o aparecimento da doença — promoção da saúde e proteção específica (vacinas, fluoretação, cinto).
- **Secundária:** detectar precocemente e tratar a doença ainda assintomática ou inicial (rastreamento).
- **Terciária:** reduzir incapacidades e complicações de doença estabelecida (reabilitação, prevenção de pé diabético ulcerado).

![Níveis de prevenção](img/resumos/niveis-de-prevencao-e-prevencao-quaternaria.svg)

## Prevenção quaternária (Marc Jamoulle)
- **Definição:** ação para identificar o paciente em **risco de medicalização excessiva**, protegê-lo de intervenções desnecessárias e oferecer alternativas eticamente aceitáveis.
- **Fundamento:** *primum non nocere* — a intervenção médica também causa dano.
- **Exemplos:**
  - evitar rastreamentos sem benefício (PSA sem decisão compartilhada; exames "de rotina" sem indicação);
  - evitar **sobrediagnóstico** (doenças que nunca causariam sintomas) e **sobretratamento**;
  - desprescrição em idosos com polifarmácia;
  - evitar exames de imagem em lombalgia aguda sem sinais de alarme;
  - não pedir check-up amplo em pessoa saudável.
- **Cascata de intervenções:** um exame desnecessário gera achados incidentais, que geram mais exames e procedimentos com riscos.

## Modelo de Jamoulle (2 eixos)
| | Médico vê doença | Médico não vê doença |
|---|---|---|
| **Pessoa se sente doente** | Secundária/terciária (tratar) | **Quaternária** (evitar medicalizar) |
| **Pessoa não se sente doente** | Secundária (rastrear) | Primária |

- **Versão mais recente:** a prevenção quaternária atravessa **todos** os níveis (em cada um é possível causar dano).

## ⚠️ Pegadinhas
- **Rastreamento é prevenção secundária**, não primária.
- **Vacinação é prevenção primária.**
- **Reabilitação pós-AVC é prevenção terciária.**
- **Prevenção quaternária não é "não fazer nada":** é fazer o que traz benefício real e evitar o que traz mais dano.

## 🎯 Como cai na prova
Paciente assintomático de 35 anos pede "check-up completo" com marcadores tumorais e tomografia. Resposta: **prevenção quaternária** — explicar riscos e oferecer só o recomendado para idade e risco.

## 📚 Referências
- Leavell HR, Clark EG. Preventive Medicine for the Doctor in his Community. 3ª ed., 1965.
- Jamoulle M. Quaternary prevention: first, do not harm. Rev Bras Med Fam Comunidade, 2015.
- Norman AH, Tesser CD. Prevenção quaternária na atenção primária à saúde: uma necessidade do Sistema Único de Saúde. Cad Saúde Pública, 2009.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Níveis de prevenção e prevenção quaternária';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Níveis de prevenção e prevenção quaternária', 'Ciclo Clínico › Medicina de Família e Comunidade', 'flashcards', 'Revisão rápida de níveis de prevenção e prevenção quaternária.', $rs$# Níveis de prevenção e prevenção quaternária
Prevenção primária :: Evitar o surgimento da doença (vacina, cinto)
Rastreamento é que nível de prevenção :: Secundária
Reabilitação após AVC :: Prevenção terciária
Prevenção quaternária :: Evitar danos da intervenção médica excessiva
Autor da prevenção quaternária :: Marc Jamoulle
Prevenção primordial :: Evitar que fatores de risco surjam
Sobrediagnóstico :: Diagnóstico de doença que nunca causaria sintomas ou morte
Cascata de intervenções :: Exame desnecessário que gera mais exames e procedimentos
Exemplo de P4 em idoso :: Desprescrição na polifarmácia
Lombalgia aguda sem alarme: imagem? :: Não (exemplo de prevenção quaternária)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Níveis de prevenção e prevenção quaternária';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Níveis de prevenção e prevenção quaternária', 'Ciclo Clínico › Medicina de Família e Comunidade', 'questoes', 'Questões comentadas de níveis de prevenção e prevenção quaternária.', $rs$# Níveis de prevenção e prevenção quaternária
1. Homem de 30 anos, assintomático, pede tomografia de corpo inteiro e marcadores tumorais "para prevenir". A atitude de explicar os riscos e não solicitar esses exames corresponde a qual nível de prevenção?
a) Primária
b) Secundária
c) Terciária
*d) Quaternária
e) Primordial
> Evitar intervenções desnecessárias e seus danos é prevenção quaternária.

2. A mamografia bienal em mulheres de 50 a 69 anos é exemplo de:
a) Prevenção primária
*b) Prevenção secundária
c) Prevenção terciária
d) Prevenção quaternária
e) Promoção da saúde
> Rastreamento detecta doença em fase pré-clínica: prevenção secundária.

3. Fisioterapia para recuperar a marcha após AVC corresponde a:
a) Prevenção primária
b) Prevenção secundária
*c) Prevenção terciária
d) Prevenção quaternária
e) Prevenção primordial
> Reduzir sequelas de doença estabelecida é prevenção terciária.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Rastreamentos: princípios e recomendações';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Rastreamentos: princípios e recomendações', 'Ciclo Clínico › Medicina de Família e Comunidade', 'resumo', 'Critérios de Wilson e Jungner, vieses do rastreamento e quais rastreios fazer no adulto (câncer e doenças crônicas).', $rs$## Conceito
- **Rastreamento:** aplicação de teste em pessoas **assintomáticas** para identificar doença em fase pré-clínica ou fator de risco.
- **Diagnóstico precoce:** identificar a doença em quem **já tem sinais ou sintomas iniciais** (não é rastreamento).
- **Rastreamento organizado** (convite ativo da população-alvo, com controle de qualidade) é melhor que **oportunístico** (quando a pessoa procura o serviço).

## Critérios de Wilson e Jungner (OMS, 1968) — resumo
- A doença é **problema importante** de saúde.
- Tem **fase pré-clínica** detectável.
- Há **tratamento eficaz** na fase precoce, melhor que na tardia.
- Existe **teste aceitável**, seguro, com boa acurácia e custo razoável.
- Há recursos para **diagnóstico e tratamento** dos positivos.
- **Benefício maior que o dano.**

![Rastreamentos recomendados no adulto (Brasil)](img/resumos/rastreamentos-principios-e-recomendacoes.svg)

## Vieses que fazem o rastreio "parecer" melhor
- **Viés de tempo de antecipação (lead time):** diagnosticar antes aumenta a sobrevida medida a partir do diagnóstico, sem mudar a data da morte.
- **Viés de duração (length time):** o rastreio detecta mais os tumores de crescimento lento (melhor prognóstico).
- **Sobrediagnóstico:** lesões que nunca causariam doença.
- **Por isso, o desfecho que importa é a mortalidade** (específica e geral) em ensaio clínico randomizado.

## Pontos de discussão
- **PSA (câncer de próstata):** o Ministério da Saúde e o INCA **não recomendam rastreamento populacional**; sociedades de urologia sugerem decisão compartilhada. Explique benefícios e danos.
- **Mama:** MS recomenda mamografia de 50 a 69 anos a cada 2 anos; algumas sociedades (SBM, FEBRASGO) e a USPSTF 2024 recomendam a partir dos 40 anos. Confira a política vigente.
- **Colorretal:** USPSTF recomenda a partir dos 45 anos; no Brasil, as recomendações variam (50 anos em documentos do MS). Confira.
- **Pulmão:** TC de baixa dose para tabagistas de alta carga (ex.: 50 a 80 anos, ≥ 20 maços-ano) em diretrizes internacionais; no SUS, em implantação/discussão.

## ⚠️ Pegadinhas
- **Aumento da sobrevida em 5 anos não prova benefício** do rastreio (lead time).
- **Exame de rotina em quem não tem indicação** gera mais dano que benefício.
- **Marcadores tumorais (CEA, CA-125, CA 19-9)** não servem para rastreio na população geral.

## 🎯 Como cai na prova
"Após introduzir um rastreio, a sobrevida em 5 anos aumentou, mas a mortalidade não mudou." Explicação: **viés de tempo de antecipação** e/ou **sobrediagnóstico**.

## 📚 Referências
- Wilson JMG, Jungner G. Principles and practice of screening for disease. WHO, 1968.
- Brasil. Ministério da Saúde. Cadernos de Atenção Primária nº 29 — Rastreamento, 2010.
- INCA. Diretrizes para a detecção precoce do câncer de mama, 2015; Diretrizes de rastreamento do câncer do colo do útero, 2025.
- US Preventive Services Task Force. Recommendations (breast 2024; colorectal 2021).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Rastreamentos: princípios e recomendações';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Rastreamentos: princípios e recomendações', 'Ciclo Clínico › Medicina de Família e Comunidade', 'flashcards', 'Revisão rápida de rastreamentos: princípios e recomendações.', $rs$# Rastreamentos: princípios e recomendações
Rastreamento :: Teste em pessoas assintomáticas
Diagnóstico precoce :: Identificar doença em quem já tem sintomas iniciais
Desfecho que prova benefício do rastreio :: Redução de mortalidade em ensaio randomizado
Viés de tempo de antecipação :: Diagnóstico mais cedo aumenta sobrevida aparente sem adiar a morte
Viés de duração :: Rastreio detecta mais tumores lentos
Rastreio de mama no MS :: Mamografia 50 a 69 anos a cada 2 anos
PSA populacional no SUS :: Não recomendado (decisão compartilhada)
Marcadores tumorais para rastreio :: Não recomendados
Critérios clássicos de rastreio :: Wilson e Jungner (OMS, 1968)
Rastreio organizado × oportunístico :: Organizado convida ativamente a população-alvo$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Rastreamentos: princípios e recomendações';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Rastreamentos: princípios e recomendações', 'Ciclo Clínico › Medicina de Família e Comunidade', 'questoes', 'Questões comentadas de rastreamentos: princípios e recomendações.', $rs$# Rastreamentos: princípios e recomendações
1. Após implantar um programa de rastreamento, a sobrevida em 5 anos dos pacientes diagnosticados aumentou, sem mudança na mortalidade pela doença. Qual é a melhor explicação?
*a) Viés de tempo de antecipação (lead time)
b) Viés de seleção do controle
c) Confundimento por idade
d) Aumento real da eficácia do tratamento
e) Viés de aferição
> Antecipar o diagnóstico aumenta a sobrevida medida sem adiar a morte.

2. Segundo o Ministério da Saúde, a mamografia de rastreamento é recomendada:
a) Anualmente a partir dos 35 anos
*b) A cada 2 anos dos 50 aos 69 anos
c) A cada 5 anos a partir dos 40 anos
d) Só em mulheres com sintomas
e) Anualmente a partir dos 60 anos
> É a recomendação do MS/INCA; algumas sociedades recomendam iniciar antes.

3. Qual exame NÃO deve ser usado para rastreamento populacional?
a) Teste de DNA-HPV
b) Mamografia
c) Pesquisa de sangue oculto nas fezes
*d) CA-125 para câncer de ovário
e) Aferição de pressão arterial
> O CA-125 não reduziu mortalidade no rastreio e gera falso-positivos e cirurgias desnecessárias.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Hipertensão e diabetes na APS';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Hipertensão e diabetes na APS', 'Ciclo Clínico › Medicina de Família e Comunidade', 'resumo', 'Organização do cuidado de HAS e DM na atenção primária: rastreio, estratificação de risco, metas, periodicidade e pé diabético.', $rs$## Por que a APS
- **HAS e DM** são as principais causas de doença cardiovascular, renal e amputação; o cuidado contínuo na APS reduz complicações.
- **Modelo de atenção às condições crônicas:** estratificação, autocuidado apoiado, equipe multiprofissional e cuidado programado.

![Cuidado de HAS e DM na APS](img/resumos/hipertensao-e-diabetes-na-aps.svg)

## Rastreamento e diagnóstico
- **HAS:** PA ≥ 140/90 em consultório confirmada em mais de uma ocasião, ou por **MAPA/MRPA**; a diretriz SBC 2025 classifica 120 a 139/80 a 89 como pré-hipertensão.
- **DM:** glicemia de jejum ≥ 126, HbA1c ≥ 6,5%, TOTG 2 h ≥ 200, ou glicemia casual ≥ 200 com sintomas (confirmar quando assintomático).

## Estratificação e seguimento
- **Risco cardiovascular:** escore de risco (a SBC 2025 adota o PREVENT para HAS), presença de lesão de órgão-alvo, DCV estabelecida, DRC.
- **Periodicidade de consultas:** definida pela estratificação — mais frequente no alto risco e no descontrole; intercalar médico e enfermagem.
- **Exames de acompanhamento (em geral, ao menos anual):** creatinina com TFG, **albuminúria**, perfil lipídico, potássio, ECG (HAS), HbA1c (DM, a cada 3 a 6 meses), **fundo de olho** e **exame dos pés** no DM.

## Pé diabético na APS
- **Exame anual** (mais frequente se alto risco): inspeção, calçados, pulsos, **monofilamento de 10 g**, diapasão de 128 Hz, reflexo aquileu.
- **Orientações:** inspeção diária, hidratação (exceto entre os dedos), não andar descalço, cortar unhas retas.
- **Úlcera ou isquemia crítica:** referenciar com urgência.

## Tratamento em linhas gerais
- **HAS:** meta geral < 130/80; iniciar com combinação de duas classes (IECA/BRA + tiazídico ou bloqueador de cálcio) na maioria; ver resumo específico.
- **DM2:** metformina + MEV; considerar **iSGLT2 ou agonista de GLP-1** se DCV, IC ou DRC; insulinização quando necessário (ver resumos específicos).
- **Estatina** conforme risco; **AAS** só em prevenção secundária na maioria dos casos.
- **Medicamentos da Farmácia Popular e da RENAME** facilitam a adesão.

## ⚠️ Pegadinhas
- **Não diagnosticar HAS** com medida isolada no consultório.
- **Albuminúria** é esquecida e muda o tratamento (iSGLT2, IECA/BRA).
- **AAS em prevenção primária** não é rotina.

## 🎯 Como cai na prova
Diabético na UBS sem sintomas nos pés: o que fazer anualmente? **Exame dos pés com monofilamento**, fundo de olho, albuminúria e TFG.

## 📚 Referências
- Brasil. Ministério da Saúde. Cadernos de Atenção Básica nº 35, 36 e 37 (condições crônicas, DM e HAS), 2013-2014.
- Sociedade Brasileira de Cardiologia. Diretriz Brasileira de Hipertensão Arterial, 2025.
- American Diabetes Association. Standards of Care in Diabetes — 2026; Sociedade Brasileira de Diabetes. Diretriz 2024/2025.
- International Working Group on the Diabetic Foot (IWGDF). Guidelines, 2023.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Hipertensão e diabetes na APS';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Hipertensão e diabetes na APS', 'Ciclo Clínico › Medicina de Família e Comunidade', 'flashcards', 'Revisão rápida de hipertensão e diabetes na aps.', $rs$# Hipertensão e diabetes na APS
Exame de rastreio de neuropatia no pé diabético :: Monofilamento de 10 g
Exames anuais no diabético :: Fundo de olho, exame dos pés, albuminúria, TFG, lipídios
Frequência de HbA1c no DM :: A cada 3 a 6 meses
Meta geral de PA (SBC 2025) :: < 130/80 mmHg
Meta geral de HbA1c :: < 7% (individualizar)
Diagnóstico de DM pela HbA1c :: ≥ 6,5%
Diagnóstico de HAS pode ser com medida isolada? :: Não; confirmar ou usar MAPA/MRPA
AAS em prevenção primária :: Não de rotina
Classes de 1ª linha combinadas na HAS :: IECA/BRA + tiazídico ou bloqueador de cálcio
Orientação de cuidado com os pés :: Inspeção diária, não andar descalço, unhas retas$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Hipertensão e diabetes na APS';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Hipertensão e diabetes na APS', 'Ciclo Clínico › Medicina de Família e Comunidade', 'questoes', 'Questões comentadas de hipertensão e diabetes na aps.', $rs$# Hipertensão e diabetes na APS
1. Na UBS, qual exame deve ser feito anualmente em todo diabético para rastrear risco de úlcera?
a) Radiografia dos pés
*b) Exame dos pés com monofilamento de 10 g
c) Eletroneuromiografia
d) Doppler arterial em todos
e) Cintilografia óssea
> O monofilamento avalia perda da sensibilidade protetora.

2. Paciente com PA 148/94 em uma única consulta, sem lesão de órgão-alvo. Qual é a conduta?
a) Iniciar três anti-hipertensivos
*b) Confirmar com novas medidas, MRPA ou MAPA
c) Encaminhar ao cardiologista
d) Diagnosticar HAS estágio 3
e) Não fazer nada
> O diagnóstico exige confirmação.

3. Diabético com TFG 55 e albuminúria de 350 mg/g. Qual classe de medicamento tem benefício renal e cardiovascular e deve ser considerada?
a) Sulfonilureia
*b) Inibidor de SGLT2
c) Acarbose
d) Insulina NPH isolada
e) Glinida
> iSGLT2 reduzem progressão da DRC e eventos cardiovasculares.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Saúde mental na APS';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Saúde mental na APS', 'Ciclo Clínico › Medicina de Família e Comunidade', 'resumo', 'Rede de Atenção Psicossocial (RAPS), matriciamento, manejo de transtornos comuns e uso racional de psicotrópicos na APS.', $rs$## Marco legal
- **Lei nº 10.216/2001 (Reforma Psiquiátrica):** direitos das pessoas com transtorno mental e redirecionamento do modelo para serviços comunitários.
- **Tipos de internação psiquiátrica:**
  - **voluntária:** com consentimento;
  - **involuntária:** sem consentimento, a pedido de terceiro; deve ser **comunicada ao Ministério Público em 72 h**;
  - **compulsória:** determinada pela **Justiça**.
- **Portaria nº 3.088/2011:** institui a **RAPS**.

![Rede de Atenção Psicossocial (RAPS)](img/resumos/saude-mental-na-aps.svg)

## Papel da APS
- **Transtornos mentais comuns** (ansiedade, depressão, somatização) são muito frequentes e, na maioria, manejáveis na APS.
- **Ferramentas:**
  - escuta qualificada e vínculo;
  - **projeto terapêutico singular (PTS)**;
  - grupos terapêuticos e de convivência;
  - intervenções breves (ex.: álcool — AUDIT);
  - psicoeducação e ativação comportamental.
- **Matriciamento (apoio matricial):** equipe especializada (CAPS, equipe multiprofissional) apoia a ESF com **consultas conjuntas**, discussão de casos e educação permanente. Não é encaminhamento.

## Uso racional de psicotrópicos
- **Antidepressivo (ISRS)** para depressão moderada/grave e transtornos de ansiedade.
- **Benzodiazepínicos:** uso por tempo curto; dependência e quedas em idosos; **desmame gradual** nos usuários crônicos.
- **Revisar prescrições** antigas ("receita renovada" sem consulta).

## Quando encaminhar ao CAPS ou à urgência
- **Risco de suicídio alto**, psicose aguda, mania, agitação grave.
- **Transtornos graves e persistentes** (esquizofrenia, bipolar) com necessidade de cuidado intensivo.
- **Dependência química grave** (CAPS AD).
- **Mesmo encaminhado,** o paciente **continua vinculado** à APS (coordenação do cuidado).

## ⚠️ Pegadinhas
- **Internação involuntária:** comunicação ao **MP em 72 h** (e também na alta).
- **Matriciamento ≠ referência:** a responsabilidade é compartilhada.
- **CAPS III e CAPS AD III** funcionam 24 h.

## 🎯 Como cai na prova
ESF com muitos casos de ansiedade e uso crônico de benzodiazepínicos. Estratégia: **matriciamento** com o CAPS/equipe multiprofissional, grupos e desmame gradual.

## 📚 Referências
- Brasil. Lei nº 10.216, de 6 de abril de 2001.
- Brasil. Ministério da Saúde. Portaria GM/MS nº 3.088/2011 (RAPS) — consolidada na Portaria de Consolidação nº 3/2017.
- Brasil. Ministério da Saúde. Cadernos de Atenção Básica nº 34 — Saúde Mental, 2013.
- Chiaverini DH (org.). Guia prático de matriciamento em saúde mental. Ministério da Saúde, 2011.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Saúde mental na APS';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Saúde mental na APS', 'Ciclo Clínico › Medicina de Família e Comunidade', 'flashcards', 'Revisão rápida de saúde mental na aps.', $rs$# Saúde mental na APS
Lei da Reforma Psiquiátrica :: Lei 10.216/2001
Internação involuntária: comunicar a quem e em quanto tempo :: Ministério Público em 72 h
Internação compulsória :: Determinada pela Justiça
Portaria que institui a RAPS :: 3.088/2011
O que é matriciamento :: Apoio especializado à ESF com responsabilidade compartilhada
CAPS para álcool e drogas :: CAPS AD
CAPS que funciona 24 h :: CAPS III e CAPS AD III
PTS :: Projeto terapêutico singular
Benzodiazepínico crônico: conduta :: Desmame gradual
Transtornos mentais comuns :: Ansiedade, depressão, somatização — manejo na APS$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Saúde mental na APS';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Saúde mental na APS', 'Ciclo Clínico › Medicina de Família e Comunidade', 'questoes', 'Questões comentadas de saúde mental na aps.', $rs$# Saúde mental na APS
1. Paciente em surto psicótico é internado a pedido da família, sem o seu consentimento. Qual providência legal é obrigatória?
a) Autorização prévia do juiz
*b) Comunicação ao Ministério Público em até 72 horas
c) Nenhuma, pois a família autorizou
d) Registro em cartório
e) Comunicação à polícia
> É internação involuntária (Lei 10.216/2001).

2. O psiquiatra do CAPS faz consultas conjuntas mensais com a equipe de Saúde da Família e discute casos. Essa estratégia é chamada de:
a) Referência e contrarreferência
*b) Matriciamento (apoio matricial)
c) Regulação
d) Internação domiciliar
e) Auditoria clínica
> O matriciamento compartilha o cuidado; o paciente continua vinculado à APS.

3. Qual serviço da RAPS é o mais indicado para acompanhamento intensivo de um adulto com esquizofrenia grave e persistente?
a) Pronto-socorro
*b) Centro de Atenção Psicossocial (CAPS)
c) Hospital psiquiátrico de longa permanência
d) Ambulatório de neurologia
e) Consultório particular apenas
> O CAPS é o serviço de referência para transtornos graves e persistentes.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Código de Ética Médica e sigilo médico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Código de Ética Médica e sigilo médico', 'Ciclo Clínico › Medicina Legal e Deontologia', 'resumo', 'Princípios do CEM 2018, consentimento, autonomia, sigilo e suas exceções, prontuário e publicidade médica.', $rs$## Código de Ética Médica (CEM)
- **Resolução CFM nº 2.217/2018** (com alterações posteriores; confira a versão consolidada).
- **Estrutura:** princípios fundamentais, direitos dos médicos, deveres (capítulos com vedações) e disposições gerais.
- **Princípios centrais:** a medicina é a serviço da saúde do ser humano e da coletividade, **sem discriminação**; o médico deve agir com o **máximo de zelo**; **autonomia** do paciente; não pode ser exercida como comércio.

## Relação médico-paciente (vedações clássicas)
- **Consentimento:** é vedado deixar de obter consentimento do paciente ou representante legal após esclarecê-lo, **salvo em risco iminente de morte**.
- **Autonomia:** é vedado desrespeitar o direito do paciente de decidir livremente sobre práticas diagnósticas e terapêuticas, **salvo em iminente risco de morte**.
- **Informação:** é vedado deixar de informar diagnóstico, prognóstico, riscos e objetivos do tratamento, salvo quando a comunicação direta puder causar dano (então, ao representante legal).
- **Eutanásia:** é vedado abreviar a vida do paciente, ainda que a pedido; nas doenças incuráveis e terminais, oferecer **cuidados paliativos** sem ações diagnósticas ou terapêuticas inúteis ou obstinadas (**ortotanásia é permitida**; distanásia deve ser evitada).
- **Diretivas antecipadas de vontade:** Resolução CFM nº 1.995/2012.

![Sigilo médico: quando pode ser quebrado](img/resumos/codigo-de-etica-medica-e-sigilo-medico.svg)

## Sigilo médico
- **Regra:** é vedado revelar fato de que tenha conhecimento em virtude da profissão, **salvo por motivo justo, dever legal ou consentimento, por escrito, do paciente**.
- **Permanece** mesmo que o fato seja de conhecimento público ou o paciente tenha falecido.
- **Como testemunha:** o médico comparece e **declara seu impedimento** (não revela o segredo).
- **Crime do paciente:** o médico não deve comunicar crime que exponha o paciente a procedimento penal.
- **Perito:** revela ao juiz apenas o necessário para o laudo.
- **Menor de idade:** o sigilo é mantido quando o adolescente tem capacidade de avaliar seu problema e conduzir-se por seus próprios meios, **salvo** quando a não revelação puder acarretar dano ao paciente.
- **Cobrança de honorários** por meio judicial: não pode expor o sigilo.

## Prontuário e documentos
- **Prontuário** pertence ao paciente (informações) e fica sob guarda do médico/instituição; é vedado negar acesso ao paciente; cópia a terceiros só com autorização ou ordem judicial.
- **Guarda:** prazo mínimo de 20 anos para prontuário em papel (Lei 13.787/2018 também regula digitalização). Confira.
- **Atestados:** é vedado atestar falsamente ou sem ter praticado o ato.

## Publicidade médica
- **Resolução CFM nº 2.336/2023:** nova norma de publicidade (permite divulgar preços, equipamentos, imagens de antes e depois com regras; proíbe sensacionalismo e garantia de resultados). Confira detalhes.

## ⚠️ Pegadinhas
- **Transfusão em Testemunha de Jeová:** respeitar a recusa do adulto capaz; em **risco iminente de morte**, o CEM e a Resolução CFM nº 2.232/2019 tratam da recusa terapêutica — confira as exceções (menores, risco iminente).
- **Sigilo após a morte:** continua.
- **Publicar caso clínico:** só sem identificação ou com autorização.

## 🎯 Como cai na prova
Médico é intimado a depor sobre um paciente. Conduta: **comparecer e declarar-se impedido** de revelar o segredo profissional.

## 📚 Referências
- Conselho Federal de Medicina. Resolução CFM nº 2.217/2018 — Código de Ética Médica (versão consolidada).
- Conselho Federal de Medicina. Resolução CFM nº 1.995/2012 (diretivas antecipadas); nº 2.232/2019 (recusa terapêutica); nº 2.336/2023 (publicidade).
- França GV. Medicina Legal. 11ª ed. Guanabara Koogan, 2017.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Código de Ética Médica e sigilo médico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Código de Ética Médica e sigilo médico', 'Ciclo Clínico › Medicina Legal e Deontologia', 'flashcards', 'Revisão rápida de código de ética médica e sigilo médico.', $rs$# Código de Ética Médica e sigilo médico
Código de Ética Médica vigente :: Resolução CFM 2.217/2018 (com alterações)
Exceções ao sigilo :: Motivo justo, dever legal, consentimento escrito
Médico intimado como testemunha :: Comparece e declara impedimento
Sigilo após a morte do paciente :: Continua
Eutanásia no CEM :: Vedada
Ortotanásia :: Permitida (cuidados paliativos sem obstinação)
Consentimento dispensado quando :: Risco iminente de morte
Resolução das diretivas antecipadas de vontade :: CFM 1.995/2012
Sigilo do adolescente :: Mantido se capaz, salvo risco de dano
Perito e sigilo :: Revela ao juiz só o necessário
Acesso do paciente ao prontuário :: Direito do paciente; não pode ser negado$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Código de Ética Médica e sigilo médico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Código de Ética Médica e sigilo médico', 'Ciclo Clínico › Medicina Legal e Deontologia', 'questoes', 'Questões comentadas de código de ética médica e sigilo médico.', $rs$# Código de Ética Médica e sigilo médico
1. Um médico é intimado a depor como testemunha em processo sobre um paciente que atendeu. Qual é a conduta ética?
a) Não comparecer
*b) Comparecer e declarar-se impedido de revelar o sigilo
c) Revelar tudo, pois é ordem judicial
d) Enviar o prontuário ao juiz sem autorização
e) Pedir ao paciente que desista do processo
> O CEM determina comparecer e declarar o impedimento.

2. Adolescente de 16 anos, capaz de avaliar sua situação, pede sigilo sobre o início da vida sexual e quer orientação sobre contracepção. Qual é a conduta?
*a) Manter o sigilo, orientar e prescrever, pois não há risco de dano
b) Informar os pais obrigatoriamente
c) Recusar atendimento sem os pais
d) Comunicar ao Conselho Tutelar
e) Exigir autorização judicial
> O sigilo do adolescente capaz é mantido, salvo risco de dano.

3. Paciente terminal, lúcido, recusa intubação e pede cuidados de conforto. Qual conduta está de acordo com o CEM?
a) Intubar contra a vontade
*b) Respeitar a decisão e oferecer cuidados paliativos (ortotanásia)
c) Administrar droga letal a pedido (eutanásia)
d) Transferir para UTI sem consentimento
e) Suspender toda medicação, inclusive analgesia
> O CEM veda abreviar a vida e veda a obstinação terapêutica; cuidados paliativos são o caminho.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Atestado médico e declaração de óbito';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Atestado médico e declaração de óbito', 'Ciclo Clínico › Medicina Legal e Deontologia', 'resumo', 'Normas do atestado, quem preenche a DO em cada situação (morte natural com e sem assistência, morte violenta), SVO, IML e preenchimento das causas.', $rs$## Atestado médico
- **Resolução CFM nº 1.658/2002** (com alterações): o atestado é parte do ato médico; o paciente tem direito a ele sem cobrança adicional.
- **Conteúdo:** tempo de dispensa, identificação do médico (CRM), data; o **diagnóstico (CID)** só com **autorização expressa** do paciente (ou por dever legal).
- **Vedado:** atestar falsamente (também é crime — art. 302 do Código Penal) ou sem ter examinado o paciente.

## Declaração de Óbito (DO)
- **Documento padrão do Ministério da Saúde** (SIM), em 3 vias; base para a certidão de óbito em cartório e para as estatísticas de mortalidade.
- **Resolução CFM nº 1.779/2005:** responsabilidade médica pelo preenchimento.
- **É obrigação do médico** e não pode ser cobrada.
- **Óbito fetal:** emitir DO se gestação ≥ 20 semanas, ou feto ≥ 500 g, ou estatura ≥ 25 cm.
- **Nascido vivo que morre logo após o parto:** emitir **Declaração de Nascido Vivo e DO**, qualquer que seja a idade gestacional.

![Quem emite a Declaração de Óbito](img/resumos/atestado-medico-e-declaracao-de-obito.svg)

## Preenchimento das causas (Parte I e II)
- **Parte I:** sequência de causas, de cima para baixo:
  - **linha a:** causa terminal/direta;
  - linhas b, c, d: causas intermediárias e antecedentes;
  - **última linha preenchida:** **causa básica** (a que iniciou a cadeia) — é a usada nas estatísticas.
- **Parte II:** outras condições significativas que contribuíram, mas não fazem parte da cadeia.
- **Evite** termos vagos como causa básica: "parada cardiorrespiratória", "falência de múltiplos órgãos", "insuficiência respiratória" sem causa.
- **Tempo aproximado** entre o início de cada condição e a morte.

## Exemplo
- a) Choque séptico — 1 dia;
- b) Pneumonia — 5 dias;
- c) **Acidente vascular cerebral** (sequela com disfagia) — 2 anos;
- Parte II: diabetes mellitus tipo 2.

## ⚠️ Pegadinhas
- **Morte violenta é sempre IML**, mesmo que a pessoa tenha sido assistida no hospital por dias (ex.: TCE por queda, internado há 15 dias).
- **Plantonista** pode fornecer a DO de paciente internado que faleceu de causa natural, mesmo sem tê-lo acompanhado antes, se puder estabelecer a causa.
- **Médico assistente** de paciente em acompanhamento ambulatorial deve fornecer a DO se a morte for natural e a causa compatível.

## 🎯 Como cai na prova
Idoso internado há 20 dias por fratura de fêmur após queda, morre de TEP. Quem emite a DO? **IML** — a causa básica é externa (queda).

## 📚 Referências
- Brasil. Ministério da Saúde. Declaração de Óbito: manual de instruções para preenchimento. Brasília, 2022.
- Conselho Federal de Medicina. Resolução CFM nº 1.779/2005; Resolução CFM nº 1.658/2002 (atestados).
- Conselho Federal de Medicina. A declaração de óbito: documento necessário e importante (cartilha).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Atestado médico e declaração de óbito';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Atestado médico e declaração de óbito', 'Ciclo Clínico › Medicina Legal e Deontologia', 'flashcards', 'Revisão rápida de atestado médico e declaração de óbito.', $rs$# Atestado médico e declaração de óbito
Quem emite a DO em morte violenta :: IML, sempre
Quem emite a DO em morte natural sem assistência :: SVO (onde houver)
Causa usada nas estatísticas :: Causa básica (última linha da Parte I)
Linha a da Parte I :: Causa direta/terminal
Parte II da DO :: Condições que contribuíram, fora da cadeia
Óbito fetal: quando emitir DO :: ≥ 20 semanas, ≥ 500 g ou ≥ 25 cm
Nascido vivo que morre logo após nascer :: DNV + DO, qualquer idade gestacional
Pode cobrar pela DO? :: Não
Diagnóstico no atestado :: Só com autorização do paciente ou dever legal
Resolução sobre a DO :: CFM 1.779/2005
Termos a evitar como causa básica :: Parada cardiorrespiratória, falência de múltiplos órgãos$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Atestado médico e declaração de óbito';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Atestado médico e declaração de óbito', 'Ciclo Clínico › Medicina Legal e Deontologia', 'questoes', 'Questões comentadas de atestado médico e declaração de óbito.', $rs$# Atestado médico e declaração de óbito
1. Idoso internado há 15 dias por TCE após queda da escada morre no hospital. Quem deve emitir a Declaração de Óbito?
a) O médico plantonista
b) O médico assistente
*c) O IML, pois a causa básica é externa
d) O SVO
e) Qualquer médico do hospital
> Morte por causa externa vai sempre ao IML, independentemente do tempo.

2. Na DO de um paciente que teve pneumonia aspirativa por disfagia após AVC e morreu em choque séptico, qual é a causa básica?
a) Choque séptico
b) Pneumonia aspirativa
*c) Acidente vascular cerebral
d) Parada cardiorrespiratória
e) Disfagia
> A causa básica é a doença que iniciou a cadeia de eventos.

3. Feto natimorto com 22 semanas e 480 g. Deve-se emitir Declaração de Óbito?
*a) Sim, pois a idade gestacional é ≥ 20 semanas
b) Não, pois o peso é < 500 g
c) Só se a família pedir
d) Não, emite-se apenas DNV
e) Só em óbito hospitalar
> Basta um dos critérios: ≥ 20 semanas, ≥ 500 g ou ≥ 25 cm.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Notificação compulsória';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Notificação compulsória', 'Ciclo Clínico › Medicina Legal e Deontologia', 'resumo', 'Quem notifica, prazos (imediata e semanal), principais agravos e atualizações recentes da lista nacional.', $rs$## Base legal
- **Lei nº 6.259/1975:** vigilância epidemiológica e notificação compulsória.
- **Lista Nacional de Notificação Compulsória:** Portaria de Consolidação GM/MS nº 4/2017 (Anexo 1 do Anexo V), **atualizada com frequência** — confira a versão vigente.
- **Atualizações recentes (busca em jan/2027):**
  - esporotricose humana (Portaria GM/MS nº 6.734/2025);
  - anomalias congênitas (Portaria GM/MS nº 10.175/2026);
  - caxumba e febre do Oropouche incluídas, e covid-19 retirada como item independente (Portaria GM/MS nº 11.211/2026);
  - brucelose humana (Portaria GM/MS nº 12.508/2026).

## Quem e quando
- **Obrigatória** para médicos, demais profissionais de saúde e responsáveis por estabelecimentos de saúde e de ensino.
- **Notifica-se a suspeita**, não é preciso aguardar confirmação.
- **Imediata:** em até **24 horas**, por meio mais rápido (telefone, e-mail) à secretaria de saúde.
- **Semanal:** em até **7 dias**.
- **Sistema:** SINAN (ficha de notificação); outros sistemas específicos (e-SUS Notifica, SIVEP).
- **Sigilo:** a notificação é **dever legal**, exceção ao sigilo médico; os dados são protegidos.

![Notificação compulsória](img/resumos/notificacao-compulsoria.svg)

## Violências
- **Violência interpessoal e autoprovocada** é de notificação compulsória (SINAN):
  - **violência sexual e tentativa de suicídio:** notificação **imediata ao município**;
  - demais violências: semanal.
- **Criança e adolescente:** comunicação também ao **Conselho Tutelar** (ECA, art. 13).
- **Idoso:** comunicação à autoridade (Estatuto da Pessoa Idosa).
- **Mulher:** notificação compulsória; Lei nº 13.931/2019 prevê comunicação à autoridade policial em 24 h nos casos de indícios ou confirmação (confira o texto e a regulamentação).

## ⚠️ Pegadinhas
- **Não espere confirmação laboratorial** para notificar.
- **Notificação ≠ denúncia:** é instrumento de vigilância e proteção.
- **Sarampo, rubéola, poliomielite/PFA, raiva, cólera, febre amarela, doença meningocócica** → imediata.
- **A lista muda:** confira sempre a versão vigente.

## 🎯 Como cai na prova
Criança com febre e exantema maculopapular, tosse, coriza e conjuntivite. Conduta de vigilância: **notificação imediata** (suspeita de sarampo) e bloqueio vacinal.

## 📚 Referências
- Brasil. Lei nº 6.259/1975.
- Brasil. Ministério da Saúde. Portaria de Consolidação GM/MS nº 4/2017, Anexo 1 do Anexo V, e Portarias GM/MS nº 6.734/2025, nº 10.175/2026, nº 11.211/2026 e nº 12.508/2026 (conferir no DOU).
- Brasil. Ministério da Saúde. Guia de Vigilância em Saúde, 6ª ed., 2023/2024.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Notificação compulsória';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Notificação compulsória', 'Ciclo Clínico › Medicina Legal e Deontologia', 'flashcards', 'Revisão rápida de notificação compulsória.', $rs$# Notificação compulsória
Prazo da notificação imediata :: Até 24 horas
Prazo da notificação semanal :: Até 7 dias
Notifica-se a suspeita ou a confirmação? :: A suspeita
Sistema de notificação :: SINAN
Violência sexual: prazo de notificação :: Imediata (município)
Tentativa de suicídio: prazo :: Imediata (município)
Violência contra criança: além do SINAN :: Comunicar o Conselho Tutelar
Sarampo suspeito :: Notificação imediata
Tuberculose :: Notificação semanal
Notificação quebra o sigilo indevidamente? :: Não; é dever legal
Lei da vigilância epidemiológica :: Lei 6.259/1975$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Notificação compulsória';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Notificação compulsória', 'Ciclo Clínico › Medicina Legal e Deontologia', 'questoes', 'Questões comentadas de notificação compulsória.', $rs$# Notificação compulsória
1. Criança de 3 anos com febre alta, exantema maculopapular, tosse, coriza e conjuntivite. Qual é a conduta de vigilância?
*a) Notificação imediata (até 24 h) de caso suspeito de sarampo
b) Aguardar a sorologia para notificar
c) Notificação semanal
d) Não notificar, pois é virose comum
e) Notificar apenas se houver óbito
> Notifica-se a suspeita, e sarampo é de notificação imediata.

2. Sobre a notificação compulsória, é correto:
a) Apenas o médico pode notificar
*b) Deve ser feita diante da suspeita, por profissionais de saúde e responsáveis por estabelecimentos de saúde e ensino
c) Fere o sigilo médico e exige autorização do paciente
d) Só é obrigatória em hospitais públicos
e) Deve aguardar a confirmação laboratorial
> É dever legal, baseado na suspeita.

3. Adolescente atendida após violência sexual. Além do atendimento, qual é a providência obrigatória?
a) Apenas registrar em prontuário
*b) Notificação compulsória imediata e comunicação ao Conselho Tutelar
c) Exigir boletim de ocorrência antes do atendimento
d) Aguardar autorização dos pais para notificar
e) Encaminhar direto ao IML sem atendimento
> Violência sexual é de notificação imediata; em menores, comunica-se o Conselho Tutelar.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Atendimento à violência sexual';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Atendimento à violência sexual', 'Ciclo Clínico › Medicina Legal e Deontologia', 'resumo', 'Atendimento integral e obrigatório, profilaxias (contracepção de emergência, PEP, IST, hepatite B), coleta de vestígios e aborto previsto em lei.', $rs$## Princípios
- **Lei nº 12.845/2013:** atendimento **obrigatório, emergencial, integral e multidisciplinar** em todos os hospitais do SUS.
- **Boletim de ocorrência não é exigido** para o atendimento nem para o aborto previsto em lei.
- **Decreto nº 7.958/2013:** atendimento humanizado e registro de informações e **coleta de vestígios** pelo profissional de saúde (cadeia de custódia), que podem ser usados no inquérito.
- **Notificação compulsória imediata** (SINAN); em criança/adolescente, **Conselho Tutelar**.

![Violência sexual: primeiras 72 horas](img/resumos/atendimento-a-violencia-sexual.svg)

## Profilaxias (confira doses no PCDT vigente)
- **Anticoncepção de emergência:** **levonorgestrel 1,5 mg VO em dose única**, o mais cedo possível (eficácia maior nas primeiras 72 h, podendo ser usada até 5 dias).
- **PEP ao HIV:** iniciar o quanto antes, em até **72 h**; esquema preferencial **tenofovir + lamivudina + dolutegravir por 28 dias**.
- **IST bacterianas (PCDT IST 2022 — conferir):** ceftriaxona 500 mg IM + azitromicina 1 g VO (gonorreia/clamídia), **penicilina benzatina 2,4 milhões UI IM** (sífilis) e metronidazol 2 g VO (tricomoníase — pode ser adiado se houver náuseas com os demais).
- **Hepatite B:** vacinar se não imune; **imunoglobulina** (IGHAHB) se a vítima não for vacinada, conforme o protocolo.
- **Não há profilaxia** específica para hepatite C; fazer sorologia e seguimento.

## Exames e seguimento
- **Sorologias basais:** HIV, sífilis, hepatites B e C; β-hCG.
- **Seguimento:** repetir sorologias (ex.: 30 e 90 dias), avaliar adesão à PEP, apoio psicológico e social.

## Aborto previsto em lei (gravidez por estupro)
- **Código Penal, art. 128, II:** não se pune o aborto praticado por médico se a gravidez resulta de estupro, com consentimento da gestante (ou representante legal).
- **Não exige** B.O. nem autorização judicial; baseia-se no relato e em termos previstos em portaria do MS.
- **Objeção de consciência:** o médico pode alegar, **exceto** quando não houver outro médico, em situação de urgência ou risco de dano à paciente; o serviço deve garantir o atendimento.

## ⚠️ Pegadinhas
- **Exigir B.O.** para atender é erro.
- **PEP após 72 h** não é indicada.
- **Vítima menor de 14 anos:** estupro de vulnerável (art. 217-A do CP), independentemente do consentimento.

## 🎯 Como cai na prova
Mulher de 25 anos, vítima de estupro há 30 horas, sem método contraceptivo. Conduta: **levonorgestrel 1,5 mg, PEP ao HIV, profilaxia de IST, avaliação da hepatite B, coleta de vestígios e notificação**, sem exigir boletim de ocorrência.

## 📚 Referências
- Brasil. Lei nº 12.845/2013; Decreto nº 7.958/2013; Código Penal, arts. 128 e 217-A.
- Brasil. Ministério da Saúde. Prevenção e tratamento dos agravos resultantes da violência sexual contra mulheres e adolescentes: norma técnica, 3ª ed., 2012 (conferir atualizações).
- Brasil. Ministério da Saúde. PCDT para Profilaxia Pós-Exposição de Risco à Infecção pelo HIV, IST e Hepatites Virais (versão vigente) e PCDT IST, 2022.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Atendimento à violência sexual';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Atendimento à violência sexual', 'Ciclo Clínico › Medicina Legal e Deontologia', 'flashcards', 'Revisão rápida de atendimento à violência sexual.', $rs$# Atendimento à violência sexual
Lei do atendimento obrigatório à violência sexual :: Lei 12.845/2013
B.O. é exigido para atendimento? :: Não
Contracepção de emergência :: Levonorgestrel 1,5 mg dose única
Prazo para iniciar PEP HIV :: Até 72 horas
Esquema de PEP HIV :: TDF + 3TC + DTG por 28 dias
Profilaxia de sífilis na violência sexual :: Penicilina benzatina 2,4 milhões UI IM
Profilaxia de gonorreia e clamídia :: Ceftriaxona 500 mg IM + azitromicina 1 g VO
Há profilaxia para hepatite C? :: Não; sorologia e seguimento
Base legal do aborto na gravidez por estupro :: Código Penal, art. 128, II
Decreto da coleta de vestígios pelo profissional de saúde :: Decreto 7.958/2013
Vítima < 14 anos :: Estupro de vulnerável, independentemente de consentimento$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Atendimento à violência sexual';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Atendimento à violência sexual', 'Ciclo Clínico › Medicina Legal e Deontologia', 'questoes', 'Questões comentadas de atendimento à violência sexual.', $rs$# Atendimento à violência sexual
1. Mulher de 22 anos, vítima de estupro há 20 horas, procura o hospital sem boletim de ocorrência. Qual é a conduta correta?
a) Orientar a registrar o B.O. antes do atendimento
*b) Atender integralmente: contracepção de emergência, PEP ao HIV, profilaxia de IST, avaliação de hepatite B e notificação
c) Encaminhar ao IML e não atender
d) Fazer apenas sorologias
e) Aguardar o resultado do HIV para iniciar PEP
> O atendimento é obrigatório e não depende de B.O.

2. Qual é o prazo máximo para iniciar a profilaxia pós-exposição ao HIV?
a) 24 horas
b) 48 horas
*c) 72 horas
d) 7 dias
e) 30 dias
> Após 72 h, a PEP não é indicada.

3. Gestante de 10 semanas com gravidez resultante de estupro solicita interrupção. Sobre o tema, é correto:
a) Exige autorização judicial
b) Exige boletim de ocorrência
*c) É permitido por lei (art. 128, II, do CP), com consentimento da gestante, sem exigência de B.O. ou autorização judicial
d) É crime em qualquer situação
e) Só é permitido se houver risco de vida materno
> O aborto na gravidez resultante de estupro é previsto em lei.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Traumatologia forense';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Traumatologia forense', 'Ciclo Clínico › Medicina Legal e Deontologia', 'resumo', 'Classificação dos instrumentos e lesões (contundente, cortante, perfurante, perfurocontundente), ferimentos por arma de fogo e lesão corporal no Código Penal.', $rs$## Energias e instrumentos
- **Energias de ordem mecânica** (instrumentos), física (calor, eletricidade), química (cáusticos, venenos), físico-química (asfixias), biológica e mista.
- **Instrumentos mecânicos** e as lesões correspondentes estão no quadro abaixo.

![Instrumentos e lesões](img/resumos/traumatologia-forense.svg)

## Lesões por instrumento contundente
- **Escoriação:** remoção da epiderme.
- **Equimose:** extravasamento de sangue na pele; a **cor evolui** (vermelha → violácea → azul → esverdeada → amarelada), ajudando a estimar a data (espectro equimótico de Legrand du Saulle).
- **Hematoma:** coleção de sangue (há "coleção", ao contrário da equimose).
- **Ferida contusa:** bordas irregulares, fundo irregular, com **pontes de tecido**.

## Ferimentos por arma de fogo (entrada)
- **Orla de escoriação (contusão):** sempre presente na entrada.
- **Orla de enxugo:** resíduos deixados pelo projétil.
- **Zona de tatuagem:** grãos de pólvora incrustados — **não sai com lavagem**; indica tiro a curta distância.
- **Zona de esfumaçamento:** fuligem — **sai com lavagem**; indica tiro a curtíssima distância.
- **Tiro encostado:** câmara de mina de Hoffmann (crânio), sinal de Werkgaertner (marca do cano).
- **Saída:** bordas evertidas, maior e mais irregular, sem orlas.

## Lesão corporal no Código Penal (art. 129) — resumo
- **Leve:** não se enquadra nas demais.
- **Grave (§1º):** incapacidade para as ocupações habituais **por mais de 30 dias**; perigo de vida; debilidade permanente de membro, sentido ou função; aceleração do parto.
- **Gravíssima (§2º):** incapacidade permanente para o trabalho; enfermidade incurável; perda ou inutilização de membro, sentido ou função; deformidade permanente; **aborto**.
- **Exame complementar:** na lesão grave por incapacidade > 30 dias, faz-se exame complementar após 30 dias.

## ⚠️ Pegadinhas
- **Zona de tatuagem não sai com lavagem; esfumaçamento sai.**
- **Lesão incisa** tem **cauda de escoriação** no fim do trajeto (indica a direção).
- **Perda de dente** costuma ser debilidade (grave), não perda de função (gravíssima), em regra.

## 🎯 Como cai na prova
Ferida com orla de escoriação e zona de tatuagem, sem esfumaçamento. Distância do disparo: **curta distância** (dentro do alcance dos grãos de pólvora, mas não da fuligem).

## 📚 Referências
- França GV. Medicina Legal. 11ª ed. Guanabara Koogan, 2017.
- Hércules HC. Medicina Legal: texto e atlas. 2ª ed. Atheneu, 2014.
- Brasil. Código Penal, art. 129.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Traumatologia forense';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Traumatologia forense', 'Ciclo Clínico › Medicina Legal e Deontologia', 'flashcards', 'Revisão rápida de traumatologia forense.', $rs$# Traumatologia forense
Lesão por instrumento cortante :: Incisa
Lesão por faca (ponta e gume) :: Perfuroincisa
Lesão por projétil de arma de fogo :: Perfurocontusa
Lesão por machado :: Cortocontusa
Ferida contusa: característica :: Bordas irregulares com pontes de tecido
Zona de tatuagem :: Grãos de pólvora; não sai com lavagem; curta distância
Zona de esfumaçamento :: Fuligem; sai com lavagem; curtíssima distância
Orla sempre presente na entrada :: Orla de escoriação
Lesão grave: incapacidade :: Por mais de 30 dias
Aborto resultante de agressão :: Lesão corporal gravíssima
Cauda de escoriação :: Lesão incisa; indica o fim do trajeto$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Traumatologia forense';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Traumatologia forense', 'Ciclo Clínico › Medicina Legal e Deontologia', 'questoes', 'Questões comentadas de traumatologia forense.', $rs$# Traumatologia forense
1. Ferida de entrada por projétil apresenta orla de escoriação e zona de tatuagem, sem zona de esfumaçamento. O disparo ocorreu a:
a) Cano encostado
b) Curtíssima distância
*c) Curta distância
d) Longa distância
e) Impossível estimar
> A tatuagem (pólvora) indica curta distância; a ausência de esfumaçamento afasta a curtíssima.

2. Vítima de agressão ficou incapacitada para suas ocupações habituais por 40 dias. A lesão é classificada como:
a) Leve
*b) Grave
c) Gravíssima
d) Seguida de morte
e) Culposa
> Incapacidade por mais de 30 dias: lesão grave (art. 129, §1º).

3. Lesão de bordas regulares, mais longa que profunda, com cauda de escoriação. O instrumento mais provável é:
a) Contundente
*b) Cortante
c) Perfurante
d) Perfurocontundente
e) Cortocontundente
> São características da lesão incisa.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Acidente de trabalho, CAT e saúde do trabalhador no SUS';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Acidente de trabalho, CAT e saúde do trabalhador no SUS', 'Ciclo Clínico › Medicina do Trabalho', 'resumo', 'Conceito legal de acidente de trabalho, CAT, benefícios, estabilidade, RENAST/CEREST e notificação no SINAN.', $rs$## Conceito (Lei nº 8.213/1991, art. 19 a 21)
- **Acidente de trabalho típico:** ocorre pelo exercício do trabalho a serviço da empresa, provocando lesão corporal ou perturbação funcional que cause morte, perda ou redução da capacidade para o trabalho.
- **Equiparados:**
  - **doença profissional** (inerente à atividade — ex.: silicose em jateamento de areia);
  - **doença do trabalho** (adquirida pelas condições em que o trabalho é realizado — ex.: LER/DORT, PAIR);
  - acidente no local e horário de trabalho por agressão, ato de terceiros etc.;
  - **acidente de trajeto** (o tema teve mudanças legislativas; confira a regra vigente para fins previdenciários).
- **Nexo técnico epidemiológico previdenciário (NTEP):** presunção de nexo quando há associação estatística entre a CID e a atividade econômica (CNAE) da empresa.

![Acidente de trabalho: o que fazer](img/resumos/acidente-de-trabalho-cat-e-saude-do-trabalhador-no-sus.svg)

## CAT — Comunicação de Acidente de Trabalho
- **Quem emite:** a empresa, até o **1º dia útil** seguinte ao acidente (de **imediato** em caso de morte).
- **Na omissão da empresa:** o próprio acidentado, dependentes, sindicato, **médico que o assistiu** ou qualquer autoridade pública podem emitir (sem prazo).
- **O médico** preenche o **atestado médico** da CAT (diagnóstico, CID, afastamento).
- **Finalidade:** previdenciária e estatística; **não depende** do afastamento.

## Direitos
- **Afastamento até 15 dias:** pago pelo empregador.
- **A partir do 16º dia:** **benefício por incapacidade temporária acidentário** (antigo auxílio-doença acidentário, espécie B91) pelo INSS.
- **Estabilidade:** **12 meses** após a cessação do benefício acidentário (art. 118 da Lei 8.213/1991).
- **FGTS:** depósitos mantidos durante o afastamento acidentário.

## Saúde do Trabalhador no SUS
- **Política Nacional de Saúde do Trabalhador e da Trabalhadora (PNSTT, 2012).**
- **RENAST:** Rede Nacional de Atenção Integral à Saúde do Trabalhador; **CEREST** (Centros de Referência em Saúde do Trabalhador) dão suporte técnico e fazem vigilância.
- **Todo trabalhador**, formal ou informal, é alvo das ações do SUS.
- **Notificação no SINAN:** acidente de trabalho (inclusive com material biológico), LER/DORT, PAIR, pneumoconioses, dermatoses ocupacionais, câncer relacionado ao trabalho, transtornos mentais relacionados ao trabalho, intoxicação exógena.

## ⚠️ Pegadinhas
- **CAT ≠ notificação no SINAN:** são sistemas diferentes (Previdência × SUS). Um não substitui o outro.
- **Trabalhador informal** não tem CAT nem benefício acidentário (se não contribuinte), mas é notificado no SINAN.
- **O médico pode emitir a CAT** se a empresa se recusar.

## 🎯 Como cai na prova
Empresa se recusa a emitir CAT para trabalhador com LER/DORT. Resposta: **o médico assistente (ou o próprio trabalhador, sindicato) pode emitir a CAT**; notificar no SINAN.

## 📚 Referências
- Brasil. Lei nº 8.213, de 24 de julho de 1991 (arts. 19 a 23 e 118).
- Brasil. Ministério da Saúde. Portaria de Consolidação nº 2/2017 (PNSTT) e nº 3/2017 (RENAST), e Portaria GM/MS nº 1.999/2023 (lista de doenças relacionadas ao trabalho).
- Mendes R (org.). Patologia do Trabalho. 3ª ed. Atheneu, 2013.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Acidente de trabalho, CAT e saúde do trabalhador no SUS';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Acidente de trabalho, CAT e saúde do trabalhador no SUS', 'Ciclo Clínico › Medicina do Trabalho', 'flashcards', 'Revisão rápida de acidente de trabalho, cat e saúde do trabalhador no sus.', $rs$# Acidente de trabalho, CAT e saúde do trabalhador no SUS
Lei que define acidente de trabalho :: Lei 8.213/1991
Prazo da CAT :: Até o 1º dia útil; imediato se óbito
Quem pode emitir a CAT se a empresa não emitir :: Trabalhador, dependentes, sindicato, médico, autoridade pública
Doença profissional :: Inerente à atividade (ex.: silicose)
Doença do trabalho :: Adquirida pelas condições do trabalho (ex.: LER/DORT)
A partir de quando o INSS paga :: 16º dia de afastamento
Estabilidade após acidente de trabalho :: 12 meses após cessar o benefício acidentário
Centro de referência em saúde do trabalhador :: CEREST
Rede de saúde do trabalhador no SUS :: RENAST
NTEP :: Presunção de nexo pela associação CID × CNAE
CAT substitui o SINAN? :: Não; são sistemas diferentes$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Acidente de trabalho, CAT e saúde do trabalhador no SUS';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Acidente de trabalho, CAT e saúde do trabalhador no SUS', 'Ciclo Clínico › Medicina do Trabalho', 'questoes', 'Questões comentadas de acidente de trabalho, cat e saúde do trabalhador no sus.', $rs$# Acidente de trabalho, CAT e saúde do trabalhador no SUS
1. Trabalhador com tendinite do ombro relacionada à atividade. A empresa se recusa a emitir a CAT. Qual é a orientação correta?
a) Sem CAT da empresa, não há como caracterizar o acidente
*b) O próprio trabalhador, o sindicato ou o médico assistente podem emitir a CAT
c) Só o juiz pode emitir
d) Basta o atestado comum
e) A CAT só é necessária se houver óbito
> Na omissão da empresa, outros legitimados podem emitir a CAT.

2. Após acidente de trabalho com afastamento de 60 dias e benefício acidentário, o trabalhador tem garantia de emprego por:
a) 30 dias
b) 6 meses
*c) 12 meses após a cessação do benefício
d) 24 meses
e) Não há estabilidade
> Art. 118 da Lei 8.213/1991.

3. Qual serviço do SUS dá suporte técnico e faz vigilância em saúde do trabalhador na região?
a) CAPS
*b) CEREST
c) SAMU
d) CTA
e) SVO
> O CEREST integra a RENAST.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Doenças ocupacionais: LER/DORT, PAIR e pneumoconioses';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Doenças ocupacionais: LER/DORT, PAIR e pneumoconioses', 'Ciclo Clínico › Medicina do Trabalho', 'resumo', 'Principais doenças relacionadas ao trabalho, diagnóstico, nexo causal e prevenção.', $rs$## Nexo causal
- **Anamnese ocupacional** é a chave: ocupação atual e anteriores, tarefas, exposições, tempo, equipamentos de proteção, colegas afetados.
- **Classificação de Schilling:**
  - **I:** o trabalho é **causa necessária** (doenças profissionais — ex.: silicose, intoxicação por chumbo);
  - **II:** o trabalho é **fator contributivo** (ex.: doença coronariana, varizes);
  - **III:** o trabalho é **desencadeador ou agravante** de doença latente (ex.: asma, dermatite).
- **Lista de Doenças Relacionadas ao Trabalho (LDRT):** atualizada pela Portaria GM/MS nº 1.999/2023 (inclui transtornos mentais e covid-19 ocupacional, entre outras). Confira.

![Doenças ocupacionais mais cobradas](img/resumos/doencas-ocupacionais-ler-dort-pair-e-pneumoconioses.svg)

## LER/DORT
- **Fatores:** repetitividade, força, posturas inadequadas, ritmo imposto, ausência de pausas, fatores psicossociais.
- **Exemplos:** síndrome do túnel do carpo, tenossinovite de De Quervain, epicondilite lateral, tendinopatia do manguito rotador.
- **Conduta:** tratamento clínico, afastamento da exposição, **CAT** e **notificação (SINAN)**, reabilitação e intervenção no posto de trabalho.

## PAIR — Perda auditiva induzida por ruído
- **Características:** neurossensorial, quase sempre **bilateral e simétrica**, **irreversível**, não progride após cessar a exposição.
- **Audiometria:** "**entalhe**" (gota acústica) em **3, 4 e/ou 6 kHz**, com recuperação em 8 kHz.
- **Prevenção:** reduzir ruído na fonte, proteção coletiva e individual (protetores auriculares), **Programa de Conservação Auditiva**, audiometrias periódicas (NR-7).

## Pneumoconioses
- **Silicose:**
  - exposição à **sílica livre** (mineração, pedreiras, jateamento de areia, cerâmica, vidro);
  - nódulos em **lobos superiores**, linfonodos hilares com **calcificação em "casca de ovo"**;
  - **maior risco de tuberculose** (rastrear e tratar infecção latente);
  - não tem tratamento específico; afastar da exposição.
- **Asbestose:**
  - **amianto**; fibrose em **bases**, **placas pleurais** (marcador de exposição);
  - **mesotelioma** (longa latência) e câncer de pulmão (sinergismo com tabaco).
- **Classificação radiológica:** padrão **OIT** para pneumoconioses.

## ⚠️ Pegadinhas
- **PAIR poupa 8 kHz;** presbiacusia piora progressivamente nas frequências altas, inclusive 8 kHz.
- **Placa pleural** indica exposição ao amianto, não doença maligna por si.
- **Silicose + tuberculose** é associação clássica.

## 🎯 Como cai na prova
Metalúrgico com audiometria mostrando queda bilateral em 4 kHz e recuperação em 8 kHz. Diagnóstico: **PAIR**. Conduta: afastar do ruído/proteção, **notificação e CAT**.

## 📚 Referências
- Brasil. Ministério da Saúde. Doenças relacionadas ao trabalho: manual de procedimentos para os serviços de saúde, 2001; Portaria GM/MS nº 1.999/2023 (LDRT).
- Mendes R (org.). Patologia do Trabalho. 3ª ed. Atheneu, 2013.
- Brasil. Ministério do Trabalho. Norma Regulamentadora NR-7 (PCMSO).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Doenças ocupacionais: LER/DORT, PAIR e pneumoconioses';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Doenças ocupacionais: LER/DORT, PAIR e pneumoconioses', 'Ciclo Clínico › Medicina do Trabalho', 'flashcards', 'Revisão rápida de doenças ocupacionais: ler/dort, pair e pneumoconioses.', $rs$# Doenças ocupacionais: LER/DORT, PAIR e pneumoconioses
Schilling I :: Trabalho como causa necessária
Schilling II :: Trabalho como fator contributivo
Schilling III :: Trabalho como desencadeador ou agravante
Audiometria típica da PAIR :: Entalhe em 3, 4 ou 6 kHz com recuperação em 8 kHz
PAIR é reversível? :: Não
Lobos acometidos na silicose :: Superiores
Calcificação em casca de ovo :: Linfonodos hilares na silicose
Infecção associada à silicose :: Tuberculose
Marcador de exposição ao amianto :: Placas pleurais
Neoplasia típica do amianto :: Mesotelioma
Exemplos de LER/DORT :: Túnel do carpo, De Quervain, epicondilite, manguito rotador$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Doenças ocupacionais: LER/DORT, PAIR e pneumoconioses';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Doenças ocupacionais: LER/DORT, PAIR e pneumoconioses', 'Ciclo Clínico › Medicina do Trabalho', 'questoes', 'Questões comentadas de doenças ocupacionais: ler/dort, pair e pneumoconioses.', $rs$# Doenças ocupacionais: LER/DORT, PAIR e pneumoconioses
1. Operário de metalúrgica, exposto a ruído há 15 anos, tem audiometria com perda neurossensorial bilateral e simétrica em 4 kHz e recuperação em 8 kHz. Qual é o diagnóstico?
*a) Perda auditiva induzida por ruído
b) Presbiacusia
c) Otosclerose
d) Doença de Ménière
e) Otite média crônica
> O entalhe em 4 kHz com recuperação em 8 kHz é característico da PAIR.

2. Trabalhador de jateamento de areia com nódulos nos lobos superiores e linfonodos hilares calcificados em casca de ovo. Qual complicação deve ser rastreada?
a) Mesotelioma
*b) Tuberculose
c) Asma ocupacional
d) Sarcoidose
e) Pneumotórax
> Silicose aumenta muito o risco de tuberculose.

3. Segundo Schilling, a asma que piora no ambiente de trabalho em paciente já asmático é classificada como:
a) Grupo I
b) Grupo II
*c) Grupo III
d) Doença profissional
e) Sem relação com o trabalho
> Trabalho como desencadeador ou agravante de doença preexistente.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Exposição ocupacional a material biológico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Exposição ocupacional a material biológico', 'Ciclo Clínico › Medicina do Trabalho', 'resumo', 'Cuidados imediatos, avaliação do risco, PEP ao HIV, condutas para hepatites B e C e notificação.', $rs$## Risco de transmissão (percutâneo, fonte positiva — valores clássicos)
- **Hepatite B:** até **6 a 30%** (maior se HBeAg positivo) — o maior risco.
- **Hepatite C:** cerca de **1,8%**.
- **HIV:** cerca de **0,3%** (percutâneo) e 0,09% (mucosa).
- **Maior risco:** agulha oca com sangue visível, lesão profunda, agulha que estava em vaso, fonte com carga viral alta.

![Acidente com material biológico](img/resumos/exposicao-ocupacional-a-material-biologico.svg)

## Conduta imediata
- **Pele:** lavar com **água e sabão**; **mucosas:** água ou soro fisiológico em abundância.
- **Não** espremer, não usar álcool, éter, hipoclorito ou cáusticos.
- **Avaliar** a exposição: percutânea, mucosa, pele não íntegra (risco) × pele íntegra (sem risco).
- **Material com risco:** sangue, fluidos com sangue, sêmen, secreção vaginal, líquidos serosos, líquor, líquido amniótico, sinovial.
- **Sem risco (se sem sangue):** urina, fezes, saliva, suor, lágrima, vômito.

## HIV
- **Teste rápido da fonte** (se possível) e do acidentado.
- **PEP:** indicada se exposição de risco com fonte positiva ou desconhecida; iniciar idealmente nas **primeiras 2 h**, no máximo **72 h**.
- **Esquema preferencial:** **tenofovir (TDF) + lamivudina (3TC) + dolutegravir (DTG)** por **28 dias**.
- **Fonte testada negativa:** não indica ou suspende PEP (exceto janela imunológica suspeita).

## Hepatite B
- **Vacinado com anti-HBs ≥ 10 mUI/mL:** nada a fazer.
- **Não vacinado** e fonte HBsAg+ ou desconhecida de alto risco: **vacina + imunoglobulina (IGHAHB)**, idealmente em até 48 h (até 7 dias).
- **Vacinado sem resposta conhecida:** testar anti-HBs e agir conforme o resultado.

## Hepatite C
- **Não há profilaxia.** Acompanhar (HCV-RNA/anti-HCV) e **tratar precocemente** se houver infecção (antivirais de ação direta).

## Administrativo
- **CAT** (trabalhador formal) e **notificação compulsória** no SINAN.
- **Seguimento** sorológico e clínico; orientar uso de preservativo e evitar doação de sangue durante o seguimento.

## ⚠️ Pegadinhas
- **Hepatite B é a infecção de maior risco** no acidente perfurocortante.
- **Não reencapar agulhas** é a medida preventiva mais lembrada.
- **PEP após 72 h** não é indicada.

## 🎯 Como cai na prova
Residente se fura com agulha de paciente com HIV; residente vacinado para hepatite B com anti-HBs positivo documentado. Conduta: **lavar, PEP com TDF + 3TC + DTG por 28 dias, CAT e notificação**; nada para hepatite B.

## 📚 Referências
- Brasil. Ministério da Saúde. Protocolo Clínico e Diretrizes Terapêuticas para Profilaxia Pós-Exposição (PEP) de Risco à Infecção pelo HIV, IST e Hepatites Virais (versão vigente).
- Brasil. Ministério da Saúde. Exposição a materiais biológicos (Saúde do Trabalhador — Protocolos de Complexidade Diferenciada), 2006.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Exposição ocupacional a material biológico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Exposição ocupacional a material biológico', 'Ciclo Clínico › Medicina do Trabalho', 'flashcards', 'Revisão rápida de exposição ocupacional a material biológico.', $rs$# Exposição ocupacional a material biológico
Infecção de maior risco no acidente perfurocortante :: Hepatite B
Risco de HIV em acidente percutâneo :: Cerca de 0,3%
Cuidado imediato com a pele :: Lavar com água e sabão, sem espremer
Prazo ideal para PEP HIV :: Até 2 h (máximo 72 h)
Esquema de PEP HIV :: TDF + 3TC + DTG por 28 dias
Vacinado com anti-HBs ≥ 10 :: Nenhuma conduta para hepatite B
Não vacinado exposto a fonte HBsAg+ :: Vacina + imunoglobulina
Profilaxia para hepatite C :: Não existe; seguir e tratar precocemente
Fluidos sem risco se sem sangue :: Urina, fezes, saliva, suor, lágrima, vômito
Documentos após o acidente :: CAT e notificação no SINAN$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Exposição ocupacional a material biológico';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Exposição ocupacional a material biológico', 'Ciclo Clínico › Medicina do Trabalho', 'questoes', 'Questões comentadas de exposição ocupacional a material biológico.', $rs$# Exposição ocupacional a material biológico
1. Enfermeira se fura com agulha oca usada em paciente com HIV em carga viral detectável. Há 1 hora do acidente. Qual é a conduta para o HIV?
*a) Lavar o local e iniciar PEP com TDF + 3TC + DTG por 28 dias
b) Aguardar a sorologia da profissional em 30 dias
c) PEP só após 72 h
d) Apenas lavar com álcool
e) Zidovudina isolada por 7 dias
> Exposição de alto risco com fonte positiva: PEP imediata.

2. Estudante não vacinado para hepatite B sofre acidente com sangue de fonte HBsAg positiva. Qual é a conduta?
a) Nada, risco baixo
*b) Vacina contra hepatite B e imunoglobulina anti-hepatite B
c) Apenas antiviral para HBV
d) Apenas a vacina em 6 meses
e) Interferon
> Não vacinado exposto a fonte positiva recebe vacina e imunoglobulina.

3. Qual infecção NÃO tem profilaxia pós-exposição disponível?
a) HIV
b) Hepatite B
*c) Hepatite C
d) Tétano
e) Sífilis
> Para hepatite C, faz-se seguimento e tratamento precoce se houver infecção.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Tipos de estudo e níveis de evidência';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Tipos de estudo e níveis de evidência', 'Ciclo Clínico › Medicina Baseada em Evidências', 'resumo', 'Desenhos observacionais e experimentais, vantagens e limitações, pirâmide de evidência e sistema GRADE.', $rs$## Estudos observacionais
- **Transversal (seccional, prevalência):** exposição e desfecho medidos **ao mesmo tempo**; mede **prevalência**; não estabelece temporalidade. Medida: razão de prevalências.
- **Caso-controle:** parte de **doentes (casos)** e **não doentes (controles)** e busca a exposição **no passado**; bom para **doenças raras** e de longa latência; mede **odds ratio**; sujeito a **viés de memória** e de seleção dos controles.
- **Coorte:** parte da **exposição** e acompanha até o desfecho; mede **incidência** e **risco relativo**; bom para **exposições raras** e múltiplos desfechos; caro e demorado (prospectiva) ou depende de registros (retrospectiva/histórica).
- **Ecológico:** unidade é o grupo (país, cidade); sujeito à **falácia ecológica**.

## Estudos experimentais
- **Ensaio clínico randomizado (ECR):** o pesquisador **aloca** a intervenção por sorteio; controla confundidores conhecidos e **desconhecidos**.
- **Elementos de qualidade:** randomização, **sigilo da alocação**, **cegamento**, análise por **intenção de tratar**, seguimento completo.
- **Fases de ensaios de medicamentos:**
  - **I:** segurança e farmacocinética em poucos voluntários (geralmente saudáveis);
  - **II:** eficácia preliminar e dose em pequeno grupo de doentes;
  - **III:** eficácia comparativa em grande grupo (registro);
  - **IV:** pós-comercialização (farmacovigilância).

![Desenhos de estudo](img/resumos/tipos-de-estudo-e-niveis-de-evidencia.svg)

## Níveis de evidência
- **Pirâmide clássica (do mais alto):** revisão sistemática/metanálise de ECR → ECR → coorte → caso-controle → série de casos → opinião de especialista.
- **GRADE (qualidade/certeza da evidência):** alta, moderada, baixa, muito baixa.
  - ECR começa como **alta** e pode **rebaixar** por risco de viés, inconsistência, evidência indireta, imprecisão e viés de publicação.
  - Observacional começa como **baixa** e pode **subir** (grande magnitude de efeito, gradiente dose-resposta, confundimento que reduziria o efeito).
- **Força da recomendação (GRADE):** **forte** ou **condicional (fraca)** — considera evidência, benefícios e danos, valores e custos.

## ⚠️ Pegadinhas
- **Caso-controle não calcula incidência nem RR** diretamente (usa OR).
- **Coorte retrospectiva** continua sendo coorte (parte da exposição).
- **Transversal** não prova causalidade (não há temporalidade).

## 🎯 Como cai na prova
"Pesquisadores selecionaram 200 pacientes com câncer de pâncreas e 400 sem, e investigaram exposição prévia a solventes." Desenho: **caso-controle**; medida: **OR**.

## 📚 Referências
- Fletcher RH, Fletcher SW, Fletcher GS. Epidemiologia Clínica: Elementos Essenciais. 5ª ed. Artmed, 2014.
- Guyatt GH et al. GRADE: an emerging consensus on rating quality of evidence and strength of recommendations. BMJ, 2008.
- Brasil. Ministério da Saúde. Diretrizes metodológicas: Sistema GRADE, 2014.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Tipos de estudo e níveis de evidência';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Tipos de estudo e níveis de evidência', 'Ciclo Clínico › Medicina Baseada em Evidências', 'flashcards', 'Revisão rápida de tipos de estudo e níveis de evidência.', $rs$# Tipos de estudo e níveis de evidência
Estudo que mede prevalência :: Transversal
Estudo que parte do desfecho :: Caso-controle
Estudo que parte da exposição :: Coorte
Medida do caso-controle :: Odds ratio
Medida da coorte :: Risco relativo (incidência)
Melhor desenho para doença rara :: Caso-controle
Melhor desenho para exposição rara :: Coorte
Principal vantagem do ECR :: Randomização controla confundidores conhecidos e desconhecidos
Fase IV de ensaio clínico :: Pós-comercialização (farmacovigilância)
Falácia ecológica :: Inferir para o indivíduo o que foi visto no grupo
GRADE: nível inicial do observacional :: Baixo
Força de recomendação no GRADE :: Forte ou condicional$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Tipos de estudo e níveis de evidência';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Tipos de estudo e níveis de evidência', 'Ciclo Clínico › Medicina Baseada em Evidências', 'questoes', 'Questões comentadas de tipos de estudo e níveis de evidência.', $rs$# Tipos de estudo e níveis de evidência
1. Pesquisadores acompanharam 5.000 trabalhadores expostos e não expostos a benzeno por 20 anos e compararam a incidência de leucemia. Qual é o desenho do estudo?
a) Caso-controle
*b) Coorte
c) Transversal
d) Ecológico
e) Ensaio clínico
> Parte da exposição e acompanha até o desfecho: coorte.

2. Para investigar fatores associados a uma doença muito rara, o desenho mais eficiente é:
a) Coorte prospectiva
*b) Caso-controle
c) Ensaio clínico randomizado
d) Transversal
e) Série de casos
> O caso-controle parte dos doentes e é eficiente para doenças raras.

3. No sistema GRADE, a certeza de evidência de um ensaio clínico randomizado pode ser rebaixada por:
a) Grande magnitude de efeito
b) Gradiente dose-resposta
*c) Risco de viés, inconsistência, evidência indireta, imprecisão ou viés de publicação
d) Tamanho amostral grande
e) Cegamento duplo
> Esses são os 5 domínios que rebaixam a certeza no GRADE.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Medidas de associação e de efeito: RR, OR, RRA e NNT';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Medidas de associação e de efeito: RR, OR, RRA e NNT', 'Ciclo Clínico › Medicina Baseada em Evidências', 'resumo', 'Como calcular e interpretar risco relativo, odds ratio, redução absoluta e relativa do risco, NNT, NNH e intervalo de confiança.', $rs$## Tabela 2 × 2 (exposição × desfecho)
| | Doente | Não doente |
|---|---|---|
| **Exposto** | a | b |
| **Não exposto** | c | d |

- **Risco nos expostos** = a ÷ (a + b); **nos não expostos** = c ÷ (c + d).
- **RR** = [a ÷ (a + b)] ÷ [c ÷ (c + d)].
- **OR** = (a × d) ÷ (b × c).

![Fórmulas essenciais](img/resumos/medidas-de-associacao-e-de-efeito-rr-or-rra-e-nnt.svg)

## Interpretação
- **RR ou OR = 1:** sem associação.
- **> 1:** fator de risco. **< 1:** fator de proteção.
- **Risco atribuível (diferença de riscos)** = risco expostos − risco não expostos.

## Exemplo de tratamento
- **ECR:** mortalidade de **10%** no grupo controle e **6%** no grupo tratado.
- **RR** = 0,06 ÷ 0,10 = **0,6** (o tratado tem 60% do risco do controle).
- **RRR** = 1 − 0,6 = **40%**.
- **RRA** = 10% − 6% = **4%** (0,04).
- **NNT** = 1 ÷ 0,04 = **25** → é preciso tratar 25 pacientes para evitar 1 morte.
- **NNH** (número necessário para causar dano) = 1 ÷ aumento absoluto do risco de efeito adverso.

## Por que o absoluto importa
- **A mesma RRR de 40%** pode significar NNT de 25 (risco basal 10%) ou NNT de 2.500 (risco basal 0,1%).
- **Propagandas e manchetes** costumam usar a **redução relativa**, que parece maior.

## Intervalo de confiança e p
- **IC 95%:** faixa de valores compatíveis com os dados; **se o IC do RR/OR incluir 1**, o resultado **não é estatisticamente significativo**.
- **Valor de p:** probabilidade de observar resultado igual ou mais extremo se a hipótese nula fosse verdadeira; p < 0,05 é o limite convencional. **Não mede** a magnitude nem a importância clínica.
- **Erro tipo I (α):** falso-positivo (concluir efeito que não existe). **Erro tipo II (β):** falso-negativo. **Poder** = 1 − β.

## ⚠️ Pegadinhas
- **OR superestima o RR** quando o desfecho é comum.
- **Significância estatística ≠ relevância clínica.**
- **NNT sempre é arredondado para cima** (não se trata fração de paciente).

## 🎯 Como cai na prova
Medicamento reduz AVC de 4% para 3%. RRA = 1%; **NNT = 100**; RRR = 25%.

## 📚 Referências
- Fletcher RH, Fletcher SW, Fletcher GS. Epidemiologia Clínica: Elementos Essenciais. 5ª ed. Artmed, 2014.
- Medronho RA et al. Epidemiologia. 2ª ed. Atheneu, 2009.
- Straus SE et al. Evidence-Based Medicine: How to Practice and Teach EBM. 5ª ed. Elsevier, 2018.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Medidas de associação e de efeito: RR, OR, RRA e NNT';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Medidas de associação e de efeito: RR, OR, RRA e NNT', 'Ciclo Clínico › Medicina Baseada em Evidências', 'flashcards', 'Revisão rápida de medidas de associação e de efeito: rr, or, rra e nnt.', $rs$# Medidas de associação e de efeito: RR, OR, RRA e NNT
Fórmula do RR :: Risco nos expostos ÷ risco nos não expostos
Fórmula do OR :: (a × d) ÷ (b × c)
Quando OR ≈ RR :: Doença rara
Fórmula do NNT :: 1 ÷ redução absoluta do risco
RRA :: Risco controle − risco tratado
RRR :: RRA ÷ risco do controle (ou 1 − RR)
IC 95% do RR contém 1 :: Não significativo
Erro tipo I :: Falso-positivo (α)
Erro tipo II :: Falso-negativo (β)
Poder do estudo :: 1 − β
RR = 0,7 :: Redução de 30% no risco (proteção)$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Medidas de associação e de efeito: RR, OR, RRA e NNT';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Medidas de associação e de efeito: RR, OR, RRA e NNT', 'Ciclo Clínico › Medicina Baseada em Evidências', 'questoes', 'Questões comentadas de medidas de associação e de efeito: rr, or, rra e nnt.', $rs$# Medidas de associação e de efeito: RR, OR, RRA e NNT
1. Em um ensaio clínico, a mortalidade foi de 20% no grupo placebo e 15% no grupo tratado. Qual é o NNT?
a) 5
b) 10
*c) 20
d) 25
e) 33
> RRA = 20% − 15% = 5% = 0,05; NNT = 1 ÷ 0,05 = 20.

2. Um estudo relata RR = 0,80 (IC 95%: 0,62 a 1,05) para eventos cardiovasculares. Qual é a interpretação?
a) Redução significativa de 20% do risco
*b) Resultado não estatisticamente significativo, pois o IC inclui 1
c) Aumento de 80% do risco
d) NNT de 80
e) O tratamento é prejudicial
> Se o IC do RR inclui 1, não há significância estatística.

3. Em um caso-controle, 40 de 100 casos e 20 de 100 controles eram tabagistas. Qual é o OR?
a) 2,0
*b) 2,67
c) 1,5
d) 0,5
e) 4,0
> OR = (40 × 80) ÷ (60 × 20) = 3.200 ÷ 1.200 ≈ 2,67.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Vieses, confundimento e leitura crítica de artigos';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Vieses, confundimento e leitura crítica de artigos', 'Ciclo Clínico › Medicina Baseada em Evidências', 'resumo', 'Principais vieses (seleção, informação, confusão), validade interna e externa e roteiro de leitura crítica de um ECR.', $rs$## Validade
- **Validade interna:** o resultado é verdadeiro **para a população estudada** (ausência de vieses).
- **Validade externa (generalização):** o resultado se aplica **a outros pacientes** (ex.: ao seu paciente).
- **Erro sistemático (viés)** não diminui com amostra maior; **erro aleatório** diminui.

![Erros em pesquisa](img/resumos/vieses-confundimento-e-leitura-critica-de-artigos.svg)

## Outros vieses importantes
- **Viés de publicação:** estudos "positivos" são mais publicados (avaliar com funnel plot na metanálise).
- **Viés de tempo de antecipação e de duração:** em estudos de rastreamento.
- **Viés do trabalhador sadio:** trabalhadores são mais saudáveis que a população geral.
- **Efeito Hawthorne:** participantes mudam o comportamento por saberem que estão sendo observados.
- **Causalidade reversa:** o desfecho causa a "exposição" (comum em transversais).

## Critérios de causalidade de Bradford Hill (resumo)
- **Força da associação**, **consistência**, especificidade, **temporalidade** (o único obrigatório), gradiente biológico (dose-resposta), plausibilidade, coerência, evidência experimental e analogia.

## Roteiro de leitura crítica de um ECR
1. **A pergunta é clara (PICO)?** População, Intervenção, Comparação, Outcome (desfecho).
2. **A alocação foi aleatória e sigilosa?**
3. **Os grupos eram semelhantes no início** (tabela 1)?
4. **Houve cegamento** (paciente, equipe, avaliador)?
5. **O seguimento foi completo?** Perdas < 20% e balanceadas.
6. **Análise por intenção de tratar?** (todos analisados no grupo para o qual foram randomizados; preserva a randomização).
7. **Desfechos clinicamente relevantes?** Desfechos duros (morte, IAM) × substitutos (colesterol, HbA1c).
8. **Resultados:** magnitude (RRA, NNT) e precisão (IC).
9. **Aplicabilidade:** meus pacientes são parecidos? Benefícios superam danos e custos?
- **Checklists:** CONSORT (ECR), STROBE (observacionais), PRISMA (revisões sistemáticas), STARD (diagnóstico).

## ⚠️ Pegadinhas
- **Confundidor não é viés de seleção:** é uma variável associada à exposição e ao desfecho, fora da cadeia causal.
- **Análise por protocolo** superestima o efeito em ensaios de superioridade.
- **Desfecho substituto** bom nem sempre se traduz em benefício real.

## 🎯 Como cai na prova
"Estudo observou associação entre consumo de café e câncer de pulmão, que desapareceu após ajuste para tabagismo." Fenômeno: **confundimento** (tabagismo).

## 📚 Referências
- Fletcher RH, Fletcher SW, Fletcher GS. Epidemiologia Clínica: Elementos Essenciais. 5ª ed. Artmed, 2014.
- Hill AB. The environment and disease: association or causation? Proc R Soc Med, 1965.
- Hopewell S et al. CONSORT 2025 statement. BMJ, 2025; Page MJ et al. PRISMA 2020 statement. BMJ, 2021.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Vieses, confundimento e leitura crítica de artigos';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Vieses, confundimento e leitura crítica de artigos', 'Ciclo Clínico › Medicina Baseada em Evidências', 'flashcards', 'Revisão rápida de vieses, confundimento e leitura crítica de artigos.', $rs$# Vieses, confundimento e leitura crítica de artigos
Viés que não diminui com amostra maior :: Erro sistemático (viés)
Viés típico do caso-controle :: Viés de memória
Confundidor :: Variável associada à exposição e ao desfecho, fora da cadeia causal
Como a randomização ajuda :: Distribui confundidores conhecidos e desconhecidos
Análise por intenção de tratar :: Cada paciente analisado no grupo em que foi randomizado
Único critério obrigatório de Bradford Hill :: Temporalidade
Efeito Hawthorne :: Mudança de comportamento por ser observado
Checklist de ECR :: CONSORT
Checklist de revisão sistemática :: PRISMA
Validade externa :: Capacidade de generalizar o resultado
PICO :: População, Intervenção, Comparação, Desfecho$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Vieses, confundimento e leitura crítica de artigos';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Vieses, confundimento e leitura crítica de artigos', 'Ciclo Clínico › Medicina Baseada em Evidências', 'questoes', 'Questões comentadas de vieses, confundimento e leitura crítica de artigos.', $rs$# Vieses, confundimento e leitura crítica de artigos
1. Estudo mostrou associação entre portar isqueiro e câncer de pulmão, que desapareceu após ajuste para tabagismo. Esse fenômeno é chamado de:
a) Viés de memória
*b) Confundimento
c) Viés de publicação
d) Erro aleatório
e) Causalidade reversa
> O tabagismo se associa ao isqueiro e ao câncer: é o confundidor.

2. Em um ECR, a análise incluiu cada paciente no grupo para o qual foi sorteado, independentemente de ter tomado o medicamento. Essa análise é chamada de:
*a) Intenção de tratar
b) Por protocolo
c) Análise de subgrupo
d) Análise interina
e) Análise de sensibilidade
> A intenção de tratar preserva os benefícios da randomização.

3. Dos critérios de Bradford Hill, qual é indispensável para inferir causalidade?
a) Força da associação
b) Especificidade
*c) Temporalidade
d) Analogia
e) Plausibilidade biológica
> A causa precisa preceder o efeito.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Hemograma: interpretação';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Hemograma: interpretação', 'Ciclo Clínico › Medicina Laboratorial', 'resumo', 'Série vermelha, índices hematimétricos, série branca (desvio à esquerda, linfocitose, eosinofilia) e plaquetas.', $rs$## Série vermelha
- **Anemia (OMS):** Hb < 13 g/dL (homem), < 12 g/dL (mulher não gestante), < 11 g/dL (gestante).
- **VCM:** classifica em microcítica (< 80 fL), normocítica e macrocítica (> 100 fL) — ver resumo de anemias.
- **RDW:** variação do tamanho das hemácias; **alto na ferropenia**, normal no traço talassêmico.
- **Índice de Mentzer** (VCM ÷ hemácias em milhões): **< 13** sugere talassemia; **> 13**, ferropenia.
- **Reticulócitos:** avaliam a resposta medular — **altos** na hemólise e no sangramento agudo; **baixos** na falta de produção (ferropenia, deficiência de B12, aplasia).
- **Policitemia:** Ht elevado; primária (policitemia vera — JAK2) ou secundária (hipoxemia, tabagismo, tumores produtores de EPO).

![Hemograma: leitura rápida](img/resumos/hemograma-interpretacao.svg)

## Série branca
- **Leucocitose com neutrofilia:** infecção bacteriana, inflamação, **corticoide** (demarginação), estresse, tabagismo.
- **Desvio à esquerda:** aumento de formas jovens (bastões, metamielócitos) — infecção bacteriana.
- **Reação leucemoide:** leucocitose > 50.000 reacional (diferenciar de LMC: fosfatase alcalina leucocitária alta na reação, baixa na LMC; BCR-ABL).
- **Neutropenia:** < 1.500; grave < 500 (risco de infecção — neutropenia febril).
- **Linfocitose:** viroses (mononucleose com linfócitos atípicos), coqueluche, tuberculose, LLC.
- **Linfopenia:** HIV, corticoide, sepse, covid-19.
- **Eosinofilia:** parasitoses com ciclo pulmonar/tecidual (estrongiloidíase, ancilostomíase, toxocaríase), alergias, **reação a drogas (DRESS)**, insuficiência adrenal, neoplasias.
- **Blastos no sangue periférico:** suspeitar de **leucemia aguda** — encaminhamento urgente.

## Plaquetas
- **Trombocitopenia:** < 150.000. Sangramento espontâneo é raro acima de 20 a 30 mil.
- **Causas:** PTI, dengue, sepse/CIVD, hiperesplenismo (cirrose), drogas (heparina — TIH), PTT, aplasia, leucemia.
- **Pseudotrombocitopenia:** agregação pelo EDTA — repetir com citrato e olhar o esfregaço.
- **Trombocitose:** reativa (ferropenia, inflamação, pós-esplenectomia) ou primária (trombocitemia essencial).

## ⚠️ Pegadinhas
- **Leucocitose após corticoide** não é infecção necessariamente.
- **Pancitopenia:** pense em aplasia, infiltração medular, deficiência de B12/folato, hiperesplenismo, HIV.
- **Sempre peça o esfregaço** diante de alterações inesperadas (esquizócitos na microangiopatia, blastos, linfócitos atípicos).

## 🎯 Como cai na prova
Hb 9, VCM 68, RDW 18, ferritina 8. Diagnóstico: **anemia ferropriva** (microcítica, RDW alto).

## 📚 Referências
- Failace R. Hemograma: manual de interpretação. 6ª ed. Artmed, 2015.
- Hoffbrand AV, Moss PAH. Fundamentos em Hematologia de Hoffbrand. 7ª ed. Artmed, 2018.
- World Health Organization. Haemoglobin concentrations for the diagnosis of anaemia, 2011 (e guideline 2024).$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Hemograma: interpretação';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Hemograma: interpretação', 'Ciclo Clínico › Medicina Laboratorial', 'flashcards', 'Revisão rápida de hemograma: interpretação.', $rs$# Hemograma: interpretação
Anemia no homem (OMS) :: Hb < 13 g/dL
Anemia na mulher não gestante :: Hb < 12 g/dL
VCM de microcitose :: < 80 fL
RDW alto com microcitose :: Ferropenia
Índice de Mentzer < 13 :: Sugere talassemia
Reticulócitos altos :: Hemólise ou sangramento agudo
Desvio à esquerda :: Aumento de bastões e formas jovens (bacteriana)
Neutropenia grave :: < 500/mm³
Linfócitos atípicos :: Mononucleose (e outras viroses)
Eosinofilia: causas :: Parasitoses teciduais, alergia, drogas (DRESS)
Pseudotrombocitopenia :: Agregação por EDTA; repetir com citrato
Blastos no sangue periférico :: Suspeita de leucemia aguda$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Hemograma: interpretação';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Hemograma: interpretação', 'Ciclo Clínico › Medicina Laboratorial', 'questoes', 'Questões comentadas de hemograma: interpretação.', $rs$# Hemograma: interpretação
1. Mulher com Hb 9,5 g/dL, VCM 70 fL, RDW 19% e ferritina 6 ng/mL. Qual é o diagnóstico?
*a) Anemia ferropriva
b) Traço talassêmico
c) Anemia de doença crônica
d) Anemia megaloblástica
e) Anemia hemolítica
> Microcitose com RDW alto e ferritina baixa: ferropenia.

2. Paciente em uso de prednisona 60 mg/dia, afebril, sem foco infeccioso, com leucócitos de 14.000 e neutrofilia sem desvio. Qual é a explicação mais provável?
a) Sepse oculta
*b) Efeito do corticoide (demarginação de neutrófilos)
c) Leucemia mieloide crônica
d) Reação leucemoide
e) Erro laboratorial
> Corticoides causam neutrofilia por demarginação.

3. Exame mostra plaquetas de 40.000 em paciente assintomático, sem sangramento, com esfregaço mostrando agregados plaquetários. Qual é a conduta?
a) Transfusão de plaquetas
b) Corticoide para PTI
*c) Repetir a contagem em tubo com citrato (pseudotrombocitopenia por EDTA)
d) Biópsia de medula
e) Esplenectomia
> Agregados no esfregaço sugerem pseudotrombocitopenia.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Gasometria arterial e distúrbios ácido-base';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Gasometria arterial e distúrbios ácido-base', 'Ciclo Clínico › Nefrologia', 'resumo', 'Interpretação em passos: pH, distúrbio primário, compensação esperada, ânion gap, delta/delta e causas.', $rs$## Valores de referência
- **pH** 7,35 a 7,45 · **PaCO₂** 35 a 45 mmHg · **HCO₃** 22 a 26 mEq/L · **PaO₂** 80 a 100 mmHg (ar ambiente, adulto jovem).

![Gasometria em 5 passos](img/resumos/gasometria-arterial-e-disturbios-acido-base.svg)

## Compensações esperadas
| Distúrbio primário | Compensação |
|---|---|
| **Acidose metabólica** | PaCO₂ = 1,5 × HCO₃ + 8 ± 2 (fórmula de Winter) |
| **Alcalose metabólica** | PaCO₂ ↑ ≈ 0,7 × ΔHCO₃ |
| **Acidose respiratória aguda** | HCO₃ ↑ 1 para cada 10 de PaCO₂ |
| **Acidose respiratória crônica** | HCO₃ ↑ 3,5 a 4 para cada 10 de PaCO₂ |
| **Alcalose respiratória aguda** | HCO₃ ↓ 2 para cada 10 de PaCO₂ |
| **Alcalose respiratória crônica** | HCO₃ ↓ 4 a 5 para cada 10 de PaCO₂ |

- **Compensação fora do esperado** indica **distúrbio misto**.
- **A compensação nunca normaliza totalmente o pH** (exceto alcalose respiratória crônica, às vezes).

## Acidose metabólica
- **Ânion gap (AG) = Na − (Cl + HCO₃);** normal cerca de 8 a 12.
- **Correção pela albumina:** AG corrigido = AG + 2,5 × (4 − albumina).
- **AG aumentado (normoclorêmica) — mnemônico MUDPILES/GOLDMARK:**
  - **cetoacidose** (diabética, alcoólica, jejum);
  - **acidose lática** (choque, sepse, metformina);
  - **uremia** (DRC avançada);
  - **intoxicações:** metanol, etilenoglicol, salicilato, paracetamol (5-oxoprolina).
- **AG normal (hiperclorêmica):**
  - **diarreia** (perda de HCO₃);
  - **acidose tubular renal**;
  - **soro fisiológico em grande volume**;
  - ureterossigmoidostomia, acetazolamida.
- **Gap osmolar aumentado** (> 10): metanol, etilenoglicol.

## Alcalose metabólica
- **Cloreto-responsiva** (Cl urinário < 20): **vômitos**, sonda nasogástrica, diuréticos (após efeito), pós-hipercapnia → trata com **soro fisiológico e KCl**.
- **Cloreto-resistente** (Cl urinário > 20): hiperaldosteronismo, Cushing, Bartter/Gitelman, diuréticos em uso.

## Distúrbios respiratórios
- **Acidose respiratória:** hipoventilação (DPOC, sedação, doença neuromuscular, obesidade-hipoventilação).
- **Alcalose respiratória:** hiperventilação (ansiedade, dor, sepse inicial, TEP, gestação, cirrose, **intoxicação por salicilato** — que também causa acidose metabólica).

## ⚠️ Pegadinhas
- **Albumina baixa mascara AG alto.**
- **Salicilato:** alcalose respiratória + acidose metabólica com AG alto.
- **Vômitos:** alcalose metabólica hipoclorêmica e hipocalêmica.

## 🎯 Como cai na prova
pH 7,20, PaCO₂ 25, HCO₃ 10, Na 140, Cl 100. AG = 30 (alto); Winter: 1,5 × 10 + 8 = 23 ± 2 → PaCO₂ 25 adequada. Delta/delta = (30 − 12) ÷ (24 − 10) ≈ 1,3 → **acidose metabólica pura com AG alto** (ex.: cetoacidose).

## 📚 Referências
- Berend K, de Vries APJ, Gans ROB. Physiological Approach to Assessment of Acid–Base Disturbances. N Engl J Med, 2014.
- Kraut JA, Madias NE. Metabolic acidosis: pathophysiology, diagnosis and management. Nat Rev Nephrol, 2010.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Gasometria arterial e distúrbios ácido-base';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Gasometria arterial e distúrbios ácido-base', 'Ciclo Clínico › Nefrologia', 'flashcards', 'Revisão rápida de gasometria arterial e distúrbios ácido-base.', $rs$# Gasometria arterial e distúrbios ácido-base
Fórmula de Winter :: PaCO₂ esperada = 1,5 × HCO₃ + 8 ± 2
Ânion gap :: Na − (Cl + HCO₃); normal ≈ 12
Correção do AG pela albumina :: AG + 2,5 × (4 − albumina)
Causas de acidose com AG alto :: Cetoacidose, lática, uremia, metanol, etilenoglicol, salicilato
Causas de acidose com AG normal :: Diarreia, acidose tubular renal, SF em excesso
Delta/delta < 1 :: Acidose hiperclorêmica associada
Delta/delta > 2 :: Alcalose metabólica associada
Alcalose dos vômitos :: Metabólica, hipoclorêmica, hipocalêmica; responde a SF
Salicilato na gasometria :: Alcalose respiratória + acidose metabólica com AG alto
Compensação da acidose respiratória crônica :: HCO₃ ↑ 3,5 a 4 por 10 de PaCO₂
Gap osmolar alto :: Metanol ou etilenoglicol$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Gasometria arterial e distúrbios ácido-base';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Gasometria arterial e distúrbios ácido-base', 'Ciclo Clínico › Nefrologia', 'questoes', 'Questões comentadas de gasometria arterial e distúrbios ácido-base.', $rs$# Gasometria arterial e distúrbios ácido-base
1. Paciente com pH 7,25, PaCO₂ 30 mmHg, HCO₃ 13 mEq/L, Na 138, Cl 110. Qual é o diagnóstico?
*a) Acidose metabólica com ânion gap normal, compensada
b) Acidose metabólica com ânion gap alto
c) Acidose respiratória aguda
d) Alcalose metabólica
e) Distúrbio misto com acidose respiratória
> AG = 138 − (110 + 13) = 15 (normal ou limítrofe); Winter: 1,5 × 13 + 8 = 27,5 ± 2; PaCO₂ 30 é compatível (limite). Causa típica: diarreia.

2. Paciente com vômitos incoercíveis há 4 dias apresenta pH 7,52, HCO₃ 38, K 2,9 e cloro urinário de 10 mEq/L. Qual é o tratamento?
a) Bicarbonato de sódio
*b) Soro fisiológico e reposição de potássio
c) Espironolactona
d) Acetazolamida como primeira linha
e) Restrição hídrica
> Alcalose metabólica cloreto-responsiva: SF e KCl.

3. Qual intoxicação causa alcalose respiratória e acidose metabólica com ânion gap alto simultaneamente?
a) Benzodiazepínico
b) Opioide
*c) Salicilato
d) Organofosforado
e) Lítio
> O salicilato estimula o centro respiratório e causa acidose metabólica.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Cálcio, magnésio e fósforo';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Cálcio, magnésio e fósforo', 'Ciclo Clínico › Endocrinologia e Metabologia', 'resumo', 'Hipercalcemia (hiperparatireoidismo e neoplasia), hipocalcemia, hipomagnesemia e hipofosfatemia: diagnóstico e tratamento de urgência.', $rs$## Cálcio
- **Corrigir pela albumina:** Ca corrigido = Ca medido + 0,8 × (4 − albumina). O **cálcio iônico** é o padrão.
- **Hipercalcemia — sintomas:** "**pedras, ossos, gemidos abdominais e queixas psíquicas**" — litíase, dor óssea, constipação, náuseas, poliúria, confusão; **QT curto**.

![Distúrbios do cálcio](img/resumos/calcio-magnesio-e-fosforo.svg)

## Hiperparatireoidismo primário
- **Causa mais comum de hipercalcemia ambulatorial;** adenoma único em ~85%.
- **Laboratório:** Ca alto com **PTH alto ou inapropriadamente normal**, fósforo baixo, calciúria normal/alta.
- **Diferencial:** hipercalcemia hipocalciúrica familiar (calciúria muito baixa).
- **Localização:** cintilografia com sestamibi e ultrassom (para planejar a cirurgia, não para diagnosticar).
- **Indicações de paratireoidectomia (assintomático, resumo):** Ca > 1 mg/dL acima do limite, osteoporose ou fratura vertebral, TFG < 60, litíase ou calciúria alta, idade < 50 anos.

## Hipercalcemia da malignidade
- **Causa mais comum em internados.** Mecanismos: **PTHrP** (carcinoma epidermoide, mama, rim), metástases osteolíticas, mieloma, calcitriol (linfomas).
- **PTH suprimido.** Prognóstico reservado.

## Tratamento da hipercalcemia grave (> 14 mg/dL ou sintomática)
1. **Soro fisiológico** vigoroso (o paciente está desidratado pela poliúria).
2. **Calcitonina** (efeito em horas, taquifilaxia em 48 h).
3. **Bisfosfonato IV** (zoledronato; efeito em 2 a 4 dias) ou **denosumabe** (se DRC).
4. **Corticoide:** se mediada por vitamina D (linfoma, granulomatoses).
5. **Furosemida:** só após hidratação, se hipervolemia.
6. **Hemodiálise:** casos refratários ou com insuficiência renal.

## Hipocalcemia
- **Sinais:** parestesias periorais, **Chvostek** (contração facial à percussão do nervo facial), **Trousseau** (espasmo carpal com manguito), tetania, convulsões, **QT longo**.
- **Causas:** **hipoparatireoidismo pós-tireoidectomia**, hipomagnesemia, deficiência de vitamina D, DRC, pancreatite, transfusão maciça (citrato), síndrome da fome óssea.
- **Tratamento:** sintomática → **gluconato de cálcio 10% IV** (1 a 2 ampolas em 10 a 20 min, depois infusão); corrigir magnésio; reposição oral e calcitriol conforme a causa.

## Magnésio e fósforo
- **Hipomagnesemia:** diuréticos, etilismo, **inibidores da bomba de prótons**, diarreia. Causa **hipocalemia e hipocalcemia refratárias**. Grave ou com arritmia (torsades): **sulfato de magnésio IV**.
- **Hipofosfatemia:** **síndrome de realimentação**, tratamento da CAD, etilismo. Grave (< 1 mg/dL): fraqueza muscular, insuficiência respiratória, rabdomiólise, hemólise → reposição IV.
- **Hiperfosfatemia:** DRC, lise tumoral, rabdomiólise.

## ⚠️ Pegadinhas
- **Hipocalemia que não corrige:** dose o **magnésio**.
- **Albumina baixa** dá falsa hipocalcemia: use o corrigido ou o iônico.
- **Furosemida antes de hidratar** na hipercalcemia piora a desidratação.

## 🎯 Como cai na prova
Tabagista com carcinoma epidermoide de pulmão, confuso, Ca 15,2, PTH suprimido. Diagnóstico: **hipercalcemia humoral (PTHrP)**. Conduta: **SF vigoroso, calcitonina e zoledronato**.

## 📚 Referências
- Walker MD, Silverberg SJ. Primary hyperparathyroidism. Nat Rev Endocrinol, 2018; Bilezikian JP et al. Evaluation and Management of Primary Hyperparathyroidism: Fifth International Workshop. J Bone Miner Res, 2022.
- Walker MD, Shane E. Hypercalcemia: A Review. JAMA, 2022.
- Fong J, Khan A. Hypocalcemia: updates in diagnosis and management. Can Fam Physician, 2012.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Cálcio, magnésio e fósforo';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Cálcio, magnésio e fósforo', 'Ciclo Clínico › Endocrinologia e Metabologia', 'flashcards', 'Revisão rápida de cálcio, magnésio e fósforo.', $rs$# Cálcio, magnésio e fósforo
Correção do cálcio pela albumina :: Ca + 0,8 × (4 − albumina)
Causa mais comum de hipercalcemia ambulatorial :: Hiperparatireoidismo primário
Causa mais comum de hipercalcemia em internados :: Neoplasia
Hiperparatireoidismo primário: laboratório :: Ca alto, PTH alto/inapropriado, fósforo baixo
Mediador da hipercalcemia humoral :: PTHrP
1º passo na hipercalcemia grave :: Soro fisiológico vigoroso
Droga de efeito mais rápido na hipercalcemia :: Calcitonina
Sinais de hipocalcemia :: Chvostek, Trousseau, tetania, QT longo
Tratamento da hipocalcemia sintomática :: Gluconato de cálcio 10% IV
Hipocalemia refratária: investigar :: Hipomagnesemia
Hipofosfatemia grave: contexto clássico :: Síndrome de realimentação
Hipercalcemia no ECG :: QT curto$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Cálcio, magnésio e fósforo';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Cálcio, magnésio e fósforo', 'Ciclo Clínico › Endocrinologia e Metabologia', 'questoes', 'Questões comentadas de cálcio, magnésio e fósforo.', $rs$# Cálcio, magnésio e fósforo
1. Mulher de 58 anos assintomática com Ca 11,2 mg/dL, PTH elevado, fósforo baixo e osteoporose na densitometria. Qual é o diagnóstico e a conduta?
*a) Hiperparatireoidismo primário; paratireoidectomia
b) Hipercalcemia da malignidade; zoledronato
c) Hipercalcemia hipocalciúrica familiar; observação
d) Intoxicação por vitamina D; corticoide
e) Hiperparatireoidismo secundário; calcitriol
> Osteoporose é indicação de cirurgia no hiperparatireoidismo primário.

2. Paciente com câncer de pulmão, confuso e desidratado, com Ca 15 mg/dL e PTH suprimido. Qual é a primeira medida?
a) Furosemida em dose alta
*b) Hidratação vigorosa com soro fisiológico
c) Gluconato de cálcio
d) Paratireoidectomia
e) Restrição hídrica
> Hidratar primeiro; depois calcitonina e bisfosfonato.

3. Após tireoidectomia total, paciente tem parestesias periorais e espasmo carpal com o manguito. Qual é a conduta?
a) Observação
*b) Gluconato de cálcio IV e dosar magnésio
c) Levotiroxina em dose alta
d) Bisfosfonato
e) Furosemida
> Hipocalcemia sintomática por hipoparatireoidismo pós-operatório.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Exames de função renal, hepática e urina tipo 1';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Exames de função renal, hepática e urina tipo 1', 'Ciclo Clínico › Medicina Laboratorial', 'resumo', 'Creatinina e TFG, ureia, enzimas hepáticas (padrão hepatocelular × colestático), função de síntese, EAS e sedimento urinário.', $rs$## Função renal
- **Creatinina:** depende da massa muscular; eleva-se só após perda significativa da TFG.
- **TFG estimada:** **CKD-EPI 2021** (sem coeficiente de raça) é a recomendada; Cockcroft-Gault ainda aparece para ajuste de drogas.
- **Cistatina C:** útil em extremos de massa muscular (amputados, sarcopênicos, fisiculturistas).
- **Ureia:** sobe com desidratação, **hemorragia digestiva alta**, catabolismo e corticoide; relação ureia/creatinina alta sugere causa **pré-renal**.
- **Albuminúria (relação albumina/creatinina na urina):** A1 < 30, A2 30 a 300, A3 > 300 mg/g.
- **Fração de excreção de sódio (FENa):** < 1% pré-renal; > 2% necrose tubular aguda (não válida com diurético — usar FE de ureia < 35%).

![Leitura dos exames](img/resumos/exames-de-funcao-renal-hepatica-e-urina-tipo-1.svg)

## Fígado
- **Padrão hepatocelular:** ALT/AST muito elevadas (hepatites virais, drogas, isquemia).
  - **AST/ALT > 2:** sugere **hepatopatia alcoólica**.
  - **> 1.000 UI/L:** hepatite viral aguda, **isquêmica** ("fígado de choque"), **drogas (paracetamol)**, autoimune.
- **Padrão colestático:** **fosfatase alcalina e GGT** elevadas (obstrução biliar, colangite biliar primária, colangite esclerosante, infiltração).
  - FA alta com **GGT normal** sugere origem **óssea**.
- **Fator R** = (ALT/LSN) ÷ (FA/LSN): > 5 hepatocelular; < 2 colestático; 2 a 5 misto.
- **Função de síntese:** **albumina** (meia-vida longa) e **TAP/INR** (marcador precoce, fatores de coagulação).
- **Bilirrubina indireta alta:** hemólise, Gilbert; **direta alta:** doença hepatocelular ou colestase (ver resumo de icterícia).

## Urina tipo 1 (EAS)
- **Densidade:** concentração urinária.
- **Nitrito positivo:** bactérias gram-negativas que reduzem nitrato (E. coli); **leucocitúria** e esterase leucocitária sugerem ITU.
- **Leucocitúria estéril:** tuberculose renal, nefrite intersticial, ITU tratada, clamídia.
- **Hematúria:**
  - **dismórfica e cilindros hemáticos:** **glomerular** (nefrítica);
  - **isomórfica:** urológica (litíase, tumor — investigar em > 35 a 40 anos e tabagistas).
- **Cilindros:**
  - hialinos: normais/desidratação;
  - **hemáticos:** glomerulonefrite;
  - **leucocitários:** pielonefrite, nefrite intersticial;
  - **granulosos ("barro marrom")** e de células epiteliais: **necrose tubular aguda**;
  - **graxos:** síndrome nefrótica.
- **Fita de proteína:** detecta sobretudo **albumina**; cadeias leves (mieloma) podem não ser detectadas.

## ⚠️ Pegadinhas
- **Creatinina normal não garante TFG normal** (idoso, mulher magra).
- **INR alargado** pode ser deficiência de vitamina K (colestase): testar resposta à vitamina K parenteral.
- **Urina vermelha sem hemácias:** mioglobinúria ou hemoglobinúria (fita positiva para sangue sem hemácias no sedimento).

## 🎯 Como cai na prova
AST 280, ALT 120, GGT 600 em homem com consumo diário de álcool. Padrão: **hepatopatia alcoólica** (AST/ALT > 2, GGT alta).

## 📚 Referências
- KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int, 2024.
- Kwo PY, Cohen SM, Lim JK. ACG Clinical Guideline: Evaluation of Abnormal Liver Chemistries. Am J Gastroenterol, 2017.
- Inker LA et al. New Creatinine- and Cystatin C–Based Equations to Estimate GFR without Race. N Engl J Med, 2021.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Exames de função renal, hepática e urina tipo 1';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Exames de função renal, hepática e urina tipo 1', 'Ciclo Clínico › Medicina Laboratorial', 'flashcards', 'Revisão rápida de exames de função renal, hepática e urina tipo 1.', $rs$# Exames de função renal, hepática e urina tipo 1
Equação de TFG recomendada :: CKD-EPI 2021
Quando usar cistatina C :: Extremos de massa muscular
FENa < 1% :: Pré-renal
FE de ureia com uso de diurético :: < 35% sugere pré-renal
AST/ALT > 2 :: Hepatopatia alcoólica
Transaminases > 1.000 :: Hepatite viral aguda, isquêmica, drogas, autoimune
FA alta com GGT normal :: Origem óssea
Marcador precoce de função de síntese hepática :: TAP/INR
Cilindros hemáticos :: Glomerulonefrite
Cilindros granulosos marrons :: Necrose tubular aguda
Fita positiva para sangue sem hemácias :: Mioglobinúria ou hemoglobinúria
Leucocitúria estéril :: Tuberculose renal, nefrite intersticial, clamídia$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Exames de função renal, hepática e urina tipo 1';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Exames de função renal, hepática e urina tipo 1', 'Ciclo Clínico › Medicina Laboratorial', 'questoes', 'Questões comentadas de exames de função renal, hepática e urina tipo 1.', $rs$# Exames de função renal, hepática e urina tipo 1
1. Paciente com ALT 2.800 UI/L e AST 3.200 UI/L após episódio de choque hipovolêmico grave. Qual é a causa mais provável?
a) Hepatite alcoólica
*b) Hepatite isquêmica (fígado de choque)
c) Colangite biliar primária
d) Esteatose hepática
e) Síndrome de Gilbert
> Elevação maciça e rápida após hipoperfusão sugere hepatite isquêmica.

2. Urina tipo 1 com hematúria dismórfica e cilindros hemáticos indica:
a) Litíase renal
b) Câncer de bexiga
*c) Doença glomerular
d) Infecção urinária baixa
e) Necrose tubular aguda
> Dismorfismo e cilindros hemáticos apontam origem glomerular.

3. Paciente em uso de furosemida com LRA. Qual índice ajuda melhor a diferenciar pré-renal de NTA?
a) FENa
*b) Fração de excreção de ureia
c) Densidade urinária
d) Ureia sérica isolada
e) Potássio urinário
> O diurético aumenta a FENa; a FE de ureia < 35% sugere pré-renal.$rs$, true, true);
delete from public.materials where kind = 'resumo' and title = 'Líquor e marcadores de necrose miocárdica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Líquor e marcadores de necrose miocárdica', 'Ciclo Clínico › Medicina Laboratorial', 'resumo', 'Interpretação do líquor (bacteriana, viral, tuberculosa, fúngica, HSA) e uso da troponina de alta sensibilidade.', $rs$## Líquor — como interpretar
- **Pressão de abertura:** normal até ~20 cmH₂O (decúbito lateral); alta na meningite bacteriana e **criptocócica**.
- **Celularidade:** normal ≤ 5 células/mm³ (adulto), predominância linfomononuclear.
- **Glicose:** normal ≈ 2/3 da glicemia; **baixa** (< 40% da sérica) em bacteriana, tuberculosa, fúngica e carcinomatosa.
- **Proteína:** normal 15 a 45 mg/dL; muito alta em bacteriana, tuberculosa e no bloqueio.
- **Exames específicos:** Gram e cultura, **látex/antígenos**, **PCR** (herpes, enterovírus, meningococo, pneumococo), **ADA** (tuberculose), tinta da China e antígeno criptocócico, VDRL no líquor (neurossífilis), citologia oncótica.

![Padrões do líquor](img/resumos/liquor-e-marcadores-de-necrose-miocardica.svg)

## Antes da punção
- **TC de crânio antes da punção** se: imunossupressão, história de lesão do SNC, **convulsão recente**, papiledema, rebaixamento, **déficit focal**.
- **Não atrase o antibiótico** na suspeita de meningite bacteriana: colha hemoculturas e inicie (com dexametasona, se indicada) antes da TC.
- **Contraindicações:** hipertensão intracraniana com efeito de massa, infecção no local, coagulopatia importante/plaquetas muito baixas.

## Troponina
- **Troponina de alta sensibilidade (hs-cTn):** marcador de escolha de **lesão miocárdica**; CK-MB praticamente abandonada no diagnóstico de IAM.
- **Infarto:** elevação e/ou queda da troponina com pelo menos 1 valor acima do **percentil 99** + evidência de isquemia (sintomas, ECG, imagem) — **4ª Definição Universal de IAM**.
- **Protocolos rápidos (ESC):** 0/1 h ou 0/2 h — valores muito baixos e delta pequeno permitem "descartar"; valores altos ou delta grande "confirmam".
- **Elevação sem IAM tipo 1 (lesão miocárdica):** miocardite, IC, TEP, sepse, DRC, taquiarritmias, contusão, AVC, exercício extremo.
- **IAM tipo 2:** desequilíbrio oferta/demanda (anemia, hipotensão, taquiarritmia) sem rotura de placa.

## ⚠️ Pegadinhas
- **Líquor com linfócitos e glicose baixa:** pense em **tuberculose** ou **fungo** (e listeria, que pode ter padrão variado).
- **Punção traumática:** hemácias diminuem do 1º ao 3º tubo e não há xantocromia.
- **Troponina elevada na DRC** nem sempre é IAM: valorize a **curva (delta)**.

## 🎯 Como cai na prova
Líquor com 80 células (90% linfócitos), proteína 250 mg/dL, glicose 30% da sérica e ADA alta em paciente com febre há 3 semanas. Diagnóstico: **meningite tuberculosa**.

## 📚 Referências
- Tunkel AR et al. Practice Guidelines for the Management of Bacterial Meningitis (IDSA). Clin Infect Dis, 2004; van de Beek D et al. ESCMID guideline: diagnosis and treatment of acute bacterial meningitis. Clin Microbiol Infect, 2016.
- Thygesen K et al. Fourth Universal Definition of Myocardial Infarction (2018). Circulation, 2018.
- Byrne RA et al. 2023 ESC Guidelines for the management of acute coronary syndromes. Eur Heart J, 2023.$rs$, false, true);
delete from public.materials where kind = 'flashcards' and title = 'Flashcards: Líquor e marcadores de necrose miocárdica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Flashcards: Líquor e marcadores de necrose miocárdica', 'Ciclo Clínico › Medicina Laboratorial', 'flashcards', 'Revisão rápida de líquor e marcadores de necrose miocárdica.', $rs$# Líquor e marcadores de necrose miocárdica
Líquor da meningite bacteriana :: Neutrófilos, proteína alta, glicose muito baixa
Líquor da meningite viral :: Linfócitos, glicose normal, proteína normal/leve ↑
Líquor da meningite tuberculosa :: Linfócitos, proteína muito alta, glicose baixa, ADA alta
Exame para criptococo no líquor :: Tinta da China / antígeno criptocócico
Xantocromia :: Hemorragia subaracnóidea (após ~12 h)
Quando fazer TC antes da punção :: Imunossupressão, convulsão, papiledema, rebaixamento, déficit focal
Antibiótico na suspeita de meningite espera a TC? :: Não
Marcador de escolha no IAM :: Troponina de alta sensibilidade
Critério de IAM :: Troponina > percentil 99 com curva + isquemia
IAM tipo 2 :: Desequilíbrio oferta/demanda sem rotura de placa
Punção traumática :: Hemácias diminuem do 1º ao 3º tubo; sem xantocromia$rs$, true, true);
delete from public.materials where kind = 'questoes' and title = 'Questões: Líquor e marcadores de necrose miocárdica';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Questões: Líquor e marcadores de necrose miocárdica', 'Ciclo Clínico › Medicina Laboratorial', 'questoes', 'Questões comentadas de líquor e marcadores de necrose miocárdica.', $rs$# Líquor e marcadores de necrose miocárdica
1. Adulto com febre, cefaleia e rigidez de nuca há 12 horas. Líquor turvo, 2.500 células (90% neutrófilos), proteína 280 mg/dL, glicose 15 mg/dL (glicemia 110). Qual é o diagnóstico?
*a) Meningite bacteriana
b) Meningite viral
c) Meningite tuberculosa
d) Hemorragia subaracnóidea
e) Neurocriptococose
> Neutrofilia, proteína alta e glicose muito baixa são típicos de bacteriana.

2. Paciente com cefaleia súbita intensa há 14 horas, TC normal. O líquor mostra hemácias em número semelhante nos 3 tubos e xantocromia. Qual é o diagnóstico?
a) Punção traumática
*b) Hemorragia subaracnóidea
c) Meningite viral
d) Enxaqueca
e) Hipertensão intracraniana idiopática
> Xantocromia e hemácias que não clareiam indicam HSA.

3. Paciente com choque séptico e troponina de alta sensibilidade elevada, sem dor torácica e com ECG sem isquemia. Como classificar?
a) IAM tipo 1
*b) Lesão miocárdica (ou IAM tipo 2 se houver evidência de isquemia por desequilíbrio)
c) Falso-positivo laboratorial sempre
d) Indicação de cateterismo imediato
e) Angina instável
> Troponina alta sem evidência de aterotrombose caracteriza lesão miocárdica; tipo 2 se houver isquemia por desequilíbrio.$rs$, true, true);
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
- 🟡 Glomerulopatias (histologia) ✅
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
- 🔴 Hemograma ✅
- 🔴 Gasometria arterial ✅
- 🔴 Eletrólitos ✅
- 🔴 Função renal e hepática ✅
- 🔴 Sensibilidade, especificidade e valores preditivos ✅
- 🟡 Marcadores de necrose miocárdica ✅
- 🟡 Líquor ✅
- 🟡 Urina tipo 1 ✅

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
- 🔴 ECG básico ✅
- 🔴 Dislipidemia e risco cardiovascular ✅
- 🟡 Valvopatias ✅
- 🟡 Endocardite infecciosa ✅
- 🟡 Pericardite e tamponamento ✅
- 🟡 Bradi e taquiarritmias ✅
- ⚪ Síncope ✅
- ⚪ Miocardiopatias ✅

### Pneumologia
- 🔴 Asma ✅
- 🔴 DPOC ✅
- 🔴 Pneumonia adquirida na comunidade ✅
- 🔴 Tromboembolismo pulmonar ✅
- 🔴 Tuberculose ✅
- 🟡 Derrame pleural ✅
- 🟡 Nódulo pulmonar e câncer de pulmão ✅
- 🟡 Espirometria ✅
- ⚪ Doenças intersticiais ✅
- ⚪ Apneia do sono ✅

### Gastroenterologia
- 🔴 Doença do refluxo gastroesofágico ✅
- 🔴 Doença ulcerosa péptica e H. pylori ✅
- 🔴 Hemorragia digestiva alta e baixa ✅
- 🔴 Pancreatite aguda ✅
- 🔴 Câncer colorretal e rastreio ✅
- 🟡 Doenças inflamatórias intestinais ✅
- 🟡 Diarreia aguda e crônica ✅
- 🟡 Síndrome do intestino irritável ✅
- 🟡 Doença celíaca ✅

### Hepatologia
- 🔴 Cirrose e suas complicações ✅
- 🔴 Hepatites virais ✅
- 🔴 Icterícia: abordagem ✅
- 🟡 Doença hepática gordurosa (MASLD) ✅
- 🟡 Hepatite alcoólica ✅
- 🟡 Carcinoma hepatocelular ✅
- ⚪ Insuficiência hepática aguda ✅

### Nefrologia
- 🔴 Lesão renal aguda ✅
- 🔴 Doença renal crônica ✅
- 🔴 Distúrbios do sódio ✅
- 🔴 Distúrbios do potássio ✅
- 🔴 Distúrbios ácido-base ✅
- 🔴 Síndrome nefrótica e nefrítica ✅
- 🔴 Infecção urinária ✅
- 🟡 Litíase renal ✅
- 🟡 Doença renal do diabetes ✅

### Endocrinologia e Metabologia
- 🔴 Diabetes mellitus tipo 2: diagnóstico e tratamento ✅
- 🔴 Diabetes tipo 1 e insulinoterapia ✅
- 🔴 Cetoacidose e estado hiperosmolar ✅
- 🔴 Hipotireoidismo ✅
- 🔴 Hipertireoidismo ✅
- 🔴 Obesidade ✅
- 🟡 Nódulo de tireoide ✅
- 🟡 Insuficiência adrenal ✅
- 🟡 Síndrome de Cushing ✅
- 🟡 Hiperparatireoidismo e cálcio ✅
- 🟡 Osteoporose ✅
- ⚪ Hiperprolactinemia ✅

### Hematologia
- 🔴 Anemias: abordagem ✅
- 🔴 Anemia ferropriva ✅
- 🔴 Anemias hemolíticas e falciforme ✅
- 🔴 Trombofilias e TVP ✅
- 🟡 Anemias megaloblásticas ✅
- 🟡 Leucemias agudas ✅
- 🟡 Linfomas ✅
- 🟡 Mieloma múltiplo ✅
- 🟡 Trombocitopenias (PTI, PTT) ✅
- 🟡 Transfusão ✅

### Oncologia
- 🔴 Rastreamento de câncer ✅
- 🔴 Emergências oncológicas ✅
- 🔴 Neutropenia febril ✅
- 🟡 Síndromes paraneoplásicas ✅
- ⚪ Princípios de quimioterapia ✅

### Reumatologia
- 🔴 Artrite reumatoide ✅
- 🔴 Lúpus eritematoso sistêmico ✅
- 🔴 Gota ✅
- 🔴 Febre reumática ✅
- 🟡 Espondiloartrites ✅
- 🟡 Vasculites ✅
- 🟡 Osteoartrite ✅
- 🟡 Fibromialgia ✅
- 🟡 Artrite séptica ✅

### Infectologia
- 🔴 Sepse e choque séptico ✅
- 🔴 HIV/aids ✅
- 🔴 Dengue, chikungunya e zika ✅
- 🔴 Meningites ✅
- 🔴 Sífilis ✅
- 🔴 Tuberculose (tratamento) ✅
- 🔴 Hanseníase ✅
- 🔴 Profilaxia pós-exposição ✅
- 🟡 Infecções relacionadas à assistência ✅
- 🟡 Leishmanioses ✅
- 🟡 Malária ✅
- 🟡 Leptospirose ✅
- 🟡 Vacinação do adulto ✅

### Dermatologia
- 🔴 Lesões elementares ✅
- 🔴 Câncer de pele ✅
- 🔴 Hanseníase (pele) ✅
- 🟡 Dermatites ✅
- 🟡 Infecções de pele (piodermites, micoses) ✅
- 🟡 Psoríase ✅
- 🟡 Farmacodermias graves (SSJ/NET) ✅

### Neurologia
- 🔴 AVC isquêmico e hemorrágico ✅
- 🔴 Cefaleias ✅
- 🔴 Epilepsia e estado de mal ✅
- 🔴 Coma e rebaixamento de consciência ✅
- 🟡 Demências ✅
- 🟡 Doença de Parkinson ✅
- 🟡 Síndrome de Guillain-Barré ✅
- 🟡 Miastenia gravis ✅
- ⚪ Esclerose múltipla ✅

### Psiquiatria
- 🔴 Depressão ✅
- 🔴 Transtornos de ansiedade ✅
- 🔴 Risco de suicídio ✅
- 🔴 Dependência química e abstinência alcoólica ✅
- 🔴 Delirium ✅
- 🟡 Transtorno bipolar ✅
- 🟡 Esquizofrenia e psicoses ✅
- 🟡 Psicofármacos ✅
- ⚪ Transtornos alimentares ✅

### Geriatria
- 🔴 Delirium no idoso ✅
- 🟡 Avaliação geriátrica ampla ✅
- 🟡 Quedas ✅
- 🟡 Polifarmácia e critérios de Beers ✅
- ⚪ Síndrome de fragilidade ✅

### Alergia e Imunologia Clínica
- 🔴 Anafilaxia ✅
- 🟡 Urticária e angioedema ✅
- 🟡 Rinite alérgica ✅
- ⚪ Alergia alimentar ✅
- ⚪ Imunodeficiências primárias ✅

### Nutrologia
- 🟡 Avaliação nutricional ✅
- 🟡 Terapia nutricional enteral e parenteral ✅
- 🟡 Síndrome de realimentação ✅
- ⚪ Deficiências de vitaminas ✅

### Cuidados Paliativos
- 🔴 Princípios e comunicação de más notícias (SPIKES) ✅
- 🔴 Controle da dor (escada analgésica) ✅
- 🟡 Controle de sintomas ✅
- 🟡 Últimos dias de vida ✅

### Genética Médica
- 🟡 Padrões de herança ✅
- 🟡 Síndrome de Down ✅
- 🟡 Triagem neonatal ✅
- ⚪ Aconselhamento genético ✅

## Saúde da Criança e da Mulher
### Pediatria
- 🔴 Crescimento e desenvolvimento
- 🔴 Aleitamento materno
- 🔴 Calendário vacinal
- 🔴 Infecções respiratórias (bronquiolite, pneumonia) ✅
- 🔴 Diarreia e desidratação ✅
- 🔴 Doenças exantemáticas
- 🔴 Emergências pediátricas (PALS)
- 🟡 Febre sem sinais localizatórios
- 🟡 Asma na criança
- 🟡 Infecção urinária na criança
- 🟡 Maus-tratos
- 🟡 Anemia ferropriva na infância

### Neonatologia
- 🔴 Reanimação neonatal ✅
- 🔴 Icterícia neonatal
- 🔴 Desconforto respiratório do RN
- 🔴 Infecções congênitas (TORCHS)
- 🟡 Sepse neonatal
- 🟡 Triagem neonatal ✅
- 🟡 RN de mãe diabética

### Ginecologia
- 🔴 Sangramento uterino anormal
- 🔴 Anticoncepção
- 🔴 Rastreio do câncer do colo do útero ✅
- 🔴 Infecções sexualmente transmissíveis e corrimentos
- 🔴 Síndrome dos ovários policísticos
- 🟡 Endometriose
- 🟡 Climatério e terapia hormonal
- 🟡 Amenorreias
- 🟡 Doença inflamatória pélvica
- ⚪ Infertilidade

### Obstetrícia
- 🔴 Pré-natal
- 🔴 Síndromes hipertensivas da gestação ✅
- 🔴 Diabetes gestacional
- 🔴 Hemorragias da primeira metade
- 🔴 Hemorragias da segunda metade
- 🔴 Hemorragia pós-parto ✅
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
- 🟡 Via aérea difícil ✅
- 🟡 Hipertermia maligna

### Cirurgia Geral
- 🔴 Abdome agudo inflamatório (apendicite, colecistite) ✅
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
- 🟡 Cirurgia bariátrica ✅
- 🟡 Câncer de pâncreas

### Coloproctologia
- 🔴 Diverticulite
- 🟡 Doença hemorroidária
- 🟡 Fissura e fístula anal
- 🟡 Câncer colorretal (cirurgia) ✅

### Cirurgia Vascular
- 🔴 Oclusão arterial aguda
- 🔴 Trombose venosa profunda ✅
- 🟡 Doença arterial obstrutiva periférica
- 🟡 Aneurisma de aorta abdominal
- 🟡 Insuficiência venosa crônica

### Cirurgia Torácica
- 🔴 Pneumotórax ✅
- 🔴 Trauma torácico ✅
- 🟡 Drenagem torácica ✅
- 🟡 Empiema ✅

### Cirurgia Cardiovascular
- 🟡 Dissecção de aorta ✅
- ⚪ Indicações de revascularização ✅

### Cirurgia de Cabeça e Pescoço
- 🟡 Nódulo de tireoide (cirurgia) ✅
- 🟡 Massas cervicais
- ⚪ Câncer de boca e laringe

### Cirurgia Plástica e Queimados
- 🔴 Queimaduras: cálculo e reposição ✅
- 🟡 Úlceras por pressão
- ⚪ Enxertos e retalhos

### Cirurgia Pediátrica
- 🔴 Estenose hipertrófica de piloro
- 🔴 Invaginação intestinal
- 🟡 Hérnias e criptorquidia
- 🟡 Atresias e malformações

### Neurocirurgia
- 🔴 Trauma cranioencefálico ✅
- 🔴 Hematomas extra e subdural ✅
- 🟡 Hipertensão intracraniana
- 🟡 Trauma raquimedular

### Urologia
- 🔴 Hiperplasia prostática benigna
- 🔴 Câncer de próstata
- 🔴 Escroto agudo
- 🔴 Litíase urinária ✅
- 🟡 Trauma urológico

### Ortopedia e Traumatologia
- 🔴 Fraturas: princípios
- 🔴 Fraturas expostas
- 🔴 Síndrome compartimental
- 🔴 Lombalgia
- 🟡 Ortopedia pediátrica (displasia do quadril)
- 🟡 Lesões ligamentares do joelho
- 🟡 Osteomielite ✅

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
- 🔴 Parada cardiorrespiratória (SBV e SAV) ✅
- 🔴 Atendimento inicial ao politraumatizado (ABCDE) ✅
- 🔴 Choque ✅
- 🔴 Anafilaxia ✅
- 🔴 Intoxicações exógenas ✅
- 🔴 Emergências hipertensivas ✅
- 🔴 Crise convulsiva ✅
- 🔴 Dor torácica na emergência ✅
- 🔴 Via aérea e intubação ✅
- 🔴 Acidentes por animais peçonhentos ✅
- 🟡 Afogamento ✅

### Medicina Intensiva
- 🔴 Sepse na UTI ✅
- 🔴 Ventilação mecânica básica ✅
- 🔴 SDRA ✅
- 🔴 Drogas vasoativas ✅
- 🔴 Morte encefálica ✅
- 🟡 Sedação e analgesia ✅
- 🟡 Distúrbios eletrolíticos graves ✅

### Medicina de Família e Comunidade
- 🔴 Princípios do SUS e da APS ✅
- 🔴 Abordagem familiar (genograma, ecomapa) ✅
- 🔴 Método clínico centrado na pessoa ✅
- 🔴 Prevenção quaternária ✅
- 🔴 Rastreamentos ✅
- 🔴 Hipertensão e diabetes na APS ✅
- 🟡 Saúde mental na APS ✅
- 🟡 Visita domiciliar ✅

### Medicina do Trabalho
- 🔴 Acidente de trabalho e CAT ✅
- 🔴 Exposição a material biológico ✅
- 🟡 Doenças ocupacionais (LER/DORT, pneumoconioses) ✅
- 🟡 Saúde do trabalhador no SUS ✅

### Medicina Legal e Deontologia
- 🔴 Código de Ética Médica ✅
- 🔴 Atestado e declaração de óbito ✅
- 🔴 Sigilo médico ✅
- 🔴 Notificação compulsória ✅
- 🔴 Violência sexual: atendimento ✅
- 🟡 Traumatologia forense ✅

### Medicina Baseada em Evidências
- 🔴 Tipos de estudo ✅
- 🔴 Medidas de associação (RR, OR, NNT) ✅
- 🔴 Testes diagnósticos ✅
- 🟡 Vieses ✅
- 🟡 Níveis de evidência ✅
- 🟡 Leitura crítica de artigos ✅
$rs$, true, true);
commit;
