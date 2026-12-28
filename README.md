# Mi Ludoteca · Pixel Sur

Proyecto final de las prácticas CODE NODE.

**Autor:** Miguel Ángel Pérez Rodríguez  
**Estado:** Hito 3 — funcionalidades del MVP implementadas y pruebas locales realizadas.

**Repositorio:** https://github.com/migueperezdev/mi-ludoteca  
**Despliegue del Hito 2:** https://mi-ludoteca.migueperezdev.workers.dev

> La dirección pública corresponde al primer despliegue del Hito 2.
> Las funcionalidades descritas a continuación se han comprobado en
> local y en la vista previa local de Cloudflare Workers.
> La actualización del despliegue público está pendiente.

## Presentación

Mi Ludoteca es una aplicación web para Pixel Sur, una asociación
ficticia de aficionados a los videojuegos de Sevilla.

Permite crear una cuenta y gestionar una colección privada utilizando
un catálogo compartido. Cada entrada relaciona un juego con una
plataforma y un estado: pendiente, jugando, terminado o abandonado.

La especificación del proyecto está en [docs/SPEC.md](docs/SPEC.md).

## Funcionalidades implementadas

- Registro con nombre, correo electrónico y contraseña.
- Inicio y cierre de sesión mediante Better Auth.
- Perfil y colección protegidos por autenticación.
- Catálogo compartido consultado desde D1.
- Selección de plataforma y estado inicial al añadir un juego.
- Consulta de la colección privada del usuario.
- Cambio del estado de una entrada.
- Cambio de plataforma dentro de las disponibles para ese mismo juego.
- Confirmación antes de eliminar una entrada.
- Prevención de duplicados por usuario, juego y plataforma.
- Filtros por estado y plataforma, utilizados por separado o combinados.
- Limpieza de filtros.
- Colección ordenada por fecha de incorporación, con las entradas
  más recientes primero.
- Mensajes de validación, éxito, colección vacía y filtros sin resultados.
- Pantalla para errores inesperados, con opciones para recargar
  la página o volver al inicio.
- Formularios con controles deshabilitados durante el envío.
- Diseño adaptable a móvil y escritorio.

Las operaciones sobre la colección comprueban la sesión y la propiedad
de la entrada en el servidor.

## Tecnologías

| Tecnología | Uso |
|---|---|
| Next.js · App Router | Rutas, renderizado y lógica de servidor. |
| React | Componentes y formularios interactivos. |
| TypeScript | Comprobación estática de tipos. |
| Tailwind CSS | Estilos y adaptación de la interfaz. |
| Better Auth | Registro, autenticación y sesiones. |
| Drizzle ORM | Esquema y consultas parametrizadas. |
| Drizzle Kit | Generación de migraciones SQL. |
| Cloudflare D1 | Base de datos basada en SQLite. |
| OpenNext | Adaptación de Next.js para Cloudflare Workers. |
| Wrangler | Migraciones, consultas a D1, vista previa y despliegue. |
| ESLint | Revisión estática del código. |
| Git y GitHub | Control de versiones y alojamiento del repositorio. |

Next.js reúne la interfaz y la lógica de servidor en un mismo proyecto.
Drizzle permite trabajar con las tablas de D1 desde TypeScript.
OpenNext genera la versión de la aplicación destinada a Workers.

## Requisitos

- Node.js 24.
- npm.
- Git.
- Cuenta de Cloudflare y permisos sobre sus recursos para realizar
  operaciones remotas o desplegar.

El desarrollo se ha realizado en Windows con Node.js 24.19.0
y npm 11.17.0.

OpenNext muestra una advertencia sobre la compatibilidad con Windows
y recomienda WSL. La compilación y el recorrido local de autenticación,
catálogo y actualización de una entrada se han completado en el
entorno Windows utilizado para este proyecto.

## Instalación y arranque local

Ejecuta los comandos desde la raíz del proyecto.

### 1. Clonar e instalar

