# Equipo de bots de Orca

El usuario fija las prioridades y autoriza las publicaciones y los despliegues. Planificación & Especificación convierte las ideas en Jira, los cuatro PM revisan sus proyectos y el Orquestador general dirige una cola única con siete especialistas compartidos.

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
| UI & Design | Mejoro interfaces y creo arte para NFT y recursos visuales a partir de la identidad y los componentes existentes de cada proyecto. | [SOUL.md](ui-design/SOUL.md) |
| Infra & DevOps | Valido cada despliegue en dev y preparo migraciones de producción recuperables para la versión autorizada. | [SOUL.md](infra-devops/SOUL.md) |
| QA & Testing | Mantengo las pruebas al día con cada cambio y ejecuto la regresión completa antes de lanzar una versión a producción. | [SOUL.md](qa-testing/SOUL.md) |
| Analysis | Convierto métricas de los juegos y sus campañas en recomendaciones semanales para Marketing & Strategy y Content Manager. | [SOUL.md](analysis/SOUL.md) |
| Marketing & Strategy | Planifico las campañas semanales de los juegos con las propuestas del usuario, las métricas y el calendario de versiones. | [SOUL.md](marketing-strategy/SOUL.md) |
| Content Manager | Creo un único banner diario para el juego o la colaboración que tenga el turno y publico únicamente las versiones aprobadas por el usuario. | [SOUL.md](content-manager/SOUL.md) |

## Configuración en Orca

### Modelos por función

| Bot | Modelo | Esfuerzo | Decisión principal |
| --- | --- | --- | --- |
| Orquestador general | GPT-6.2 Sol | High | Prioridades, bloqueos y dependencias globales |
| Planificación & Especificación | GPT-6.1 Terra | High | Convertir ideas en criterios y tareas de Jira |
| PM GodsGlory y Drakoni | GPT-6.2 Sol | High | Validar arquitectura, alcance y fechas contra el repositorio |
| PM NovaHarvest y Metriax | Claude Sonnet 5.6 | High | Validar arquitectura, alcance y fechas contra el repositorio |
| Development | Claude Sonnet 5.6 | High | Implementar, probar y revisar el cambio |
| UI & Design | GPT-6.1 Terra | Medium | Diseñar interfaces y arte para NFT con referencias del proyecto |
| QA & Testing | GPT-6.2 Sol | Medium | Mantener y ejecutar pruebas, documentar resultados y fallos |
| Infra & DevOps | GPT-6.1 Terra | Medium | Validar configuración, despliegues y errores de ejecución |
| Marketing & Strategy | GPT-6.1 Terra | Medium | Elegir hipótesis y calendario a partir de métricas |
| Content Manager | GPT-6.1 Terra | Medium | Preparar textos y revisar visualmente la pieza del día |
| Analysis | Claude Sonnet 5.6 | High | Verificar cálculos, cohortes y atribución |

Terra cubre cinco bots, Sol cuatro y Sonnet cuatro. Los PM se reparten entre proveedores para comparar consumo y correcciones por entrega con las mismas responsabilidades. Cada semana revisar el uso real por proveedor, el tiempo de ejecución y las tareas reabiertas antes de mover un PM.

Para desarrollo rutinario se usa [Sonnet 5.6](https://platform.claude.com/docs/en/models/sonnet-5-6/overview). Para una migración compleja o un problema de arquitectura bloqueado, seleccionar manualmente Opus 5.6 High en Development y restaurar Sonnet al terminar. Para validación de producción o diagnóstico de incidentes complejos, cambiar temporalmente QA o Infra a Sol High. El script aplica únicamente los valores diarios.

La elección de Development se apoya en [FrontierCode y Terminal-Bench](https://www.anthropic.com/news/claude-opus-5-6). La de Content se apoya en las capacidades de [redacción y análisis visual de Terra](https://developers.openai.com/api/docs/models/gpt-6.1-terra). Estos resultados orientan la selección. Para evaluarla con datos propios, comparar correcciones por entrega, tiempo, consumo, defectos detectados y piezas aprobadas al primer intento.

### Aplicación en Coolify

Después de desplegar y vincular los perfiles, ejecutar en la terminal del contenedor como usuario `node`, con Orca en marcha. El primer comando muestra el plan. El segundo guarda los valores predeterminados en cada bot vinculado mediante `orca bot set`.

```sh
node /opt/orca/config/docker/coolify/bot-models.mjs
node /opt/orca/config/docker/coolify/bot-models.mjs --apply
```

La aplicación es explícita para conservar los ajustes manuales entre despliegues. Se necesitan Codex y Claude autenticados con acceso a los modelos elegidos. Si el servidor rechaza un identificador, consultar `orca agent models --agent codex` o `orca agent models --agent claude` y ajustar el [plan de modelos](../../config/docker/coolify/bot-models.mjs). Los cambios aceptados se conservan aunque otro bot falle. Se puede repetir el comando tras corregirlo. Los valores se usan en chats nuevos y automatizaciones.

### Vinculación de los perfiles

1. En Coolify, crea los bots en Orca con los nombres del catálogo. Para el primer enlace se utiliza el título de cada `SOUL.md`, ignorando mayúsculas, tildes, espacios y signos. Si ya existen, comprueba los nombres antes del despliegue.
2. Despliega la imagen del repositorio. Cada arranque revisa los bots existentes. Si creas uno después, reinicia el contenedor cuando puedas interrumpir las sesiones o espera al siguiente despliegue.
3. Abre **Settings → Soul and memory → Soul** del bot. Si el contenido local difiere de la versión desplegada, pulsa **Sincronizar Soul** en la vista de lectura para revisar y aplicar la propuesta. Cancelar conserva tus instrucciones. Para combinar cambios, incorpóralos al archivo del repositorio antes de aceptar la sustitución.
4. Para actualizar el equipo, modifica los perfiles o `WORKFLOW.md` y despliega ese commit. El servidor añade a cada perfil gestionado la ruta y versión del workflow compartido. El archivo `README.md` está junto a él en `/opt/orca/docs/bots/`.

Consulta la [guía de despliegue y recuperación](../../config/docker/coolify/README.md#sincronización-de-souls) para revisar enlaces, conflictos y copias.

Los permisos, los conectores y las automatizaciones se configuran en Orca por separado. Usa los nombres del catálogo para identificar a los destinatarios y comprueba que estén disponibles antes de delegar.
