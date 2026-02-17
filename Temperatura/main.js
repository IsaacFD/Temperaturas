function convertir() {

    // Para obtener el valor del input del html 
    let celsius = document.getElementById("celsius").value;

    // Para convertir celcius a numero
    celsius = Number(celsius);

    // Validar si es un número(isNAN)
    if (isNaN(celsius)) {
        console.log("Error: Ingresa un número válido");
        return;
    }

    // Convertimos las temperaturas
    let kelvin = celsius + 273.15;// De celsius a kelvin
    let fahrenheit = (celsius * 9/5) + 32;// De celsius a fahrenheit

    // Mostrar resultados en consola
    console.log("Grados Kelvin: " + kelvin);
    console.log("Grados Fahrenheit: " + fahrenheit);

}// Convertir
