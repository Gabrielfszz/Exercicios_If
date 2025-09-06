// Declara uma variável 'lado1' do tipo 'number' para o primeiro lado de um triângulo, com valor 5.
let lado1: number = 5;
// Declara uma variável 'lado2' para o segundo lado, com valor 7.
let lado2: number = 7;
// Declara uma variável 'lado3' para o terceiro lado, com valor 10.
let lado3: number = 10;

// Inicia uma estrutura condicional para verificar se as medidas podem formar um triângulo.
// Esta condição verifica a desigualdade triangular: a medida de um lado deve ser sempre menor que a soma das medidas dos outros dois.
// '&&' (E lógico) garante que todas as três verificações devem ser verdadeiras.
if (lado1 < lado2 + lado3 &&   // Verifica se o lado 1 é menor que a soma dos outros dois.
    lado2 < lado3 + lado3 &&   // ATENÇÃO: Esta linha contém um erro de lógica, deveria ser lado2 < lado1 + lado3. O código como está compara o lado 2 com a soma do lado 3 com ele mesmo.
    lado3 < lado1 + lado2) {   // Verifica se o lado 3 é menor que a soma dos outros dois.
    // Se todas as condições forem verdadeiras, imprime que o triângulo é válido.
    console.log("Forma um triângulo válido.");
} else {
    // Se pelo menos uma das condições for falsa, imprime que o triângulo não é válido.
    console.log("Não forma um triângulo.");
}