```bash
git clone https://github.com/migueperezdev/mi-ludoteca.git
cd mi-ludoteca
npm ci
```

`npm ci` instala las versiones registradas en `package-lock.json`.

### 2. Configurar la autenticación

Crea en la raíz un archivo `.env.local`:

```dotenv
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=SUSTITUIR_POR_UN_SECRETO_ALEATORIO
```

Genera un secreto aleatorio con:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Copia el resultado como valor de `BETTER_AUTH_SECRET`.

El texto de ejemplo debe sustituirse antes de arrancar la aplicación.
El secreto debe mantenerse privado y no debe subirse al repositorio.

### 3. Aplicar las migraciones locales

```bash
npx wrangler d1 migrations apply mi-ludoteca-db --local
```

Confirma la aplicación cuando Wrangler lo solicite.

Los datos locales se guardan en `.wrangler/`, excluida de Git.
Cada copia del proyecto prepara su propia base de datos local.

### 4. Cargar el catálogo inicial

```bash
npx wrangler d1 execute mi-ludoteca-db --local --file=data/catalogo.sql
```

El catálogo inicial contiene:

- Celeste: PC y Nintendo Switch.
- Hollow Knight: PC y Nintendo Switch.
- Stardew Valley: PC y Nintendo Switch.
- Super Mario Odyssey: Nintendo Switch.

El archivo utiliza identificadores estables y evita volver a insertar
registros con el mismo identificador al repetir la carga.

Para modificar datos ya existentes, debe prepararse una actualización
explícita: repetir el archivo no sobrescribe esos registros.

### 5. Arrancar en desarrollo

```bash
npm run dev
```

Abre:

http://localhost:3000

Utiliza `localhost` para mantener la misma dirección configurada
en `BETTER_AUTH_URL`.

Crea una cuenta desde `/registro`. Las cuentas y las sesiones se
guardan en la base de datos local.

Detén el servidor con `Ctrl + C`.

## Compilación y vista previa local de Workers

Esta prueba permite ejecutar la aplicación compilada dentro del
entorno local de Workers.

### 1. Preparar las variables locales de Wrangler

Crea `.dev.vars` en la raíz y copia las dos variables de `.env.local`,
con los mismos valores:

- `BETTER_AUTH_URL`
- `BETTER_AUTH_SECRET`

Mantén `BETTER_AUTH_URL=http://localhost:3000` para los comandos
de esta sección.

Comprueba que ambos archivos están excluidos de Git:

```bash
git check-ignore .env.local .dev.vars
```

### 2. Generar la compilación

Detén cualquier servidor que ocupe el puerto 3000 y ejecuta:

```bash
npx opennextjs-cloudflare build
```

Este comando compila Next.js y genera el Worker en
`.open-next/worker.js`.

### 3. Iniciar la vista previa

```bash
npx opennextjs-cloudflare preview --port 3000
```

Abre:

http://localhost:3000

La vista previa utiliza D1 local y las variables de `.dev.vars`.
No publica la aplicación ni modifica la base de datos remota.

Después de cambiar el código, vuelve a generar la compilación
para probar esos cambios en la vista previa.

La carpeta `.open-next/` está excluida de Git.

## Rutas principales

| Ruta | Función |
|---|---|
| `/` | Presentación y navegación inicial. |
| `/registro` | Creación de una cuenta. |
| `/login` | Inicio de sesión. |
| `/perfil` | Datos del usuario y cierre de sesión. |
| `/catalogo` | Catálogo compartido y formulario para añadir juegos. |
| `/coleccion` | Colección privada, filtros y operaciones de edición. |
| `/api/auth/[...all]` | Peticiones gestionadas por Better Auth. |

Las páginas `/perfil` y `/coleccion` redirigen al inicio de sesión
cuando no existe una sesión válida.

## Base de datos

### Catálogo compartido

