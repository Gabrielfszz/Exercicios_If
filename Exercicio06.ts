// Declara a variável 'materia' do tipo 'string' e a inicializa com "Matemática".
let materia: string = "Matemática";
// Declara a variável 'notaFinal' do tipo 'number' e a inicializa com o valor 8.
let notaFinal: number = 8;
// Declara a variável 'faltas' do tipo 'number' e a inicializa com o valor 12.
let faltas: number = 12;

// Inicia uma estrutura condicional que avalia duas condições simultaneamente com o operador '&&' (E lógico).
// A condição geral só será verdadeira se AMBAS as sub-condições ('notaFinal >= 7' E 'faltas <= 10') forem verdadeiras.
if (notaFinal >= 7 && faltas <= 10) {
    // Este bloco é executado se o aluno tiver nota maior ou igual a 7 E faltas menores ou iguais a 10.
    console.log(`Aprovado em ${materia}.`);
} else {
    // Este bloco é executado se PELO MENOS UMA das condições for falsa.
    // No exemplo, 'faltas' (12) é maior que 10, então a segunda condição é falsa, resultando na reprovação.
    console.log(`Reprovado em ${materia}.`);
}