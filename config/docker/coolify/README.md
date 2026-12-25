# Orca Web en Coolify

La imagen compila el servidor Node, el cliente web y los recursos móviles del mismo commit. El servidor entrega la interfaz y acepta WebSockets por el puerto interno 6768. No requiere Electron ni una instalación de Orca en tu PC.

## Conectar el repositorio

1. Apunta un subdominio, por ejemplo `orca.tudominio.com`, al servidor de Coolify.
2. En **New Resource**, elige una aplicación desde Git. Si el repositorio es privado, conecta la GitHub App de Coolify con acceso a este repositorio.
3. Usa estos valores y sustituye el dominio por el tuyo.

| Campo                                         | Valor                                         |
| --------------------------------------------- | --------------------------------------------- |
| Repositorio                                   | `https://github.com/godsglorydev/orca-agents` |
| Branch                                        | `main`                                        |
| Build Pack                                    | `Dockerfile`                                  |
| Base Directory                                | `/`                                           |
| Dockerfile Location                           | `/config/docker/coolify/Dockerfile`           |
| Advanced → Build → Source commit availability | Opcional                                      |
| Domains                                       | `https://orca.tudominio.com`                  |
| Ports Exposes                                 | `6768`                                        |
| Ports Mappings                                | Vacío                                         |
| Réplicas                                      | Una                                           |
| Health check HTTP si lo configuras en Coolify | `GET /web-index.html` en el puerto `6768`     |

4. Puedes dejar la configuración de Git predeterminada. Si Coolify entrega un `SOURCE_COMMIT` válido, el servidor registra el commit. En caso contrario registra un SHA-256 del servidor y la CLI compilados. La interfaz se compila desde el fork y los enlaces de instalación de skills oficiales apuntan a la revisión de origen de `stablyai/orca`. Al actualizar las skills desde el proyecto original, actualiza esa revisión en el Dockerfile. Para construir localmente usa `docker build -f config/docker/coolify/Dockerfile .`.
5. En **Persistent Storage**, crea un volumen Docker llamado `orca-home` con destino `/home/node`. Debe permitir escritura al usuario del contenedor (UID y GID 1000). Guarda allí tus repositorios, por ejemplo en `/home/node/projects`. El mismo volumen conserva el perfil, las vinculaciones y las credenciales. Haz copias de seguridad privadas.
6. Deja los comandos de construcción e inicio predeterminados. Desactiva los despliegues simultáneos o progresivos para evitar que dos procesos usen el mismo perfil. Si tu instalación intenta arrancar dos contenedores a la vez, detén el anterior antes de desplegar. Pulsa **Deploy**.

La primera compilación descarga dependencias de Node y Rust. Requiere un servidor Linux x64 o ARM64 con salida a Internet. Antes de finalizar, la imagen inicia un perfil temporal, comprueba el HTML y genera un enlace de prueba. Ese perfil se elimina y el enlace no sirve para acceder a tu instancia.

## Vincular el navegador

En **Terminal** del contenedor de Coolify, como usuario `node`, ejecuta lo siguiente con tu dominio real, sin indicar el puerto interno.

```sh
orca pair --address wss://orca.tudominio.com
```

Abre el enlace HTTPS completo que aparece bajo **Or open it in a browser**. Incluye el fragmento `#pairing=...`. Trátalo como una contraseña. No lo publiques ni lo agregues al repositorio. Una vez vinculado, vuelve al mismo dominio con el mismo perfil del navegador. Genera un enlace nuevo para otro navegador.

El acceso permite ejecutar comandos en el contenedor. Restringe el dominio mediante VPN o una lista de IP de confianza en el proxy. Mantén HTTPS y el paso de WebSockets habilitados. No publiques el puerto 6768 en el host ni montes el socket de Docker. Para revisar accesos usa `orca pair devices` y para retirarlos consulta `orca pair revoke --help`.

## Usar agentes y actualizar

La imagen incluye Git, SSH, Node y npm. Instala y autentica las CLI que necesites desde la terminal del contenedor. Por ejemplo, para Codex ejecuta `npm install -g @openai/codex`. El prefijo global de npm está en `/home/node/.local`. Configura las credenciales en tiempo de ejecución y evita pasarlas como argumentos de construcción.

Para actualizar, despliega el nuevo commit de `main` con el mismo volumen. Si activas **Auto Deploy**, configura el webhook de GitHub en Coolify. El perfil y los archivos sobreviven al reemplazo del contenedor. Los procesos en ejecución se interrumpen.

Si la interfaz carga pero no conecta, verifica que el enlace use el dominio público con `wss://`, que el certificado sea válido y que el proxy permita la actualización a WebSocket. Un error 502 indica que debes revisar el estado del contenedor, sus logs y el puerto interno.

## Sincronización de Souls

La imagen incluye el [catálogo de perfiles](../../../docs/bots/README.md) en `/opt/orca/docs/bots/`. El comando predeterminado `orca-web` sincroniza los bots existentes antes de iniciar el servidor. Para que un push active la actualización, configura **Auto Deploy** en Coolify para la rama elegida e incluye `docs/bots/**` si usas filtros de rutas.

- En el primer arranque el sincronizador compara el nombre de `bot.json` con los títulos del catálogo. Vincula cada coincidencia por ID y carpeta del perfil. Mantén estable el nombre de la carpeta de cada perfil en Git. Puedes renombrar el bot en Orca después de vincularlo.
- Se aplica automáticamente el perfil si falta el Soul, si conserva la plantilla inicial de Orca o si coincide con el archivo del repositorio. En arranques posteriores se actualiza cuando coincide con la última propuesta desplegada. Una edición manual queda pendiente de revisión en **Soul → Sincronizar Soul**. El botón aparece en la web al existir una diferencia, en modo lectura.
- Las líneas `[souls]` del registro indican si se actualizó el bot, está al día, conserva una edición local o falta una coincidencia. Para un bot sin perfil, comprueba su nombre y reinicia el contenedor. Ante un aviso de revisión, comprueba el identificador y los permisos de la carpeta.
- El volumen de `/home/node` conserva la asociación en `~/.orca/bots/<carpeta>/.orca-repository-soul.json` y las copias anteriores en `SOUL.backup-*.md`. Para restaurar una versión, abre la copia correspondiente y pega el contenido en el editor Soul. Se tratará como una edición local. El historial, la memoria y las credenciales se gestionan por separado.
