# Ejemplos de Documentos Multi-Página

Este archivo muestra ejemplos de cómo usar el nuevo sistema de generación de documentos con múltiples páginas.

## Funciones Nuevas para Páginas

### 1. `page(content, pageNumber, title)`
Crea una página completa con numeración y navegación.

### 2. `pageHeader(title, subtitle)`
Crea un encabezado de página con título y subtítulo.

### 3. `pageFooter(pageNumber, totalPages)`
Crea un pie de página con numeración y fecha.

### 4. `pageBreak()`
Crea un separador de páginas.

## Ejemplo 1: Manual de Usuario (3 páginas)

**Prompt del usuario:**
```
Crea un manual de usuario con 3 páginas: introducción, instalación y configuración
```

**Código generado:**
```javascript
page(
  pageHeader("Manual de Usuario", "Guía Completa del Software") +
  title1("Introducción", "intro-title") +
  paragraph("Bienvenido al manual de usuario de nuestro software. Este documento le guiará a través de todas las funcionalidades disponibles.", "intro-content") +
  paragraph("El software está diseñado para ser intuitivo y fácil de usar, pero este manual le ayudará a aprovechar al máximo todas sus características.", "intro-features") +
  ul([
    "Interfaz intuitiva y moderna",
    "Funciones avanzadas de procesamiento",
    "Soporte técnico disponible 24/7",
    "Actualizaciones regulares"
  ], "intro-features-list") +
  pageFooter(1, 3)
, 1, "Introducción") +
page(
  pageHeader("Manual de Usuario", "Guía Completa del Software") +
  title1("Instalación", "installation-title") +
  paragraph("Siga estos pasos para instalar el software en su sistema:", "installation-intro") +
  title2("Requisitos del Sistema", "requirements-title") +
  ul([
    "Windows 10 o superior",
    "4GB de RAM mínimo",
    "1GB de espacio en disco",
    "Conexión a internet"
  ], "requirements-list") +
  title2("Pasos de Instalación", "steps-title") +
  ol([
    "Descargue el instalador desde nuestro sitio web",
    "Ejecute el archivo .exe con permisos de administrador",
    "Siga las instrucciones del asistente de instalación",
    "Complete la configuración inicial"
  ], "installation-steps") +
  pageFooter(2, 3)
, 2, "Instalación") +
page(
  pageHeader("Manual de Usuario", "Guía Completa del Software") +
  title1("Configuración", "config-title") +
  paragraph("Configure el software según sus necesidades específicas:", "config-intro") +
  title2("Configuración Inicial", "initial-config-title") +
  table(
    ["Parámetro", "Valor Recomendado", "Descripción"],
    [
      ["Tema", "Claro", "Apariencia visual del software"],
      ["Idioma", "Español", "Idioma de la interfaz"],
      ["Notificaciones", "Activadas", "Alertas del sistema"],
      ["Auto-guardado", "Cada 5 minutos", "Frecuencia de guardado automático"]
    ]
  , "config-table") +
  title2("Personalización", "customization-title") +
  paragraph("Puede personalizar la configuración en cualquier momento desde el menú de preferencias.", "customization-content") +
  pageFooter(3, 3)
, 3, "Configuración")
```

## Ejemplo 2: Reporte Técnico (4 páginas)

**Prompt del usuario:**
```
Genera un reporte técnico sobre análisis de rendimiento con 4 páginas
```

**Código generado:**
```javascript
page(
  pageHeader("Reporte de Análisis de Rendimiento", "Evaluación Técnica del Sistema") +
  title1("Resumen Ejecutivo", "executive-summary") +
  paragraph("Este reporte presenta un análisis exhaustivo del rendimiento del sistema durante el último trimestre.", "summary-content") +
  blockquote("Los resultados muestran una mejora del 25% en el tiempo de respuesta general del sistema.") +
  title2("Objetivos del Análisis", "objectives") +
  ul([
    "Evaluar el rendimiento actual del sistema",
    "Identificar cuellos de botella",
    "Proponer mejoras optimización",
    "Establecer métricas de referencia"
  ], "objectives-list") +
  pageFooter(1, 4)
, 1, "Resumen Ejecutivo") +
page(
  pageHeader("Reporte de Análisis de Rendimiento", "Evaluación Técnica del Sistema") +
  title1("Metodología", "methodology") +
  paragraph("El análisis se realizó utilizando herramientas especializadas de monitoreo y métricas de rendimiento.", "methodology-content") +
  title2("Herramientas Utilizadas", "tools") +
  table(
    ["Herramienta", "Propósito", "Versión"],
    [
      ["Apache JMeter", "Pruebas de carga", "5.4.1"],
      ["Prometheus", "Monitoreo de métricas", "2.30.0"],
      ["Grafana", "Visualización de datos", "8.2.0"],
      ["New Relic", "APM y monitoreo", "8.0.0"]
    ]
  , "tools-table") +
  title2("Período de Análisis", "period") +
  paragraph("El análisis cubrió el período del 1 de enero al 31 de marzo de 2024.", "period-content") +
  pageFooter(2, 4)
, 2, "Metodología") +
page(
  pageHeader("Reporte de Análisis de Rendimiento", "Evaluación Técnica del Sistema") +
  title1("Resultados", "results") +
  paragraph("Los resultados del análisis muestran un rendimiento general satisfactorio con áreas de mejora identificadas.", "results-intro") +
  title2("Métricas Clave", "key-metrics") +
  table(
    ["Métrica", "Valor Actual", "Objetivo", "Estado"],
    [
      ["Tiempo de respuesta", "2.3s", "< 3s", "✅ Cumple"],
      ["Disponibilidad", "99.8%", "> 99.5%", "✅ Cumple"],
      ["Throughput", "1500 req/s", "> 1000 req/s", "✅ Cumple"],
      ["Error rate", "0.2%", "< 1%", "✅ Cumple"]
    ]
  , "metrics-table") +
  title2("Análisis de Cuellos de Botella", "bottlenecks") +
  paragraph("Se identificaron dos áreas principales que requieren optimización:", "bottlenecks-intro") +
  ul([
    "Base de datos: consultas lentas en reportes complejos",
    "API Gateway: latencia en autenticación"
  ], "bottlenecks-list") +
  pageFooter(3, 4)
, 3, "Resultados") +
page(
  pageHeader("Reporte de Análisis de Rendimiento", "Evaluación Técnica del Sistema") +
  title1("Recomendaciones", "recommendations") +
  paragraph("Basado en el análisis realizado, se proponen las siguientes mejoras:", "recommendations-intro") +
  title2("Optimizaciones Inmediatas", "immediate") +
  ol([
    "Implementar índices adicionales en la base de datos",
    "Optimizar consultas de reportes complejos",
    "Configurar caché para autenticación",
    "Ajustar parámetros de conexión"
  ], "immediate-list") +
  title2("Mejoras a Largo Plazo", "long-term") +
  ul([
    "Migración a arquitectura de microservicios",
    "Implementación de CDN para contenido estático",
    "Optimización de algoritmos de procesamiento",
    "Expansión de infraestructura"
  ], "long-term-list") +
  title2("Conclusión", "conclusion") +
  paragraph("El sistema muestra un rendimiento sólido con oportunidades claras de mejora. Las optimizaciones propuestas pueden mejorar significativamente la experiencia del usuario.", "conclusion-content") +
  pageFooter(4, 4)
, 4, "Recomendaciones")
```

