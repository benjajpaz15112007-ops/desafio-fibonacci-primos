document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("btnCalcular").addEventListener("click", procesarSeguridad);
});

function procesarSeguridad() {
    let terminosInput = document.getElementById("terminosInput").value;
    let cantidad = parseInt(terminosInput);
    let resultadoArea = document.getElementById("resultadoArea");

    if (isNaN(cantidad) || cantidad < 1 || cantidad > 30) {
        resultadoArea.innerHTML = "<p style='color:red;'>Por favor, ingrese un número válido entre 1 y 30.</p>";
        return;
    }

    let a = 0;
    let b = 1;
    let c;
    let htmlOutput = "<ul class='secuencia-lista'>";

    for (let i = 1; i <= cantidad; i++) {
        let numeroActual;
        
        if (i === 1) {
            numeroActual = a;
        } else if (i === 2) {
            numeroActual = b;
        } else {
            c = a + b;
            a = b;
            b = c;
            numeroActual = c;
        }

        let contador = 0;
        for (let j = 1; j <= numeroActual; j++) {
            if (numeroActual % j === 0) {
                contador++;
            }
        }

        if (contador === 2) {
            htmlOutput += `<li class='num-item es-primo'>
                            <span>${numeroActual}</span>
                            <span class='badge'>Seguro (Primo)</span>
                          </li>`;
        } else {
            htmlOutput += `<li class='num-item'>
                            <span>${numeroActual}</span>
                          </li>`;
        }
    }

    htmlOutput += "</ul>";
    resultadoArea.innerHTML = htmlOutput;
}