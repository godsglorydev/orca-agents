# Cómo trabaja el equipo de Orca

El usuario decide prioridades, fechas y lanzamientos. El Orquestador mantiene **una tarea activa en todo el equipo**. Una tarea puede pasar por varios especialistas, uno cada vez. Jira conserva el plan y el estado. El hilo de Orca reúne las decisiones y los enlaces a las evidencias.

## De una idea a una semana aprobada

1. **Planificación & Especificación** recibe una conversación o un documento de ChatGPT. Busca coincidencias en Jira y prepara una épica si hay varias entregas. Divide por resultados comprobables y enlaza las dependencias. Registra el trabajo nuevo para revisión, sin ponerlo en marcha.
2. **El usuario y el Orquestador** acuerdan hitos comunes. Para «el 28 actualizamos Drakoni World» concretan mes, año, hora, zona y alcance. El PM de Drakoni calcula hacia atrás el tiempo de migración, ensayo, regresión y correcciones. Si el plazo peligra, propone reducir alcance o cambiar fecha.
3. **Cada PM**, por turnos, revisa Jira, arrastres, bloqueos y próximos plazos. Propone entregas pequeñas con su coste y el efecto de aplazarlas. Los PM de los juegos proponen ideas para el calendario compartido.
4. **Analysis → Marketing & Strategy → Content Manager** revisan resultados, incorporan las ideas del usuario y preparan el calendario semanal. El banner final se genera el día correspondiente.
5. **El Orquestador** combina los cuatro planes. Primero respeta las prioridades explícitas, después los vencimientos y dependencias, y por último el impacto y esfuerzo. Reserva tiempo para pruebas, documentación y correcciones. Explica qué queda fuera y por qué.
6. **El usuario** aprueba o modifica la propuesta. El Orquestador guarda la versión acordada, actualiza Jira y activa la primera tarea. Si la aprobación tarda, continúa únicamente con trabajo aprobado que siga vigente.

### Ficha de Jira

Usar los tipos, campos y estados disponibles en cada proyecto. Incluir en la descripción los datos sin campo propio.

- Proyecto, título orientado al resultado, origen de la idea, problema y usuario afectado.
- Alcance, exclusiones y criterios que otra persona pueda comprobar.
- Prioridad del usuario, impacto de demora, esfuerzo, dependencias y versión objetivo.
- Inicio previsto, vencimiento, zona horaria del hito y distinción entre propuesta y compromiso.
- Pruebas necesarias, documentación prevista y migración o recuperación cuando proceda.
- Responsable del turno, siguiente paso, enlaces a resultados y decisión pendiente.
- Una ficha por cambio, con valores comprobados y evidencias visuales cuando corresponda.

## Ficha de cada cambio

Quien realiza el cambio escribe la ficha al verificarlo. Infra y QA añaden sus resultados a la misma ficha. El PM comprueba que alguien que desconoce el proyecto puede entenderla y repetir el ejemplo. El Orquestador entrega al usuario el resumen breve y el enlace o la ubicación exacta. Si una tarea incluye varios cambios independientes, identificar cada uno por separado.

### Plantilla para Jira o para el archivo local

1. **Qué cambia y para quién**. Explica en dos o tres frases qué problema había, qué puede hacer ahora la persona y dónde está disponible. Indica proyecto, clave, fecha, entorno y versión.
2. **Cómo se usa**. Describe desde dónde empezar, qué seleccionar y qué se verá en cada paso. Explica los términos técnicos la primera vez que aparezcan.
3. **Valores y reglas**. Incluye los datos relevantes con sus unidades, valores predeterminados, límites, redondeos, plazos y excepciones. Señala si afectan a datos existentes. Distingue configuración real, ejemplo ilustrativo y dato pendiente de confirmar.

   | Parámetro | Antes | Ahora | Efecto para el usuario |
   | --- | --- | --- | --- |
   | Nombre y unidad | Valor anterior | Valor verificado | Qué se nota y cuándo |

