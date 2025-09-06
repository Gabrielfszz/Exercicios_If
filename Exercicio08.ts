// Declara uma variável 'idadeCliente' do tipo 'number' e a inicializa com o valor 65.
let idadeCliente: number = 65;

// Inicia uma estrutura condicional para verificar se o cliente tem direito a um desconto com base na idade.
// A condição 'idadeCliente >= 60' checa se o valor da idade é maior ou igual a 60.
if (idadeCliente >= 60) {
    // Se a condição for verdadeira, o código neste bloco é executado.
    console.log("Cliente tem direito a desconto.");
} else {
    // Se a condição for falsa (idade menor que 60), o código neste bloco é executado.
    console.log("Cliente não tem desconto.");
}