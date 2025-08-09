function mostrarDias() {
    let mes = parseInt(prompt("Ingrese el número del mes (1-12):"));
    let anio = parseInt(prompt("Ingrese el año:"));

    if (isNaN(mes) || isNaN(anio) || mes < 1 || mes > 12) {
        document.getElementById("resultado").innerHTML = "Mes o año inválido.";
        return;
    }

    let nombresMeses = [
        "enero", "febrero", "marzo", "abril", "mayo", "junio",
        "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
    ];

    let DiasdelMes;
    if (mes === 2) { 
        if ((anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0)) {
            DiasdelMes = 29;
        } else {
            DiasdelMes = 28;
        }
    } else if ([4, 6, 9, 11].includes(mes)) {
        DiasdelMes = 30;
    } else {
        DiasdelMes = 31;
    }

    document.getElementById("resultado").innerHTML = 
        `${nombresMeses[mes - 1]} tiene ${DiasdelMes} días.`;
}