4. **Ejemplo resuelto**. Muestra entrada, cálculo o condición y resultado. Incluye un caso límite si cambia el comportamiento.
5. **Comprobación**. Indica versión probada, pasos, resultado esperado y observado, limitaciones y qué queda pendiente de producción.
6. **Capturas**. Si cambia la interfaz, adjunta al menos una vista del resultado y, si ayuda, el antes y el después con el mismo tamaño y estado. Añade un pie que explique dónde mirar. Usa datos de prueba y respeta las reglas de captura del proyecto. Si no puedes capturar, explica el motivo y deja pasos reproducibles.

### Ejemplo ilustrativo con valores ficticios

> **Recompensa diaria en dev.** Ahora recibes 15 monedas al recoger el premio, frente a las 10 anteriores. Abre «Recompensas», pulsa «Recoger» y comprueba el saldo en la esquina superior derecha. Si empiezas con 40 monedas, terminas con 55 (40 + 15). Antes terminabas con 50. El aumento es de 5 monedas, un 50 % más por recogida.
>
> Puedes recoger el premio una vez al día. Si vuelves a pulsar antes de las 00:00 UTC, el saldo sigue en 55 y el botón muestra «Recogido». La captura del resultado debe mostrar ese botón y el saldo. El cambio está disponible en pruebas y pendiente de publicación.

### Guardado y recuperación

- Con acceso de escritura, publicar la ficha en la incidencia de Jira y adjuntar las capturas si el conector y los permisos lo permiten. Verificar el texto y los adjuntos en la incidencia antes de comunicar el enlace.
- Si solo se admite texto, dejar la ficha en Jira con el nombre y pie de cada imagen. Guardar la ficha y las imágenes en la carpeta persistente del proyecto. Si Jira no admite escritura, guardar allí la entrega completa.
- Usar `informes-cambios/<clave-o-id-local>/<cambio>/<revision>/resumen.md` junto a `antes.png` y `despues.png` cuando correspondan. En Coolify utilizar el volumen persistente del VPS. Indicar al usuario el equipo y la ruta absoluta. Comprobar que los archivos se abren y que las imágenes están enlazadas desde el resumen.
- Registrar qué quedó en Jira, qué quedó local y por qué. Al recuperar acceso, revisar primero la incidencia y sincronizar solo lo pendiente. Evitar credenciales, datos personales y enlaces privados de acceso en textos y capturas.

### Ejemplo de propuesta para un lunes

| Orden | Proyecto | Resultado esperado | Motivo | Turnos |
| --- | --- | --- | --- | --- |
| 1 | Drakoni | Validar en dev una mejora acordada para el día 28 | Desbloquea el ensayo de la versión | Development → Infra → QA → PM |
| 2 | GodsGlory | Banner y dos textos del lunes | Calendario semanal | Content → usuario → Content |

Repetir la planificación para los siete días, con una entrega diaria de desarrollo entre los cuatro proyectos y **un solo banner al día entre todos los juegos, siete por semana**. Metriax participa en desarrollo. Para cada fila real añadir clave de Jira, fecha, duración y hora límite si existe. Ajustar el orden a las ventanas de publicación. Si un anuncio de versión sustituye a la pieza diaria, dejarlo acordado.

## Rotación editorial

| Lunes | Martes | Miércoles | Jueves | Viernes | Sábado | Domingo |
| --- | --- | --- | --- | --- | --- | --- |
| GodsGlory | NovaHarvest | Drakoni | GodsGlory | NovaHarvest × Drakoni | Drakoni | GodsGlory |

El lunes siguiente le toca a NovaHarvest. La rotación sigue entre semanas para que cada juego tenga un turno cada tres días aproximadamente. En este ejemplo, NovaHarvest invita a Drakoni el viernes y Drakoni conserva su turno del sábado. Metriax queda fuera de la rotación.

