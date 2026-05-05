let Positivo= Number(prompt("Digite um numero positivo:"));
while (isNaN(Positivo)  || Positivo <= 0) {
Positivo = prompt("Erro, digite apenas NÚMEROS POSITIVOS, digite:");}
alert('Obrigado por digitar o número positivo!');