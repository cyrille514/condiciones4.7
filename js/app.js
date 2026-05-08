function calcular() {
    const dividendo = parseInt(document.getElementById('dividendo').value);
    const divisor = parseInt(document.getElementById('divisor').value);
    const display = document.getElementById('resultado');

    if (divisor < 2 || divisor > 7 || isNaN(divisor)) {
        display.innerHTML = "Error: El divisor debe estar entre 2 y 7!";
        display.style.color = "blue";
    } else if (isNaN(dividendo)) {
        display.innerHTML = "Introduce un dividendo válido.";
    } else {
        display.style.color = "black";
        // Comprobamos si el resto es cero
        if (dividendo % divisor === 0) {
            display.innerHTML = `Sí, ${dividendo} es múltiplo de ${divisor}.`;
        } else {
            display.innerHTML = `No, ${dividendo} no es múltiplo de ${divisor}.`;
        }
    }
}

