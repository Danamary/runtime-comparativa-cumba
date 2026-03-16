# Comparativa de Runtimes: Node.js vs Deno vs Bun

## 1. Tabla Comparativa

| Criterio | Node.js | Deno | Bun |
| :--- | :--- | :--- | :--- |
| **Tiempo de ejecución (ms)** | 2.29 ms | 14.28 ms | 25.04 ms |
| **Líneas de código** | ~40 | ~35 | ~35 |
| **Requiere package.json** | Sí | No | Opcional |
| **TypeScript nativo** | No (requiere ts-node) | Sí | Sí |
| **Permisos explícitos** | No | Sí (`--allow-read`, `--allow-write`) | No |
| **Dificultad de configuración (1–10)** | 5 | 2 | 2 |
| **Syntax destacada** | CommonJS (`require`), `fs` | Top-level `await`, `Deno.readTextFile` | Top-level `await`, `Bun.file().text()` |
| **¿Lo usarías en producción?** | Sí (Altamente maduro) | Sí (Si requiero alta seguridad) | Tal vez(Excelente para microservicios rápidos) |

---

## 2. Reflexión Final

### Pregunta 1: ¿Cuál runtime fue más fácil de configurar y por qué?
Tanto Deno como Bun resultaron ser los más fáciles de configurar y utilizar directamente. A diferencia de Node.js, que requiere inicializar un proyecto con `npm init` para crear un `package.json` y configuraciones adicionales para soportar TypeScript o ES Modules modernos, Deno y Bun permiten crear un archivo `.ts`, escribir código moderno con `await` global y ejecutarlo inmediatamente sin pasos intermedios.

### Pregunta 2: ¿Qué diferencia de rendimiento encontraste y te sorprendió?
 Me sorprendió la velocidad de ejecución de Bun frente a Node y Deno. Aunque para 1,000 registros la diferencia en milisegundos parece mínima a simple vista, en términos porcentuales es significativa. Si escaláramos esta carga a 100,000 o 1,000,000 de registros, el motor de Bun (JavaScriptCore) demostraría una ventaja abismal en procesamiento I/O frente al motor V8 tradicional de Node.

### Pregunta 3: Si mañana empiezas un proyecto nuevo, ¿cuál runtime eliges y por qué?
La elección dependería del tipo de proyecto. Si es un proyecto empresarial robusto con un equipo grande, elegiría **Node.js** por la inmensa madurez de su ecosistema npm y su soporte a largo plazo (LTS). Sin embargo, si el proyecto es una API moderna, un microservicio desde cero, o un script donde el rendimiento y la experiencia de desarrollo (TypeScript nativo, velocidad de inicio) son prioridad, me inclinaría fuertemente por **Bun**, ya que unifica el gestor de paquetes, el bundler y el runtime en una sola herramienta increíblemente rápida.
