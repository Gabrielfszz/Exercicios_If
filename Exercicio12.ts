// Declara a variável 'notaAluno' do tipo 'number' e a inicializa com o valor 82.
let notaAluno: number = 82;

// Inicia uma cadeia de estruturas condicionais para atribuir um conceito com base na nota.
// Verifica se a nota é maior ou igual a 90.
if (notaAluno >= 90) {
    // Se a condição acima for verdadeira, imprime "Conceito A".
    console.log("Conceito A");
// Se a primeira condição for falsa, verifica se a nota é maior ou igual a 80.
} else if (notaAluno >= 80) {
    // Se a condição for verdadeira, imprime "Conceito B".
    console.log("Conceito B");
// Se as condições anteriores forem falsas, verifica se a nota é maior ou igual a 70.
} else if (notaAluno >= 70) {
    // Se a condição for verdadeira, imprime "Conceito C".
    console.log("Conceito C");
// Se as condições anteriores forem falsas, verifica se a nota é maior ou igual a 60.
} else if (notaAluno >= 60) {
    // Se a condição for verdadeira, imprime "Conceito D".
    console.log("Conceito D");
// Se nenhuma das condições acima for verdadeira (nota < 60), este bloco final é executado.
} else {
    // Imprime "Conceito F".
    console.log("Conceito F");
}