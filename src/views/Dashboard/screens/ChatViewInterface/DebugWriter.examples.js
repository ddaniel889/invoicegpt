// Examples for DebugWriter (converted from JSON to JS and expanded)
// Export default array of rich examples with longer texts

const examples = [
  {
    title: 'Plan de producto — Investigación y estrategia (ampliado)',
    type: 'pensando',
    text: [
      'Paso 1: Contexto y objetivos',
      'Desarrollar un producto que optimice la gestión de facturas con IA.',
      'Definir métricas de éxito (adopción, NPS, eficiencia operativa).',
      '',
      'Paso 2: Investigación de usuarios',
      'Entrevistas con 12 pymes, shadowing en flujos reales, análisis de fricciones.',
      'Documentar insights, JTBD y arquetipos.',
      '',
      'Paso 3: Mapa de soluciones',
      'Prototipos de extracción de datos, validación de campos, conciliación bancaria.',
      'Análisis de impactos técnicos y regulatorios.',
      '',
      'Paso 4: Riesgos y mitigaciones',
      'Detección de PII, políticas de retención, idempotencia y auditoría.',
      'Estrategia de fallback manual y alertas.',
      '',
      'Paso 5: Roadmap y KPIs',
      'Fases por hitos trimestrales, instrumentación y tablero de métricas.',
      'Incluye milestones, dueños, riesgos y supuestos.'
    ].join('\n')
  },
  {
    title: 'Diseño UI — Sistema de componentes (detalle)',
    type: 'diseñando',
    text: [
      '1. Principios de diseño',
      'Consistencia, accesibilidad y rendimiento.',
      '',
      '2. Paleta y tipografía',
      'Definir tokens de color (modo claro/oscuro), escalas tipográficas y espaciados.',
      '',
      '3. Componentes base',
      'Botones, formularios, tablas con estados, avisos y banners.',
      '',
      '4. Patrones de interacción',
      'Validación inline, carga progresiva, edición en línea, accesos rápidos.',
      '',
      '5. Librería y documentación',
      'Storybook con ejemplos, guidelines y casos límite.',
      'Cubre temas de i18n, RTL y performance.'
    ].join('\n')
  },
  {
    title: 'Entrega — Pipeline y despliegue (end-to-end)',
    type: 'ejecutando',
    text: [
      '- Construcción',
      'Compilación, verificación de tipos y tests.',
      '',
      '- Seguridad',
      'Escaneo de dependencias, políticas de secretos y SAST.',
      '',
      '- Despliegue',
      'Canary, migraciones con rollback y smoke tests.',
      '',
      '- Observabilidad',
      'Logs estructurados, métricas de latencia/errores y trazas distribuidas.',
      '',
      '- Post-mortem',
      'Plantilla y checklist de acciones correctivas.'
    ].join('\n')
  },
  {
    title: 'Extracción de datos de facturas — OCR + Validación',
    type: 'creando',
    text: [
      'Objetivo',
      'Implementar pipeline OCR con validación de campos y normalización.',
      '',
      'Entradas',
      'PDF, imagen o email con adjuntos.',
      '',
      'Pasos',
      '1) Preprocesamiento (deskew, denoise, binarización).',
      '2) OCR (tesseract/cloud) con idioma es-ES.',
      '3) Detección de campos (regex + ML).',
      '4) Validación (IVA, NIF, totales, fechas).',
      '5) Normalización y exportación (JSON/CSV).',
      '',
      'Salida',
      'Objeto estructurado con confidences y trazabilidad.'
    ].join('\n')
  },
  {
    title: 'Conciliación bancaria — Reglas y tolerancias',
    type: 'pensando',
    text: [
      'Contexto',
      'Conciliar movimientos con facturas emitidas/recibidas.',
      '',
      'Estrategia',
      '1) Fuzzy match por importe y fecha (±3 días).',
      '2) Regla por referencia/Concepto.',
      '3) Reglas específicas de cliente/proveedor.',
      '4) Revisión manual asistida por IA.',
      '',
      'KPIs',
      'Cobertura de conciliación, tasa de error, tiempo medio de resolución.'
    ].join('\n')
  },
  {
    title: 'Seguridad y cumplimiento — PII y auditoría',
    type: 'info',
    text: [
      'PII',
      'Detección y clasificación automática.',
      'Enmascarado selectivo y retención por políticas.',
      '',
      'Auditoría',
      'Trazas por acción (quién, qué, cuándo, dónde).',
      'Firmas, hashes y evidencias para no repudio.',
      '',
      'Controles',
      'Principio de mínimo privilegio, rotación de secretos, scopes por acción.'
    ].join('\n')
  },
  {
    title: 'Onboarding — Flujo guiado por tareas',
    type: 'diseñando',
    text: [
      'Paso 1',
      'Conecta tu cuenta bancaria y proveedores.',
      '',
      'Paso 2',
      'Sube tus primeras facturas (drag & drop o email).',
      '',
      'Paso 3',
      'Revisa y confirma campos críticos.',
      '',
      'Paso 4',
      'Activa reglas de automatización y notificaciones.'
    ].join('\n')
  },
  {
    title: 'Rendimiento — Cotas y presupuestos de latencia',
    type: 'editando',
    text: [
      'Objetivo',
      'P95 < 400ms para endpoints críticos.',
      '',
      'Medidas',
      'Cache selectiva, compresión, paginación y colas.',
      'Batching de requests a servicios externos.',
      '',
      'Monitoreo',
      'Dashboards por endpoint, alertas por SLA y budgets.'
    ].join('\n')
  },
  {
    title: 'Observabilidad — Logs y métricas accionables',
    type: 'info',
    text: [
      'Logs',
      'Estructurados (JSON), con correlación y severidad.',
      '',
      'Métricas',
      'Latencia, tasa de error, throughput, colas y tiempos de OCR.',
      '',
      'Trazas',
      'Distribuidas con sampling inteligente y privacidad.'
    ].join('\n')
  },
  {
    title: 'IA — Estrategia de prompts y evaluación',
    type: 'pensando',
    text: [
      'Diseño',
      'Plantillas consistentes, roles claros y contexto mínimo viable.',
      '',
      'Evaluación',
      'Conjuntos de pruebas sintéticas y reales con métricas.',
      '',
      'Seguridad',
      'Protección contra prompt injection y exfiltración de PII.'
    ].join('\n')
  },
  {
    title: 'Finanzas — Informes automáticos y alertas',
    type: 'creando',
    text: [
      'Informes',
      'IVA, balances, flujos de caja con breakdown por cliente.',
      '',
      'Alertas',
      'Vencimientos próximos, pagos duplicados, anomalías de importe.',
      '',
      'Integración',
      'Exportación a ERP/contabilidad y API pública.'
    ].join('\n')
  },
  {
    title: 'Soporte — Playbooks y resolución asistida',
    type: 'ejecutando',
    text: [
      'Playbooks',
      'Guías por problema con pasos verificables.',
      '',
      'Asistido',
      'Sugerencias automáticas basadas en trazas y métricas.',
      '',
      'Cierre',
      'Plantilla de post-mortem y retro con aprendizaje.'
    ].join('\n')
  },
  {
    title: 'Datos — Esquemas y contratos versionados',
    type: 'editando',
    text: [
      'Esquemas',
      'Versionados con validación estricta y migraciones.',
      '',
      'Contratos',
      'OpenAPI/JSON Schema, pruebas de compatibilidad.',
      '',
      'Calidad',
      'Checks de completitud, unicidad y consistencia.'
    ].join('\n')
  }
];

export default examples;


