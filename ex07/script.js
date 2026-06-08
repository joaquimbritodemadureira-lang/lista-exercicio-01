function calcularDesconto(){

let preco = Number(document.getElementById("preco").value);

let desconto = preco * 0.15;
let final = preco - desconto;

document.getElementById("resultado").innerHTML =
`Preço Final: R$ ${final.toFixed(2)}`;

}