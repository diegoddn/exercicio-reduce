// 1) Um funcionario de uma loja precisa saber quanto vendeu no ultimo dia. Entao ele fez uma lista com os valores das vendas dos produtos e calculou o total.
let vendas = [150.75, 200.5, 50.25, 80.0, 120.0]
let vendasTotal = vendas.reduce((atual, v) => {
    return atual + v
}, 0)
console.log(vendasTotal)


// 2) Voce esta acompanhando um campeonato de videogame e deseja saber quantos pontos seus amigos acumularam juntos em uma partida.
let pontosJogadores = [
    {jogador: 'Pedro', pontos: 20},
    {jogador: 'Maria', pontos: 50},
    {jogador: 'cleide', pontos: 5},
    {jogador: 'Pedro', pontos: 150},
    {jogador: 'Maria', pontos: 298},
]

let somaPartida = pontosJogadores.reduce((somaAtual, p) => {
    return somaAtual + p.pontos
}, 0)
console.log(somaPartida)