- `juegos`: identificador, slug único y título del videojuego.
- `plataformas`: identificador, código único y nombre.
- `juegos_plataformas`: combinaciones disponibles de juego y plataforma.

Cada combinación de juego y plataforma es única.

Las fichas del catálogo se preparan de forma controlada. Los usuarios
seleccionan juegos existentes; no crean fichas nuevas desde la interfaz.

El slug único ayuda a evitar duplicados, pero no detecta por sí solo
todas las posibles variantes del nombre de un mismo juego.

### Colección privada

`entradas_coleccion` relaciona un usuario con una combinación
de juego y plataforma. Incluye estado, fecha de creación
y fecha de actualización.

Los estados permitidos son:

- `pendiente`
- `jugando`
- `terminado`
- `abandonado`

El estado predeterminado es `pendiente`. Al añadir un juego,
el usuario puede seleccionar otro estado inicial.

Un usuario no puede repetir la misma combinación de juego y plataforma.
Usuarios diferentes sí pueden incorporarla a sus respectivas colecciones.

Cambiar la plataforma conserva el estado y la fecha de incorporación.
Eliminar una entrada no elimina el juego del catálogo ni las entradas
de otros usuarios.

### Autenticación

Better Auth utiliza estas tablas:

- `user`
- `session`
- `account`
- `verification`

El registro, el inicio de sesión y el cierre de sesión están conectados
a la base de datos mediante el adaptador de Drizzle.

### Integridad y autorización

- Claves primarias para identificar registros.
- Claves foráneas para relacionar registros existentes.
- Restricciones únicas para evitar duplicados.
- Restricción SQL `CHECK` para los estados permitidos.
- Eliminación restringida de elementos del catálogo referenciados.
- Eliminación en cascada de sesiones, cuentas y entradas cuando
  se elimina su usuario.

No existe una función pública para eliminar usuarios.

La identidad del propietario se obtiene de la sesión en el servidor.
Las actualizaciones y eliminaciones incluyen en su condición tanto
el identificador de la entrada como el del usuario autenticado.

El servidor también valida que la plataforma elegida pertenece
al mismo juego y que el cambio no crea una entrada duplicada.

Los identificadores y valores enviados desde el navegador se consideran
datos que deben validarse, aunque procedan de campos ocultos o selectores.

## Migraciones y mantenimiento del catálogo

Después de modificar el esquema, genera una nueva migración:

```bash
npx drizzle-kit generate --name=descripcion_del_cambio
```

Revisa el SQL antes de aplicarlo.

Las migraciones ya aplicadas se conservan. Los cambios posteriores
se registran mediante nuevas migraciones. La carpeta `drizzle/meta/`
también se guarda en Git.

Aplicar en local:

```bash
npx wrangler d1 migrations apply mi-ludoteca-db --local
```

Aplicar en Cloudflare, con acceso autorizado:

```bash
npx wrangler d1 migrations apply mi-ludoteca-db --remote
```

La base local y la remota son independientes.

Los valores de fecha definidos mediante `$defaultFn` y `$onUpdate`
se gestionan desde Drizzle. No son valores predeterminados ni triggers
SQL. Las inserciones SQL directas deben proporcionar las fechas
obligatorias cuando corresponda.

El catálogo puede ampliarse añadiendo juegos, plataformas y relaciones
con identificadores nuevos, conservando los utilizados por las
colecciones existentes.

## Organización de los archivos

