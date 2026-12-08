/* MÓDULO 01 - CONFIGURACIÓN. Nunca colocar secretos ni URL de flujo HTTP anónimo aquí. */
window.MATRICULA_CONFIG = Object.freeze({
  // URL pública de una API segura con autenticación/autorización, validación y protección antiabuso.
  apiUrl: '',
  maxFileBytes: 10 * 1024 * 1024,
  allowedExtensions: ['pdf','doc','docx','jpg','jpeg','png','webp'],
  requestTimeoutMs: 45000
});
