# Mi Ludoteca · Pixel Sur

Proyecto final de las prácticas CODE NODE.

**Autor:** Miguel Ángel Pérez Rodríguez  
**Estado:** Hito 2 — arquitectura y esqueleto del proyecto.

**Repositorio:** https://github.com/migueperezdev/mi-ludoteca

## Presentación

Mi Ludoteca es una aplicación web para Pixel Sur, una asociación
ficticia de aficionados a los videojuegos de Sevilla.

El proyecto permitirá a sus usuarios organizar una colección privada
seleccionando juegos de un catálogo compartido, indicando la plataforma
y asignando un estado: pendiente, jugando, terminado o abandonado.

La especificación del proyecto está disponible en
[docs/SPEC.md](docs/SPEC.md).

## Estado actual

Implementado y comprobado:

- Proyecto Next.js inicializado con TypeScript y Tailwind CSS.
- Página inicial y metadatos personalizados.
- Especificación incorporada al repositorio.
- Configuración de Cloudflare D1 para desarrollo local.
- Esquema de Drizzle para autenticación, catálogo y colecciones.
- Primera migración SQL generada y aplicada en D1 local.
- Comprobación de las ocho tablas creadas.
- Comprobaciones de TypeScript y ESLint superadas durante el desarrollo.
- Compilación de producción completada con `npm run build`.
- Arranque local de la versión compilada mediante `npm start`,
  verificando la portada y el título de la pestaña.
- Repositorio publicado en GitHub con el historial de commits.
- README con instrucciones de instalación y arranque.

Verificación desde una copia nueva del repositorio completada:

- Clonación desde GitHub.
- Instalación de dependencias mediante `npm ci`.
- Aplicación de la migración inicial en una base de datos local nueva.
- Arranque mediante `npm run dev` y visualización correcta de la portada.

Pendiente de desarrollo:

- Carga del catálogo inicial.
- Conexión de la aplicación con D1.
- Configuración funcional de Better Auth.
- Registro, inicio y cierre de sesión.
- Operaciones y filtros de la colección privada.
- Despliegue en producción.

La página inicial funciona, pero todavía no consulta la base de datos.
Las tablas de la aplicación están vacías y no hay cuentas de demostración.

## Tecnologías

| Tecnología | Uso |
|---|---|
| Next.js · App Router | Estructura de la aplicación y sus rutas. |
| React | Componentes de la interfaz. |
| TypeScript | Comprobación estática de tipos. |
| Tailwind CSS | Estilos de la interfaz. |
| Drizzle ORM | Definición del esquema y futuras consultas. |
| Drizzle Kit | Generación de migraciones SQL. |
| Cloudflare D1 | Base de datos basada en SQLite. |
| Wrangler | Gestión de D1 y ejecución de migraciones locales. |
| Better Auth | Autenticación prevista; paquete y tablas preparados. |
| Git y GitHub | Control de versiones y alojamiento del repositorio. |

El stack permite gestionar datos relacionados y preparar el acceso
privado de cada usuario dentro de una misma aplicación.

El despliegue previsto es en Cloudflare Workers mediante OpenNext.
Esta integración todavía no está configurada.

## Requisitos

- Node.js 24.
- npm.
- Git.

El desarrollo inicial se ha realizado en Windows con Node.js
24.19.0 y npm 11.17.0.

Para las operaciones locales descritas aquí no se utiliza una base
de datos remota.

## Instalación y arranque en local

### 1. Clonar el repositorio

```bash
git clone https://github.com/migueperezdev/mi-ludoteca.git
```

### 2. Entrar en la carpeta del proyecto

```bash
cd mi-ludoteca
```

Los siguientes comandos deben ejecutarse desde esta carpeta,
donde se encuentra `package.json`.

### 3. Instalar las dependencias

```bash
npm ci
```

Este comando utiliza las versiones registradas en `package-lock.json`.

### 4. Crear las tablas en D1 local

```bash
npx wrangler d1 migrations apply mi-ludoteca-db --local
```

Confirma la aplicación de las migraciones cuando Wrangler lo solicite.

Los datos locales se guardan en `.wrangler/`, una carpeta excluida
del control de versiones.

Cada copia del proyecto debe preparar su propia base de datos local.
Los datos locales no se transfieren automáticamente a producción.

### 5. Iniciar la aplicación en desarrollo

```bash
npm run dev
```

Abre la dirección indicada por Next.js, normalmente:

http://localhost:3000

Para detener el servidor, pulsa `Ctrl + C` en su terminal.

En el estado actual no se necesitan variables de entorno para mostrar
la página inicial ni para aplicar las migraciones locales.
Se documentarán cuando se conecte la autenticación.

## Compilación y ejecución en modo producción local

Detén el servidor de desarrollo antes de utilizar el mismo puerto.

Genera la compilación:

```bash
npm run build
```

Inicia la versión compilada:

```bash
npm start
```

Abre:

http://localhost:3000

Estos comandos permiten probar la versión compilada en el ordenador.
No publican la aplicación en internet.

La compilación y el arranque local de producción se han comprobado
durante esta etapa, verificando la portada y el título de la pestaña.

## Modelo de datos

### Catálogo compartido

- `juegos`: ficha única de cada videojuego, identificada por un ID
  y un slug único.
- `plataformas`: plataformas disponibles, con un código único.
- `juegos_plataformas`: relaciona los juegos con las plataformas
  en las que están disponibles.

