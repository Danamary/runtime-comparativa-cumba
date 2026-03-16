// bun/index.ts
const start = performance.now(); // 

// 1. Leer archivo usando API nativa de Bun 
const file = Bun.file('../data/estudiantes.csv');
const csvData = await file.text(); // 
const lines = csvData.trim().split('\n'); 

let aprobados = 0;
let reprobados = 0;
const resultados = [];

// 2. Procesar datos
for (let i = 1; i < lines.length; i++) {
    const [nombre, n1, n2, n3] = lines[i].split(',');
    
    const nota1 = parseFloat(n1);
    const nota2 = parseFloat(n2);
    const nota3 = parseFloat(n3);
    
    // Calcular promedio
    const promedio = parseFloat(((nota1 + nota2 + nota3) / 3).toFixed(2));
    const estado = promedio >= 7.0 ? "Aprobado" : "Reprobado"; // [cite: 108]
    
    if (estado === "Aprobado") aprobados++;
    else reprobados++;
    
    resultados.push({ nombre, nota1, nota2, nota3, promedio, estado });
}

const end = performance.now();
const tiempoMs = parseFloat((end - start).toFixed(2));

// 3. Estructurar JSON de salida
const output = {
    runtime: "bun", // Campo runtime específico
    tiempoMs: tiempoMs,
    totalEstudiantes: resultados.length,
    aprobados: aprobados, 
    reprobados: reprobados, 
    resultados: resultados
};

// 4. Escribir archivo JSON nativo de Bun 
await Bun.write('../output/resultado-bun.json', JSON.stringify(output, null, 2)); // 

// 5. Imprimir resultados [cite: 110]
console.log(`Tiempo total: ${tiempoMs} ms`);
console.log(`Total aprobados: ${aprobados}`);
console.log(`Total reprobados: ${reprobados}`);