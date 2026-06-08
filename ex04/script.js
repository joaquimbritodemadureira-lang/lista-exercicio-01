function converter(){

let reais = Number(document.getElementById("reais").value);

let dolar = reais / 5;

document.getElementById("resultado").innerHTML =
`US$ ${dolar.toFixed(2)}`;

}