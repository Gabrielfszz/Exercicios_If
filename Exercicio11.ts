// Declara a variável 'dia' do tipo 'number' e a inicializa com o valor 3.
let dia: number = 3;

// Inicia uma cadeia de condicionais para classificar o dia.
// A primeira condição usa o operador '&&' (E) para verificar se 'dia' está no intervalo de 1 a 5, inclusive.
if (dia >= 1 && dia <= 5) {
    // Se a condição for verdadeira, imprime "Dia útil".
    console.log("Dia útil");
// Se a primeira condição for falsa, esta é verificada.
// Usa o operador '||' (OU) para checar se 'dia' é igual a 6 OU igual a 7.
} else if (dia === 6 || dia === 7) {
    // Se uma das condições acima for verdadeira, imprime "Final de semana".
    console.log("Final de semana");
// Se nenhuma das condições anteriores for satisfeita.
} else {
    // Imprime uma mensagem de erro para qualquer número que não esteja entre 1 e 7.
    console.log("Número inválido para dia.");
}    