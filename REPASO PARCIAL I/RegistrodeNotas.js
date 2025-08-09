// Variables para contar y sumar según rango
let count0_40 = 0, sum0_40 = 0;
let count41_70 = 0, sum41_70 = 0;
let count71_100 = 0, sum71_100 = 0;

const totalNotas = 15;

for (let i = 1; i <= totalNotas; i++) {
    let curso = prompt(`Ingrese el nombre del curso #${i}:`);
    let nota = parseFloat(prompt(`Ingrese la nota del curso "${curso}":`));

    if (nota >= 0 && nota <= 40) {
        count0_40++;
        sum0_40 += nota;
    } else if (nota >= 41 && nota <= 70) {
        count41_70++;
        sum41_70 += nota;
    } else if (nota >= 71 && nota <= 100) {
        count71_100++;
        sum71_100 += nota;
    } else {
        alert("⚠️ Nota fuera de rango (0-100). No se contabiliza.");
    }
}

// Totales
let totalIngresadas = count0_40 + count41_70 + count71_100;
let sumaTotal = sum0_40 + sum41_70 + sum71_100;

// Promedios
let promedio71_100 = count71_100 > 0 ? (sum71_100 / count71_100).toFixed(2) : 0;
let promedioTotal = totalIngresadas > 0 ? (sumaTotal / totalIngresadas).toFixed(2) : 0;

// Mostrar resultados
document.write(`<h2>Resultados</h2>`);
document.write(`<p>Notas entre 0 y 40: ${count0_40} (Suma: ${sum0_40})</p>`);
document.write(`<p>Notas entre 41 y 70: ${count41_70} (Suma: ${sum41_70})</p>`);
document.write(`<p>Notas entre 71 y 100: ${count71_100} (Suma: ${sum71_100})</p>`);
document.write(`<p>Total de notas ingresadas: ${totalIngresadas}</p>`);
document.write(`<p>Suma de todas las notas: ${sumaTotal}</p>`);
document.write(`<p>Promedio de notas entre 71 y 100: ${promedio71_100}</p>`);
document.write(`<p>Promedio total: ${promedioTotal}</p>`);