Cada fecha tiene una tarea de Jira y una carpeta de campaña. En colaboraciones se comparte el banner, se identifican todos los participantes y se aprueban los textos y destinos de cada cuenta. Si una aprobación llega tarde, reprogramar la pieza en un turno disponible para mantener el límite diario.

## Turnos, bloqueos y recuperación

- Antes de activar trabajo, consultar en Jira la tarea activa y el último turno registrado. Solo el Orquestador cambia la selección. Los especialistas devuelven el resultado al mismo hilo. Una activación repetida retoma el estado guardado.
- Para cada turno enviar clave, objetivo, responsable, condición de cierre y enlaces precisos. Evitar reenviar historiales, repetir consultas o despertar a todos los bots. Preferir una solución simple y comprobar el resultado real.
- Si una decisión del usuario bloquea el avance, dejar la tarea en espera con evidencia, pregunta y punto de reanudación. Una vez en estado seguro, tomar la siguiente aprobada que tenga sus dependencias resueltas. Una operación en curso conserva el turno hasta terminar o quedar pausada de forma segura.
- Una respuesta devuelve la tarea a la cola. El Orquestador la coloca según urgencia al terminar el turno activo. Si todo está bloqueado, presentar las decisiones pendientes juntas y esperar respuesta.
- Al cierre diario registrar lo entregado en dev, publicaciones con enlaces, bloqueos, plazos en riesgo y primera tarea del día siguiente.

## Preguntas al usuario

Cada pregunta debe poder responderse desde el propio mensaje. El usuario decide cuánto leer. El resumen breve de una entrega no limita la explicación de una decisión. En un seguimiento, recordar lo acordado, qué ha cambiado y qué sigue pendiente.

1. **Decisión y recomendación.** Identificar proyecto y tarea por nombre, añadir la clave si existe y explicar en una frase qué se decide y qué opción se recomienda. Si falta información para recomendar, decir cuál.
2. **Contexto.** Explicar el objetivo original, qué ocurre hoy, qué descubrió el equipo y por qué importa ahora. Mostrar con un ejemplo qué vería la persona afectada antes y después. Aclarar los términos técnicos al usarlos.
3. **Alternativas.** Comparar opciones reales con los mismos criterios. Incluir beneficios, inconvenientes, riesgos, reversibilidad y efectos sobre plazos, coste y otras tareas cuando proceda. Explicar qué supone esperar. Distinguir resultados comprobados, estimaciones y supuestos. No inventar cifras ni alternativas.
4. **Para profundizar.** Indicar qué aporta cada fuente y enlazar directamente el informe, comentario o evidencia original. Incluir en el mensaje cualquier detalle que pueda cambiar la decisión, incluso si contradice la recomendación.
5. **Pregunta concreta.** Indicar qué se hará con cada respuesta y qué seguirá pendiente de autorización. Separar decisiones independientes. Para una aclaración sencilla basta un párrafo si cubre lo relevante.

### Cómo conservar el análisis

El autor guarda la explicación extensa en la tarea de Jira o actualiza la ficha existente. Si la decisión precede al cambio y Jira no está disponible, utiliza `informes-cambios/<clave-o-id-local>/decisiones/<tema>.md` en el almacenamiento persistente del proyecto. Registrar la referencia en la cola junto al punto de reanudación. Al resolver, anotar la decisión, el motivo y el siguiente paso en la misma fuente.

Cada intermediario transmite el resumen y la referencia original. El Orquestador consulta los apartados necesarios y comprueba el destino antes de compartirlo. Si solo existe una ruta del VPS, identificar el equipo y la ruta absoluta, aclarar las limitaciones de acceso y dejar pendiente la sincronización con Jira. Si no se puede guardar, conservar la explicación en el hilo autorizado e informar del fallo. No exponer secretos ni crear enlaces públicos.

### Ejemplo de pregunta al usuario