Una combinación de juego y plataforma no puede repetirse.

La preparación del catálogo debe evitar fichas duplicadas con nombres
o slugs diferentes. La restricción de slug único no detecta por sí sola
todos los posibles duplicados.

### Colección privada

- `entradas_coleccion`: relaciona un usuario con una combinación
  de juego y plataforma y guarda su estado.

Un usuario no puede añadir dos veces la misma combinación.
Dos usuarios diferentes sí pueden tenerla en sus respectivas colecciones.

Los estados permitidos están protegidos mediante una restricción SQL:

- `pendiente`
- `jugando`
- `terminado`
- `abandonado`

El estado predeterminado es `pendiente`.

Eliminar una entrada de la colección no elimina el juego del catálogo.

La autorización de acceso se implementará en el servidor al desarrollar
las operaciones de la colección. El identificador del usuario se obtendrá
de su sesión.

### Autenticación

Se han definido las tablas base de Better Auth:

- `user`
- `session`
- `account`
- `verification`

Su existencia todavía no implica que el registro o el login funcionen.

### Integridad de los datos

- Claves primarias para identificar los registros.
- Claves foráneas para relacionar registros existentes.
- Restricciones únicas para evitar combinaciones duplicadas.
- Restricción `CHECK` para los estados de la colección.
- Eliminación restringida de elementos del catálogo que estén referenciados.
- Eliminación en cascada de sesiones, cuentas y entradas de colección
  cuando se elimina su usuario.

No se ha implementado una función de eliminación de usuarios.

## Organización de los archivos

| Ruta | Contenido |
|---|---|
| `src/app/page.tsx` | Página inicial. |
| `src/app/layout.tsx` | Estructura general, idioma y metadatos. |
| `src/app/globals.css` | Estilos globales. |
| `src/db/catalogo.ts` | Tablas del catálogo compartido. |
| `src/db/auth-schema.ts` | Tablas de autenticación. |
| `src/db/coleccion.ts` | Tabla de la colección privada. |
| `src/db/schema.ts` | Exportación conjunta del esquema. |
| `drizzle.config.ts` | Configuración para generar migraciones. |
| `drizzle/0000_inicial.sql` | Primera migración de la base de datos. |
| `drizzle/meta/` | Metadatos utilizados por Drizzle Kit. |
| `wrangler.jsonc` | Configuración de D1 local. |
| `docs/SPEC.md` | Especificación del proyecto. |

## Migraciones

El esquema describe las tablas en TypeScript.
Las migraciones contienen las instrucciones SQL para crearlas o modificarlas.

Después de modificar el esquema, genera una nueva migración:

```bash
npx drizzle-kit generate --name=descripcion_del_cambio
```

Revisa el SQL generado y aplícalo en local:

```bash
npx wrangler d1 migrations apply mi-ludoteca-db --local
```

Las migraciones y la carpeta `drizzle/meta` se guardan en Git.

Las migraciones ya aplicadas se conservan; los cambios posteriores
se registran mediante nuevas migraciones.

Los valores de fechas definidos mediante `$defaultFn` y `$onUpdate`
se gestionan desde Drizzle. No son valores predeterminados ni triggers
SQL, por lo que las inserciones SQL directas deben proporcionar
las fechas obligatorias.

El identificador de D1 incluido actualmente en `wrangler.jsonc`
es provisional para desarrollo local. Se configurará el identificador
real al preparar la base de datos de producción.

## Comprobaciones

Comprobar los tipos:

```bash
npx tsc --noEmit
```

Ejecutar ESLint:

```bash
npm run lint
```

Consultar las tablas locales:

```bash
npx wrangler d1 execute mi-ludoteca-db --local --command "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name;"
```

Además de las ocho tablas de la aplicación, aparece `d1_migrations`,
utilizada para registrar las migraciones aplicadas.

Las comprobaciones de tipos y ESLint, la generación y aplicación
de la migración inicial y la compilación de producción se han completado
durante el desarrollo.

También se ha comprobado la instalación y el arranque desde una copia
nueva del repositorio, utilizando su propia base de datos local.

Las pruebas de autenticación, privacidad y operaciones sobre colecciones
se realizarán cuando esas funcionalidades estén implementadas.

## Avisos de dependencias

La auditoría realizada durante esta etapa detectó cuatro avisos
moderados en la cadena de dependencias de desarrollo de Drizzle Kit,
relacionados con esbuild.

Quedan pendientes de seguimiento. No se ha aplicado
`npm audit fix --force`, ya que la solución propuesta instalaba
una versión anterior de Drizzle Kit con cambios incompatibles.

Durante la instalación también aparecieron avisos de compatibilidad
de dependencias de ESLint. La ejecución de `npm run lint` se ha
completado sin errores con la instalación actual.

## Producción

Demo pública pendiente de despliegue.

El primer despliegue es recomendado para el hito 2 y obligatorio
para la entrega final.

## Alcance

El catálogo será compartido y se cargará mediante datos preparados
para el proyecto. Podrá ampliarse sin duplicar la información
de cada juego en las colecciones.

Las propuestas de juegos por usuarios, la moderación y la validación
mediante IA quedan fuera del MVP.

El alcance completo y el registro de decisiones se recogen en
[docs/SPEC.md](docs/SPEC.md).