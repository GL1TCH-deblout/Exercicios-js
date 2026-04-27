function Conversor() {
    var celsius = document.getElementById("celsius").value;
    var fahrenheit = document.getElementById("fahrenheit").value;
    var kelvin = document.getElementById("kelvin").value;
    var resultado = document.getElementById("resultado");

    if (celsius !== "") {
        var c = Number(celsius);
        var f = (c * 9 / 5) + 32;        
        var k = c + 273.15;              
        document.getElementById("fahrenheit").value = f.toFixed(2);
        document.getElementById("kelvin").value = k.toFixed(2);
        resultado.innerHTML = c + "°C = " + f.toFixed(2) + "°F = " + k.toFixed(2) + "K";
    } else if (fahrenheit !== "") {
        var f = Number(fahrenheit);
        var c = (f - 32) * 5 / 9;        
        var k = (f - 32) * 5 / 9 + 273.15; 
        document.getElementById("celsius").value = c.toFixed(2);
        document.getElementById("kelvin").value = k.toFixed(2);
        resultado.innerHTML = f + "°F = " + c.toFixed(2) + "°C = " + k.toFixed(2) + "K";
    } else if (kelvin !== "") {
        var k = Number(kelvin);
        var c = k - 273.15;              
        var f = (k - 273.15) * 9 / 5 + 32; 

        document.getElementById("celsius").value = c.toFixed(2);
        document.getElementById("fahrenheit").value = f.toFixed(2);
        resultado.innerHTML = k + "K = " + c.toFixed(2) + "°C = " + f.toFixed(2) + "°F";
    } else {
        resultado.innerHTML = "Por favor, preencha pelo menos um campo!";
    }
}