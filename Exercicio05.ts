// Declara uma variável 'idadePessoa' do tipo 'number' e a inicializa com o valor 23.
let idadePessoa: number = 23;

// Inicia uma cadeia de estruturas condicionais (if-else if-else) para classificar a pessoa por faixa etária.
// Verifica se a idade é menor que 12.
if (idadePessoa < 12) {
    // Se a condição acima for verdadeira, imprime "Criança" e a verificação para por aqui.
    console.log("Criança");
// Se a primeira condição for falsa, verifica se a idade é menor que 18.
} else if (idadePessoa < 18) {
    // Se for verdadeira, imprime "Adolescente" e a verificação para.
    console.log("Adolescente");
// Se as condições anteriores forem falsas, verifica se a idade é menor que 60.
} else if (idadePessoa < 60) {
    // Se for verdadeira, imprime "Adulto". No nosso exemplo (idade 23), esta é a condição que será satisfeita.
    console.log("Adulto");
// Se nenhuma das condições acima for verdadeira (ou seja, a idade é 60 ou mais), este bloco é executado.
} else {
    console.log("Idoso");
}