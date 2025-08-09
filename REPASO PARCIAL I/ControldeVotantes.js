let datos = {
    HUEHUETENANGO: { total: 0, mayores: 0, menores: 0, sumaEdades: 0 },
    QUETZALTENANGO: { total: 0, mayores: 0, menores: 0, sumaEdades: 0 },
    GUATEMALA: { total: 0, mayores: 0, menores: 0, sumaEdades: 0 }
};

let departamentosValidos = ["HUEHUETENANGO", "QUETZALTENANGO", "GUATEMALA"];

while (true) {
    let depto = prompt("Ingrese el departamento (HUEHUETENANGO, QUETZALTENANGO, GUATEMALA o SALIR):");
    if (!depto) continue; // Si cancela o deja vacío, vuelve a preguntar
    depto = depto.toUpperCase().trim();

    if (depto === "SALIR") break;

    if (!departamentosValidos.includes(depto)) {
        alert("Departamento inválido. Intente nuevamente.");
        continue;
    }

    let edad = parseInt(prompt("Ingrese la edad:"));
    if (isNaN(edad) || edad < 0) {
        alert("Edad inválida. Intente nuevamente.");
        continue;
    }

    // Registro en contadores
    datos[depto].total++;
    datos[depto].sumaEdades += edad;

    if (edad >= 18) {
        datos[depto].mayores++;
        alert("Puede votar.");
    } else {
        datos[depto].menores++;
        alert("No puede votar.");
    }
}

// Calcular promedios
function promedio(edadesSum, total) {
    return total > 0 ? (edadesSum / total).toFixed(2) : 0;
}

let totalGeneral = datos.HUEHUETENANGO.total + datos.QUETZALTENANGO.total + datos.GUATEMALA.total;
let sumaEdadesGeneral = datos.HUEHUETENANGO.sumaEdades + datos.QUETZALTENANGO.sumaEdades + datos.GUATEMALA.sumaEdades;

// Mostrar resultados en la página
document.getElementById("resultados").innerHTML = `
    <h2>Estadísticas:</h2>
    <p>1. Huehuetenango: ${datos.HUEHUETENANGO.total} ciudadanos</p>
    <p>2. Quetzaltenango: ${datos.QUETZALTENANGO.total} ciudadanos</p>
    <p>3. Guatemala: ${datos.GUATEMALA.total} ciudadanos</p>
    <p>4. Huehuetenango mayores de edad: ${datos.HUEHUETENANGO.mayores}</p>
    <p>5. Quetzaltenango mayores de edad: ${datos.QUETZALTENANGO.mayores}</p>
    <p>6. Guatemala mayores de edad: ${datos.GUATEMALA.mayores}</p>
    <p>7. Huehuetenango menores de edad: ${datos.HUEHUETENANGO.menores}</p>
    <p>8. Quetzaltenango menores de edad: ${datos.QUETZALTENANGO.menores}</p>
    <p>9. Guatemala menores de edad: ${datos.GUATEMALA.menores}</p>
    <p>10. Promedio de edades Huehuetenango: ${promedio(datos.HUEHUETENANGO.sumaEdades, datos.HUEHUETENANGO.total)}</p>
    <p>11. Promedio de edades Quetzaltenango: ${promedio(datos.QUETZALTENANGO.sumaEdades, datos.QUETZALTENANGO.total)}</p>
    <p>12. Promedio de edades Guatemala: ${promedio(datos.GUATEMALA.sumaEdades, datos.GUATEMALA.total)}</p>
    <p>13. Promedio general: ${promedio(sumaEdadesGeneral, totalGeneral)}</p>
`;
