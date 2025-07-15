# Ejemplos de Uso del Generador de Documentos HTML

Este archivo contiene ejemplos prácticos de cómo usar el generador de documentos HTML integrado en el sistema.

## Funcionalidades Principales

### 1. Crear un Nuevo Documento

**Prompt del usuario:**
```
Crea un documento técnico sobre "Configuración de Base de Datos PostgreSQL" con secciones de instalación, configuración y troubleshooting
```

**Respuesta del sistema:**
- Genera código JavaScript usando las funciones HTML
- Crea identificadores únicos para cada elemento
- Guarda el documento en la base de datos
- Devuelve el HTML generado

**Ejemplo de código generado:**
```javascript
title1("Configuración de Base de Datos PostgreSQL", "main-title") +
section(
  title2("Instalación", "installation-title") +
  paragraph("Siga estos pasos para instalar PostgreSQL en su sistema:", "installation-intro") +
  ol([
    "Descargue PostgreSQL desde el sitio oficial",
    "Ejecute el instalador con permisos de administrador",
    "Configure la contraseña del usuario postgres",
    "Complete la instalación"
  ], "installation-steps")
, "installation-section") +
section(
  title2("Configuración", "config-title") +
  paragraph("Configure PostgreSQL para su entorno de desarrollo:", "config-intro") +
  table(
    ["Parámetro", "Valor", "Descripción"],
    [
      ["max_connections", "100", "Número máximo de conexiones"],
      ["shared_buffers", "256MB", "Memoria compartida"],
      ["effective_cache_size", "1GB", "Tamaño efectivo de caché"]
    ]
  , "config-table")
, "config-section")
```

### 2. Editar un Documento Existente

**Prompt del usuario:**
```
Edita el documento #doc-123 para agregar una nueva sección sobre "Backup y Restauración"
```

**Respuesta del sistema:**
- Recupera el documento existente de la base de datos
- Incluye el código y HTML actual en el prompt
- Genera nuevo código manteniendo la estructura existente
- Actualiza el documento con los cambios

**Ejemplo de edición:**
```javascript
// Código original + nueva sección
title1("Configuración de Base de Datos PostgreSQL", "main-title") +
section(
  title2("Instalación", "installation-title") +
  paragraph("Siga estos pasos para instalar PostgreSQL en su sistema:", "installation-intro") +
  ol([
    "Descargue PostgreSQL desde el sitio oficial",
    "Ejecute el instalador con permisos de administrador",
    "Configure la contraseña del usuario postgres",
    "Complete la instalación"
  ], "installation-steps")
, "installation-section") +
section(
  title2("Configuración", "config-title") +
  paragraph("Configure PostgreSQL para su entorno de desarrollo:", "config-intro") +
  table(
    ["Parámetro", "Valor", "Descripción"],
    [
      ["max_connections", "100", "Número máximo de conexiones"],
      ["shared_buffers", "256MB", "Memoria compartida"],
      ["effective_cache_size", "1GB", "Tamaño efectivo de caché"]
    ]
  , "config-table")
, "config-section") +
section(
  title2("Backup y Restauración", "backup-title") +
  paragraph("Procedimientos para respaldar y restaurar la base de datos:", "backup-intro") +
  ul([
    "Backup completo con pg_dump",
    "Backup incremental con WAL archiving",
    "Restauración desde backup completo",
    "Recuperación point-in-time"
  ], "backup-list")
, "backup-section")
```

### 3. Eliminar Elementos de un Documento

**Prompt del usuario:**
```
Elimina la sección de "Troubleshooting" del documento #doc-123
```

**Respuesta del sistema:**
- Identifica la sección a eliminar por su identificador
- Regenera el código sin esa sección
- Mantiene todos los demás elementos intactos

### 4. Modificar Contenido Específico

**Prompt del usuario:**
```
Cambia el título principal del documento #doc-123 a "Guía Completa de PostgreSQL"
```

**Respuesta del sistema:**
- Localiza el elemento por su identificador "main-title"
- Actualiza solo el contenido del título
- Preserva la estructura y otros elementos

## Tipos de Documentos Soportados

### Documentos Técnicos
- Manuales de instalación
- Guías de configuración
- Documentación de API
- Tutoriales paso a paso

### Documentos de Negocio
- Políticas de empresa
- Procedimientos operativos
- Manuales de usuario
- Reportes ejecutivos

### Formularios y Encuestas
- Formularios de contacto
- Encuestas de satisfacción
- Registros de datos
- Formularios de registro

## Identificadores Únicos

Cada elemento HTML tiene un identificador único que permite:

1. **Edición selectiva**: Modificar solo elementos específicos
2. **Eliminación precisa**: Remover elementos sin afectar otros
3. **Trazabilidad**: Rastrear cambios en elementos específicos
4. **Reutilización**: Referenciar elementos en futuras ediciones

### Convención de Nomenclatura
- `main-title`: Título principal
- `section-name`: Secciones principales
- `content-type`: Contenido específico
- `table-name`: Tablas de datos
- `list-name`: Listas de elementos

## Funciones HTML Disponibles

### Títulos
```javascript
title1("Título Principal", "main-title")
title2("Subtítulo", "subtitle-id")
title3("Sección", "section-id")
```

### Contenido
```javascript
paragraph("Texto del párrafo", "paragraph-id")
strong("Texto en negrita")
em("Texto en cursiva")
code("código inline")
```

### Listas
```javascript
ul(["Item 1", "Item 2", "Item 3"], "list-id")
ol(["Paso 1", "Paso 2", "Paso 3"], "ordered-list-id")
```

### Tablas
```javascript
table(
  ["Columna 1", "Columna 2", "Columna 3"],
  [
    ["Dato 1", "Dato 2", "Dato 3"],
    ["Dato 4", "Dato 5", "Dato 6"]
  ],
  "table-id"
)
```

### Estructura
```javascript
section(
  title2("Título de Sección", "section-title") +
  paragraph("Contenido de la sección", "section-content")
, "main-section")
```

## Mejores Prácticas

1. **Usar identificadores descriptivos**: `user-registration-form` en lugar de `form1`
2. **Mantener jerarquía**: Usar títulos de manera lógica (H1 → H2 → H3)
3. **Organizar contenido**: Agrupar elementos relacionados en secciones
4. **Validar estructura**: Asegurar que el HTML generado sea válido
5. **Probar ediciones**: Verificar que las modificaciones funcionen correctamente

## Casos de Uso Avanzados

### Documento con Formulario
```javascript
title1("Formulario de Contacto", "contact-form-title") +
form(
  div(
    label("Nombre:", "name-label") +
    input("text", "name", "Ingrese su nombre", "", "name-input")
  , "name-field") +
  div(
    label("Email:", "email-label") +
    input("email", "email", "Ingrese su email", "", "email-input")
  , "email-field") +
  div(
    label("Mensaje:", "message-label") +
    textarea("message", "Escriba su mensaje", 5, 50, "message-textarea")
  , "message-field") +
  button("Enviar", "submit", "submit-button")
, "/contact", "post", "contact-form")
```

### Documento con Navegación
```javascript
nav(
  ul([
    a("Inicio", "#home"),
    a("Servicios", "#services"),
    a("Contacto", "#contact")
  ], "nav-list")
, "main-navigation") +
main(
  section(
    title1("Bienvenidos", "welcome-title") +
    paragraph("Contenido principal de la página", "welcome-content")
  , "welcome-section")
, "main-content")
```

Este sistema proporciona una forma poderosa y flexible de generar y editar documentos HTML de manera programática, manteniendo la capacidad de modificar elementos específicos a través de identificadores únicos. 