## Ejemplo 3: Documento de Políticas (2 páginas)

**Prompt del usuario:**
```
Crea un documento de políticas de empresa con 2 páginas
```

**Código generado:**
```javascript
page(
  pageHeader("Políticas de Empresa", "Manual de Conducta y Procedimientos") +
  title1("Política General", "general-policy") +
  paragraph("Esta política establece las normas de conducta y procedimientos que rigen las actividades de nuestra empresa.", "policy-intro") +
  title2("Valores Corporativos", "corporate-values") +
  ul([
    "Integridad en todas nuestras acciones",
    "Excelencia en el servicio al cliente",
    "Innovación continua",
    "Responsabilidad social",
    "Trabajo en equipo"
  ], "values-list") +
  title2("Código de Ética", "ethics-code") +
  paragraph("Todos los empleados deben adherirse al código de ética establecido por la empresa.", "ethics-intro") +
  blockquote("La honestidad, transparencia y respeto son fundamentales en todas nuestras interacciones.") +
  title2("Política de Confidencialidad", "confidentiality") +
  paragraph("La información de la empresa y de nuestros clientes debe mantenerse estrictamente confidencial.", "confidentiality-content") +
  pageFooter(1, 2)
, 1, "Política General") +
page(
  pageHeader("Políticas de Empresa", "Manual de Conducta y Procedimientos") +
  title1("Procedimientos Operativos", "operational-procedures") +
  paragraph("Los siguientes procedimientos deben seguirse en las operaciones diarias de la empresa:", "procedures-intro") +
  title2("Horarios de Trabajo", "work-schedule") +
  table(
    ["Departamento", "Horario", "Días Laborales"],
    [
      ["Administración", "8:00 - 17:00", "Lunes a Viernes"],
      ["Soporte Técnico", "9:00 - 18:00", "Lunes a Viernes"],
      ["Ventas", "8:00 - 19:00", "Lunes a Sábado"],
      ["Mantenimiento", "24/7", "Todos los días"]
    ]
  , "schedule-table") +
  title2("Política de Vacaciones", "vacation-policy") +
  paragraph("Los empleados tienen derecho a 20 días de vacaciones anuales pagadas.", "vacation-content") +
  title2("Política de Seguridad", "security-policy") +
  ul([
    "Acceso controlado a instalaciones",
    "Uso obligatorio de credenciales",
    "Reporte inmediato de incidentes",
    "Capacitación regular en seguridad"
  ], "security-list") +
  title2("Contacto y Emergencias", "emergency-contact") +
  paragraph("Para emergencias, contacte al supervisor inmediato o al departamento de recursos humanos.", "emergency-content") +
  pageFooter(2, 2)
, 2, "Procedimientos Operativos")
```

## Características del Sistema de Páginas

### 1. Navegación Automática
- Botones de navegación entre páginas
- Indicador de página actual
- Navegación deshabilitada en extremos

### 2. Estilo Profesional
- Encabezados y pies de página consistentes
- Numeración automática de páginas
- Diseño responsive y moderno

### 3. Funcionalidades Avanzadas
- Identificadores únicos para edición
- Estructura HTML semántica
- CSS y JavaScript integrados

### 4. Flexibilidad
- Número ilimitado de páginas
- Contenido personalizable por página
- Fácil edición y modificación

## Instrucciones de Uso

1. **Crear documento**: Usar `page()` para cada página
2. **Estructurar contenido**: Usar `pageHeader()` y `pageFooter()`
3. **Organizar información**: Distribuir contenido lógicamente
4. **Mantener consistencia**: Usar el mismo estilo en todas las páginas
5. **Incluir navegación**: El sistema genera automáticamente los controles

El sistema ahora puede generar documentos profesionales con múltiples páginas, perfectos para manuales, reportes, políticas y cualquier tipo de documento que requiera estructura de páginas. 