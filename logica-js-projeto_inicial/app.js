alert("Boas vindas ao jogos do número secreto!");
let numeroMaximo = 5000;
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
console.log("O número secreto é: " + numeroSecreto);
let chute;
let tentativas = 1;

//Enquanto chute for diferente do número secreto, continue pedindo um novo número
while(chute != numeroSecreto){
    chute = prompt (`Digite um número de 1 até ${numeroMaximo}`);

    // Se o chute for igual ao número secreto, o jogador vence
    if (chute == numeroSecreto) {
        break;
    }else{
        alert("Você errou :(");
            if (chute > numeroSecreto){
            alert("O número secreto é menor que " + chute);
        }else{
            alert("O número secreto é maior que " + chute);
        }
        tentativas++;
    }
}

// Tentativas é maior do que 1? Se sim é tentativas, se não é tentativa.
let tentativaPalavra = tentativas > 1 ? "tentativas" : "tentativa";
alert((`Parabéns! Você acertou o número secreto ${numeroSecreto}! com ${tentativas} ${tentativaPalavra}.`));