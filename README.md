# Microinterface — Impacto de Limite por Clusters de Risco

Atividade ponderada de microinterface em p5.js (módulo CCMD6, projeto Banco PAN).

## Como rodar

Abrir o `index.html` no navegador.

## 1. Introdução à proposta

O nosso projeto entrega um modelo Simplex que recalcula o limite de cartão de crédito de cada cliente. O resultado bruto é uma lista de números. Essa microinterface pega esse resultado e mostra por decil de risco quem ganhou limite, quem perdeu, e quanto.

## 2. Rascunhos iniciais

A primeira ideia foi uma tabela com cinco linhas (decis 1-2 até 9-10) e as colunas DECIL, PERFIL DE RISCO, LIMITE ATUAL, NOVO LIMITE e VARIAÇÃO (R$). Tabela parece o formato mais direto para mostrar o impacto, e é o que o time de Crédito está acostumado a ler. Depois disso, fui adicionando três coisas para deixar a leitura mais viva:

- Animação de entrada (as barras crescem do zero)
- Cor por perfil de risco (azul, âmbar, magenta)
- Drag para simular outros limites (arrastar o círculo na barra)

## 3. Registro do resultado obtido

![Resultado](screenshot-2026-05-11_15-44-15.png)

A tabela mostra cinco decis (1-2 até 9-10). Decis de baixo risco ganham limite, o decil do meio fica igual, e decis de alto risco perdem limite.

Arrastando o círculo no fim de cada barra de novo limite, dá para mudar o valor manualmente (em múltiplos de R$ 50, mínimo R$ 200). O rodapé mostra o limite médio ofertado e o lucro líquido estimado por cliente/ano, e atualiza enquanto a pessoa arrasta.
