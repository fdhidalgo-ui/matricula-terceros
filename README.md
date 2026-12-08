# Registro de matrícula de terceros - Pozuelo

Formulario estático responsive para GitHub Pages. Reproduce los campos y opciones proporcionados del formulario original, con carga de póliza (PDF, DOC, DOCX o imagen hasta 10 MB), validaciones, selección «Otro» y mensajes de envío.

## Publicar
1. Crear repositorio en GitHub y subir `index.html`, carpetas `css/` y `js/` manteniendo la estructura.
2. Activar GitHub Pages en **Settings > Pages > Deploy from a branch** si la política de la organización lo permite.
3. El frontend carga, pero **NO guarda registros** hasta conectar un backend seguro. En `js/config.js`, establecer `apiUrl` a la URL de un API autorizado, nunca a un flujo anónimo con acceso privilegiado.
4. Enlazar la URL publicada desde una página o tarjeta de SharePoint.

## Contrato del backend
`POST` multipart/form-data con los nombres de campo definidos en `js/ui.js` y el archivo `fotoPoliza`.
Respuesta JSON de éxito: `{"success":true,"id":"MAT-000123"}`. Fallos: HTTP 4xx/5xx con registro interno de errores. La API debe permitir CORS solo para los orígenes autorizados, limitar tamaño y frecuencia, validar MIME/contenido de archivos y protegerse contra abuso. No confiar en los datos o validaciones del navegador.

**Flujo recomendado:** GitHub Pages -> API autenticada / servicio seguro -> Power Automate -> SharePoint (Excel con tabla definida y biblioteca restringida) -> Outlook (acuse de recibo). Si el formulario lo usan terceros externos, definir primero la autenticación apropiada para ellos y la política de privacidad/retención. Un código de empleado corporativo no sirve como mecanismo de autenticación para todos los externos. No publicar URL de flujo HTTP anónimo ni secretos en JS. No usar un repositorio público para datos de personas o pólizas. GitHub Pages debe tratarse como alojamiento público incluso cuando el repositorio sea privado, según la configuración y el plan.

## Mapeo Excel
Los campos corresponden a las columnas existentes descritas en la hoja de matrícula: `Marca temporal`, `Dirección de correo electrónico`, `Nombre`, `Número de cédula...`, `Número de celular...`, `Número de póliza`, `Foto de la póliza`, `Jefe inmediato...`, `Número de celular del jefe inmediato`, `Correo del jefe inmediato`, `Nombre de la empresa contratista`, `Número de cédula jurídica o física de la empresa contratista`, `Tipo de servicio...`, `Cuenta...`, `Nombre del interventor`, `País`, `Ciudad`, `Fecha de nacimiento`, `Área...`. El backend debe asignar las columnas exactas de la tabla real y guardar en `Foto de la póliza` una referencia protegida al archivo de biblioteca, no una cadena base64. El ID debe generarse en servidor y evitar duplicados.

## Consideraciones pendientes antes de producción
- Verificar que el libro de Excel tenga una **tabla** para que Power Automate pueda agregar filas. Si no, convertir el rango de captura a tabla, sin modificar el histórico.
- Confirmar hoja/tabla destino, nombres exactos de columnas y manejo de los registros históricos.
- Definir almacenamiento protegido de pólizas, permisos y retención.
- Implementar servicio/API, autorización de externos, antivirus y acuse de recibo.
- Probar con datos ficticios, incluyendo envíos después del mediodía; el corte lo determina el proceso de matrícula, no bloquea la recepción.

## Seguridad
No subir archivos de pólizas ni respuestas reales a GitHub. Los datos personales deben circular solo por HTTPS y sistemas aprobados. No usar reCAPTCHA ni prometer captura de cuenta Google automáticamente: esa funcionalidad no se replica en una página estática.
