# Medidas de associação e de efeito: RR, OR, RRA e NNT
*Ciclo Clínico › Medicina Baseada em Evidências*

## Tabela 2 × 2 (exposição × desfecho)
| | Doente | Não doente |
|---|---|---|
| **Exposto** | a | b |
| **Não exposto** | c | d |

- **Risco nos expostos** = a ÷ (a + b); **nos não expostos** = c ÷ (c + d).
- **RR** = [a ÷ (a + b)] ÷ [c ÷ (c + d)].
- **OR** = (a × d) ÷ (b × c).

![Fórmulas essenciais](../../img/resumos/medidas-de-associacao-e-de-efeito-rr-or-rra-e-nnt.svg)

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
- Straus SE et al. Evidence-Based Medicine: How to Practice and Teach EBM. 5ª ed. Elsevier, 2018.

## Flashcards
- **Fórmula do RR**: Risco nos expostos ÷ risco nos não expostos
- **Fórmula do OR**: (a × d) ÷ (b × c)
- **Quando OR ≈ RR**: Doença rara
- **Fórmula do NNT**: 1 ÷ redução absoluta do risco
- **RRA**: Risco controle − risco tratado
- **RRR**: RRA ÷ risco do controle (ou 1 − RR)
- **IC 95% do RR contém 1**: Não significativo
- **Erro tipo I**: Falso-positivo (α)
- **Erro tipo II**: Falso-negativo (β)
- **Poder do estudo**: 1 − β
- **RR = 0,7**: Redução de 30% no risco (proteção)

## Questões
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
> OR = (40 × 80) ÷ (60 × 20) = 3.200 ÷ 1.200 ≈ 2,67.
