const telematelAgent = {
  // descripción clara de por qué usar Telematel en FacturaGPT
  overview: `La API de Telematel permite sincronizar catálogo, precios, stock, clientes y pedidos
  entre el ERP y tus canales (eCommerce, CRM, BI) evitando duplicidades y errores manuales.
  En FacturaGPT sirve para orquestar actualizaciones masivas, integraciones con tiendas (p. ej. PrestaShop)
  y automatizaciones contables/logísticas con trazabilidad y control de calidad.`,

  // settings de automate de FacturaGPT — mismo esquema estándar
  data: {
    "title": {
      "description": "cadena de texto describiendo el nombre de la automatización",
      "required": true,
      "type": "ejemplo.pdf"
    },
    "category": {
      "description": "tipo de categoria una de estas: armani | dior",
      "type": "string"
    },
    "remitentes": {
      "description": "un array [email@info.com | email@info.com]",
      "default": 0,
      "type": "0"
    },
    "asunto": {
      "description": "una cadena de texto",
      "type": "string"
    },
    "typeFile": {
      "description": "una cadena de texto",
      "type": "string"
    },
    "shippingDate": {
      "description": "una cadena de texto",
      "type": "[1 día, 2 días]"
    },
    "frequency": {
      "description": "una cadena de texto",
      "type": "[por defecto, 1 hora, 6 horas, 12 horas]"
    },
    "rulesAndFiles": {
      "description": "una cadena de texto",
      "type": "[tags]"
    },
    "variables": {
      "description": "una cadena de texto",
      "type": "[variables]"
    }
  },

  // pasos/variables para autenticación, conexión y robustez con la API de Telematel
  auther: [
    "Credenciales: obtener token/usuario+clave o configuración específica de Telematel. Guardar en secreto seguro y rotar periódicamente.",
    "Entornos: definir BASE_URL (sandbox|producción) y versión de API si aplica.",
    "Autenticación y cabeceras: Authorization Bearer <token>, Content-Type (JSON|XML), Accept y locale (es-ES).",
    "Entidades a operar: productos, categorías, tarifas/precios, stock (multi-almacén), clientes, pedidos, cupones, transportes.",
    "Paginación y filtros: parámetros page/limit/offset y filtros por fecha de actualización (since/updated_at).",
    "Mapping de campos: SKU, GTIN/EAN, atributos (color, talla), unidades (UOM), IVA/IGIC, moneda, listas de precio.",
    "Idempotencia/reintentos: reintentos con backoff, claves idempotentes para POST/PUT y timeouts por operación.",
    "Cuotas y concurrencia: limitar concurrencia por endpoint, agrupar en lotes y respetar rate limits.",
    "Webhooks/deltas: si existe webhook de cambios úsalo; si no, programa delta sync por timestamps.",
    "Errores y trazabilidad: registrar requestId/correlationId, códigos HTTP, validaciones de esquema y logs con redacción de PII.",
    "Seguridad: TLS, lista de IPs permitidas si aplica, cifrado en tránsito/repouso y control de acceso por rol.",
    "Testing: dataset de prueba, simulación de precios/stock, y plan de rollback ante incidentes.",
    "Compatibilidad eCommerce: mapeo a estructuras de PrestaShop (categorías, combinaciones/atributos, impuestos, transportistas)."
  ],

  // ayudas/FAQ que el chat del agente puede resolver
  helper: [
    "Cómo sincronizar catálogo completo con variaciones (atributos/combos) y medios (imágenes).",
    "Diferencias entre precio neto/bruto e impuestos por región; listas de precios por segmento.",
    "Stock multi-almacén: agregación vs por almacén y reglas de reserva.",
    "Importar clientes/pedidos desde la tienda y conciliar estados (nuevo, pagado, enviado).",
    "Estrategias de delta sync (updated_at since T) frente a full sync nocturno.",
    "Gestión de cupones y promociones entre ERP y eCommerce.",
    "Resolución de conflictos: qué sistema manda (ERP o tienda) por entidad.",
    "Validación de datos: campos obligatorios, códigos de IVA, UOM y longitudes máximas.",
    "Cómo versionar cambios de estructura (atributos nuevos) sin romper la tienda.",
    "Buenas prácticas de cuotas, backoff y control de concurrencia por endpoint."
  ],

  // ideas listas para activar como automatizaciones (id, title, description)
  suggestions: [
    {
      id: "catalog-full-sync",
      title: "📚 Catálogo completo",
      description: "Carga inicial de productos, categorías y atributos desde Telematel a la tienda."
    },
    {
      id: "prices-hourly-update",
      title: "💶 Actualización de precios cada hora",
      description: "Sincroniza listas de precios por segmento/cliente con control de impuestos."
    },
    {
      id: "stock-near-realtime",
      title: "📦 Stock casi en tiempo real",
      description: "Refresca disponibilidad (multi-almacén) y aplica reglas de seguridad de stock."
    },
    {
      id: "prestashop-order-import",
      title: "🛒 Importación de pedidos",
      description: "Crea pedidos en Telematel al validarse en PrestaShop, con líneas, impuestos y transporte."
    },
    {
      id: "order-status-ack",
      title: "🔁 Confirmación de estado",
      description: "Devuelve a la tienda estados ERP (preparación, enviado, entregado) con tracking."
    },
    {
      id: "coupon-promo-sync",
      title: "🎟️ Cupones y promociones",
      description: "Sincroniza reglas de descuento/cupones entre ERP y eCommerce."
    },
    {
      id: "shipping-tariffs-sync",
      title: "🚚 Tarifas de envío",
      description: "Actualiza transportes y tarifas según zonas/pesos/volúmenes definidos en ERP."
    },
    {
      id: "low-stock-alerts",
      title: "⚠️ Alertas de bajo stock",
      description: "Notifica cuando un SKU baja del umbral; propone reposición por almacén."
    },
    {
      id: "discontinued-cleanup",
      title: "🧹 Depuración de descatalogados",
      description: "Despublica productos sin stock crónico o marcados como discontinuados."
    },
    {
      id: "media-assets-upload",
      title: "🖼️ Imágenes y documentos",
      description: "Sincroniza galerías e imágenes técnicas desde ERP/CDN a la tienda."
    },
    {
      id: "bulk-attributes-update",
      title: "🛠️ Actualización masiva de atributos",
      description: "Propaga cambios de atributos (color, talla, material) a todas las variantes."
    },
    {
      id: "margin-monitoring",
      title: "📈 Monitoreo de márgenes",
      description: "Calcula márgenes por SKU y alerta variaciones anómalas tras cambios de tarifa."
    },
    {
      id: "customer-sync",
      title: "👥 Sincronización de clientes",
      description: "Unifica clientes registrados en tienda con el maestro del ERP."
    },
    {
      id: "returns-rma-flow",
      title: "↩️ Gestión de devoluciones (RMA)",
      description: "Crea RMA en ERP al registrar devoluciones desde la tienda y coordina estados."
    },
    {
      id: "nightly-delta-sync",
      title: "🌙 Delta nocturno",
      description: "Procesa cambios incrementales (updated_at) y genera reporte de diferencias."
    },
    {
      id: "data-quality-guard",
      title: "🧪 Control de calidad de datos",
      description: "Valida campos críticos (IVA, UOM, GTIN) antes de publicar en la tienda."
    },
    {
      id: "price-contracts-b2b",
      title: "🤝 Tarifas por contrato (B2B)",
      description: "Aplica precios especiales por cliente/segmento desde listas del ERP."
    },
    {
      id: "kpis-sales-stock",
      title: "📊 KPIs de ventas/stock",
      description: "Publica métricas (rotación, cobertura, top SKUs) en un dashboard externo."
    },
    {
      id: "multiwarehouse-routing",
      title: "🏭 Enrutado multi-almacén",
      description: "Asigna pedidos al almacén óptimo por stock/distancia y coste de envío."
    },
    {
      id: "tax-rules-validation",
      title: "⚖️ Validación de impuestos",
      description: "Verifica reglas de IVA/IGIC por región antes de sincronizar precios."
    }
  ]
}

module.exports = {
  telematelAgent
}