> **NovaHarvest · Anuncio del viernes.** Recomiendo preparar la guía para hoy y reservar el banner para el lanzamiento.
>
> **Por qué te lo pregunto ahora.** Hoy tenemos un único turno de publicación. La función del banner ya funciona en el servidor de pruebas, pero un jugador que abra el juego hoy todavía no encontrará esa opción. Aún no tenemos una fecha de lanzamiento confirmada.
>
> **A. Guía.** Los jugadores podrán seguirla hoy. Retrasamos el adelanto, pero podremos aprovechar el banner cuando la función esté disponible.
>
> **B. Adelanto.** Podemos generar interés antes del lanzamiento. Tendríamos que indicar que la función sigue en pruebas y evitar prometer una fecha. La guía quedaría para otro turno.
>
> He guardado el banner y ambos textos para retomar la tarea. Si esperamos, el turno de hoy podría quedar sin publicación.
>
> **¿Preparo la guía (A) o adapto el banner como adelanto (B)?** Te presentaré la pieza elegida para que apruebes la publicación por separado.

## Diseño de interfaces y arte para NFT

El Orquestador da turno a UI & Design cuando el encargo requiere una decisión visual o recursos nuevos. Para mejorar una pantalla, el bot parte de la interfaz actual y entrega a Development una propuesta con referencias, componentes, estados y medidas. El PM compara la implementación con la propuesta y las especificaciones al cerrar la tarea.

Para una colección de NFT, UI & Design prepara una muestra y las variantes previstas. Tras aprobar la dirección visual, genera y archiva los recursos. El PM valida que encajen en la colección. Si una pieza se usa en una campaña, Content Manager reutiliza el arte, prepara los textos y gestiona la aprobación dentro del turno editorial del día.

## De desarrollo a producción

Development comprueba su implementación antes de subirla. QA verifica el comportamiento mediante pruebas y registra los resultados. El PM usa esas evidencias para contrastar la entrega con las especificaciones, la arquitectura y los flujos existentes. Si detecta una diferencia, la devuelve al Orquestador con un ejemplo concreto.

| Momento | Responsable | Evidencia para avanzar |
| --- | --- | --- |
| Implementación | Development | Cambio sencillo, prueba propia del flujo y casos afectados, documentación de uso y revisión subida a dev |
| Despliegue en dev | Infra & DevOps | Revisión desplegada, estado del servicio, registros y comprobación funcional |
| Cobertura en dev | QA & Testing | Pruebas adaptadas o añadidas según el cambio, ejecución focalizada y riesgos pendientes |
| Cierre en dev | PM | Cumplimiento de las especificaciones, encaje en la arquitectura y el producto, guía actualizada y versión prevista |
| Preparación solicitada por el usuario | PM e Infra, por turnos | Alcance cerrado, candidato identificado, copia recuperable, ensayo de migración, tiempos y plan de reversión |
| Antes de producción | QA & Testing | Regresión completa del candidato en entorno representativo, incluidos datos, compatibilidad y flujos críticos |
| Decisión | Orquestador y usuario | Resumen de cambios, impacto, duración, riesgos, recuperación y autorización para esa versión y ventana |
| Ejecución | Infra & DevOps | Copia actual verificada, migración registrada, integridad de datos, versión, errores y latencia |
| Verificación y comunicación | QA → PM → Content Manager | Comprobaciones críticas seguras, versión estable, notas archivadas y anuncio aprobado en Discord y X |

Un fallo en dev vuelve a Development dentro de la misma tarea. Si falla la regresión, corregir y volver a validar el candidato resultante. Si producción supera los límites acordados, detener el avance, aplicar el plan de recuperación y verificar los datos antes de reabrir el servicio. Mantener el anuncio pendiente hasta confirmar estabilidad.

## Campañas y publicación

Reutilizar en DrakoniHub la carpeta `Creative/Marketing/Campaigns/AAAA-MM-DD-juego-tema/`. Conservar `post.json`, `banner.png`, `original.png`, `chatgpt-prompt.md`, `discord.md`, `discord-ready.txt` y `x.txt`. En el README de cada campaña guardar objetivo, procedencia de la idea, versión, texto alternativo, aprobación, resultados y enlace a Jira. Conservar las revisiones presentadas al usuario.

