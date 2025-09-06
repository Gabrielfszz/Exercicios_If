// Declara uma variável 'temperatura' do tipo 'number' e a inicializa com o valor 23.
let temperatura: number = 23;

// Inicia uma cadeia de condicionais para classificar o clima com base na temperatura.
// Verifica se a temperatura é menor que 15.
if (temperatura < 15) {
    // Se a condição for verdadeira, imprime "Está frio.".
    console.log("Está frio.");
// Se a primeira condição for falsa, verifica se a temperatura é menor ou igual a 25.
} else if (temperatura <= 25) {
    // Se a condição for verdadeira, imprime "Clima agradável.".
    console.log("Clima agradável.");
// Se nenhuma das condições anteriores for verdadeira (ou seja, a temperatura é maior que 25).
} else {
    // Executa este bloco e imprime "Está quente.".
    console.log("Está quente.");
}