function calcularConta(){

let conta = Number(document.getElementById("conta").value);

let gorjeta = conta * 0.10;

let total = conta + gorjeta;

document.getElementById("resultado").innerHTML =
`Total: R$ ${total.toFixed(2)}`;

}