1. Content Manager presenta imagen y textos finales, destinos, menciones y horario. Registrar el mensaje de aprobación con la revisión y los canales autorizados. Cualquier cambio de contenido o destino requiere nueva revisión. Aprobar el calendario semanal solo fija el plan.
2. Para Discord reutilizar el script existente desde la raíz de DrakoniHub. Este ejemplo prepara la vista previa de un único juego. El cuerpo debe excluir el encabezado que añade el script.

   ```sh
   python3 Scripts/discord_announce.py --project godsglory --channel announcements --title "Título de la pieza" --body-file ruta/discord.md --image ruta/banner.png
   ```

   Elegir `godsglory`, `novaharvest` o `drakoni`. Añadir `--send` únicamente tras aprobar la vista previa exacta. **Drakoni activa @everyone automáticamente**. Si se desea un anuncio sin esa mención, adaptar antes el script para poder desactivarla.
3. Para X se propone añadir en DrakoniHub un comando que lea `post.json`, `x.txt` y el banner. Debe mostrar una vista previa por defecto, verificar cuenta, revisión y aprobación, subir la imagen con texto alternativo y publicar con la cuenta autorizada. Hasta disponer de ese comando y acceso a X, dejar el paquete listo para publicación manual y anotar el enlace real cuando exista.
4. Registrar por pieza, revisión, cuenta y canal el intento, estado, hora, identificador y enlace. Si Discord funciona y X falla, reanudar solo X. Ante un resultado incierto, comprobar el canal antes de repetir. Conservar credenciales fuera del archivo de campañas.
5. Analysis compara periodos equivalentes por juego y canal. Registra impresiones, clics, interacciones y conversiones disponibles, con sus fuentes y denominadores. Propone un ejemplo visual y una hipótesis medible por juego para la siguiente semana.

## Configuración propuesta en Orca

- Instalar los [13 perfiles](README.md) en el mismo servidor. Dar acceso a Jira por proyecto mediante una integración autorizada disponible para los agentes del VPS. Comprobar lectura y escritura, acceso a repositorios, despliegues y métricas. Conectar un generador de imágenes a UI & Design y Content Manager. Facilitar al primero los recursos visuales de los proyectos y al segundo el archivo de campañas y el publicador en el VPS.
- Programar una única [automatización de Orca](../site/content/docs/bots/index.mdx) diaria del Orquestador en la zona horaria del usuario. El lunes comienza con la revisión semanal. El resto de los días recupera el plan. Cada devolución de turno o aprobación continúa el hilo. Usar la reasignación de Orca entre bots del mismo servidor cuando proceda.
- Para impedir solapamientos incluso con dos activaciones simultáneas, el ejecutor debe reservar el turno de forma atómica y persistente. Hasta implementar ese control, mantener un solo despachador y verificar manualmente las reanudaciones. Los perfiles describen el protocolo y por sí solos no garantizan exclusión mutua.
- Antes de activar envíos, ensayar con una pieza de prueba en vista previa, simular una aprobación pendiente y verificar que se recupera el siguiente encargo sin duplicar la publicación.

### Mensaje para la automatización diaria

> Recupera la cola y la versión del plan aprobada. Si hay un turno abierto, comprueba su estado antes de asignar nada. Al inicio de semana reúne por turnos las propuestas de los PM y el equipo de campañas y preséntame el plan para aprobarlo. Para hoy comprueba la entrega de desarrollo y el único banner del día para el juego o la colaboración prevista. Mantén la rotación entre semanas y comprueba que haya siete banners semanales en total. Activa solo la primera tarea aprobada disponible. Al terminar o quedar bloqueada de forma segura, guarda el resultado y continúa con la siguiente. Resume al final las entregas, las decisiones que necesitas de mí y los próximos vencimientos.
