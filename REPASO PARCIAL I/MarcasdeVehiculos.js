// Vector con 10 marcas de vehículos
const marcas = [
    "Toyota", "Honda", "Ford", "Chevrolet", "BMW",
    "Mercedes", "Audi", "Volkswagen", "Hyundai", "Kia"
];

// a) Recorrer con for in
function recorrerForIn() {
    let salida = "<h3>Recorrido con for in</h3>";
    for (let indice in marcas) {
        salida += `${indice}: ${marcas[indice]}<br>`;
    }
    document.getElementById("resultado").innerHTML = salida;
}

// b) Recorrer con for of
function recorrerForOf() {
    let salida = "<h3>Recorrido con for of</h3>";
    for (let marca of marcas) {
        salida += `${marca}<br>`;
    }
    document.getElementById("resultado").innerHTML = salida;
}

// c) Recorrer con for tradicional
function recorrerForTradicional() {
    let salida = "<h3>Recorrido con for tradicional</h3>";
    for (let i = 0; i < marcas.length; i++) {
        salida += `${i}: ${marcas[i]}<br>`;
    }
    document.getElementById("resultado").innerHTML = salida;
}

// d) Recorrer de forma descendente con for tradicional
function recorrerForDescendente() {
    let salida = "<h3>Recorrido descendente</h3>";
    for (let i = marcas.length - 1; i >= 0; i--) {
        salida += `${i}: ${marcas[i]}<br>`;
    }
    document.getElementById("resultado").innerHTML = salida;
}