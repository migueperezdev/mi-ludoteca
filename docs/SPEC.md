# Mi Ludoteca — Spec del proyecto final

- **Curso:** PRÁCTICAS CODE NODE · Semana 10.
- **Fecha de la propuesta:** 9 de diciembre de 2026.
- **Última actualización:** 10 de diciembre de 2026.
- **Versión:** 1.2.
- **Estado:** planteamiento de catálogo compartido aceptado por Fran el 10/12/2026; esta versión documenta el ajuste acordado.
- **Calendario:** se aplica la aclaración del profesor del 09/12/2026: una semana desde la reunión de arranque para el hito 1; fechas concretas de los siguientes hitos pendientes de confirmar.
- **Inicio del desarrollo:** después de recibir la validación del profesor.

## 1. Cliente y necesidad

Pixel Sur es una asociación ficticia de aficionados a los videojuegos de Sevilla. Sus miembros juegan en distintas plataformas y acumulan títulos que quieren empezar, están jugando o ya han terminado. Actualmente organizan esa información con notas y hojas de cálculo, que les resultan incómodas de mantener y consultar desde el móvil. La asociación necesita una aplicación sencilla para que cada persona forme su colección privada seleccionando juegos de un catálogo común, actualice su estado y encuentre fácilmente qué tiene pendiente. Sus miembros no tienen conocimientos técnicos y necesitan formularios claros y una interfaz fácil de utilizar.

### Objetivo

Permitir que una persona gestione su colección de videojuegos desde una cuenta personal, sin depender de notas dispersas ni hojas de cálculo.

El recorrido principal será: registrarse, consultar el catálogo común, añadir un juego existente a su colección, actualizar su estado y consultar la colección mediante filtros.

El éxito del MVP se comprobará realizando ese recorrido completo, verificando que los cambios persisten y que dos cuentas mantienen sus datos separados.

## 2. Tipo de proyecto y justificación

**Tipo: aplicación web.**

El valor principal está en las operaciones que realiza cada usuario sobre sus propios datos: añadir referencias a juegos del catálogo a su colección, consultarlas, actualizar su estado y plataforma y retirarlas de su colección.

Cada persona necesita una cuenta y una colección privada. Por eso se utilizarán una base de datos y autenticación.

La aplicación será independiente de Tueste Norte: su problema central será la gestión de una colección personal, sin catálogo comercial, blog ni suscripciones.

## 3. Stack propuesto

| Tecnología | Uso y justificación ligada a la necesidad |
| --- | --- |
| Next.js con App Router | Permite construir la interfaz y las operaciones del servidor que necesita una aplicación con cuentas y datos privados. |
| TypeScript | Ayuda a mantener coherentes los campos y estados de los juegos y facilita revisar el código. |
| Tailwind CSS | Permite construir una interfaz consistente y adaptable a móvil y ordenador. |
| Drizzle ORM | Define las relaciones y restricciones del modelo y permite mantener sus cambios mediante migraciones. |
| SQLite/D1 | Almacena usuarios y colecciones. Se utilizará D1 local emulado con Wrangler durante el desarrollo y una base D1 remota para producción. |
| better-auth | Gestiona el registro, el acceso con correo y contraseña, las sesiones y el cierre de sesión. |
| Cloudflare Workers con OpenNext | Es el camino de despliegue trabajado en el curso para publicar la aplicación Next.js junto con su acceso a D1. |
| Git y GitHub | Conservan el historial de trabajo, la spec y las instrucciones de arranque y entrega. |

La parte informativa pública presentará la aplicación. El catálogo compartido y las colecciones se almacenarán en la base de datos; las entradas de cada colección serán privadas.

Las versiones y la configuración concreta de las dependencias se comprobarán con su documentación oficial durante la implementación.

## 4. Modelo de datos preliminar

Se definen **cinco entidades principales**. Las tablas auxiliares que necesite better-auth para autenticación y sesiones no añaden funcionalidades de negocio.

| Entidad | Campos principales | Relaciones y reglas |
| --- | --- | --- |
| Usuario, gestionado por better-auth | id, nombre, correo, fecha de creación y demás campos de autenticación | Un usuario tiene de cero a muchas entradas de colección. El correo de la cuenta es único. |
| Juego | id, slug, titulo | Registro compartido, sin propietario individual. El slug es un identificador estable y único del título o edición. |
| Plataforma | id, codigo, nombre | Catálogo de plataformas; el código es único y estable. |
| Juego–Plataforma | id, juego_id, plataforma_id | Vincula un juego con una plataforma disponible. La combinación juego_id y plataforma_id es única. |
| Entrada de colección | id, user_id, juego_plataforma_id, estado, created_at, updated_at | Pertenece a un usuario y referencia una combinación existente de juego y plataforma. La pareja user_id y juego_plataforma_id es única. |

