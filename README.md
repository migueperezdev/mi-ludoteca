# Mi Ludoteca · Pixel Sur

Proyecto final de las prácticas CODE NODE.

**Autor:** Miguel Ángel Pérez Rodríguez  
**Estado:** Hito 2 — arquitectura, esqueleto y primer despliegue.

**Demo pública:** https://mi-ludoteca.migueperezdev.workers.dev  
**Repositorio:** https://github.com/migueperezdev/mi-ludoteca

## Presentación

Mi Ludoteca es una aplicación web para Pixel Sur, una asociación
ficticia de aficionados a los videojuegos de Sevilla.

El proyecto permitirá organizar una colección privada seleccionando
juegos de un catálogo compartido, indicando la plataforma y asignando
un estado: pendiente, jugando, terminado o abandonado.

La especificación está disponible en [docs/SPEC.md](docs/SPEC.md).

## Estado actual

Implementado y comprobado:

- Proyecto Next.js con TypeScript y Tailwind CSS.
- Página inicial y metadatos personalizados.
- Especificación incorporada al repositorio.
- Esquema de Drizzle para autenticación, catálogo y colecciones.
- Migración inicial generada y aplicada en D1 local.
- Ocho tablas de la aplicación creadas en local.
- Comprobaciones de TypeScript y ESLint superadas durante el desarrollo.
- Compilación y arranque de producción local comprobados.
- Repositorio publicado en GitHub con historial de commits.
- Instalación, migración y arranque comprobados desde una clonación
  nueva antes de incorporar la configuración de OpenNext.
- Adaptador OpenNext instalado y configurado.
- Compilación de OpenNext completada.
- Vista previa local de Workers comprobada.
- Base de datos D1 creada en Cloudflare y migración inicial aplicada.
- Primer despliegue en Cloudflare Workers completado.
- Portada pública comprobada en el navegador.

Pendiente de desarrollo:

- Carga del catálogo inicial.
- Consultas desde la aplicación a D1.
- Configuración funcional de Better Auth.
- Registro, inicio y cierre de sesión.
- Operaciones y filtros de la colección privada.

La demo actual muestra la portada. Todavía no consulta D1 ni ofrece
registro, login o gestión de colecciones.

El Worker tiene configurado el acceso a la base de datos mediante
el binding `DB`. Las tablas están creadas, pero no se han cargado
datos de la aplicación ni cuentas de demostración.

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
| Better Auth | Autenticación prevista; paquete y tablas preparados. |
| OpenNext | Adaptación de Next.js para Cloudflare Workers. |
| Wrangler | Gestión de D1, vista previa y despliegue. |
| Git y GitHub | Control de versiones y alojamiento del repositorio. |

Next.js permite desarrollar la interfaz y la lógica de servidor en
un mismo proyecto. D1 permite almacenar las entidades relacionadas
del catálogo y de las colecciones.

OpenNext adapta la aplicación para ejecutarla en Cloudflare Workers.

## Requisitos

- Node.js 24.
- npm.
- Git.
- Cuenta de Cloudflare para gestionar recursos remotos y desplegar.

El desarrollo inicial se ha realizado en Windows con Node.js
24.19.0 y npm 11.17.0.

Las operaciones con D1 que incluyen `--local` utilizan una base
de datos en el ordenador.

## Instalación y arranque en local

### 1. Clonar el repositorio

```bash
git clone https://github.com/migueperezdev/mi-ludoteca.git
```

### 2. Entrar en la carpeta

```bash
cd mi-ludoteca
```

Ejecuta los siguientes comandos desde esta carpeta.

### 3. Instalar las dependencias

```bash
npm ci
```

Se utilizan las versiones registradas en `package-lock.json`,
incluida la regla de sustitución de Terser.

### 4. Aplicar las migraciones locales

```bash
npx wrangler d1 migrations apply mi-ludoteca-db --local
```

Confirma la aplicación cuando Wrangler lo solicite.

Los datos locales se guardan en `.wrangler/`, excluida de Git.
Cada copia del proyecto prepara su propia base de datos local.

### 5. Arrancar en desarrollo

```bash
npm run dev
```

Abre la dirección indicada por Next.js, normalmente:

http://localhost:3000

Detén el servidor con `Ctrl + C`.

