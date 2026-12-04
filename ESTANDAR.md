# Estándar de codificación - Equipo 7
Lenguaje(s) del proyecto formativo: HTML5, CSS3, JavaScript, PostgreSQL y Nginx.

## 1. Nombrado

1. **¿Español o inglés?**
   La regla de oro es no mezclar idiomas (cero Spanglish). Evita combinaciones como `getUsuario()`, `crearUser()` o `btn_save_datos`.
   - **Opción recomendada para proyecto formativo:** Español en todo el código de negocio (variables, funciones, tablas y campos), ya que coincide con los requerimientos y la documentación académica.
   - **Regla obligatoria en español:** Nunca usar tildes, diéresis, espacios ni la letra `ñ` en identificadores (ej. usar `descripcion`, `anio`, `contrasena`, `telefono`).

2. **Convenciones de nombrado**

| Elemento | Convención | Ejemplo (Español) | Regla clave |
|----------|------------|-------------------|-------------|
| Variables (JS) | `camelCase` | `totalDestinos`, `correoProveedor` | Sustantivos claros que indiquen qué guardan. |
| Funciones / Métodos (JS) | `camelCase` | `filtrarDestinos()`, `cargarMapa()` | Empezar siempre con un verbo de acción. |
| Clases (JS) | `PascalCase` | `DestinoTuristico`, `ConexionDB` | Sustantivos en singular. |
| Constantes (JS) | `UPPER_SNAKE_CASE` | `MAX_INTENTOS`, `DB_HOST` | Todo en mayúsculas separado por guion bajo. |
| Archivos de clases (JS) | `PascalCase` | `DestinoTuristico.js` | Mismo nombre exacto que la clase. |
| Otros archivos (HTML, CSS, JS) | `kebab-case` | `detalle-destino.html`, `estilos-base.css`, `mapa-huila.js` | Todo en minúsculas separado por guion medio. |
| Carpetas | `kebab-case` (minúsculas) | `src/`, `assets/img/`, `views/destinos/` | Sin mayúsculas ni espacios (evita errores en servidores Linux/Nginx). |
| Tablas de BD (PostgreSQL) | `snake_case` (plural) | `destinos`, `proveedores`, `categorias_turisticas` | Todo en minúsculas y en plural. |
| Campos de BD (PostgreSQL) | `snake_case` (singular) | `id_destino`, `fecha_creacion`, `nombre_lugar` | Minúsculas; llaves primarias como `id` o `id_tabla`, foráneas como `id_tabla_referenciada`. |
| Clases e IDs (HTML5 / CSS3) | `kebab-case` | `.tarjeta-destino`, `#btn-contactar` | Minúsculas y nombres que describan la función, no el color (`.btn-primario` en vez de `.btn-azul`). |

3. **Reglas rápidas de calidad**
   - **Sin abreviaturas confusas:** Escribe `fechaRegistro` en lugar de `fecReg` o `fr`. Solo se permiten abreviaturas universales como `id`, `url`, `html` o `db`.
   - **Booleanos como pregunta:** Las variables o funciones que devuelven `true`/`false` deben empezar con prefijos como `es`, `tiene` o `esta` (ej. `esVerificado`, `tieneUbicacion()`, `estaActivo`).
   - **Consistencia en llaves de BD:** Si la tabla `proveedores` tiene como llave primaria `id_proveedor`, todas las tablas que se relacionen con ella deben usar el mismo nombre `id_proveedor` como llave foránea.

## 2. Formato

### Indentación
- Se usan **espacios**, no tabulaciones.
- **4 espacios** por nivel en JavaScript y SQL (**2 espacios** en HTML, CSS y JSON).
- Configurar el editor para respetar `.editorconfig`.

### Comillas
- **Comillas simples** (`'texto'`) para cadenas en JavaScript y PostgreSQL.
- **Comillas dobles** (`"texto"`) en los atributos de HTML.
- En JavaScript se usan comillas dobles o template literals (`` `texto` ``) solo cuando la cadena lleva una comilla simple dentro o variables interpoladas.

### Largo máximo de línea
- Máximo **100 caracteres** por línea.
- Si una línea es más larga, se divide en varias líneas con la misma indentación.

### Llaves
- La llave de apertura va en la **misma línea** de la instrucción (`if`, `for`, `function`).
- La llave de cierre va en una línea aparte, alineada con el inicio de la instrucción.
- Siempre se usan llaves, aunque el bloque tenga una sola línea.

## 3. Comentarios y documentación

1. **Cuándo comentar**
   La regla general es que el código explica *qué* hace (mediante buenos nombres) y los comentarios explican *por qué* se hizo así.
   - **En JavaScript:**
     - **Sí comentar:** Reglas de negocio no obvias, configuración de mapas (Leaflet / Google Maps), soluciones temporales (`// FIXME:`) y tareas pendientes (`// TODO:`).
     - **No comentar:** Código obvio (`// Suma 1 al contador`), código muerto o comentado (para eso está Git) ni credenciales.
   - **En PostgreSQL:**
     - **Sí comentar:** Consultas complejas con múltiples `JOIN`, subconsultas, triggers o funciones, explicando qué problema resuelven o qué regla de integridad protegen.
   - **En HTML5 y CSS3:**
     - **Sí comentar:** Únicamente para separar secciones grandes en plantillas largas (ej. `<!-- Sección de filtros -->`) o justificar reglas CSS inusuales (ej. `/* z-index alto para quedar sobre el mapa de Leaflet */`).

