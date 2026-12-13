# Mi Ludoteca · Pixel Sur

Proyecto final de las prácticas CODE NODE.

**Autor:** Miguel Ángel Pérez Rodríguez  
**Estado:** Hito 2 en desarrollo — arquitectura y esqueleto del proyecto.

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

Pendiente:

- Carga del catálogo inicial.
- Conexión de la aplicación con D1.
- Configuración funcional de Better Auth.
- Registro, inicio y cierre de sesión.
- Operaciones y filtros de la colección privada.
- Publicación del repositorio en GitHub.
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
| Git | Control de versiones. |

El stack permite gestionar datos relacionados y preparar el acceso
privado de cada usuario dentro de una misma aplicación.

El despliegue previsto es en Cloudflare Workers mediante OpenNext.
Esta integración todavía no está configurada.

## Requisitos

- Node.js 24.
- npm.
- Git, si se obtiene el proyecto mediante clonación.

El desarrollo inicial se ha realizado en Windows con Node.js
24.19.0 y npm 11.17.0.

Para las operaciones locales descritas aquí no se utiliza una base
de datos remota.

## Arranque en local

### 1. Abrir la carpeta del proyecto

Obtén una copia del repositorio y abre una terminal dentro de
la carpeta `mi-ludoteca`, donde se encuentra `package.json`.

### 2. Instalar las dependencias

```bash
npm ci
```

Este comando utiliza las versiones registradas en `package-lock.json`.

### 3. Crear las tablas en D1 local

```bash
npx wrangler d1 migrations apply mi-ludoteca-db --local
```

Confirma la aplicación de las migraciones cuando Wrangler lo solicite.

Los datos locales se guardan en `.wrangler/`, una carpeta excluida
del control de versiones.

Cada copia del proyecto debe preparar su propia base de datos local.
Los datos locales no se transfieren automáticamente a producción.

### 4. Iniciar la aplicación

```bash
npm run dev
```

Abre la dirección indicada por Next.js, normalmente:

http://localhost:3000

Para detener el servidor, pulsa `Ctrl + C` en su terminal.

En el estado actual no se necesitan variables de entorno para mostrar
la página inicial ni para aplicar las migraciones locales.
Se documentarán cuando se conecte la autenticación.

## Modelo de datos

### Catálogo compartido

- `juegos`: ficha única de cada videojuego, identificada por un ID
  y un slug único.
- `plataformas`: plataformas disponibles, con un código único.
- `juegos_plataformas`: relaciona los juegos con las plataformas
  en las que están disponibles.

Una combinación de juego y plataforma no puede repetirse.

### Colección privada

- `entradas_coleccion`: relaciona un usuario con una combinación
  de juego y plataforma y guarda su estado.

Un usuario no puede añadir dos veces la misma combinación.
Dos usuarios diferentes sí pueden tenerla en sus respectivas colecciones.

Los estados permitidos están protegidos mediante una restricción SQL:
`pendiente`, `jugando`, `terminado` y `abandonado`.

La autorización de acceso se implementará en el servidor al desarrollar
las operaciones de la colección.

### Autenticación

Se han definido las tablas base de Better Auth:

- `user`
- `session`
- `account`
- `verification`

Su existencia todavía no implica que el registro o el login funcionen.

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
| `drizzle/` | Migraciones SQL y metadatos de Drizzle Kit. |
| `wrangler.jsonc` | Configuración de D1 local. |
| `docs/SPEC.md` | Especificación del proyecto. |

## Migraciones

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

La compilación de producción se ejecuta con:

```bash
npm run build
```

Compilación de producción comprobada con `npm run build`.
Arranque local de la versión compilada comprobado con `npm start`,
verificando la portada y el título de la pestaña.

## Avisos de dependencias

La auditoría realizada durante esta etapa detectó cuatro avisos
moderados en la cadena de dependencias de desarrollo de Drizzle Kit,
relacionados con esbuild.

Quedan pendientes de seguimiento. No se ha aplicado
`npm audit fix --force`, ya que la solución propuesta instalaba
una versión anterior de Drizzle Kit con cambios incompatibles.

## Producción

Demo pública pendiente de despliegue.

## Alcance

El catálogo será compartido y se cargará mediante datos preparados
para el proyecto. Podrá ampliarse sin duplicar la información
de cada juego en las colecciones.

Las propuestas de juegos por usuarios, la moderación y la validación
mediante IA quedan fuera del MVP.

El alcance completo y el registro de decisiones se recogen en
[docs/SPEC.md](docs/SPEC.md).