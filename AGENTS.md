# AGENTS.md — Don Pionono

Estas instrucciones aplican a cualquier agente que inspeccione o modifique este repositorio.

## 1. Flujo de trabajo y GitHub

- Todo el trabajo del repositorio debe realizarse directamente en GitHub. No utilizar workspace, clones locales ni modificar archivos fuera de GitHub, salvo que el usuario cambie expresamente esta instrucción.
- Antes de realizar cambios, inspeccionar la rama actual y los archivos relevantes en GitHub.
- La rama `main` es la rama de producción y está conectada al despliegue del sitio.
- Utilizar la rama `agents` para el trabajo de desarrollo.
- Nunca realizar commits directamente en `main` salvo autorización expresa del usuario para esa tarea concreta.
- No crear ramas, fusionar pull requests ni cambiar configuraciones del repositorio sin autorización cuando la acción no forme parte explícita de la tarea solicitada.
- Los cambios iniciales de documentación en `main` fueron autorizados expresamente por el usuario.

## 2. Alcance de los cambios

- Trabajar paso a paso y mantener cada tarea pequeña y enfocada.
- Inspeccionar primero el código relacionado y explicar el plan antes de implementar cambios no triviales.
- No reestructurar, reemplazar ni refactorizar código que ya funciona sin una razón clara y aprobación del usuario.
- No modificar archivos ajenos al alcance solicitado.
- Preservar el comportamiento existente, la identidad visual y el contenido de la marca.
- No modificar el dominio, DNS, configuración de Vercel, visibilidad del repositorio ni reglas de protección de ramas sin autorización expresa.

## 3. Tecnologías y convenciones

- Framework: Next.js con App Router.
- Lenguaje: TypeScript.
- UI: React y CSS propio / CSS Modules.
- Gestor de paquetes: npm.
- Versión mínima de Node.js: 20.
- Mantener compatibilidad con las dependencias y versiones ya definidas en `package.json` y `package-lock.json`.
- No introducir dependencias, frameworks de estilos ni servicios externos nuevos sin explicar su necesidad y obtener aprobación.
- Mantener el idioma y tono actuales del sitio salvo que el usuario solicite un cambio.

## 4. Seguridad y propiedad del proyecto

- Nunca incluir claves API, tokens, contraseñas, credenciales, datos privados ni valores de archivos de entorno en el código, commits o documentación.
- No publicar detalles internos de implementación en el README ni en documentación pública si no son necesarios.
- No añadir licencias ni conceder permisos de reutilización de código o recursos sin autorización del propietario.
- Tratar los recursos de marca, fotografías, textos y diseños como contenido propio del proyecto; no sustituirlos ni reutilizarlos fuera del alcance solicitado.

## 5. Validación y comunicación

- Revisar los diffs antes de confirmar cualquier cambio.
- No afirmar que una compilación, prueba o lint fue ejecutado si no existe evidencia verificable.
- Cuando haya cambios de código, revisar los checks disponibles y el resultado del despliegue de Vercel antes de declarar la tarea terminada.
- Informar con claridad qué archivos cambiaron, en qué rama y mediante qué commit.
- No realizar despliegues manuales, merges ni cambios de producción que el usuario no haya solicitado.
