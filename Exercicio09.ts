// Declara uma variável 'senhaNova' do tipo 'string' e a inicializa com "abc12345".
let senhaNova: string = "abc12345";

// Inicia uma estrutura condicional para verificar a força da senha com base no seu comprimento.
// 'senhaNova.length' retorna o número de caracteres na string (neste caso, 8).
// A condição verifica se o comprimento é maior ou igual a 8.
if (senhaNova.length >= 8) {
    // Se a condição for verdadeira, o código neste bloco é executado.
    console.log("Senha forte.");
} else {
    // Se a condição for falsa (comprimento menor que 8), o código neste bloco é executado.
    console.log("Senha fraca. Deve ter 8 ou mais caracteres.");
}