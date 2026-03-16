const fs = require('fs');

const start = performance.now(); // Iniciar medición

// Leer archivo usando API nativa de Node
const csvData = fs.readFileSync('../data/estudiantes.csv', 'utf-8');
const lines = csvData.trim().split('\n');

let aprobados = 0;
let reprobados = 0;
const resultados = [];

for (let i = 1; i < lines.length; i++) {
    const [nombre, n1, n2, n3] = lines[i].split(',');
    
    const nota1 = parseFloat(n1);
    const nota2 = parseFloat(n2);
    const nota3 = parseFloat(n3);
    
    const promedio = parseFloat(((nota1 + nota2 + nota3) / 3).toFixed(2));
    const estado = promedio >= 7.0 ? "Aprobado" : "Reprobado";
    
    if (estado === "Aprobado") aprobados++;
    else reprobados++;
    
    resultados.push({ nombre, nota1, nota2, nota3, promedio, estado });
}

const end = performance.now();
const tiempoMs = parseFloat((end - start).toFixed(2));

const output = {
    runtime: "node",
    tiempoMs: tiempoMs,
    totalEstudiantes: resultados.length,
    aprobados: aprobados,
    reprobados: reprobados,
    resultados: resultados
};

// Escribir archivo JSON
fs.writeFileSync('../output/resultado-node.json', JSON.stringify(output, null, 2));

console.log(`Tiempo total: ${tiempoMs} ms`);
console.log(`Total aprobados: ${aprobados}`);
console.log(`Total reprobados: ${reprobados}`);