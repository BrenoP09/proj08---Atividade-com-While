let saldo = prompt("Digite seu saldo atual");
let saque = Number(prompt("Saldo disponível: R$ " + saldo + "\nQuanto deseja sacar?"));
while (saldo > 0) {
    if (saque > saldo) {
        alert("Saldo insuficiente! Você tentou sacar R$ " + saque + ", mas tem apenas R$ " + saldo);
    } else {
        saldo -= saque;
        alert("Saque realizado com sucesso! Saldo restante: R$ " + saldo);
    }
    if (saldo > 0) {
        saque = Number(prompt("Digite o valor do próximo saque:"));
    }
}
alert("Sessão encerrada. Saldo zerado ou conta encerrada.");