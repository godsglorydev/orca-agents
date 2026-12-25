# Equipo de bots de Orca

El usuario fija las prioridades y autoriza las publicaciones y los despliegues. Planificación & Especificación convierte las ideas en Jira, los cuatro PM revisan sus proyectos y el Orquestador general dirige una cola única con seis especialistas compartidos.

Consulta el [flujo semanal, diario y de producción](WORKFLOW.md) para configurar los turnos y las aprobaciones.

Cada entrega incluye una [ficha explicativa del cambio](WORKFLOW.md#ficha-de-cada-cambio) con valores, ejemplos y capturas de interfaz. Se guarda en Jira o en el almacenamiento persistente del proyecto según el acceso disponible.

## Catálogo

| Bot | Responsabilidad | Archivo para Orca |
| --- | --- | --- |
| Orquestador general | Dirijo una única cola de trabajo para GodsGlory, NovaHarvest, Metriax y Drakoni según las prioridades y fechas que marca el usuario. | [SOUL.md](orquestador-general/SOUL.md) |
| Planificación & Especificación | Convierto ideas del usuario y especificaciones de ChatGPT en tareas de Jira que el PM pueda priorizar y el equipo pueda verificar. | [SOUL.md](planificacion-especificacion/SOUL.md) |
| PM GodsGlory | Gestiono la planificación de GodsGlory en Jira y verifico sus entregas para que el Orquestador general pueda priorizarlas. | [SOUL.md](pm-godsglory/SOUL.md) |
| PM NovaHarvest | Gestiono la planificación de NovaHarvest en Jira y verifico sus entregas para que el Orquestador general pueda priorizarlas. | [SOUL.md](pm-novaharvest/SOUL.md) |
| PM Metriax | Gestiono la planificación de Metriax en Jira y verifico sus entregas para que el Orquestador general pueda priorizarlas. | [SOUL.md](pm-metriax/SOUL.md) |
| PM Drakoni | Gestiono la planificación de Drakoni en Jira y verifico sus entregas para que el Orquestador general pueda priorizarlas. | [SOUL.md](pm-drakoni/SOUL.md) |
| Development | Desarrollo una entrega pequeña y comprobable por turno, pruebo personalmente el cambio y lo documento antes de subirlo a dev. | [SOUL.md](development/SOUL.md) |
| Infra & DevOps | Valido cada despliegue en dev y preparo migraciones de producción recuperables para la versión autorizada. | [SOUL.md](infra-devops/SOUL.md) |
| QA & Testing | Mantengo las pruebas al día con cada cambio y ejecuto la regresión completa antes de lanzar una versión a producción. | [SOUL.md](qa-testing/SOUL.md) |
| Analysis | Convierto métricas de los juegos y sus campañas en recomendaciones semanales para Marketing & Strategy y Content Manager. | [SOUL.md](analysis/SOUL.md) |
| Marketing & Strategy | Planifico las campañas semanales de los juegos con las propuestas del usuario, las métricas y el calendario de versiones. | [SOUL.md](marketing-strategy/SOUL.md) |
| Content Manager | Creo un único banner diario para el juego o la colaboración que tenga el turno y publico únicamente las versiones aprobadas por el usuario. | [SOUL.md](content-manager/SOUL.md) |

## Configuración en Orca

1. En Coolify, crea los bots en Orca con los nombres del catálogo. Para el primer enlace se utiliza el título de cada `SOUL.md`, ignorando mayúsculas, tildes, espacios y signos. Si ya existen, comprueba los nombres antes del despliegue.
2. Despliega la imagen del repositorio. Cada arranque revisa los bots existentes. Si creas uno después, reinicia el contenedor cuando puedas interrumpir las sesiones o espera al siguiente despliegue.
3. Abre **Settings → Soul and memory → Soul** del bot. Si el contenido local difiere de la versión desplegada, pulsa **Sincronizar Soul** en la vista de lectura para revisar y aplicar la propuesta. Cancelar conserva tus instrucciones. Para combinar cambios, incorpóralos al archivo del repositorio antes de aceptar la sustitución.
4. Para actualizar el equipo, modifica los perfiles o `WORKFLOW.md` y despliega ese commit. El servidor añade a cada perfil gestionado la ruta y versión del workflow compartido. El archivo `README.md` está junto a él en `/opt/orca/docs/bots/`.

Consulta la [guía de despliegue y recuperación](../../config/docker/coolify/README.md#sincronización-de-souls) para revisar enlaces, conflictos y copias.

Los permisos, los conectores y las automatizaciones se configuran en Orca por separado. Usa los nombres del catálogo para identificar a los destinatarios y comprueba que estén disponibles antes de delegar.
