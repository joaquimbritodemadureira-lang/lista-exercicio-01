function converterTemperatura(){

let celsius = Number(document.getElementById("celsius").value);

let fahrenheit = (celsius * 9/5) + 32;

document.getElementById("resultado").innerHTML =
`${fahrenheit.toFixed(2)} °F`;

}