-- Glossário médico completo do Med por Gen Z
-- Cole no Supabase → SQL Editor → Run. Cria um material "glossario" por disciplina (grátis e publicado).
-- Se rodar de novo, apaga antes os glossários com os mesmos títulos (não mexe em outros materiais).
begin;
delete from public.materials where kind = 'glossario' and title = 'Glossário de semiologia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de semiologia', 'Ciclo Clínico › Semiologia e Propedêutica', 'glossario', 'Sinais e sintomas do exame clínico explicados em uma linha.', $gl$# A
Anamnese :: Entrevista clínica estruturada com o paciente para reconstruir a história da doença.
Anasarca :: Edema generalizado, que acomete o corpo todo.
Anorexia :: Perda ou diminuição do apetite (diferente do transtorno alimentar anorexia nervosa).
Anúria :: Ausência ou quase ausência de diurese; no adulto, geralmente abaixo de 100 mL em 24 horas.
Apneia :: Parada da respiração.
Ascite :: Acúmulo de líquido livre na cavidade peritoneal.
Astenia :: Sensação de fraqueza ou falta de energia generalizada.
# B
Baqueteamento digital :: Aumento das extremidades dos dedos com unhas em vidro de relógio; associado a doenças pulmonares e cardíacas crônicas.
Bradicardia :: Frequência cardíaca abaixo de 60 batimentos por minuto no adulto.
Bradipneia :: Frequência respiratória abaixo do normal para a idade.
# C
Caquexia :: Perda acentuada de peso e de massa muscular, comum em doenças crônicas graves e câncer.
Cefaleia :: Dor de cabeça.
Cianose :: Coloração azulada da pele e mucosas por aumento da hemoglobina não oxigenada.
# D
Disfagia :: Dificuldade para engolir.
Dispneia :: Sensação subjetiva de falta de ar ou desconforto para respirar.
Dispneia paroxística noturna :: Crise de falta de ar que acorda o paciente horas após deitar; sugere insuficiência cardíaca.
Disúria :: Dor ou ardência ao urinar.
# E
Edema :: Acúmulo de líquido no espaço intersticial.
Esplenomegalia :: Aumento do tamanho do baço.
Estertores :: Ruídos adventícios descontínuos à ausculta pulmonar (crepitações), como em congestão ou pneumonia.
Estridor :: Som agudo inspiratório por obstrução de via aérea alta (laringe ou traqueia).
# F
Febre :: Elevação da temperatura corporal por reajuste do centro termorregulador hipotalâmico.
# H
Hematêmese :: Vômito com sangue, geralmente de origem digestiva alta.
Hematoquezia :: Eliminação de sangue vivo pelo ânus, geralmente de origem digestiva baixa.
Hematúria :: Presença de sangue na urina.
Hemoptise :: Eliminação de sangue pela tosse, originado das vias aéreas inferiores.
Hepatomegalia :: Aumento do tamanho do fígado.
Hipotermia :: Temperatura corporal central abaixo de 35 °C.
# I
Icterícia :: Coloração amarelada da pele, mucosas e escleras por aumento da bilirrubina.
# L
Linfonodomegalia :: Aumento do tamanho de linfonodos.
Lipotimia :: Sensação de desmaio iminente, sem perda completa da consciência.
# M
Melena :: Fezes pretas, pastosas e fétidas por sangue digerido, típicas de sangramento digestivo alto.
# N
Noctúria :: Necessidade de acordar à noite para urinar.
# O
Odinofagia :: Dor ao engolir.
Oligúria :: Diurese reduzida; no adulto, geralmente abaixo de 400 mL em 24 horas.
Ortopneia :: Falta de ar que piora ao deitar e melhora ao sentar ou elevar a cabeceira.
# P
Palidez :: Perda da coloração rósea da pele e mucosas, sugestiva de anemia ou vasoconstrição.
Parestesia :: Sensação anormal espontânea, como formigamento ou dormência.
Pirose :: Sensação de queimação retroesternal, típica do refluxo gastroesofágico.
Polaciúria :: Aumento da frequência de micções, com pequenos volumes.
Polidipsia :: Sede excessiva, com aumento da ingestão de líquidos.
Poliúria :: Volume urinário aumentado; no adulto, geralmente acima de 3 litros em 24 horas.
Prurido :: Coceira.
# R
Rigidez de nuca :: Resistência à flexão passiva do pescoço; sinal de irritação meníngea.
Roncos :: Ruídos adventícios contínuos e graves, por secreção ou estreitamento de vias aéreas maiores.
# S
Sibilos :: Ruídos adventícios contínuos e agudos, por estreitamento das vias aéreas, como na asma.
Sinal de Babinski :: Extensão do hálux ao estímulo da planta do pé; indica lesão do neurônio motor superior (normal em lactentes).
Sinal de Blumberg :: Dor à descompressão brusca do abdome, indicando irritação peritoneal.
Sinal de Cacifo :: Depressão que persiste após comprimir a pele edemaciada com o dedo (edema depressível).
Sinal de Giordano :: Dor à percussão da região lombar com a borda da mão; sugere pielonefrite ou cálculo renal.
Sinal de Murphy :: Interrupção da inspiração à palpação profunda do ponto cístico; sugere colecistite aguda.
Síncope :: Perda transitória da consciência e do tônus postural, com recuperação espontânea, por hipofluxo cerebral.
Sopro cardíaco :: Som produzido pelo fluxo turbulento de sangue no coração ou grandes vasos.
# T
Taquicardia :: Frequência cardíaca acima de 100 batimentos por minuto no adulto.
Taquipneia :: Frequência respiratória acima do normal para a idade.
Tosse produtiva :: Tosse acompanhada de expectoração.
Turgência jugular :: Distensão visível das veias jugulares, sinal de pressão venosa central elevada.
# V
Vertigem :: Ilusão de movimento rotatório do ambiente ou do próprio corpo.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de anatomia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de anatomia', 'Ciclo Básico › Anatomia Humana', 'glossario', 'Termos de posição, planos e estruturas anatômicas.', $gl$# A
Abdução :: Movimento que afasta o segmento do plano mediano.
Adução :: Movimento que aproxima o segmento do plano mediano.
Anastomose :: Comunicação entre dois vasos ou estruturas tubulares.
Anterior :: Mais próximo da frente do corpo; sinônimo de ventral.
Aponeurose :: Tendão achatado e largo que liga um músculo a outra estrutura.
# C
Caudal :: Em direção aos pés ou à cauda; sinônimo de inferior.
Contralateral :: Do lado oposto do corpo.
Cranial :: Em direção à cabeça; sinônimo de superior.
# D
Diáfise :: Corpo (parte central) de um osso longo.
Distal :: Mais afastado da raiz do membro ou do ponto de origem.
# E
Epífise :: Extremidade de um osso longo.
Extensão :: Movimento que aumenta o ângulo entre dois segmentos articulados.
# F
Fáscia :: Lâmina de tecido conjuntivo que envolve músculos, vasos e órgãos.
Flexão :: Movimento que diminui o ângulo entre dois segmentos articulados.
Forame :: Abertura ou orifício em um osso, por onde passam vasos e nervos.
Fossa :: Depressão rasa na superfície de um osso ou órgão.
# H
Hilo :: Região de um órgão por onde entram e saem vasos, nervos e ductos.
# I
Inserção muscular :: Inserção mais móvel do músculo, geralmente distal.
Ipsilateral :: Do mesmo lado do corpo.
# L
Lateral :: Mais afastado do plano mediano.
# M
Medial :: Mais próximo do plano mediano.
Mediastino :: Região central do tórax entre os pulmões, que contém coração, grandes vasos, traqueia e esôfago.
# O
Origem muscular :: Inserção mais fixa do músculo, geralmente proximal.
# P
Peritônio :: Membrana serosa que reveste a cavidade abdominal e boa parte de suas vísceras.
Plano coronal :: Plano vertical que divide o corpo em partes anterior e posterior; também chamado frontal.
Plano mediano :: Plano sagital que passa pelo meio do corpo, dividindo-o em metades iguais.
Plano sagital :: Plano vertical que divide o corpo em partes direita e esquerda.
Plano transversal :: Plano horizontal que divide o corpo em partes superior e inferior; também chamado axial.
Posição anatômica :: Corpo em pé, olhando para frente, braços ao longo do corpo com palmas para frente e pés juntos.
Posterior :: Mais próximo das costas; sinônimo de dorsal.
Profundo :: Mais afastado da superfície do corpo.
Pronação :: Rotação do antebraço que volta a palma da mão para trás ou para baixo.
Proximal :: Mais próximo da raiz do membro ou do ponto de origem.
# R
Retroperitônio :: Espaço atrás do peritônio parietal posterior, onde ficam rins, ureteres, aorta e pâncreas (maior parte).
# S
Superficial :: Mais próximo da superfície do corpo.
Supinação :: Rotação do antebraço que volta a palma da mão para frente ou para cima.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de fisiologia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de fisiologia', 'Ciclo Básico › Fisiologia', 'glossario', 'Conceitos fisiológicos essenciais em uma linha.', $gl$# B
Barorreflexo :: Reflexo que ajusta frequência cardíaca e tônus vascular a partir da pressão detectada em barorreceptores.
# C
Clearance :: Volume de plasma totalmente depurado de uma substância por unidade de tempo.
Complacência pulmonar :: Facilidade com que o pulmão se distende a cada variação de pressão.
Curva de dissociação da hemoglobina :: Relação entre a pressão de oxigênio e a saturação da hemoglobina, de formato sigmoide.
# D
Débito cardíaco :: Volume de sangue bombeado pelo coração por minuto: frequência cardíaca × volume sistólico.
Despolarização :: Redução da negatividade interna da membrana celular.
# E
Eixo hipotálamo-hipófise :: Sistema que integra sistema nervoso e endócrino, controlando várias glândulas periféricas.
Espaço morto :: Volume de ar ventilado que não participa das trocas gasosas.
# H
Homeostase :: Manutenção do meio interno relativamente constante apesar das variações externas.
Hormônio antidiurético :: Hormônio (vasopressina) que aumenta a reabsorção de água nos ductos coletores renais.
# L
Lei de Frank-Starling :: Quanto maior o enchimento ventricular, maior a força de contração, dentro de limites fisiológicos.
# M
Metabolismo basal :: Gasto energético mínimo para manter as funções vitais em repouso.
# O
Osmolaridade :: Concentração de partículas osmoticamente ativas por litro de solução.
# P
Período refratário :: Intervalo após um potencial de ação em que a célula não responde, ou responde menos, a novos estímulos.
Peristaltismo :: Contrações musculares em onda que impulsionam o conteúdo ao longo do tubo digestivo.
Pós-carga :: Resistência que o ventrículo precisa vencer para ejetar o sangue.
Potencial de ação :: Inversão rápida e transitória do potencial de membrana que se propaga em células excitáveis.
Potencial de repouso :: Diferença de voltagem através da membrana de uma célula excitável em repouso, negativa no interior.
Pré-carga :: Grau de estiramento das fibras ventriculares ao fim da diástole, relacionado ao volume de enchimento.
Pressão arterial média :: Pressão média nas artérias ao longo do ciclo cardíaco, determinante da perfusão dos órgãos.
Pressão oncótica :: Pressão osmótica exercida pelas proteínas plasmáticas, principalmente a albumina, que retém água nos vasos.
# R
Reabsorção tubular :: Retorno de substâncias filtradas do túbulo renal para o sangue.
Relação ventilação/perfusão :: Proporção entre o ar que chega aos alvéolos e o sangue que os perfunde; seu desequilíbrio causa hipoxemia.
Repolarização :: Retorno do potencial de membrana ao valor de repouso após a despolarização.
Retroalimentação negativa :: Mecanismo em que a resposta reduz o estímulo que a gerou, estabilizando o sistema.
Retroalimentação positiva :: Mecanismo em que a resposta amplifica o estímulo, como nas contrações do parto.
# S
Sinapse :: Junção funcional por onde um neurônio transmite sinal a outra célula.
Sistema renina-angiotensina-aldosterona :: Cascata hormonal que eleva a pressão arterial e retém sódio e água.
Surfactante :: Mistura de lipídios e proteínas que reduz a tensão superficial alveolar e evita o colapso dos alvéolos.
# T
Tampão :: Sistema químico que minimiza variações de pH, como o par bicarbonato/ácido carbônico.
Taxa de filtração glomerular :: Volume de plasma filtrado pelos glomérulos por unidade de tempo; principal medida da função renal.
Termorregulação :: Conjunto de mecanismos que mantêm a temperatura corporal estável.
# V
Ventilação alveolar :: Volume de ar novo que chega aos alvéolos por minuto e participa das trocas gasosas.
Volume sistólico :: Volume de sangue ejetado por cada ventrículo a cada batimento.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de patologia geral';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de patologia geral', 'Ciclo Básico › Patologia Geral', 'glossario', 'Processos patológicos gerais explicados de forma direta.', $gl$# A
Amiloidose :: Depósito extracelular de proteínas anormais dobradas (amiloide) em tecidos.
Anaplasia :: Perda da diferenciação celular, típica de neoplasias malignas.
Apoptose :: Morte celular programada, regulada e sem inflamação significativa.
Atrofia :: Redução do tamanho de células ou órgãos.
# C
Calcificação distrófica :: Depósito de cálcio em tecidos lesados, com cálcio sérico normal.
Carcinoma :: Neoplasia maligna de origem epitelial.
Carcinoma in situ :: Neoplasia maligna epitelial que ainda não ultrapassou a membrana basal.
Cicatrização :: Reparo de um tecido lesado por deposição de tecido conjuntivo.
# D
Displasia :: Crescimento celular desordenado com atipias; pode ser lesão precursora de câncer.
# E
Embolia :: Obstrução de um vaso por material transportado pelo sangue (trombo, gordura, ar).
Etiologia :: Causa de uma doença.
Exsudato :: Líquido extravascular rico em proteínas e células, típico de inflamação.
# F
Fibrose :: Deposição excessiva de colágeno que substitui o tecido normal.
Fisiopatologia :: Estudo das alterações funcionais produzidas pela doença.
# G
Granuloma :: Agregado organizado de macrófagos modificados, típico de certas infecções e doenças imunes.
# H
Hemorragia :: Saída de sangue do interior dos vasos.
Hiperemia :: Aumento do volume de sangue em um tecido, ativo (arterial) ou passivo (congestão venosa).
Hiperplasia :: Aumento do número de células de um tecido.
Hipertrofia :: Aumento do tamanho das células, levando ao aumento do órgão.
# I
Infarto :: Área de necrose causada por isquemia.
Inflamação aguda :: Resposta rápida a uma agressão, com vasodilatação, exsudato e predomínio de neutrófilos.
Inflamação crônica :: Inflamação prolongada com linfócitos, macrófagos, destruição tecidual e tentativa de reparo.
Isquemia :: Redução do fluxo sanguíneo para um tecido.
# M
Metaplasia :: Substituição reversível de um tipo celular diferenciado por outro, como adaptação.
Metástase :: Implante de células neoplásicas em local distante do tumor primário.
# N
Necrose :: Morte celular em tecido vivo, geralmente acompanhada de inflamação.
Necrose caseosa :: Necrose de aspecto esbranquiçado e friável, típica da tuberculose.
Necrose de coagulação :: Necrose em que a arquitetura do tecido é preservada; típica do infarto isquêmico.
Neoplasia :: Proliferação celular anormal, autônoma e descontrolada.
# P
Patogênese :: Mecanismo pelo qual a causa leva à doença.
# S
Sarcoma :: Neoplasia maligna de origem mesenquimal (tecidos conjuntivos).
# T
Transudato :: Líquido extravascular pobre em proteínas, por desequilíbrio de pressões e não por inflamação.
Tríade de Virchow :: Lesão endotelial, estase sanguínea e hipercoagulabilidade: os três fatores que favorecem a trombose.
Trombose :: Formação de coágulo dentro de um vaso, em indivíduo vivo.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de farmacologia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de farmacologia', 'Ciclo Básico › Farmacologia', 'glossario', 'Conceitos de farmacocinética e farmacodinâmica em uma linha.', $gl$# A
Afinidade :: Capacidade do fármaco de se ligar ao receptor.
Agonista :: Fármaco que se liga ao receptor e o ativa.
Agonista parcial :: Fármaco que ativa o receptor com efeito máximo menor que o do agonista pleno.
Antagonista :: Fármaco que se liga ao receptor sem ativá-lo, bloqueando a ação do agonista.
# B
Biodisponibilidade :: Fração da dose que chega inalterada à circulação sistêmica.
# C
Citocromo P450 :: Família de enzimas hepáticas responsável pelo metabolismo de muitos fármacos.
# D
Dose de ataque :: Dose inicial maior, usada para atingir rapidamente a concentração desejada.
Dose de manutenção :: Dose regular que mantém a concentração do fármaco no estado de equilíbrio.
# E
Efeito de primeira passagem :: Metabolização do fármaco no intestino e no fígado antes de chegar à circulação sistêmica.
Eficácia :: Efeito máximo que um fármaco consegue produzir.
Estado de equilíbrio :: Situação em que a quantidade administrada se iguala à eliminada; ocorre após cerca de 4 a 5 meias-vidas.
# F
Farmacocinética :: O que o organismo faz com o fármaco: absorção, distribuição, metabolismo e excreção.
Farmacodinâmica :: O que o fármaco faz no organismo: mecanismo de ação e efeitos.
# I
Idiossincrasia :: Reação incomum e imprevisível a um fármaco, geralmente de base genética.
Índice terapêutico :: Relação entre a dose tóxica e a dose eficaz; quanto menor, mais estreita a margem de segurança.
Indutor enzimático :: Substância que aumenta a atividade de enzimas metabolizadoras, reduzindo o nível de outros fármacos.
Inibidor enzimático :: Substância que reduz a atividade de enzimas metabolizadoras, elevando o nível de outros fármacos.
Interação medicamentosa :: Alteração do efeito de um fármaco causada por outro fármaco, alimento ou substância.
# J
Janela terapêutica :: Faixa de concentração entre a dose eficaz e a dose tóxica.
# M
Meia-vida :: Tempo para a concentração plasmática do fármaco cair pela metade.
# P
Posologia :: Dose, frequência, via e duração de uso de um medicamento.
Potência :: Quantidade de fármaco necessária para produzir determinado efeito.
Pró-fármaco :: Substância inativa que se torna ativa após ser metabolizada no organismo.
# R
Reação adversa :: Efeito nocivo e não intencional de um medicamento usado em dose habitual.
# T
Taquifilaxia :: Tolerância que se instala rapidamente, após poucas doses.
Tolerância :: Redução do efeito com o uso repetido, exigindo doses maiores.
# V
Via parenteral :: Administração que não usa o trato digestivo, como as vias intravenosa, intramuscular e subcutânea.
Volume de distribuição :: Volume teórico em que o fármaco precisaria se dissolver para atingir a concentração plasmática observada.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de imunologia e microbiologia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de imunologia e microbiologia', 'Ciclo Básico › Imunologia', 'glossario', 'Defesa do organismo e microrganismos explicados em uma linha.', $gl$# A
Anticorpo :: Imunoglobulina produzida por plasmócitos que se liga a um antígeno específico.
Antígeno :: Molécula reconhecida especificamente pelo sistema imune.
Autoimunidade :: Resposta imune dirigida contra antígenos do próprio organismo.
# B
Bacilo :: Bactéria em forma de bastonete.
Bactericida :: Agente que mata bactérias.
Bacteriostático :: Agente que inibe a multiplicação bacteriana sem matá-las diretamente.
# C
Citocina :: Proteína de sinalização entre células do sistema imune, como interleucinas e interferons.
Coco :: Bactéria de forma esférica.
Colonização :: Presença e multiplicação de microrganismos sem causar doença.
Complemento :: Conjunto de proteínas plasmáticas que opsoniza, recruta inflamação e lisa microrganismos.
# F
Fagocitose :: Englobamento e destruição de partículas ou microrganismos por células como neutrófilos e macrófagos.
# G
Gram-negativo :: Bactéria com parede fina e membrana externa, que se cora de vermelho no método de Gram.
Gram-positivo :: Bactéria com parede espessa de peptidoglicano, que se cora de roxo no método de Gram.
# H
Hipersensibilidade :: Resposta imune exagerada ou inadequada que causa dano ao organismo; classificada em tipos I a IV.
# I
Imunidade adaptativa :: Defesa específica e com memória, mediada por linfócitos T e B.
Imunidade inata :: Defesa imediata e inespecífica, com barreiras, fagócitos, complemento e células NK.
Imunização ativa :: Proteção obtida quando o próprio organismo produz anticorpos, por infecção ou vacina.
Imunização passiva :: Proteção temporária pela transferência de anticorpos prontos, como soro ou anticorpos maternos.
Imunoglobulina A :: Anticorpo predominante nas mucosas e secreções, como saliva e leite materno.
Imunoglobulina E :: Anticorpo ligado às reações alérgicas imediatas e à defesa contra helmintos.
Imunoglobulina G :: Anticorpo mais abundante no sangue, marcador de resposta tardia ou memória; atravessa a placenta.
Imunoglobulina M :: Primeiro anticorpo produzido na resposta primária; sugere infecção recente.
Infecção :: Invasão e multiplicação de um microrganismo nos tecidos do hospedeiro, com resposta deste.
# L
Linfócito T CD4 :: Linfócito T auxiliar, que coordena a resposta imune; principal alvo do HIV.
Linfócito T CD8 :: Linfócito T citotóxico, que destrói células infectadas ou tumorais.
# M
MHC :: Complexo principal de histocompatibilidade: moléculas que apresentam antígenos aos linfócitos T.
# O
Opsonização :: Revestimento do microrganismo por anticorpos ou complemento, facilitando a fagocitose.
# P
Patogenicidade :: Capacidade de um microrganismo de causar doença.
# R
Resistência antimicrobiana :: Capacidade de um microrganismo de sobreviver a um antimicrobiano que antes o eliminava.
# V
Virulência :: Grau de patogenicidade, ou seja, a intensidade da doença que o microrganismo causa.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de epidemiologia e evidências';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de epidemiologia e evidências', 'Ciclo Básico › Epidemiologia', 'glossario', 'Medidas, estudos e estatística para ler artigos e cair bem na prova.', $gl$# D
Duplo-cego :: Desenho em que nem participantes nem pesquisadores sabem quem recebe a intervenção.
# E
Endemia :: Ocorrência de uma doença em frequência habitual e esperada em uma região.
Ensaio clínico randomizado :: Estudo experimental em que a intervenção é distribuída por sorteio entre os grupos.
Epidemia :: Aumento de casos acima do esperado em uma região e período.
Especificidade :: Capacidade de um teste de dar negativo nos não doentes (poucos falsos positivos).
Estudo caso-controle :: Estudo que parte de doentes e não doentes e investiga exposições no passado.
Estudo de coorte :: Estudo que acompanha expostos e não expostos ao longo do tempo para ver quem desenvolve o desfecho.
Estudo transversal :: Estudo que avalia exposição e desfecho no mesmo momento, como uma fotografia.
# F
Fator de confusão :: Variável associada à exposição e ao desfecho que distorce a associação entre eles.
# I
Incidência :: Número de casos novos de uma doença em uma população, em determinado período.
Intervalo de confiança :: Faixa de valores que, com certa confiança, contém o verdadeiro valor do efeito na população.
# L
Letalidade :: Proporção de óbitos entre os doentes de uma doença.
# M
Metanálise :: Combinação estatística dos resultados de vários estudos sobre a mesma pergunta.
Mortalidade :: Número de óbitos em relação à população total em risco.
# N
Número necessário para tratar :: Quantos pacientes precisam ser tratados para evitar um desfecho; é o inverso da redução absoluta de risco.
# O
Odds ratio :: Razão de chances entre expostos e não expostos; típica dos estudos caso-controle.
# P
Pandemia :: Epidemia que se espalha por vários países e continentes.
Prevalência :: Número total de casos existentes (novos e antigos) em uma população, em determinado momento.
# R
Risco relativo :: Razão entre o risco de doença nos expostos e nos não expostos; usado em estudos de coorte.
# S
Sensibilidade :: Capacidade de um teste de dar positivo nos doentes (poucos falsos negativos).
Surto :: Epidemia localizada, restrita a um grupo ou área pequena.
# V
Valor de p :: Probabilidade de obter um resultado igual ou mais extremo se não houvesse efeito real.
Valor preditivo negativo :: Probabilidade de não ter a doença quando o teste é negativo; depende da prevalência.
Valor preditivo positivo :: Probabilidade de ter a doença quando o teste é positivo; depende da prevalência.
Viés :: Erro sistemático que desvia os resultados de um estudo da verdade.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de cardiologia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de cardiologia', 'Ciclo Clínico › Cardiologia', 'glossario', 'Termos do coração e da circulação em uma linha.', $gl$# A
Angina :: Dor ou desconforto torácico por isquemia do miocárdio.
Angina estável :: Dor torácica desencadeada por esforço e aliviada por repouso ou nitrato, com padrão previsível.
Assistolia :: Ausência de atividade elétrica cardíaca; ritmo de parada não chocável.
Aterosclerose :: Formação de placas de gordura, inflamação e fibrose na parede das artérias.
Atividade elétrica sem pulso :: Presença de atividade elétrica organizada no monitor sem pulso palpável.
# B
Bloqueio atrioventricular :: Atraso ou interrupção da condução do estímulo dos átrios para os ventrículos.
# C
Cardiomiopatia :: Doença primária do músculo cardíaco, como as formas dilatada, hipertrófica e restritiva.
Cardioversão :: Reversão de arritmia por choque elétrico sincronizado ou por medicamentos.
Crise hipertensiva :: Elevação importante da pressão arterial; é emergência quando há lesão aguda de órgão-alvo.
# D
Desfibrilação :: Choque elétrico não sincronizado usado na fibrilação ventricular e na taquicardia ventricular sem pulso.
Dislipidemia :: Alteração dos níveis de lipídios no sangue, como colesterol e triglicerídeos.
Dissecção de aorta :: Separação das camadas da parede da aorta por entrada de sangue; emergência vascular.
# E
Ecocardiograma :: Ultrassom do coração que avalia estrutura, valvas e função.
Eletrocardiograma :: Registro gráfico da atividade elétrica do coração.
Endocardite infecciosa :: Infecção do endocárdio, geralmente das valvas cardíacas.
Estenose valvar :: Estreitamento da abertura de uma valva cardíaca, que dificulta a passagem do sangue.
Extrassístole :: Batimento cardíaco precoce, fora do ritmo de base.
# F
Fibrilação atrial :: Arritmia com atividade atrial desorganizada e ritmo ventricular irregularmente irregular.
Fibrilação ventricular :: Atividade elétrica ventricular caótica, sem contração eficaz; ritmo de parada chocável.
Flutter atrial :: Arritmia por circuito de macrorreentrada atrial, com ondas em "dente de serra" no ECG.
Fração de ejeção :: Porcentagem do volume do ventrículo esquerdo ejetada a cada batimento.
# H
Hipertensão arterial :: Elevação persistente da pressão arterial acima dos valores de referência.
# I
Infarto agudo do miocárdio :: Necrose do músculo cardíaco por isquemia, com elevação de marcadores como a troponina.
Insuficiência cardíaca :: Síndrome em que o coração não consegue bombear sangue adequadamente ou só o faz com pressões de enchimento elevadas.
Insuficiência valvar :: Fechamento incompleto de uma valva, que permite refluxo de sangue.
# M
Miocardite :: Inflamação do músculo cardíaco, frequentemente de causa viral.
# P
Pericardite :: Inflamação do pericárdio, com dor torácica que costuma melhorar ao inclinar o tronco para frente.
Pulso paradoxal :: Queda da pressão sistólica maior que 10 mmHg na inspiração; sugere tamponamento ou asma grave.
# S
Síndrome coronariana aguda :: Espectro de isquemia miocárdica aguda: angina instável e infarto com ou sem supradesnível de ST.
Supradesnível de ST :: Elevação do segmento ST no ECG; em contexto de dor torácica, sugere oclusão coronariana aguda.
# T
Tamponamento cardíaco :: Compressão do coração por líquido no pericárdio, que impede o enchimento e causa choque.
Taquicardia supraventricular :: Taquicardia originada acima dos ventrículos, geralmente com QRS estreito.
Taquicardia ventricular :: Ritmo rápido originado nos ventrículos, com QRS largo; pode evoluir para parada cardíaca.
Troponina :: Proteína do músculo cardíaco cuja elevação no sangue indica lesão miocárdica.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de pneumologia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de pneumologia', 'Ciclo Clínico › Pneumologia', 'glossario', 'Termos do sistema respiratório em uma linha.', $gl$# A
Asma :: Doença inflamatória crônica das vias aéreas com obstrução reversível, sibilância e hiper-responsividade brônquica.
Atelectasia :: Colapso de parte ou de todo o pulmão, com perda de volume.
# B
Batimento de asa de nariz :: Abertura das narinas a cada inspiração, sinal de desconforto respiratório.
Bronquiectasia :: Dilatação irreversível de brônquios, com tosse crônica e infecções de repetição.
Bronquite crônica :: Tosse produtiva na maioria dos dias por pelo menos 3 meses em 2 anos consecutivos.
# C
Consolidação :: Preenchimento dos alvéolos por líquido, pus ou células, tornando o pulmão mais denso.
# D
Derrame pleural :: Acúmulo anormal de líquido no espaço pleural.
Distúrbio obstrutivo :: Redução do fluxo de ar, com relação VEF1/CVF diminuída.
Distúrbio restritivo :: Redução dos volumes pulmonares, como nas fibroses e doenças da parede torácica.
DPOC :: Doença pulmonar obstrutiva crônica: limitação persistente do fluxo aéreo, geralmente ligada ao tabagismo.
# E
Embolia pulmonar :: Obstrução de artérias pulmonares, geralmente por trombo vindo das veias profundas das pernas.
Empiema :: Presença de pus no espaço pleural.
Enfisema :: Destruição das paredes alveolares com aumento permanente dos espaços aéreos distais.
Espirometria :: Exame que mede volumes e fluxos de ar para avaliar doenças obstrutivas e restritivas.
# G
Gasometria arterial :: Exame de sangue arterial que avalia pH, oxigenação, ventilação e bicarbonato.
# H
Hemotórax :: Presença de sangue no espaço pleural.
Hipercapnia :: Aumento da pressão parcial de gás carbônico no sangue arterial.
Hipoxemia :: Redução da pressão parcial de oxigênio no sangue arterial.
Hipóxia :: Oferta de oxigênio insuficiente para os tecidos.
# I
Insuficiência respiratória :: Incapacidade do sistema respiratório de manter trocas gasosas adequadas; pode ser hipoxêmica ou hipercápnica.
Intubação orotraqueal :: Passagem de um tubo pela boca até a traqueia para garantir a via aérea e ventilar.
# O
Oximetria de pulso :: Medida não invasiva da saturação de oxigênio da hemoglobina (SpO₂).
# P
Pneumonia :: Infecção do parênquima pulmonar.
Pneumotórax :: Presença de ar no espaço pleural, com colapso parcial ou total do pulmão.
Pneumotórax hipertensivo :: Pneumotórax com ar acumulado sob pressão, que desvia o mediastino e causa choque; emergência.
# S
Síndrome do desconforto respiratório agudo :: Lesão pulmonar inflamatória aguda com edema não cardiogênico e hipoxemia grave.
# T
Tiragem :: Retração dos espaços intercostais ou da fúrcula na inspiração, sinal de esforço respiratório.
Tuberculose :: Infecção pelo Mycobacterium tuberculosis, mais comum nos pulmões.
# V
VEF1 :: Volume expiratório forçado no primeiro segundo, medido na espirometria.
Ventilação não invasiva :: Suporte ventilatório com pressão positiva por máscara, sem intubação.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de gastroenterologia e hepatologia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de gastroenterologia e hepatologia', 'Ciclo Clínico › Gastroenterologia', 'glossario', 'Termos do aparelho digestivo e do fígado em uma linha.', $gl$# A
Asterixe :: Tremor em "bater de asas" ao estender as mãos, típico da encefalopatia hepática.
# C
Cirrose :: Fibrose hepática difusa com nódulos de regeneração e perda da arquitetura normal do fígado.
Colangite :: Infecção das vias biliares, geralmente por obstrução.
Colecistite :: Inflamação da vesícula biliar, geralmente por obstrução do ducto cístico por cálculo.
Coledocolitíase :: Presença de cálculo no ducto colédoco.
Colelitíase :: Presença de cálculos na vesícula biliar.
Colonoscopia :: Exame que visualiza o cólon e o reto com câmera flexível.
Constipação :: Evacuações infrequentes, difíceis ou incompletas.
# D
Diarreia :: Aumento da frequência ou da fluidez das evacuações.
Dispepsia :: Dor ou desconforto na parte superior do abdome, como empachamento e saciedade precoce.
Doença celíaca :: Enteropatia autoimune desencadeada pelo glúten em pessoas predispostas.
Doença de Crohn :: Inflamação transmural que pode acometer qualquer parte do tubo digestivo, de forma descontínua.
Doença do refluxo gastroesofágico :: Retorno do conteúdo gástrico para o esôfago, causando sintomas ou lesões.
Doença inflamatória intestinal :: Grupo de doenças inflamatórias crônicas do intestino: doença de Crohn e retocolite ulcerativa.
# E
Encefalopatia hepática :: Disfunção cerebral causada por insuficiência hepática, de confusão leve a coma.
Endoscopia digestiva alta :: Exame que visualiza esôfago, estômago e duodeno com câmera flexível.
Esôfago de Barrett :: Metaplasia intestinal do epitélio do esôfago distal, secundária ao refluxo crônico.
Esteatose hepática :: Acúmulo de gordura nas células do fígado.
# H
Helicobacter pylori :: Bactéria que coloniza o estômago, associada a gastrite, úlcera e câncer gástrico.
Hemorragia digestiva alta :: Sangramento acima do ângulo de Treitz, manifestado por hematêmese ou melena.
Hemorragia digestiva baixa :: Sangramento abaixo do ângulo de Treitz, manifestado geralmente por hematoquezia.
Hepatite :: Inflamação do fígado, de causa viral, alcoólica, medicamentosa ou autoimune.
Hipertensão portal :: Aumento da pressão no sistema venoso portal, comum na cirrose.
# P
Pancreatite aguda :: Inflamação aguda do pâncreas, geralmente por cálculos biliares ou álcool.
Peritonite bacteriana espontânea :: Infecção do líquido ascítico sem foco intra-abdominal evidente.
# R
Retocolite ulcerativa :: Inflamação da mucosa do cólon, contínua, a partir do reto.
# S
Síndrome do intestino irritável :: Distúrbio funcional com dor abdominal e alteração do hábito intestinal, sem lesão estrutural.
# T
Tenesmo :: Sensação de evacuação incompleta, com vontade persistente de evacuar.
# U
Úlcera péptica :: Lesão da mucosa do estômago ou do duodeno, associada principalmente a H. pylori e anti-inflamatórios.
# V
Varizes esofágicas :: Veias dilatadas no esôfago por hipertensão portal, com risco de sangramento grave.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de nefrologia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de nefrologia', 'Ciclo Clínico › Nefrologia', 'glossario', 'Termos do rim, eletrólitos e equilíbrio ácido-base.', $gl$# A
Acidose metabólica :: Redução do pH por queda do bicarbonato.
Albuminúria :: Perda de albumina na urina; marcador precoce de lesão renal.
Alcalose metabólica :: Aumento do pH por elevação do bicarbonato.
Ânion gap :: Diferença calculada entre cátions e ânions medidos: Na⁺ − (Cl⁻ + HCO₃⁻); ajuda a classificar a acidose metabólica.
Azotemia :: Aumento de ureia e creatinina no sangue.
# C
Cistite :: Infecção ou inflamação da bexiga.
Cólica nefrética :: Dor lombar intensa em cólica, irradiada para a virilha, por cálculo no trato urinário.
Creatinina :: Produto do metabolismo muscular usado como marcador da função renal.
# D
Diálise :: Terapia que substitui parte da função renal removendo toxinas e líquido do sangue.
Diálise peritoneal :: Diálise que usa o peritônio como membrana filtrante.
Doença renal crônica :: Alteração da estrutura ou função renal presente por mais de 3 meses.
# G
Glomerulonefrite :: Inflamação dos glomérulos renais.
# H
Hemodiálise :: Diálise em que o sangue passa por um filtro externo (dialisador).
Hidronefrose :: Dilatação da pelve e dos cálices renais por obstrução ao fluxo de urina.
Hipercalemia :: Potássio sérico acima do valor de referência; pode causar arritmias graves.
Hipernatremia :: Sódio sérico acima do valor de referência.
Hipocalemia :: Potássio sérico abaixo do valor de referência.
Hiponatremia :: Sódio sérico abaixo do valor de referência.
# L
Lesão renal aguda :: Queda abrupta da função renal, com aumento da creatinina e/ou redução da diurese.
# N
Nefrolitíase :: Formação de cálculos nos rins.
# P
Pielonefrite :: Infecção do rim e da pelve renal, geralmente com febre e dor lombar.
Proteinúria :: Presença de proteína na urina acima do normal.
# S
Síndrome nefrítica :: Hematúria, edema, hipertensão e redução da função renal por inflamação glomerular.
Síndrome nefrótica :: Proteinúria maciça, hipoalbuminemia, edema e dislipidemia.
# U
Uremia :: Síndrome clínica da insuficiência renal avançada, com toxinas acumuladas.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de endocrinologia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de endocrinologia', 'Ciclo Clínico › Endocrinologia e Metabologia', 'glossario', 'Hormônios, glândulas e metabolismo em uma linha.', $gl$# B
Bócio :: Aumento do volume da tireoide.
# C
Cetoacidose diabética :: Complicação aguda com hiperglicemia, cetose e acidose metabólica, por deficiência de insulina.
# D
Diabetes mellitus :: Grupo de doenças com hiperglicemia crônica por defeito na secreção e/ou na ação da insulina.
Diabetes tipo 1 :: Diabetes por destruição autoimune das células beta do pâncreas, com deficiência de insulina.
Diabetes tipo 2 :: Diabetes por resistência à insulina associada a deficiência relativa de sua secreção.
Doença de Graves :: Hipertireoidismo autoimune por anticorpos que estimulam o receptor de TSH.
# E
Estado hiperglicêmico hiperosmolar :: Complicação aguda com hiperglicemia muito elevada, desidratação e hiperosmolaridade, sem cetoacidose importante.
# F
Feocromocitoma :: Tumor produtor de catecolaminas, com crises de hipertensão, cefaleia, sudorese e palpitações.
# H
Hemoglobina glicada :: Fração da hemoglobina ligada à glicose; reflete a média glicêmica dos últimos 2 a 3 meses.
Hiperaldosteronismo primário :: Produção autônoma de aldosterona, com hipertensão e, às vezes, hipocalemia.
Hiperglicemia :: Glicose sanguínea acima do normal.
Hiperparatireoidismo :: Excesso de paratormônio, geralmente com hipercalcemia.
Hipertireoidismo :: Produção excessiva de hormônios tireoidianos pela própria tireoide.
Hipoglicemia :: Glicose sanguínea baixa, com sintomas adrenérgicos e/ou neuroglicopênicos.
Hipotireoidismo :: Produção insuficiente de hormônios tireoidianos.
# I
Insuficiência adrenal :: Produção insuficiente de hormônios pelo córtex das adrenais.
# O
Obesidade :: Excesso de gordura corporal que traz risco à saúde; na prática, IMC a partir de 30 kg/m² no adulto.
Osteoporose :: Redução da massa e da qualidade óssea, com aumento do risco de fraturas.
# P
Prolactinoma :: Tumor da hipófise produtor de prolactina.
# R
Resistência à insulina :: Resposta reduzida dos tecidos à ação da insulina.
# S
Síndrome de Cushing :: Quadro causado por excesso crônico de cortisol.
Síndrome metabólica :: Conjunto de obesidade abdominal, hipertensão, dislipidemia e alteração da glicose, que eleva o risco cardiovascular.
# T
Tireoidite de Hashimoto :: Inflamação autoimune crônica da tireoide, principal causa de hipotireoidismo em áreas com iodo suficiente.
Tireotoxicose :: Quadro clínico causado por excesso de hormônio tireoidiano circulante, de qualquer origem.
TSH :: Hormônio tireoestimulante, produzido pela hipófise; principal exame de triagem da função tireoidiana.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de hematologia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de hematologia', 'Ciclo Clínico › Hematologia', 'glossario', 'Sangue, coagulação e hemograma em uma linha.', $gl$# A
Anemia :: Redução da hemoglobina abaixo do valor de referência para idade e sexo.
Anemia falciforme :: Doença genética com hemoglobina S, que deforma as hemácias e causa crises vaso-oclusivas.
Anemia ferropriva :: Anemia por deficiência de ferro, geralmente microcítica e hipocrômica.
Anemia hemolítica :: Anemia por destruição acelerada das hemácias.
Anemia megaloblástica :: Anemia macrocítica por deficiência de vitamina B12 ou ácido fólico.
# C
Coagulação intravascular disseminada :: Ativação difusa da coagulação com consumo de fatores e plaquetas, levando a trombose e sangramento.
# D
D-dímero :: Produto da degradação da fibrina; valor normal ajuda a afastar trombose em pacientes de baixa probabilidade.
Desvio à esquerda :: Aumento de neutrófilos jovens (bastões) no sangue, comum em infecções bacterianas.
# F
Ferritina :: Proteína que armazena ferro; valor baixo indica deficiência de ferro.
# H
Hemofilia :: Doença hereditária por deficiência de fator VIII (tipo A) ou IX (tipo B) da coagulação.
Hemograma :: Exame que avalia as séries vermelha (eritrócitos), branca (leucócitos) e as plaquetas.
Hemostasia :: Conjunto de mecanismos que interrompem o sangramento e mantêm o sangue fluido nos vasos.
# I
INR :: Forma padronizada de expressar o tempo de protrombina; usado no controle da varfarina.
# L
Leucemia :: Neoplasia maligna das células formadoras do sangue na medula óssea.
Leucocitose :: Aumento do número de leucócitos no sangue.
Leucopenia :: Redução do número de leucócitos no sangue.
Linfoma :: Neoplasia maligna de linfócitos, geralmente com aumento de linfonodos.
# M
Mieloma múltiplo :: Neoplasia de plasmócitos, com lesões ósseas, anemia, insuficiência renal e hipercalcemia.
# N
Neutropenia :: Redução do número de neutrófilos; aumenta o risco de infecções graves.
# P
Pancitopenia :: Redução simultânea das três séries do sangue.
Plaquetopenia :: Redução do número de plaquetas; também chamada trombocitopenia.
# R
Reticulócito :: Hemácia jovem; sua contagem indica se a medula está respondendo à anemia.
# T
Talassemia :: Doença genética com redução da síntese de cadeias da hemoglobina.
Tempo de protrombina :: Exame que avalia a via extrínseca da coagulação; expresso também como INR.
Transfusão :: Administração de sangue ou de seus componentes, como hemácias, plaquetas ou plasma.
Trombocitose :: Aumento do número de plaquetas.
TTPa :: Tempo de tromboplastina parcial ativada: avalia a via intrínseca da coagulação.
# V
VCM :: Volume corpuscular médio: tamanho médio das hemácias, que classifica anemias em micro, normo ou macrocíticas.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de neurologia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de neurologia', 'Ciclo Clínico › Neurologia', 'glossario', 'Termos do sistema nervoso em uma linha.', $gl$# A
Afasia :: Distúrbio da linguagem (compreensão e/ou expressão) por lesão cerebral.
Anisocoria :: Pupilas de tamanhos diferentes.
Ataque isquêmico transitório :: Déficit neurológico por isquemia que regride sem infarto cerebral nos exames de imagem.
Ataxia :: Falta de coordenação dos movimentos, frequentemente de origem cerebelar.
AVC hemorrágico :: Déficit neurológico súbito por sangramento dentro do crânio.
AVC isquêmico :: Déficit neurológico súbito por obstrução de uma artéria cerebral.
# C
Coma :: Estado de inconsciência sem resposta adequada a estímulos.
Convulsão :: Contrações musculares involuntárias, geralmente por atividade elétrica cerebral anormal.
Crise epiléptica :: Manifestação transitória causada por atividade neuronal excessiva e sincronizada.
# D
Delirium :: Alteração aguda e flutuante da atenção e da consciência, causada por doença orgânica.
Demência :: Declínio cognitivo progressivo que compromete a autonomia nas atividades diárias.
Disartria :: Dificuldade na articulação das palavras, com linguagem preservada.
# E
Encefalite :: Inflamação do parênquima cerebral.
Epilepsia :: Tendência persistente a apresentar crises epilépticas não provocadas.
Escala de Coma de Glasgow :: Escala de 3 a 15 pontos que avalia abertura ocular, resposta verbal e resposta motora.
Estado de mal epiléptico :: Crise prolongada ou crises repetidas sem recuperação entre elas; emergência neurológica.
# H
Hemiparesia :: Fraqueza de um lado do corpo.
Hemiplegia :: Paralisia completa de um lado do corpo.
Hipertensão intracraniana :: Aumento da pressão dentro do crânio, com cefaleia, vômitos e papiledema.
# I
Isocoria :: Pupilas de tamanhos iguais.
# L
Líquor :: Líquido cefalorraquidiano, que envolve e protege o encéfalo e a medula.
# M
Meningite :: Inflamação das meninges, geralmente infecciosa.
Midríase :: Dilatação da pupila.
Miose :: Contração da pupila.
# N
Neurônio motor inferior :: Neurônio que sai do tronco ou da medula até o músculo; sua lesão causa flacidez, atrofia e hiporreflexia.
Neurônio motor superior :: Neurônio que vai do córtex até o tronco ou a medula; sua lesão causa espasticidade e hiper-reflexia.
Neuropatia periférica :: Lesão de nervos periféricos, com alterações sensitivas, motoras ou autonômicas.
# P
Papiledema :: Edema do disco óptico por hipertensão intracraniana.
Período pós-ictal :: Fase após uma crise epiléptica, com sonolência e confusão transitórias.
Punção lombar :: Coleta de líquido cefalorraquidiano por agulha na região lombar.
# R
Rebaixamento do nível de consciência :: Redução do estado de alerta, da sonolência ao coma.
# S
Sinal de Brudzinski :: Flexão involuntária dos joelhos ao fletir o pescoço; sinal de irritação meníngea.
Sinal de Kernig :: Dor ou resistência à extensão do joelho com o quadril fletido; sinal de irritação meníngea.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de infectologia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de infectologia', 'Ciclo Clínico › Infectologia', 'glossario', 'Infecções, antimicrobianos e controle de infecção em uma linha.', $gl$# A
Aids :: Fase avançada da infecção pelo HIV, com imunodeficiência e doenças oportunistas.
Antibiograma :: Teste que mostra a quais antimicrobianos um microrganismo é sensível ou resistente.
Antibioticoterapia empírica :: Antimicrobiano iniciado com base no agente mais provável, antes do resultado das culturas.
Arbovirose :: Doença viral transmitida por artrópodes, como dengue, zika, chikungunya e febre amarela.
# B
Bacteremia :: Presença de bactérias na corrente sanguínea.
# C
Carga viral :: Quantidade de vírus no sangue; usada no monitoramento de infecções como HIV e hepatites.
Choque séptico :: Sepse com hipotensão que exige vasopressor e com lactato elevado, apesar da reposição volêmica.
# D
Dengue :: Arbovirose transmitida pelo Aedes aegypti; os sinais de alarme indicam risco de formas graves.
Descalonamento :: Troca para um antimicrobiano de espectro mais estreito após o resultado das culturas.
Doença de notificação compulsória :: Doença que precisa ser comunicada às autoridades de saúde pelos profissionais e serviços.
# F
Foco infeccioso :: Local de origem de uma infecção.
# H
Hemocultura :: Cultura de sangue para identificar microrganismos na corrente sanguínea.
HIV :: Vírus da imunodeficiência humana, que infecta linfócitos T CD4 e, sem tratamento, pode causar aids.
# I
Imunobiológico :: Produto de origem biológica para prevenção ou tratamento, como vacinas, soros e imunoglobulinas.
Infecção oportunista :: Infecção por agente que causa doença principalmente em imunossuprimidos.
Infecção relacionada à assistência à saúde :: Infecção adquirida durante o cuidado em serviço de saúde, antes chamada infecção hospitalar.
# J
Janela imunológica :: Período após a infecção em que os testes ainda não detectam anticorpos ou antígenos.
# P
Período de incubação :: Tempo entre a exposição ao agente e o início dos sintomas.
Precaução de contato :: Medidas para agentes transmitidos por contato direto ou indireto, com luvas e avental.
Precaução padrão :: Medidas aplicadas a todos os pacientes, como higiene das mãos e uso de luvas quando indicado.
Precaução por aerossóis :: Medidas para agentes transmitidos por partículas pequenas suspensas no ar, com uso de máscara N95/PFF2.
Precaução por gotículas :: Medidas para agentes transmitidos por gotículas respiratórias a curta distância, com máscara cirúrgica.
Profilaxia pós-exposição :: Uso de medicamentos ou imunobiológicos após uma exposição de risco para evitar a infecção.
# S
Sepse :: Disfunção orgânica ameaçadora à vida causada por resposta desregulada do hospedeiro à infecção.
# Z
Zoonose :: Doença transmitida entre animais e seres humanos.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de pediatria';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de pediatria', 'Ciclo Clínico › Pediatria', 'glossario', 'Termos da saúde da criança em uma linha.', $gl$# A
Aleitamento materno exclusivo :: Alimentação apenas com leite materno, sem outros líquidos ou alimentos, recomendada até os 6 meses.
Apgar :: Escore de 0 a 10 aplicado no 1º e no 5º minuto de vida para avaliar a adaptação do recém-nascido.
# B
Baixo peso ao nascer :: Peso ao nascimento inferior a 2.500 g.
Bronquiolite :: Infecção viral das vias aéreas inferiores de lactentes, com sibilância e desconforto respiratório.
# C
Calendário vacinal :: Esquema de vacinas recomendado por idade; no Brasil, definido pelo Programa Nacional de Imunizações.
Convulsão febril :: Crise convulsiva associada à febre em crianças pequenas, sem infecção do sistema nervoso central.
Crupe :: Laringotraqueíte viral com tosse ladrante, rouquidão e estridor.
Curva de crescimento :: Gráfico que acompanha peso, estatura e perímetro cefálico em relação à idade.
# D
Desidratação :: Perda de água e eletrólitos do corpo; na criança, avaliada por sinais clínicos de gravidade.
# E
Escolar :: Criança de 6 a 10 anos incompletos.
Exantema :: Erupção cutânea difusa, comum em infecções virais da infância.
# F
Fontanela :: Área membranosa entre os ossos do crânio do bebê, conhecida como "moleira".
# I
Icterícia neonatal :: Coloração amarelada do recém-nascido por aumento de bilirrubina; pode ser fisiológica ou patológica.
# L
Lactente :: Criança de 29 dias a 2 anos incompletos.
# M
Marcos do desenvolvimento :: Habilidades esperadas em cada idade, como sustentar a cabeça, sentar, andar e falar.
# N
Neonato :: Recém-nascido, do nascimento até 28 dias de vida.
# P
Perímetro cefálico :: Medida da circunferência da cabeça, importante para avaliar o crescimento do cérebro nos primeiros anos.
Pré-escolar :: Criança de 2 a 6 anos incompletos.
Prematuro :: Recém-nascido com menos de 37 semanas de idade gestacional.
Puericultura :: Acompanhamento periódico da saúde, do crescimento e do desenvolvimento da criança.
# S
Sinais de perigo :: Sinais que indicam gravidade na criança, como não conseguir beber, vômitos incoercíveis, convulsão e letargia.
# T
Terapia de reidratação oral :: Reposição de líquidos e sais pela boca com solução de reidratação, base do tratamento da diarreia.
Teste do pezinho :: Triagem neonatal em gotas de sangue para detectar doenças metabólicas, genéticas e endócrinas.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de ginecologia e obstetrícia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de ginecologia e obstetrícia', 'Ciclo Clínico › Obstetrícia', 'glossario', 'Termos de GO em uma linha.', $gl$# A
Aborto :: Interrupção da gestação antes de 20 a 22 semanas ou com feto abaixo de 500 g.
Amenorreia :: Ausência de menstruação.
# C
Climatério :: Transição da fase reprodutiva para a não reprodutiva da mulher.
Colpocitologia :: Exame preventivo (Papanicolau) que rastreia lesões precursoras do câncer do colo do útero.
# D
Descolamento prematuro de placenta :: Separação da placenta antes do parto, com dor, hipertonia uterina e sangramento.
Diabetes gestacional :: Hiperglicemia diagnosticada pela primeira vez na gestação, sem critérios de diabetes prévio.
Dismenorreia :: Dor associada à menstruação.
DUM :: Data da última menstruação, usada para calcular a idade gestacional e a data provável do parto.
# E
Eclâmpsia :: Convulsões em gestante com pré-eclâmpsia, sem outra causa.
Endometriose :: Presença de tecido semelhante ao endométrio fora do útero, causando dor e infertilidade.
# G
Gesta e para :: Número de gestações (G) e de partos (P) de uma mulher; A indica abortos.
Gravidez ectópica :: Implantação do embrião fora da cavidade uterina, mais frequentemente na tuba.
# H
Hemorragia pós-parto :: Sangramento excessivo após o parto; uma das principais causas de morte materna.
# I
Idade gestacional :: Tempo de gestação contado a partir da data da última menstruação ou pela ultrassonografia.
# M
Menarca :: Primeira menstruação.
Menopausa :: Última menstruação, confirmada após 12 meses de amenorreia.
Mioma uterino :: Tumor benigno do músculo do útero.
# P
Partograma :: Registro gráfico da evolução do trabalho de parto.
Placenta prévia :: Placenta implantada sobre ou perto do orifício interno do colo uterino; causa sangramento indolor.
Pré-eclâmpsia :: Hipertensão após 20 semanas de gestação com proteinúria ou lesão de órgão-alvo.
Pré-natal :: Acompanhamento da gestante para prevenir, detectar e tratar complicações.
Puerpério :: Período após o parto em que o organismo materno retorna ao estado pré-gravídico.
# R
Rotura prematura de membranas :: Rompimento da bolsa amniótica antes do início do trabalho de parto.
# S
Sangramento uterino anormal :: Sangramento com alteração de volume, duração, frequência ou regularidade do ciclo.
Síndrome dos ovários policísticos :: Distúrbio com irregularidade menstrual, sinais de hiperandrogenismo e/ou ovários policísticos.
Síndrome HELLP :: Hemólise, elevação de enzimas hepáticas e plaquetopenia; forma grave de pré-eclâmpsia.
# T
Trabalho de parto prematuro :: Trabalho de parto antes de 37 semanas de gestação.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de cirurgia';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de cirurgia', 'Ciclo Clínico › Cirurgia Geral', 'glossario', 'Termos cirúrgicos e de centro cirúrgico em uma linha.', $gl$# A
Abdome agudo :: Dor abdominal de início súbito ou recente que pode exigir tratamento cirúrgico urgente.
Abscesso :: Coleção de pus delimitada.
Anastomose cirúrgica :: União cirúrgica de duas estruturas tubulares, como segmentos do intestino.
Antissepsia :: Redução de microrganismos na pele ou mucosa com produtos antissépticos.
Apendicite aguda :: Inflamação do apêndice; causa mais comum de abdome agudo cirúrgico.
Assepsia :: Conjunto de medidas que impedem a contaminação de área estéril.
# C
Classificação ASA :: Escala da Sociedade Americana de Anestesiologistas que classifica o estado físico do paciente antes da anestesia.
# D
Debridamento :: Retirada de tecido necrótico ou contaminado de uma ferida.
Deiscência :: Abertura espontânea de uma ferida operatória ou anastomose.
Drenagem :: Retirada de líquido, sangue ou pus de uma cavidade ou coleção.
# F
Ferida limpa :: Ferida operatória sem inflamação e sem abertura dos tratos respiratório, digestivo ou urinário.
# H
Hematoma :: Acúmulo de sangue coagulado nos tecidos.
Hemostasia cirúrgica :: Controle do sangramento durante a cirurgia, com pinças, ligaduras ou cautério.
Hérnia :: Protrusão de um órgão ou tecido por um defeito na parede que normalmente o contém.
Hérnia encarcerada :: Hérnia que não volta para a cavidade.
Hérnia estrangulada :: Hérnia encarcerada com comprometimento da irrigação; emergência cirúrgica.
# I
Íleo paralítico :: Parada do peristaltismo sem obstrução mecânica.
# J
Jejum pré-operatório :: Período sem ingestão antes da anestesia, para reduzir o risco de broncoaspiração.
# L
Laparoscopia :: Cirurgia abdominal por pequenas incisões com câmera e pinças.
Laparotomia :: Abertura cirúrgica da cavidade abdominal.
# O
Obstrução intestinal :: Interrupção do trânsito intestinal, com dor em cólica, distensão, vômitos e parada de eliminação de gases e fezes.
Ostomia :: Abertura cirúrgica de uma víscera para a pele, como a colostomia e a ileostomia.
# P
Paramentação :: Colocação de avental e luvas estéreis antes da cirurgia.
Perfuração de víscera oca :: Rompimento de estômago, intestino ou outra víscera oca, com peritonite.
Pneumoperitônio :: Presença de ar livre na cavidade abdominal; sugere perfuração de víscera oca.
# R
Risco cirúrgico :: Avaliação pré-operatória do risco de complicações ligadas à cirurgia e à anestesia.
# S
Seroma :: Acúmulo de líquido seroso na ferida operatória.
Síndrome compartimental :: Aumento da pressão dentro de um compartimento muscular, que compromete a circulação; exige fasciotomia.
Sutura :: Aproximação das bordas de uma ferida com fio cirúrgico.
# V
Volvo :: Torção de uma alça intestinal sobre o próprio eixo.$gl$, true, true);
delete from public.materials where kind = 'glossario' and title = 'Glossário de urgência e emergência';
insert into public.materials (title, category, kind, description, body, is_free, published) values ('Glossário de urgência e emergência', 'Ciclo Clínico › Urgência e Emergência', 'glossario', 'O vocabulário da sala vermelha em uma linha.', $gl$# A
ABCDE :: Sequência de avaliação do paciente grave: via aérea, respiração, circulação, neurológico e exposição.
Acesso intraósseo :: Via de infusão pela medula óssea, usada quando o acesso venoso não é obtido rapidamente.
Acesso venoso calibroso :: Cateter venoso periférico de grosso calibre, que permite infusão rápida de volume.
Adrenalina :: Catecolamina usada na parada cardíaca e como primeira escolha na anafilaxia.
Anafilaxia :: Reação alérgica grave e sistêmica, de início rápido, com risco de morte.
Avaliação primária :: Avaliação inicial e rápida do paciente grave para identificar e tratar ameaças imediatas à vida.
Avaliação secundária :: Exame detalhado da cabeça aos pés, feito após estabilizar o paciente.
# C
Choque :: Estado de perfusão tecidual inadequada, com oferta de oxigênio insuficiente para as necessidades dos tecidos.
Choque cardiogênico :: Choque por falência da bomba cardíaca.
Choque distributivo :: Choque por vasodilatação e má distribuição do fluxo, como na sepse e na anafilaxia.
Choque hipovolêmico :: Choque por perda de volume sanguíneo ou de líquidos.
Choque obstrutivo :: Choque por obstrução ao fluxo, como no tamponamento, no pneumotórax hipertensivo e na embolia pulmonar.
Classificação de risco :: Sistema de triagem por cores que define o tempo máximo para o atendimento.
Colar cervical :: Dispositivo que limita o movimento do pescoço em vítimas com suspeita de lesão da coluna cervical.
# D
DEA :: Desfibrilador externo automático: aparelho que analisa o ritmo e orienta o choque em leigos e profissionais.
# E
Emergência :: Situação com risco iminente de morte ou de lesão grave, que exige atendimento imediato.
Enchimento capilar :: Tempo para a cor voltar após comprimir a pele ou a unha; lentificado sugere má perfusão.
# G
Golden hour :: Primeira hora após o trauma, em que o tratamento adequado mais reduz a mortalidade.
# H
Hipotermia no trauma :: Queda da temperatura do paciente traumatizado, que piora a coagulação e o prognóstico.
# I
Intoxicação exógena :: Efeitos nocivos causados por substância externa, como medicamentos, drogas ou produtos químicos.
# P
Parada cardiorrespiratória :: Cessação da atividade mecânica do coração, com ausência de pulso e de respiração eficaz.
# Q
Queimadura de espessura total :: Queimadura que destrói toda a derme; é indolor no centro e costuma exigir enxerto.
# R
RCP :: Reanimação cardiopulmonar: compressões torácicas e ventilações para manter a circulação na parada.
Regra dos nove :: Método para estimar a superfície corporal queimada em adultos, dividindo o corpo em regiões de 9%.
Retorno da circulação espontânea :: Volta do pulso e da circulação eficaz após manobras de reanimação.
Ritmo chocável :: Ritmo de parada tratado com desfibrilação: fibrilação ventricular e taquicardia ventricular sem pulso.
Rolamento em bloco :: Manobra que gira o paciente mantendo o alinhamento da coluna.
# S
Sala vermelha :: Área do pronto-socorro destinada ao atendimento de pacientes graves e instáveis.
Sequência rápida de intubação :: Técnica de intubação com sedação e bloqueio neuromuscular quase simultâneos, para reduzir o risco de aspiração.
# T
Tríade letal :: Hipotermia, acidose e coagulopatia: combinação que eleva muito a mortalidade no trauma.
Triagem :: Classificação dos pacientes por gravidade para definir a prioridade de atendimento.
# U
Urgência :: Situação que exige atendimento rápido, mas sem risco imediato de morte.
# V
Via aérea definitiva :: Tubo na traqueia com balonete insuflado, fixado e conectado a fonte de oxigênio.
# X
XABCDE :: Variação do ABCDE no trauma que começa pelo controle de hemorragia exsanguinante (X).$gl$, true, true);
commit;
