// Declara a variável 'a' do tipo 'number' e a inicializa com o valor 25.
let a: number = 25;
// Declara a variável 'b' do tipo 'number' e a inicializa com o valor 42.
let b: number = 42;

// Inicia uma cadeia de estruturas condicionais para comparar os dois números.
// Verifica se 'a' é maior que 'b'.
if (a > b) {
    // Se a condição acima for verdadeira, executa este bloco.
    console.log(`${a} é maior que ${b}.`);
// Se a primeira condição for falsa, verifica se 'b' é maior que 'a'.
} else if (b > a) {
    // Se esta condição for verdadeira, executa este bloco.
    console.log(`${b} é maior que ${a}.`);
// Se nenhuma das condições anteriores for verdadeira, significa que os números são iguais.
} else {
    // Executa este bloco final.
    console.log("Os números são iguais.");
}