| Ruta | Contenido |
|---|---|
| `src/app/page.tsx` | Página inicial. |
| `src/app/layout.tsx` | Estructura general, idioma y metadatos. |
| `src/app/globals.css` | Estilos globales. |
| `src/app/error.tsx` | Pantalla para errores inesperados. |
| `src/app/registro/page.tsx` | Formulario de registro. |
| `src/app/login/page.tsx` | Formulario de inicio de sesión. |
| `src/app/perfil/` | Perfil protegido y cierre de sesión. |
| `src/app/api/auth/[...all]/route.ts` | Integración de las rutas de Better Auth. |
| `src/app/catalogo/page.tsx` | Consulta y presentación del catálogo. |
| `src/app/catalogo/anadir-coleccion.tsx` | Selección de plataforma y estado inicial. |
| `src/app/coleccion/page.tsx` | Consulta privada, ordenación y filtros. |
| `src/app/coleccion/acciones.ts` | Incorporación de juegos a la colección. |
| `src/app/coleccion/acciones-estado.ts` | Actualización del estado. |
| `src/app/coleccion/acciones-plataforma.ts` | Actualización de la plataforma. |
| `src/app/coleccion/acciones-eliminar.ts` | Eliminación de una entrada propia. |
| `src/app/coleccion/formulario-estado.tsx` | Formulario de cambio de estado. |
| `src/app/coleccion/formulario-plataforma.tsx` | Formulario de cambio de plataforma. |
| `src/app/coleccion/eliminar-entrada.tsx` | Confirmación y envío de la eliminación. |
| `src/lib/auth.ts` | Configuración de Better Auth en el servidor. |
| `src/lib/auth-client.ts` | Cliente de autenticación para el navegador. |
| `src/db/index.ts` | Acceso a D1 mediante Drizzle. |
| `src/db/catalogo.ts` | Tablas del catálogo. |
| `src/db/auth-schema.ts` | Tablas de autenticación. |
| `src/db/coleccion.ts` | Tabla de la colección privada. |
| `src/db/schema.ts` | Exportación conjunta del esquema. |
| `data/catalogo.sql` | Datos iniciales del catálogo. |
| `drizzle/` | Migraciones SQL y metadatos. |
| `drizzle.config.ts` | Configuración de Drizzle Kit. |
| `eslint.config.mjs` | Reglas de revisión y exclusión de archivos generados. |
| `open-next.config.ts` | Configuración de OpenNext. |
| `wrangler.jsonc` | Configuración de Workers y D1. |
| `public/_headers` | Caché de archivos estáticos versionados. |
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

Compilar Next.js:

```bash
npm run build
```

Compilar para Workers:

```bash
npx opennextjs-cloudflare build
```

ESLint excluye los archivos generados de `.next`, `.open-next`,
`.wrangler` y `cloudflare-env.d.ts`, además de las salidas de
compilación configuradas.

### Pruebas realizadas

Las comprobaciones funcionales se han realizado manualmente.

| Área | Comprobación realizada |
|---|---|
| Autenticación | Registro, rechazo de credenciales incorrectas, acceso y cierre de sesión. |
| Protección de páginas | Acceso a páginas privadas condicionado a la sesión. |
| Catálogo | Consulta de los juegos y sus plataformas desde D1. |
| Alta en colección | Selección de plataforma y estado inicial, con persistencia. |
| Duplicados | Rechazo de una combinación ya incorporada por el mismo usuario. |
| Estado | Actualización y conservación del cambio después de recargar. |
| Plataforma | Cambio dentro del mismo juego y conservación del estado. |
| Plataforma duplicada | Rechazo del cambio si la combinación de destino ya existe en la colección. |
| Plataforma manipulada | Rechazo de una relación correspondiente a otro juego. |
| Eliminación | Cancelación sin cambios y eliminación confirmada de la entrada propia. |
| Filtros | Estado, plataforma, combinación de ambos, limpieza y ausencia de resultados. |
| Privacidad | Dos usuarios con colecciones independientes, incluso para el mismo juego. |
| Propiedad | Rechazo de intentos de actualizar o eliminar una entrada ajena mediante un ID manipulado. |
| Estado manipulado | Rechazo de un valor ajeno a los cuatro estados permitidos. |
| Ordenación | Entradas más recientes al principio de la colección. |
| Error inesperado | Visualización de la pantalla de error mediante una ruta temporal posteriormente eliminada. |
| Móvil | Revisión visual a 320 píxeles de colección, catálogo, login y registro. |
| Teclado | Recorrido del formulario de acceso con Tab y Mayús + Tab. |
| Revisión estática | TypeScript y ESLint completados sin errores. |
| Compilación | Build de Next.js y build de OpenNext completados. |
| Workers local | Inicio de sesión, catálogo y cambio de estado conservado tras recargar en la vista previa. |