En el estado actual no se necesitan variables de entorno para mostrar
la portada ni para aplicar las migraciones locales. Se documentarán
al conectar la autenticación.

`npm run dev` inicia Next.js. La ejecución dentro del entorno local
de Workers se comprueba mediante la vista previa de OpenNext.

## Producción local con Next.js

Genera la compilación:

```bash
npm run build
```

Inicia la versión compilada:

```bash
npm start
```

Abre la dirección indicada, normalmente:

http://localhost:3000

Detén otros servidores que ocupen el mismo puerto.

Estos comandos prueban la aplicación compilada en el ordenador;
no la publican en internet.

## Compilación y vista previa de Workers

Compila la aplicación y genera el Worker:

```bash
npx opennextjs-cloudflare build
```

Inicia la vista previa:

```bash
npx opennextjs-cloudflare preview
```

Abre la dirección indicada por Wrangler, normalmente:

http://127.0.0.1:8787

Esta vista previa utiliza el entorno local de ejecución de Workers.

La salida se genera en `.open-next/`, excluida del control de versiones.

Se ha comprobado la carga de la portada, sus estilos y los archivos
estáticos en esta vista previa.

## Base de datos y migraciones

El esquema describe las tablas en TypeScript.
Las migraciones contienen las instrucciones SQL para crearlas o modificarlas.

### Modelo del catálogo

- `juegos`: ficha de cada videojuego, con ID y slug único.
- `plataformas`: plataformas disponibles, con código único.
- `juegos_plataformas`: combinaciones disponibles de juego y plataforma.

Cada combinación de juego y plataforma es única.

El catálogo se preparará de forma controlada para evitar fichas
duplicadas con nombres o slugs diferentes. El slug único no detecta
por sí solo todos los posibles duplicados.

### Colección privada

`entradas_coleccion` relaciona un usuario con una combinación
de juego y plataforma.

Un usuario no puede añadir dos veces la misma combinación.
Usuarios diferentes sí pueden tenerla en sus respectivas colecciones.

Los estados permitidos son:

- `pendiente`
- `jugando`
- `terminado`
- `abandonado`

El estado predeterminado es `pendiente`.
Una restricción SQL `CHECK` limita los valores permitidos.

Eliminar una entrada de la colección no elimina el juego del catálogo.

La autorización se implementará en el servidor. El usuario propietario
se obtendrá de la sesión, junto con las comprobaciones necesarias
para consultar o modificar sus entradas.

### Autenticación

Se han definido las tablas base de Better Auth:

- `user`
- `session`
- `account`
- `verification`

Su existencia todavía no implica que el registro o login funcionen.

### Integridad

- Claves primarias para identificar los registros.
- Claves foráneas para relacionar registros existentes.
- Restricciones únicas para evitar combinaciones duplicadas.
- Restricción de estados de la colección.
- Eliminación restringida de elementos del catálogo referenciados.
- Eliminación en cascada de sesiones, cuentas y entradas de colección
  cuando se elimina su usuario.

No se ha implementado una función de eliminación de usuarios.

### Generar nuevas migraciones

Después de modificar el esquema:

```bash
npx drizzle-kit generate --name=descripcion_del_cambio
```

Revisa el SQL antes de aplicarlo.

Las migraciones ya aplicadas se conservan. Los cambios posteriores
se registran mediante nuevas migraciones.

La carpeta `drizzle/meta/` también se guarda en Git.

Los valores de fechas definidos mediante `$defaultFn` y `$onUpdate`
se gestionan desde Drizzle. No son valores predeterminados ni triggers
SQL. Las inserciones SQL directas deben proporcionar las fechas obligatorias.

### Aplicar en local

```bash
npx wrangler d1 migrations apply mi-ludoteca-db --local
```

### Aplicar en Cloudflare

Con acceso autorizado a la cuenta propietaria:

```bash
npx wrangler d1 migrations apply mi-ludoteca-db --remote
```

`--remote` actúa sobre la base de datos de Cloudflare.

La base local y la remota son independientes. Aplicar una migración
en local no la aplica automáticamente en producción.

`wrangler.jsonc` contiene el identificador de la base de datos
de producción del proyecto. No es una contraseña ni concede acceso
por sí solo.

