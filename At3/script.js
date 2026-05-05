let total = 0;
let valorCompra = Number(prompt("Digite o valor do produto (ou 0 para encerrar):"));
while (valorCompra !== 0) {
    if (valorCompra > 0) {
        total += valorCompra;
    }
    valorCompra = Number(prompt("Digite o próximo valor (ou 0 para encerrar):"));
}
alert("O total da sua compra é: R$ " + total.toFixed(2));