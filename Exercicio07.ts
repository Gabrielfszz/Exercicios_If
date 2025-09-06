// Declara a variável 'usuario' do tipo 'string' e a inicializa com o valor "admin".
let usuario: string = "admin";
// Declara a variável 'senha' do tipo 'string' e a inicializa com o valor "1234".
let senha: string = "1234";

// Inicia uma estrutura condicional que verifica a autenticação do usuário.
// O operador '&&' (E lógico) exige que AMBAS as condições sejam verdadeiras para o bloco 'if' ser executado.
// 1. 'usuario === "admin"': Verifica se a variável 'usuario' é estritamente igual à string "admin".
// 2. 'senha === "1234"': Verifica se a variável 'senha' é estritamente igual à string "1234".
if (usuario === "admin" && senha === "1234") {
    // Se ambas as condições forem verdadeiras, este bloco é executado.
    console.log("Login realizado com sucesso.");
} else {
    // Se uma ou ambas as condições forem falsas, este bloco é executado.
    console.log("Usuário ou senha inválidos.");
}