### Relaciones

- **Juego N:M Plataforma**, mediante Juego–Plataforma.
- **Usuario 1:N Entrada de colección.**
- **Juego–Plataforma 1:N Entrada de colección.**

El título se guarda una sola vez en Juego. Una persona puede tener el mismo juego en dos plataformas, mediante dos entradas distintas. Dos personas pueden añadir el mismo juego y plataforma sin duplicar la información del catálogo.

### Carga y ampliación del catálogo

- El desarrollador preparará y revisará los datos iniciales de juegos, plataformas y sus relaciones en un archivo versionado del repositorio. La aplicación los consultará en la base de datos.
- Se cargará una selección inicial variada para la demo, incluyendo algún juego disponible en varias plataformas. **25 juegos no es un límite funcional ni una cantidad cerrada para la entrega.** El catálogo será ampliable; no se promete cubrir todos los videojuegos existentes.
- El desarrollador podrá incorporar más títulos mediante actualizaciones de esos datos. Los identificadores serán estables y la carga será repetible sin duplicar registros ni borrar las colecciones existentes.
- La revisión de los datos evitará entradas equivalentes con nombres distintos. Las ediciones diferentes tendrán identificadores diferenciados y un título que permita reconocerlas.
- No habrá extracción automática de datos, servicios externos ni panel de administración en el MVP.
- Los usuarios elegirán juegos existentes. Si un título todavía no figura en el catálogo, no podrán añadirlo en esta primera versión; podrá incorporarse posteriormente por el desarrollador.

### Reglas de la colección y autorización

- Los estados permitidos serán **pendiente**, **jugando**, **terminado** y **abandonado**. El estado inicial será **pendiente**.
- Solo se aceptarán combinaciones de juego y plataforma existentes en Juego–Plataforma.
- Una cuenta no podrá añadir dos veces la misma combinación de juego y plataforma. La base de datos lo garantizará mediante una restricción de unicidad.
- El usuario podrá modificar su estado y, si el juego está disponible en otras plataformas, cambiar a una de ellas sin crear duplicados en su colección.
- El usuario no podrá modificar títulos ni otros datos del catálogo compartido.
- Retirar una entrada de una colección solo eliminará esa relación personal. No eliminará el juego, la plataforma ni las entradas de otras personas.
- El propietario de cada entrada se obtendrá de la sesión del servidor, tanto en las consultas como en las modificaciones. No se aceptará un propietario enviado desde el navegador como prueba de autorización.
- Las claves foráneas impedirán referencias inexistentes. La actualización del catálogo no borrará registros referenciados por colecciones.

## 5. Funcionalidades y alcance

### MVP imprescindible

1. **Registro, acceso y salida.** Crear una cuenta con nombre, correo y contraseña; iniciar sesión; cerrar sesión. Controlar datos inválidos, correo registrado y credenciales incorrectas.
2. **Consultar el catálogo común.** Mostrar los títulos precargados y sus plataformas disponibles para seleccionar un juego existente.
3. **Colección privada.** Mostrar solo las entradas del usuario autenticado. Una cuenta nueva tendrá un estado vacío con una acción clara para comenzar su colección.
4. **Añadir a la colección.** Seleccionar un juego del catálogo, una de sus plataformas disponibles y un estado. Guardar la referencia y el estado en la base de datos.
5. **Actualizar una entrada propia.** Cambiar su estado o su plataforma, entre las disponibles para ese juego. Los cambios persistirán tras recargar o volver a entrar.
6. **Retirar de la colección.** Pedir confirmación antes de eliminar una entrada propia. Cancelar conservará la entrada; confirmar no afectará al catálogo ni a otras cuentas.
7. **Filtrar la colección.** Filtrar por estado y plataforma, por separado o combinados, con una opción para ver todos los valores.
8. **Validación y errores controlados.** Validar en el servidor las operaciones; mostrar mensajes comprensibles para datos inválidos, duplicados, fallos al guardar y sesiones caducadas.
9. **Interfaz utilizable.** Adaptación a móvil y ordenador, formularios con etiquetas, navegación por teclado, foco visible y estados de carga y vacío comprensibles.

La colección mostrará primero las entradas añadidas más recientemente. El catálogo se ordenará por título. La selección de un título existente sustituye a la introducción libre de títulos; no se amplía el MVP con gestión editorial.

### Deseable, solo después de completar y desplegar el MVP

- Buscar juegos por parte de su título en el catálogo o la colección.
- Mostrar el número de juegos por estado.
- Ordenar la colección alfabéticamente.
- Añadir una nota privada breve a una entrada de colección.

