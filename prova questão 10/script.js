function jogoAdivinhacao() {
    const numeroSecreto = Math.floor(Math.random() * 100)+ 1

    let tentativa = 0
    let chute = null

    alert("Bem-vindo ao jogo de adivinhção! \n Tente adivinhar o numero entre 1 e 100.")
    while (chute !== numeroSecreto){
        chute = Number(prompt("Digite seu palpite:"))
        tentativa++
        if(chute > numeroSecreto){
            alert('o numero secreto é menor, tente de novo')
        }
        else if(chute < numeroSecreto){
            alert('o numero secreto é maior, tente de novo')   
        }
        else{
            alert('parabens você acertou aqui está o seu numero de tentativas: '+tentativa)
        }
    }
}

jogoAdivinhacao()