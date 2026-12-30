# Lista de espera de AREA: conectar la planilla (5 minutos)

La página `solund.app/area` no anota a nadie hasta que hagas esto. Mientras
falte, quien deja su mail ve un error (nunca un "listo" falso).

1. **Planilla nueva.** En Google Drive creá una planilla en blanco llamada
   `AREA waitlist`. No la compartas con nadie ni actives "cualquiera con el
   enlace". No uses la de outliers.
2. **Secreto.** En una terminal corré `openssl rand -hex 32` y copiá el
   resultado. Guardalo en tu gestor de contraseñas; no lo pegues en el repo.
3. **Script.** En la planilla: Extensiones > Apps Script. Borrá lo que haya,
   pegá todo `waitlist.gs` (esta carpeta) y guardá.
4. **Propiedad.** En Apps Script: Configuración del proyecto (el engranaje) >
   Propiedades de la secuencia de comandos > Agregar. Nombre
   `WAITLIST_SECRET`, valor: el secreto del paso 2.
5. **Publicar.** Implementar > Nueva implementación > tipo "Aplicación web".
   Ejecutar como: **Yo**. Quién tiene acceso: **Cualquier persona**. Autorizá
   los permisos y copiá la URL que termina en `/exec`. "Cualquier persona" es
   necesario para que el sitio pueda escribir; sin el secreto no escribe y no
   devuelve datos.
6. **Vercel.** Proyecto `solund-landing` > Settings > Environment Variables
   (Production):
   - `WAITLIST_APPS_SCRIPT_URL`: la URL `/exec`.
   - `WAITLIST_SECRET`: el mismo secreto.
7. **Deploy.** Las variables valen a partir del siguiente deploy (Deployments >
   Redeploy, o el merge de la rama).
8. **Probar.** Abrí `solund.app/area?from=ig-bio`, anotá un mail tuyo y mirá
   que aparezca una fila en la hoja `Waitlist`. Después borrala.

Si cambiás el código del script: Implementar > Administrar implementaciones >
editar (lápiz) > Versión: nueva. Así la URL no cambia.

**Link para el mensaje de Instagram:** `https://www.solund.app/area?from=ig-dm`
(en la bio, `?from=ig-bio`). Sin `from` se guarda como `otro`.

**Si alguien pide que lo borren:** borrá su fila en la planilla.