Estas mejoras no serán necesarias para considerar terminado el MVP. Su incorporación requerirá actualizar la spec y comprobar que cabe en el tiempo disponible.

### Fuera de alcance de esta entrega

- Propuestas de nuevos juegos realizadas por los usuarios y su estado de revisión.
- Equipo de revisión, roles de moderación y panel para validar propuestas.
- Validación de propuestas mediante IA.
- Importación automática de Steam, PlayStation, Xbox u otros servicios; extracción automática de datos y descarga de carátulas.
- Subida de imágenes y gestión de archivos.
- Perfiles públicos, amistades, chat, comentarios o colecciones compartidas.
- Reseñas, puntuaciones públicas y recomendaciones automáticas.
- Préstamos, compraventa, pagos, suscripciones o gestión de cuotas de la asociación.
- Panel de administración, validación de pertenencia a la asociación y edición del catálogo o las plataformas desde la aplicación.
- Inicio de sesión con redes sociales, verificación del correo y recuperación de contraseña por correo.
- Aplicación móvil nativa.

La inscripción a la aplicación estará abierta en la demo. La asociación será el cliente impulsor, pero no habrá un sistema de altas o cuotas de socios.

**Ampliación futura sugerida por Fran:** permitir que una persona proponga un juego que no encuentre, dejar la propuesta pendiente de revisión y publicarla en el catálogo cuando sea validada. Esta posibilidad queda documentada para otra fase. No se añaden tablas, pantallas, permisos ni estados de moderación al MVP actual.

### Criterios de aceptación del MVP

| ID | Comprobación observable |
| --- | --- |
| CA-01 | Una persona puede registrarse, entrar y salir. Los datos inválidos y las credenciales incorrectas producen un mensaje controlado. |
| CA-02 | Una cuenta nueva muestra una colección vacía y permite consultar el catálogo inicial cargado en la base de datos. |
| CA-03 | Añadir un juego y plataforma del catálogo guarda una referencia personal y su estado. La entrada persiste tras recargar o volver a entrar. |
| CA-04 | Cambiar el estado o la plataforma disponible de una entrada propia conserva los cambios sin modificar los datos del juego compartido. |
| CA-05 | Cancelar la confirmación de retirada conserva la entrada; confirmar elimina solo esa entrada personal. El catálogo y las colecciones de otras cuentas permanecen intactos. |
| CA-06 | Los filtros de estado y plataforma funcionan por separado y combinados. Si no hay coincidencias, se informa sin mostrar un error. |
| CA-07 | Se rechazan combinaciones de juego y plataforma inexistentes, estados no permitidos y entradas duplicadas de la misma cuenta. Una petición inválida no modifica los datos. |
| CA-08 | Dos cuentas pueden añadir el mismo juego y plataforma con estados distintos. Solo existe un registro del juego compartido y cada cuenta mantiene su entrada privada. Intentar consultar o modificar entradas ajenas no expone ni altera esos datos. |
| CA-09 | Una persona sin sesión no puede consultar colecciones privadas ni realizar operaciones. Si la sesión caduca, se informa o se solicita entrar de nuevo sin ejecutar el cambio. |
| CA-10 | La aplicación puede recorrerse con teclado y utilizarse en móvil; los formularios tienen etiquetas y los errores se muestran junto a la operación correspondiente. |
| CA-11 | El recorrido del MVP funciona también en producción sobre la base de datos remota, y el README permite arrancar el proyecto localmente. |
| CA-12 | Repetir la carga de los datos iniciales no duplica el catálogo. Ampliarlo conserva los identificadores y las colecciones existentes. |

## 6. Plan personal por hitos

Según la aclaración de Fran del 09/12/2026, el proyecto comienza con la reunión de arranque de ese día y el hito 1 dispone de una semana desde entonces. Los siguientes hitos seguirán el calendario que concrete el profesor. La referencia al 18 de diciembre del enunciado original no se toma como fecha final confirmada después de esta aclaración.

