let nome = prompt("Digite seu primeiro nome:");
let sobrenome = prompt("Digite seu sobrenome:");
while (nome.trim() === "" || sobrenome.trim() === "") {
    alert("Erro: Nome ou sobrenome não podem ficar em branco!");
    nome = prompt("Digite seu primeiro nome:");
    sobrenome = prompt("Digite seu sobrenome:");
}
alert("Bem-vindo(a), " + nome + " " + sobrenome + "!");