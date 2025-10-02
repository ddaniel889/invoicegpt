# FacturaGPT

Plataforma de automatización contable con IA: centraliza documentos, extrae datos, conversa con tu información y ejecuta flujos automáticos (OCR, integraciones y agentes).

## Contenidos
- Introducción rápida
- Requisitos e instalación
- Configuración (entorno y API)
- Ejecución (frontend y backend)
- Preguntas frecuentes
- Guía de contribución

---

## Introducción rápida
- Inicia sesión, crea o selecciona un workspace.
- Sube documentos a `Documentos` o conecta una entrada (Gmail, Drive...).
- Abre el `Chat` y pregunta por tus datos; el asistente cita y acciona.
- Crea automatizaciones para extraer, transformar y enviar datos a destinos.

## Requisitos e instalación
1) Node.js 18+ y npm
2) CouchDB accesible
https://help.clouding.io/hc/es/articles/360011341320-C%C3%B3mo-instalar-CouchDB-con-Let-s-Encrypt-en-Ubuntu-20-04-LTS
3) Clona el repo e instala dependencias:
```bash
npm install --legacy-peer-deps
```

## Configuración
- Edita `src/apiBackend.js` para apuntar a local o producción.
```javascript
// Desarrollo
baseURL: "http://localhost:3006/api";
baseURL: "http://localhost:3006/monitor";
apiUrl: "http://localhost:3006";
// Producción (comentar las de desarrollo y activar estas)
// baseURL: "https://facturagpt.com/api";
// baseURL: "https://facturagpt.com/monitor";
// apiUrl: "https://facturagpt.com";
```
- Acceso beta: añade tu email en `app/config/valid_emails.txt` (uno por línea).

## Ejecución
Frontend (desarrollo):
```bash
npm run start
```
Alternativa si necesitas más memoria:
```bash
cross-env GENERATE_SOURCEMAP=false craco start --max-old-space-size=8192
```
Backend (desarrollo):
```bash
cd app
nodemon service
```
Liberar puerto 3006:
```bash
kill -9 $(lsof -t -i:3006)
```

## Preguntas frecuentes
- ¿No puedo iniciar sesión? Verifica `app/config/valid_emails.txt`.
- ¿El chat no responde sobre ayuda? Revisa `src/translation/helpPage/es/helpPage.json`.
- ¿Errores CORS? Asegura URLs coherentes entre frontend/backend.

## Guía de contribución
- Crea ramas por feature y abre PRs pequeños.
- Elimina `console.log` antes de enviar.
- Incluye descripción clara, pasos de prueba y notas de despliegue.

Producción (PM2 ejemplo):
```bash
pm2 start npm --name "frontend" -- run start
-
pm2 start app/index.js --dev --name "backend"
pm2 start app/index.js --name backend --watch -- --dev


pm2 start app/monitor.js --name "monitor"
```
Certificados SSL:
```bash
sudo certbot certonly --standalone -d facturagpt.com -d www.facturagpt.com
```

¿Dudas? Usa el canal del proyecto o WhatsApp del equipo.