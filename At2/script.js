let soma = 0;
let contador = 0;
let nota = Number(prompt("Digite uma nota de 0 a 10 (ou um número negativo para sair):"));
while (nota >= 0) {
    if (nota <= 10) {
        soma += nota;
        contador++;
    } else {
        alert("Nota inválida! Digite apenas valores entre 0 e 10.");
    }
    nota = Number(prompt("Digite a próxima nota (ou um número negativo para sair):"));
}
if (contador > 0) {
    let media = soma / contador;
    alert("A média das notas é: " + media.toFixed(2));
} else {
    alert("Nenhuma nota válida foi digitada.");
}