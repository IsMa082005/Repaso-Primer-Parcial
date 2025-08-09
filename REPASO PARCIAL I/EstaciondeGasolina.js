function calcularTotal() {
    let clave = document.getElementById("clave").value;
    let litros = parseFloat(document.getElementById("litros").value);
    let precioLitro;
    
    if (isNaN(litros) || litros <= 0) {
        document.getElementById("resultado").innerHTML = "Por favor, ingrese una cantidad de litros.";
        return;
    }

    switch (clave) {
        case "A":
            precioLitro = 7.00;
            break;
        case "B":
            precioLitro = 7.50;
            break;
        case "C":
            precioLitro = 5.00;
            break;
        default:
            document.getElementById("resultado").innerHTML = "Clave de gasolina inválida.";
            return;
    }

    let total = litros * precioLitro;
    document.getElementById("resultado").innerHTML = `Total a pagar: $${total.toFixed(2)}`;
}
