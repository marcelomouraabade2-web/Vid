# Testes diagnósticos: sensibilidade, especificidade e valores preditivos
*Ciclo Clínico › Medicina Baseada em Evidências*

## Definições
- **Sensibilidade:** probabilidade de o teste ser **positivo nos doentes**. Teste sensível **negativo afasta** a doença (**SnNout**).
- **Especificidade:** probabilidade de o teste ser **negativo nos não doentes**. Teste específico **positivo confirma** (**SpPin**).
- **Valor preditivo positivo (VPP):** dado um teste positivo, a chance de ter a doença.
- **Valor preditivo negativo (VPN):** dado um teste negativo, a chance de não ter a doença.

![Tabela 2 × 2](../../img/resumos/testes-diagnosticos-sensibilidade-especificidade-e-valores-preditivos.svg)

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
- Medronho RA et al. Epidemiologia. 2ª ed. Atheneu, 2009.

## Flashcards
- **Fórmula da sensibilidade**: VP ÷ (VP + FN)
- **Fórmula da especificidade**: VN ÷ (VN + FP)
- **Fórmula do VPP**: VP ÷ (VP + FP)
- **O que significa SnNout**: Teste muito sensível, quando negativo, afasta a doença
- **O que significa SpPin**: Teste muito específico, quando positivo, confirma a doença
- **O que varia com a prevalência**: VPP e VPN
- **Fórmula da RV+**: Sensibilidade ÷ (1 − especificidade)
- **Testes em paralelo aumentam**: A sensibilidade
- **Testes em série aumentam**: A especificidade
- **Teste ideal para rastreamento**: Alta sensibilidade
- **Doença rara: o VPP tende a ser**: Baixo

## Questões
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
> Testes em série aumentam a especificidade, reduzindo falso-positivos antes de uma decisão arriscada.
