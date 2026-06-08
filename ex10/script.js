function calcularSalario(){

let horas = Number(document.getElementById("horas").value);

let valorHora = Number(document.getElementById("valorHora").value);

let bruto = horas * valorHora;

let imposto = bruto * 0.08;

let liquido = bruto - imposto;

document.getElementById("resultado").innerHTML =
`Salário Líquido: R$ ${liquido.toFixed(2)}`;

}