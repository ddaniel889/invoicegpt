const telematelAgent = {
  "overview": "La API de Telematel permite exportar datos —como catálogo de productos, precios, stock, clientes, pedidos, tarifas de envío y cupones— hacia plataformas externas como PrestaShop. Facilita la sincronización bidireccional de información entre el ERP de Telematel y otros sistemas, evitando duplicidades y automatizando procesos de comercio electrónico y gestión interna.",
  "auther": [
    "Obtener credenciales de acceso a la API Telematel (token, usuario/clave o configuración específica proporcionada por Telematel).",
    "Determinar el endpoint base del API (por ejemplo: https://api.telematel.com o el proporcionado en documentación).",
    "Establecer variables necesarias como entidad o catálogo a consultar (por ejemplo: catálogo de productos, categorías, clientes).",
    "Configurar parámetros de paginación si la API soporta grandes volúmenes de datos.",
    "Definir rutas o endpoints concretos (GET productos, GET stock, POST pedidos...).",
    "Asignar variables de filtro: fecha, estado, cliente, categoría, etc.",
    "Gestionar formato de respuesta esperado (JSON o XML) y encabezados de autenticación (Authorization: Bearer <token>).",
    "Incluir configuración de reintentos, timeouts y manejo de errores (códigos HTTP, logs…)."
  ],
  "helper": [
    "Sincronizar el catálogo de productos del ERP directamente en la tienda online.",
    "Mantener stock y precios actualizados en tiempo real entre Telematel y el eCommerce.",
    "Importar clientes registrados en la tienda hacia el ERP o viceversa.",
    "Automatizar la creación de pedidos en Telematel cuando se validan en PrestaShop.",
    "Actualizar tarifas de envío basadas en definiciones propias de Telematel.",
    "Sincronizar cupones y promociones entre ambas plataformas.",
    "Generar informes o dashboards internos sobre niveles de stock o ventas."
  ],
  "automate": [
    "Configurar jobs periódicos (cron) que actualicen automáticamente stock y precios cada hora o día.",
    "Automatizar la importación de pedidos desde PrestaShop hacia Telematel en tiempo real.",
    "Enviar alertas automáticas si el stock baja de cierto umbral en el ERP.",
    "Integrar con herramientas de automatización (Zapier, n8n) para disparar acciones (por ejemplo, envío de emails o notificaciones) cuando se crea un pedido.",
    "Programar sincronización nocturna de clientes y cupones entre plataformas.",
    "Automatizar generación de reportes diarios de ventas o inventario.",
    "Implementar un sistema de reintentos en caso de fallo en la API (por ejemplo, 3 intentos con intervalos crecientes)."
  ]
}


module.exports = {
  telematelAgent
}


