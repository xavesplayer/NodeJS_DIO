const player1 = {
    NOME: "Mario",
    VELOCIDADE: 4,
    MANOBRABILIDADE: 3,
    PODER: 3,
    PONTOS: 0,
}
const player2 = {
    NOME: "Bowser",
    VELOCIDADE: 5,
    MANOBRABILIDADE: 2,
    PODER: 5,
    PONTOS: 0,
}
/*return é pra tirar o resultado da função e deixar global
Math.random() vai de 0 a 1, por isso multiplicamos por 6 (0 a 5) por isso o + 1
Math.floor() é pra reornar um número inteiro
async é pra dizer pro js executar o código de maneira ássincrona (esperar)*/
async function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}
async function getRandomBlock() {
    let random = Math.random()
    let result
    switch (true) {
        case random < 0.33:
            result = "RETA"
            break;
        case random < 0.66:
            result = "CURVA"
            break
        default:
            result = "CONFRONTO"
    }
    return result
}
async function logRollResult(characerName, block, diceResult, attribute) {
    await console.log(`${characerName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute
        }`)
}
async function playRaceEngine(character1, character2) {
    /* O primeiro "round" e o parametro de partida o segundo o final e o terceiro de incremento */
    for (let round = 1; round <= 5; round++) {
        console.log(`🏁 Rodada ${round}`)
        // sortear bloco (ctrl + k + c comenta o codigo selecionado)
        let block = await getRandomBlock()
        console.log(`Bloco ${block}`)
        //rolar dados
        let diceResult1 = await rollDice()
        let diceResult2 = await rollDice()
        //teste de habilidade
        let totalTestSkill1 = 0
        let totalTestSkill2 = 0
        if (block === "RETA") {
            totalTestSkill1 = diceResult1 + character1.VELOCIDADE
            totalTestSkill2 = diceResult2 + character2.VELOCIDADE

            await logRollResult(
                character1.NOME,
                "velocidade",
                diceResult1,
                character1.VELOCIDADE
            )
            await logRollResult(
                character2.NOME,
                "velocidade",
                diceResult2,
                character2.VELOCIDADE
            )
        }
        if (block === "CURVA") {
            totalTestSkill1 = diceResult1 + character1.MANOBRABILIDADE
            totalTestSkill2 = diceResult2 + character2.MANOBRABILIDADE
            await logRollResult(
                character1.NOME,
                "manobrabilidade",
                diceResult1,
                character1.MANOBRABILIDADE
            )
            await logRollResult(
                character2.NOME,
                "manobrabilidade",
                diceResult2,
                character2.MANOBRABILIDADE
            )
        }
        if (block === "CONFRONTO") {
            let powerResult1 = diceResult1 + character1.PODER
            let powerResult2 = diceResult2 + character2.PODER

            console.log(`${character1.NOME} confrontou com ${character2.NOME}! 🥊`)

            await logRollResult(
                character1.NOME,
                "poder",
                diceResult1,
                character1.PODER
            )
            await logRollResult(
                character2.NOME,
                "poder",
                diceResult2,
                character2.PODER
            )

            // atribuir para uso na pontuação abaixo
            totalTestSkill1 = powerResult1
            totalTestSkill2 = powerResult2

            if (powerResult1 > powerResult2) {
                // sortear item: casco (-1) ou bomba (-2)
                const item = Math.random() < 0.5 ? 'CASCO' : 'BOMBA'
                const penalty = item === 'CASCO' ? 1 : 2
                character2.PONTOS = Math.max(0, character2.PONTOS - penalty)
                console.log(`${character1.NOME} venceu o confronto! ${character2.NOME} recebeu ${item} (-${penalty} pontos)`)
                if (Math.random() < 0.5) {
                    character1.PONTOS++
                    console.log(`${character1.NOME} ganhou um turbo (+1 ponto)!`)
                }
            }
            else if (powerResult2 > powerResult1) {
                const item = Math.random() < 0.5 ? 'CASCO' : 'BOMBA'
                const penalty = item === 'CASCO' ? 1 : 2
                character1.PONTOS = Math.max(0, character1.PONTOS - penalty)
                console.log(`${character2.NOME} venceu o confronto! ${character1.NOME} recebeu ${item} (-${penalty} pontos)`)
                if (Math.random() < 0.5) {
                    character2.PONTOS++
                    console.log(`${character2.NOME} ganhou um turbo (+1 ponto)!`)
                }
            }
            else {
                console.log("Confronto empatado! Nenhum ponto foi perdido")
            }
        }
        // verificando o vencedor
        if (totalTestSkill1 > totalTestSkill2) {
            console.log(`${character1.NOME} marcou um ponto!`)
            character1.PONTOS++;
        }
        else if (totalTestSkill1 < totalTestSkill2) {
            console.log(`${character2.NOME} marcou um ponto!`)
            character2.PONTOS++;
        }
        console.log("____________________________________")
    }
}
async function declareWinner(character1, character2) {
    console.log("Resultado final: ")
    console.log(`${character1.NOME}: ${character1.PONTOS} ponto(s)`)
    console.log(`${character2.NOME}: ${character2.PONTOS} ponto(s)`)

    if (character1.PONTOS > character2.PONTOS)
        console.log(`\n ${character1.NOME} venceu a corrida! Parabéns 🏆`)
    
    else if(character2.PONTOS > character1.PONTOS) 
        console.log(`\n ${character2.NOME} venceu a corrida! Parabéns 🏆`)
    
    else 
        console.log("A corrida terminou em empate")
}
/*os parenteses a mais são pra definir essa função como uma função auto-invocada (que não precisa ser chamada)*/
(async function main() {
    console.log(
        `🏁🚨 Corrida entre ${player1.NOME} e ${player2.NOME} começando... \n`
    )
    await playRaceEngine(player1, player2)
    await declareWinner(player1, player2)
})()