2. **Cómo documentar funciones y scripts**

| Tecnología | Estándar | Qué documentar obligatoriamente |
|------------|----------|---------------------------------|
| JavaScript | JSDoc | Funciones reutilizables, peticiones `fetch`, manejo del mapa y lógica de negocio. |
| PostgreSQL | Comentarios SQL (`--` / `/* */`) | Encabezado de scripts `.sql`, funciones, vistas y triggers. |
| HTML5 / CSS3 | Comentarios de bloque | Solo inicio de secciones principales o componentes reutilizables. |

**Ejemplo en JavaScript (JSDoc):**
```javascript
/**
 * Filtra los destinos turísticos por categoría seleccionada.
 *
 * @param {Array<Object>} destinos - Lista completa de destinos del Huila.
 * @param {string} categoria - Categoría a filtrar ('natural', 'cultural', 'gastronomico').
 * @returns {Array<Object>} Lista de destinos que coinciden con la categoría.
 */
function filtrarDestinosPorCategoria(destinos, categoria) {
    return destinos.filter((destino) => destino.categoria === categoria);
}
```

**Ejemplo en PostgreSQL:**
```sql
/*
 * Script: schema.sql
 * Descripción: Crea las tablas base y relaciones del sistema HuilaTour Conecta.
 * Motor: PostgreSQL | Codificación: UTF8
 */
```

3. **Qué debe tener el README**
   El archivo `README.md` en la raíz del repositorio debe incluir:
   - **Nombre y descripción del proyecto:** Qué hace la aplicación y qué problema resuelve.
   - **Tecnologías utilizadas:** Lista de tecnologías del proyecto (HTML5, CSS3, JavaScript, PostgreSQL, Nginx, Figma, Leaflet / Google Maps).
   - **Integrantes:** Nombres y usuarios de GitHub del equipo.
   - **Cómo clonar el repositorio:** Comandos claros para obtener el proyecto en local.

## 4. Estructura de carpetas

```text
proyecto-huilatour/
├── public/                     # Raíz pública servida por Nginx
│   ├── assets/                 # Recursos estáticos del frontend
│   │   ├── css/                # Hojas de estilo propias y librerías
│   │   ├── js/                 # Scripts de interacción, mapas y validaciones
│   │   └── img/                # Logotipos, íconos e imágenes de destinos
│   ├── views/                  # Páginas HTML organizadas por módulo
│   │   ├── destinos/           # Catálogo y detalle de atractivos turísticos
│   │   └── proveedores/        # Información y contacto de proveedores
│   └── index.html              # Página principal
├── database/                   # Scripts de base de datos PostgreSQL
│   ├── schema.sql              # Estructura de tablas, llaves y relaciones
│   └── seeds.sql               # Datos iniciales de prueba
├── nginx/                      # Archivos de configuración de Nginx
│   └── default.conf            # Configuración del servidor web
├── .editorconfig               # Estandarización automática de formato en el editor
├── .gitignore                  # Exclusión de archivos locales, logs y credenciales
├── ESTANDAR.md                 # Estándar de codificación del equipo
└── README.md                   # Documentación general del proyecto
```

## 5. Git: ramas, commits y pull requests

### Nombres de ramas
- Formato: `tipo/descripcion-corta`, en minúsculas y separando palabras con guiones.
- Tipos permitidos:
  - `feature/` para nuevas funciones o archivos
  - `fix/` para corregir errores
  - `docs/` para documentación
  - `chore/` para tareas de mantenimiento (por ejemplo, `.gitignore`, CI)
- Ejemplos: `feature/mapa-destinos`, `fix/error-filtros`, `docs/readme-equipo`, `chore/ci`.
- Nunca se trabaja directamente en `main`.

### Formato de commits
- Se usa **Conventional Commits**: `tipo: descripción corta`.
- Tipos: `feat`, `fix`, `docs`, `chore`, `ci`.
- La descripción va en minúsculas, en presente y sin punto final (máximo 72 caracteres).
- Ejemplos:
  - `feat: agrega vista de destinos naturales`
  - `fix: corrige enlace de contacto del proveedor`
  - `docs: completa README del equipo`
  - `ci: agrega verificación con GitHub Actions`
- Un commit debe hacer un solo cambio.

### Reglas de pull requests
- Todo cambio llega a `main` mediante un pull request (desde `develop`).
- Cada tarea sale de `develop` y vuelve a `develop` con un PR.
- El título del PR sigue el mismo formato que los commits.
- La descripción explica brevemente qué se cambió y por qué.
- Cada PR debe estar vinculado a un issue (por ejemplo, `Closes #12` en la descripción).
- Cada PR debe ser revisado y **aprobado por al menos un compañero** antes de fusionarse.
- Nadie aprueba ni fusiona su propio PR.
- Los comentarios de la revisión se responden antes de fusionar.
- Después de fusionar, se actualiza el repositorio local con `git switch develop` y `git pull origin develop`.
- Las ramas se mantienen pequeñas y se eliminan una vez fusionadas.
