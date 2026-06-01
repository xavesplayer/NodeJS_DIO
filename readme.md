# 🏎️ Mario Kart.JS

<div align="center">
  <img src="./docs/header.gif" alt="Mario Kart" width="250">
</div>

## 📖 Sobre o Projeto

Este projeto foi desenvolvido como desafio prático da formação Node.js da DIO.

O objetivo é simular uma corrida inspirada no universo Mario Kart utilizando JavaScript e Node.js, aplicando conceitos fundamentais de lógica de programação, manipulação de objetos, funções, estruturas de decisão e repetição.

Durante a corrida, dois personagens competem em uma pista composta por diferentes tipos de desafios, onde seus atributos influenciam diretamente o resultado de cada rodada.

---

## 🎮 Personagens

| Personagem | Velocidade | Manobrabilidade | Poder |
|------------|------------|----------------|--------|
| Mario | 4 | 3 | 3 |
| Peach | 3 | 4 | 2 |
| Yoshi | 2 | 4 | 3 |
| Bowser | 5 | 2 | 5 |
| Luigi | 3 | 4 | 4 |
| Donkey Kong | 2 | 2 | 5 |

---

## 🕹️ Regras da Corrida

### Jogadores

- Você seleciona dois personagens para disputar a corrida.
- Cada personagem possui atributos próprios (altere-os em "player1" e "player2").

### Pista

A corrida acontece em uma pista composta por **5 rodadas**.

Em cada rodada é sorteado um dos seguintes blocos:

### 🛣️ Reta

- Os jogadores lançam um dado de 6 lados.
- O valor obtido é somado ao atributo **Velocidade**.
- Quem obtiver o maior resultado ganha 1 ponto.

### ↩️ Curva

- Os jogadores lançam um dado de 6 lados.
- O valor obtido é somado ao atributo **Manobrabilidade**.
- Quem obtiver o maior resultado ganha 1 ponto.

### ⚔️ Confronto

- Os jogadores lançam um dado de 6 lados.
- O valor obtido é somado ao atributo **Poder**.
- O jogador com o maior resultado vence o confronto.

#### Itens de Ataque (para o modo confronto)

Ao ocorrer um confronto, um item é sorteado aleatoriamente:

- 🐢 **Casco:** o jogador derrotado perde **1 ponto**.
- 💣 **Bomba:** o jogador derrotado perde **2 pontos**.

A pontuação nunca pode ficar abaixo de **0**.

#### Turbo

Após vencer um confronto, existe a chance de receber um **Turbo**:

- 🚀 O turbo é sorteado aleatoriamente.
- Quando obtido, concede **+1 ponto** ao vencedor.

---

## 🏆 Condição de Vitória

Ao final das 5 rodadas:

- Vence o personagem que possuir a maior pontuação.
- Em caso de empate, a corrida termina empatada.

---

## 🚀 Tecnologias Utilizadas

- JavaScript
- Node.js

---

## ▶️ Como Executar

### Clone o repositório

```bash
git clone https://github.com/xavesplayer/NodeJS_DIO.git
```

### Acesse a pasta do projeto

```bash
cd NodeJS_DIO
```

### Execute a aplicação

```bash
node src/index.js
```

---

## 📚 Conceitos Praticados

Durante o desenvolvimento deste projeto foram aplicados conceitos como:

- Variáveis e constantes
- Funções
- Objetos
- Estruturas condicionais
- Estruturas de repetição
- Operadores matemáticos
- Geração de números aleatórios
- Organização de código
- Lógica de programação

---

## 🎯 Objetivo do Desafio

Desenvolver uma simulação de corrida utilizando Node.js para reforçar os conhecimentos fundamentais de JavaScript e lógica de programação através de um projeto prático.

---

## 🔗 Referência

Projeto desenvolvido durante a formação Node.js da DIO.

Repositório base do desafio:

https://github.com/digitalinnovationone/formacao-nodejs/tree/main/03-projeto-mario-kart

---

<div align="center">
  Feito durante a Formação Node.js da DIO 🚀
</div>