| Hito | Trabajo previsto | Evidencia que entregaré |
| --- | --- | --- |
| 1. Propuesta y spec | Revisar el cliente, el modelo y el alcance con el profesor. Documentar los ajustes que solicite. Incorporar el ajuste de catálogo compartido aceptado por Fran antes de programar. | Esta spec en Markdown, enviada por el canal del curso. |
| 2. Arquitectura y esqueleto | Crear un repositorio independiente, inicializar Next.js, preparar la estructura y las variables de entorno de ejemplo, definir Drizzle y aplicar las migraciones locales. Cargar el catálogo inicial de juegos, plataformas y sus relaciones. Preparar el primer despliegue. | Repositorio que arranca siguiendo el README, spec actualizada, esquema y migraciones. Primer despliegue recomendado. |
| 3. MVP funcional | Completar el registro y las sesiones, consultar el catálogo y añadir, listar, actualizar y retirar entradas de colección, aplicar filtros y comprobar privacidad, validación y errores. Trabajar una funcionalidad completa cada vez. | MVP local completo, repo al día y vídeo o mini-demo de 2-3 minutos. Actualizar producción si ya está disponible. |
| 4. Entrega y defensa | Comprobar el MVP en producción, revisar accesibilidad y errores, terminar el README y ensayar el recorrido y las explicaciones del código. | URL pública, repositorio con historial completo, spec final y README profesional. Defensa con demo de 10 minutos y preguntas sobre el código. |

### Forma de trabajo

- Haré commits frecuentes con mensajes que expliquen cambios concretos. No concentraré todo el proyecto en una entrega final.
- Probaré cada funcionalidad desde la base de datos hasta la pantalla antes de empezar otra.
- Comprobaré tanto el funcionamiento habitual como los errores y los intentos de acceder a datos de otra cuenta.
- Desplegaré pronto y aplicaré las migraciones y la configuración necesarias en cada entorno. La base local y la remota son distintas.
- Mantendré los secretos fuera del repositorio y documentaré los nombres de las variables necesarias.
- Usaré la IA para aclarar decisiones, proponer pasos pequeños y revisar cambios. Revisaré sus propuestas y estudiaré el código hasta poder explicar lo que entrego.
- Si no llego a un hito, avisaré al profesor antes de la fecha y documentaré el recorte acordado. Mantendré los mínimos técnicos exigidos.

### README y preparación de la defensa

El README incluirá el cliente y el problema, el stack y su justificación, los pasos de instalación y arranque, la configuración, las migraciones y los datos iniciales, la URL de producción, las decisiones relevantes y cualquier recorte.

La demo seguirá este recorrido: entrar, consultar el catálogo, añadir un juego existente a la colección, cambiar su estado o plataforma, filtrar y retirar la entrada con confirmación. Se comprobará que el juego sigue en el catálogo y en la colección de otra cuenta. Prepararé dos cuentas para demostrar la separación de datos sin publicar sus contraseñas en el repositorio.

Antes de la defensa revisaré qué hace cada parte del código, cómo se validan los formularios, dónde se comprueba la sesión y por qué las operaciones solo afectan a las entradas propias y mantienen intacto el catálogo compartido.

## 7. Revisión del profesor y decisiones pendientes

- El 09/12/2026 Fran indicó que veía bien el proyecto y planteó considerar un catálogo único para evitar repetir títulos introducidos por diferentes usuarios.
- Se le propuso un catálogo común, preparado inicialmente por el desarrollador, ampliable y sin extracción automática de datos; cada persona seleccionaría juegos existentes para su colección privada.
- El 10/12/2026 Fran respondió que el planteamiento le parecía bien. Sugirió para fases posteriores que los usuarios propusieran juegos con una revisión previa, y aclaró que esa función no necesita estar en el MVP.
- Esta versión recoge ese planteamiento aceptado. La descomposición preliminar en cinco entidades concreta la relación entre catálogo, plataformas y colecciones.
- Queda pendiente confirmar con el profesor las fechas concretas de los siguientes hitos. Cualquier ampliación posterior del MVP se documentará y acordará antes de incorporarla.

## 8. Registro de cambios y recortes

| Fecha | Versión | Cambio y motivo | Estado |
| --- | --- | --- | --- |
| 30/11/2026 | 1.0 | Propuesta inicial. Se limita el MVP a la colección privada y la gestión manual de juegos para completar y defender el recorrido principal dentro del plazo. Se dejan fuera integraciones, funciones sociales, imágenes y administración. | Pendiente de validación. |
| 09/12/2026 | 1.1 | Actualización de la fecha de la propuesta para su envío al profesor. Se mantiene el alcance definido. | Pendiente de validación. |
| 10/12/2026 | 1.2 | Se incorpora el catálogo compartido aceptado por Fran, se separan las entradas privadas, se concretan cinco entidades y se actualizan funcionalidades y criterios. El catálogo es ampliable sin límite funcional de 25 juegos. Las propuestas de usuarios y su revisión, incluida IA, quedan para otra fase. Se corrige el calendario conforme a la aclaración del profesor. | Planteamiento aceptado por Fran; spec actualizada para reflejarlo. |

Cualquier cambio posterior registrará su fecha, motivo y, cuando afecte al MVP, la validación del profesor. La spec se incorporará al repositorio en el hito 2 y reflejará el estado real de la entrega.