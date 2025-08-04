# 🚀 FacturaGPT - Guía de Bienvenida para Nuevos Desarrolladores

Esta guía te ayudará a configurar tu entorno de desarrollo y entender los flujos de trabajo del proyecto.

## 📋 Tabla de Contenidos
- [Configuración Inicial](#configuración-inicial)
- [Ejecución del Proyecto](#ejecución-del-proyecto)
- [Flujo de Trabajo](#flujo-de-trabajo)
- [Comunicación del Equipo](#comunicación-del-equipo)
- [Información Técnica](#información-técnica)

---

## ⚙️ Configuración Inicial

### 1. Instalación de Dependencias
Una vez clonado el repositorio, instala las dependencias:

```bash
npm install --legacy-peer-deps
```

### 2. Configuración de Rutas API
En el archivo `src/apiBackend.js` encontrarás 3 rutas de producción y 3 rutas de localhost:

```javascript
// Para desarrollo local, activa estas líneas:
baseURL: "http://localhost:3006/api",
baseURL: "http://localhost:3006/monitor",
apiUrl: "http://localhost:3006";

// Y comenta estas líneas de producción:
// baseURL: "https://facturagpt.com/api",
// baseURL: "https://facturagpt.com/monitor",
// apiUrl: "https://facturagpt.com";
```

### 3. Configuración de Acceso
Añade tu correo electrónico en `app/config/valid_emails.txt` para obtener permisos de login, ya que la aplicación está en modo beta con acceso limitado.

---

## 🚀 Ejecución del Proyecto

### Frontend (Desarrollo)
```bash
npm run start
```

### Backend (Desarrollo)
```bash
# Ubicate en la carpeta
cd app
# Ejecuta node
nodemon service
```


### Solución de Problemas de Puertos
Si necesitas forzar el cierre de un puerto:
```bash
kill -9 $(lsof -t -i:3006)
```

---

## 🔄 Flujo de Trabajo

### 1. Comunicación de Jornada
**IMPORTANTE**: Debes comunicar por WhatsApp:
- **Inicio de jornada**: Cuando comiences a trabajar
- **Final de jornada**: Cuando termines de trabajar

### 2. Desarrollo de Features
1. Crea una nueva rama para tu feature
2. Desarrolla y prueba localmente
3. **Envía un Pull Request** con tus cambios
4. Espera la revisión del equipo

### 3. Comunicación de Dudas
**Regla importante**: Si tienes dudas sobre un ticket o no entiendes algo:
- **Pregunta ANTES** de empezar a trabajar
- Es mejor hacer 1 pregunta clara que 100 preguntas después
- Comunícate con el equipo por WhatsApp o el canal correspondiente

---

## 📱 Comunicación del Equipo

### Canales de Comunicación
- **WhatsApp**: Para comunicación diaria y reportes de jornada
- **GitHub**: Para Pull Requests y revisión de código
- **Canal del proyecto**: Para dudas técnicas y coordinación

### Buenas Prácticas
- Sé proactivo en la comunicación
- Reporta bloqueos o problemas inmediatamente
- Mantén al equipo informado de tu progreso
- Pregunta antes de asumir

---

## 🛠️ Información Técnica

### Estructura de Base de Datos

#### Roles de Usuario
- **`db_accounts`**: Usuarios con acceso a la plataforma (tienen PIN)
- **`db_otp`**: Códigos de verificación generados

#### Bases de Datos por Usuario
Cada usuario tiene bases de datos específicas: `db_[id]_[name]`

- **`[name]auth`**: Tokens de conexiones API
- **`[name]chat`**: Conversaciones con FacturaGPT
- **`[name]clients`**: Clientes obtenidos del OCR
- **`[name]products`**: Productos/activos del OCR
- **`[name]docs`**: Transacciones del OCR
- **`[name]notifications`**: Notificaciones del sistema
- **`[name]automations`**: Automatizaciones configuradas

### Automatizaciones
Ubicación: `@/services/automate/index.js`

**Tipos de Automatización:**
- **Entrada**: Captura archivos (Gmail, Outlook, Drive, Dropbox, WhatsApp)
- **Salida**: Procesa y envía datos (Telematel, Sheets, FTP, XML, Agencia)

**Flujo:**
1. Documento se lee y procesa
2. Se crean registros automáticos (cliente, productos, documento)
3. Datos disponibles para conversación con ChatGPT
4. Se registra la automatización para futuras ejecuciones



### Producción (Solo para deploy)
```bash
# Iniciar servicios con PM2
pm2 start npm --name "frontend" -- run start
pm2 start app/index.js --name "backend"
pm2 start app/monitor.js --name "monitor"

# Gestión de servicios del sistema
sudo systemctl enable facturagpt-backend
sudo systemctl restart facturagpt-backend
sudo systemctl status facturagpt-backend

# Ver logs
sudo journalctl -u facturagpt-backend -f
```

### Certificados SSL
```bash
sudo certbot certonly --standalone -d facturagpt.com -d www.facturagpt.com
```

*¿Necesitas ayuda? No dudes en preguntar al equipo por WhatsApp o en el canal correspondiente.*