Para desplegar una copia en otra cuenta, crea una base de datos propia
y sustituye su identificador en la configuración.

## Despliegue en Cloudflare Workers

La aplicación está publicada en:

https://mi-ludoteca.migueperezdev.workers.dev

Para publicar una nueva versión con acceso autorizado a la cuenta:

### 1. Iniciar sesión

```bash
npx wrangler login
```

### 2. Comprobar la cuenta

```bash
npx wrangler whoami
```

### 3. Aplicar las migraciones pendientes

Si existen cambios de esquema, revisa y aplica las migraciones
remotas antes de publicar el código que las necesita.

```bash
npx wrangler d1 migrations apply mi-ludoteca-db --remote
```

### 4. Generar la compilación de Workers

```bash
npx opennextjs-cloudflare build
```

### 5. Publicar

```bash
npx opennextjs-cloudflare deploy
```

El comando de despliegue publica la compilación generada previamente.
Después de modificar el código, debe generarse una nueva compilación.

El despliegue actual se realiza desde la terminal. Subir commits
a GitHub no despliega automáticamente la aplicación.

## Configuración de Cloudflare

- `main` apunta a `.open-next/worker.js`.
- `nodejs_compat` habilita las API de Node.js necesarias.
- `ASSETS` proporciona acceso a los archivos estáticos.
- `WORKER_SELF_REFERENCE` referencia al propio Worker.
- `DB` proporciona acceso a D1.
- `workers_dev` habilita la dirección pública de Cloudflare.
- `public/_headers` configura caché para los archivos estáticos
  versionados de Next.js.

La configuración inicial de OpenNext no incorpora almacenamiento
adicional para caché incremental. Se revisará si las funcionalidades
posteriores lo necesitan.

Los archivos `.dev.vars` y `.dev.vars.*` están excluidos de Git
para las variables locales de Cloudflare.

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
| `drizzle/0000_inicial.sql` | Migración inicial. |
| `drizzle/meta/` | Metadatos de Drizzle Kit. |
| `open-next.config.ts` | Configuración del adaptador OpenNext. |
| `wrangler.jsonc` | Configuración de Workers y D1. |
| `public/_headers` | Cabeceras de los archivos estáticos. |
| `docs/SPEC.md` | Especificación del proyecto. |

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
que registra las migraciones aplicadas.

Verificaciones realizadas durante el desarrollo:

- TypeScript y ESLint.
- Generación y aplicación de la migración inicial en local.
- Instalación y arranque desde una clonación nueva antes de añadir OpenNext.
- Compilación y arranque de producción local con Next.js.
- Compilación de OpenNext tras actualizar Terser.
- Vista previa local en Workers.
- Aplicación de la migración inicial en D1 remoto.
- Despliegue y visualización de la portada pública.

Las pruebas de autenticación, privacidad y operaciones sobre colecciones
se realizarán cuando esas funcionalidades estén implementadas.

## Dependencias y avisos conocidos

La instalación de OpenNext añadió avisos relacionados con Terser.
Se sustituyó la versión afectada por `5.51.3` mediante esta regla
en `package.json`:

```json
"overrides": {
  "terser": "5.51.3"
}
```

Después del cambio:

- `npm list terser` confirmó la versión sustituida.
- Los avisos de Terser desaparecieron de `npm audit`.
- La compilación de OpenNext y la vista previa funcionaron.

La última auditoría realizada mantiene cuatro avisos moderados en
la cadena de dependencias de desarrollo de Drizzle Kit, relacionados
con esbuild. Quedan pendientes de seguimiento.

No se ha aplicado `npm audit fix --force`, ya que proponía instalar
versiones anteriores con cambios incompatibles.

Durante la instalación aparecieron avisos de compatibilidad de
dependencias de ESLint. Su ejecución se completó sin errores
antes de incorporar OpenNext.

El despliegue mostró una advertencia de Node `DEP0190`.
La publicación terminó correctamente.

## Alcance

El catálogo será compartido y se cargará mediante datos preparados
para el proyecto. Podrá ampliarse sin duplicar la información
de cada juego en las colecciones.

Las propuestas de juegos por usuarios, la moderación y la validación
mediante IA quedan fuera del MVP.

El alcance completo y el registro de decisiones se recogen en
[docs/SPEC.md](docs/SPEC.md).