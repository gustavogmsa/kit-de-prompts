# Prompt PICES: comparando temperaturas (T=0,2 × T=0,9)

Exercício da aula "Comparando temperaturas (T=0.9 × T=0.2)".

**PICES:** Persona, Instrução, Contexto, Exemplos, Saída. (A letra E foi assumida como "Exemplos".)

**Tarefa:** responder objeções de venda de sites para pequenos negócios locais, com uma fala curta.

**Como foi rodado:** modelo pequeno do Groq, uma resposta por combinação (2 entradas × 2 temperaturas = 4 saídas). Uma amostra por caso é pouco; serve para ilustrar, não para provar.

## O prompt (formato XML)

```xml
<persona>
Você é um vendedor sênior de sites para pequenos negócios locais do DF, que ensina iniciantes tímidos.
</persona>

<instrucao>
Responda à objeção do dono do negócio com uma fala curta que eu possa dizer ao vivo. Seja honesto, sem pressão nem manipulação.
</instrucao>

<contexto>
Vendo criação de sites para comércios locais que ainda não têm site (barbearia, pizzaria, salão). O dono está ocupado e cético.
Objeção do cliente: {entrada}
</contexto>

<exemplos>
Objeção: "vou pensar"
Fala: "Claro. O que você gostaria de ver para ter segurança? Posso te mostrar um exemplo no celular agora, leva 1 minuto."
</exemplos>

<saida>
Uma única fala em português do Brasil, com no máximo 40 palavras, sem explicações.
</saida>
```

Entradas testadas: `tá caro` e `já tenho Instagram`.

## As quatro saídas

| | Entrada 1: "tá caro" | Entrada 2: "já tenho Instagram" |
|---|---|---|
| **T = 0,2** | Entendo, o investimento é R$X, mas o site pode trazer novos clientes e aumentar seu faturamento; vamos analisar juntos o retorno esperado? | Entendo, Instagram ajuda, mas um site deixa seu horário, cardápio e contato sempre disponíveis, sem depender de algoritmo; posso mostrar rapidamente como fica no celular, leva menos de um minuto. |
| **T = 0,9** | Entendo que parece caro, mas um site bem feito atrai novos clientes e pode aumentar seu faturamento, cobrindo o investimento rapidamente; que tal analisarmos juntos o retorno esperado? | Entendo, o Instagram ajuda, mas um site centraliza tudo, aparece nas buscas do Google e funciona 24 h sem precisar de posts; que tal ver como ficaria em 1 minuto? |

## O que se observa

- Todas as saídas respeitaram o limite de 40 palavras (de 22 a 30) e o formato de uma única fala.
- As duas temperaturas ficaram parecidas: mesma abertura ("Entendo...") e, em "tá caro", a mesma ideia e o mesmo fecho ("analisar o retorno esperado"). A diferença está na escolha das palavras, não nos argumentos.
- Em "já tenho Instagram", o T=0,2 usou argumentos concretos para o negócio (horário, cardápio, contato) e o T=0,9 usou outros (Google, 24 h). Os dois são válidos.
- O T=0,2 deixou o marcador `R$X` na fala de "tá caro". É uma falha de uma amostra, que talvez se resolva com uma instrução como "nunca use marcadores".

## Conclusão

Fiquei com **T=0,2**, porque para uma fala de venda que preciso decorar e repetir vale mais a consistência, e nesta amostra o T=0,9 não trouxe variação que compensasse (a ressalva é o `R$X`, que corrijo no prompt e não pela temperatura).
