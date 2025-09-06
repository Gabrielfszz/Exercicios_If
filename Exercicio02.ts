// Declara uma variável 'valor' do tipo 'number' e a inicializa com 23.
let valor: number = 23;

// Inicia uma estrutura condicional para verificar se o valor é par ou ímpar.
// A expressão 'valor % 2' calcula o resto da divisão de 'valor' por 2.
// '=== 0' compara se o resultado dessa operação é estritamente igual a 0.
if (valor % 2 === 0) {
    // Se a condição for verdadeira (o resto é 0), este bloco é executado.
    console.log(`${valor} é par.`);
} else {
    // Se a condição for falsa (o resto não é 0), este bloco é executado.
    console.log(`${valor} é ímpar.`);
}