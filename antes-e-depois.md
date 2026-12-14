# Antes e depois: prompt longo x prompt enxuto

Exercício da aula **"O trade-off do contexto: Context Rot, Lost in the Middle, custo e latência"**.

**Tarefa:** gerar uma landing page padrão (HTML, CSS e JS puros) para o "Studio Exemplo".

## Como foi feito

- Os dois prompts estão em [`prompts/`](prompts/). O **longo é um exemplo construído para o exercício** (eu não tinha um prompt longo de uso real).
- Cada prompt foi rodado **uma vez**, em chat novo. Isso é uma amostra pequena: serve para ilustrar, não para provar.
- Não abri os sites no navegador. A comparação abaixo vem da leitura do código.

## Os prompts

| | Longo (antes) | Enxuto (depois) |
|---|---|---|
| Tamanho | 264 palavras | 106 palavras (-60%) |
| Pedido principal | No meio do texto | No começo e repetido no fim |
| Contexto solto | Editor, Linux/Windows, React, Bootstrap, cor verde, GitHub Pages... | Só o que muda a resposta |
| Arquivo | [longo.txt](prompts/longo.txt) | [enxuto.txt](prompts/enxuto.txt) |

## Resultados lado a lado

| Critério | Antes (prompt longo) | Depois (prompt enxuto) |
|---|---|---|
| Código | [`antes/`](antes/) | [`depois/`](depois/) |
| Seções pedidas (hero, sobre, serviços, contato, rodapé) | Todas | Todas |
| Menu hambúrguer, Esc, `aria-expanded` | Sim | Sim (e devolve o foco ao botão no Esc) |
| Bibliotecas externas / imagens | Nenhuma / gradiente | Nenhuma / placeholder |
| Formulário → WhatsApp | Sim, valida nome e telefone | Sim, valida nome, e-mail e mensagem por campo |
| Erros do formulário | Uma mensagem geral | Mensagem por campo com `aria-invalid` |
| Campos do formulário | Nome, telefone, serviço, mensagem | Nome, e-mail, mensagem |
| SEO | title, description, **canonical, Open Graph**, theme-color | title, description, theme-color |
| Conteúdo sem JavaScript | Seções com `.reveal` ficam invisíveis | Visível (a animação só liga com JS ativo) |
| `prefers-reduced-motion` | Sim | Sim |
| Estrutura de arquivos | `css/` e `js/` | Três arquivos na mesma pasta |
| Tamanho dos arquivos | 14.213 bytes | 15.046 bytes |
| Aviso de que não testou | Sim ("não testei no navegador") | Não avisou |

## O que mudou de verdade

- **Os dois cumpriram todos os requisitos.** Para uma tarefa bem especificada, o prompt longo não trouxe um resultado pior de forma clara.
- **O longo aproveitou contexto útil:** usou "salões, oficinas e consultórios" no texto, e adicionou canonical e Open Graph (o prompt falava em GitHub Pages e SEO).
- **O enxuto saiu um pouco mais robusto no código:** validação por campo e conteúdo visível sem JS. Isso não vem do tamanho do prompt, é variação normal entre rodadas.
- **Ninguém pediu e os dois inventaram:** o telefone com DDD 61 (`5561999999999`) aparece nos dois, e o enxuto também colocou "Brasília, DF" no rodapé. Vale conferir esse tipo de detalhe em qualquer resposta.
- **Custo e latência:** o prompt de entrada ficou 60% menor. Não medi tempo nem custo da resposta; o ganho real depende do modelo e do volume de uso.

## Conclusão

Neste caso o enxuto entregou o mesmo resultado com 60% menos texto de entrada. O ganho do enxuto está em custo, em manutenção do prompt (menos coisa solta para atualizar) e em menos chance de a instrução principal se perder no meio. Com uma única rodada por prompt, as diferenças pequenas de código não são conclusivas.