Estas pruebas no constituyen una auditoría completa de seguridad
ni de accesibilidad.

La instalación y el arranque desde una clonación nueva se comprobaron
durante el Hito 2, antes de incorporar OpenNext y las funcionalidades
del Hito 3. No se presenta esa prueba histórica como una nueva
verificación del estado actual.

## Configuración de Cloudflare

- `main` apunta a `.open-next/worker.js`.
- `nodejs_compat` habilita las API de Node.js necesarias.
- `ASSETS` proporciona acceso a los archivos estáticos.
- `WORKER_SELF_REFERENCE` referencia al propio Worker.
- `DB` proporciona acceso a D1.
- `workers_dev` habilita la dirección pública de Cloudflare.
- `public/_headers` configura caché para los archivos estáticos
  versionados de Next.js.

La configuración inicial no incorpora almacenamiento adicional
para caché incremental.

`wrangler.jsonc` contiene el identificador de la base de datos remota
del proyecto. Este identificador no es una contraseña ni concede
acceso por sí solo.

Para desplegar una copia en otra cuenta, deben crearse los recursos
propios y adaptar la configuración.

## Estado del despliegue público

Durante el Hito 2 se completaron:

- Creación de D1 en Cloudflare.
- Aplicación de la migración inicial remota.
- Compilación con OpenNext.
- Primer despliegue en Workers.
- Comprobación de la portada pública.

La versión funcional del Hito 3 todavía no se ha publicado.

Su despliegue requiere preparar las variables y el secreto de
autenticación de producción, utilizar la URL pública correspondiente,
aplicar las migraciones pendientes y cargar el catálogo remoto.

Después debe generarse una nueva compilación de OpenNext y publicarse,
comprobando autenticación y operaciones sobre la base remota.

Los comandos de compilación y publicación son:

```bash
npx opennextjs-cloudflare build
npx opennextjs-cloudflare deploy
```

Las variables locales deben revisarse antes de preparar una compilación
destinada a producción, para evitar utilizar valores de desarrollo.

El despliegue se realiza desde la terminal. Subir commits a GitHub
no publica automáticamente la aplicación.

## Dependencias y avisos conocidos

Se incorporó esta sustitución de Terser en `package.json`:

```json
"overrides": {
  "terser": "5.51.3"
}
```

Tras el cambio se comprobó la versión instalada, desaparecieron
los avisos de Terser de la auditoría realizada y funcionaron
la compilación y la vista previa de OpenNext.

La última auditoría registrada mantenía cuatro avisos moderados
en la cadena de dependencias de desarrollo de Drizzle Kit,
relacionados con esbuild. Este dato corresponde a esa ejecución;
debe actualizarse cuando se realice una nueva auditoría.

No se aplicó `npm audit fix --force`, porque proponía cambios
incompatibles en las versiones.

Durante la instalación aparecieron avisos de compatibilidad
de dependencias de ESLint. La revisión actual del proyecto
se ha completado sin errores ni avisos.

En el primer despliegue apareció la advertencia de Node `DEP0190`.
La publicación terminó correctamente.

## Alcance y trabajo pendiente

El MVP utiliza un catálogo compartido preparado para el proyecto
y colecciones privadas por usuario.

Quedan fuera del MVP las propuestas de juegos por usuarios,
la moderación, la validación mediante IA y las funcionalidades sociales.

El alcance completo se recoge en [docs/SPEC.md](docs/SPEC.md).

Para cerrar la entrega del Hito 3 queda preparar la demostración
de 2–3 minutos y revisar los materiales de entrega.

La actualización y comprobación del despliegue público se abordarán
en la siguiente fase.