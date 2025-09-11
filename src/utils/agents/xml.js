const xmlAgent = {
  "overview": "El uso de archivos XML en APIs permite estructurar e intercambiar datos de forma estandarizada. Muchos sistemas ERP, bancos, servicios de facturación electrónica y aplicaciones de comercio electrónico utilizan XML para comunicar información (productos, facturas, clientes, pedidos, configuraciones). El XML se caracteriza por ser legible tanto para humanos como para máquinas y mantiene una jerarquía clara de datos.",
  "auther": [
    "Definir la estructura del XML mediante un esquema (XSD) o DTD.",
    "Variables de autenticación: usuario, contraseña o token incluidos en cabeceras o dentro del XML.",
    "Configurar endpoints de envío o recepción que acepten XML vía POST/PUT.",
    "Variable de codificación: UTF-8 o ISO-8859-1, según requiera el sistema.",
    "Definir los nodos principales (ejemplo: <factura>, <pedido>, <cliente>).",
    "Parámetros opcionales: atributos dentro de cada nodo para enriquecer datos.",
    "Variable de identificación única (ID, UUID, número de documento).",
    "Validar el XML contra su esquema antes de enviarlo para evitar errores."
  ],
  "helper": [
    "Intercambiar facturas electrónicas entre empresas y organismos públicos.",
    "Importar y exportar catálogos de productos en plataformas de eCommerce.",
    "Enviar pedidos desde una tienda online hacia un ERP.",
    "Recibir actualizaciones de stock desde un sistema central.",
    "Integrar con bancos o pasarelas de pago que requieren XML en sus notificaciones.",
    "Centralizar información de clientes y sincronizarla con otros sistemas.",
    "Estandarizar la comunicación entre aplicaciones internas y externas."
  ],
  "automater": [
    "Programar procesos que generen XML automáticamente a partir de bases de datos.",
    "Validar todos los XML entrantes con XSD antes de procesarlos.",
    "Automatizar la conversión de XML a JSON o CSV para análisis.",
    "Sincronizar XML de productos diariamente con proveedores externos.",
    "Enviar facturas electrónicas en formato XML a Hacienda o entidades reguladoras.",
    "Crear pipelines de integración donde los XML entrantes disparen eventos en un sistema interno.",
    "Configurar un sistema de monitoreo que detecte y notifique errores en XML recibidos."
  ]
}


module.exports = {
  xmlAgent
}


