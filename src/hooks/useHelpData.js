import { useMemo } from 'react';

const helpData = {
  "2-1": {
    title: "Buscador",
    description: "Encuentra cualquier elemento de tu espacio de trabajo. Pulsa Enter para usar el chat como buscador inteligente."
  },
  "2-2": {
    title: "Chat",
    description: "Conversación general conectada a todo el espacio, capaz de responder y automatizar sobre cualquier dato."
  },
  "2-3": {
    title: "Filtros Avanzados",
    description: "Aplica reglas específicas para encontrar y segmentar información."
  },
  "2-4": {
    title: "Grabadora de voz",
    description: "Usa tu voz para interactuar con el chat general. Debes conceder permiso al navegador para activar el micrófono."
  },
  "2-5": {
    title: "Activar volumen",
    description: "Activa respuestas automáticas desde el chat. Interactúa por texto o voz con FacturaGPT."
  },
  "2-6": {
    title: "Ajustes",
    description: "Configura tu cuenta, preferencias y accesos a tu espacio de trabajo."
  },
  "2-7": {
    title: "Métodos de Pago",
    description: "Añade diferentes formas de pago y selecciona una predeterminada para tus operaciones."
  },
  "2-8": {
    title: "Ingresos y Gastos",
    description: "Clasifica documentos en categorías de ingresos o gastos para su gestión contable."
  },
  "2-9": {
    title: "Suscripción",
    description: "Consulta y gestiona tu suscripción activa."
  },
  "2-10": {
    title: "Obtener Plus",
    description: "Actualiza tu plan para desbloquear funciones avanzadas."
  },
  "2-11": {
    title: "Dispositivos",
    description: "Administra los dispositivos conectados a tu cuenta."
  },
  "2-12": {
    title: "Control de datos",
    description: "Gestiona privacidad, permisos y exporta tu información."
  },
  "2-13": {
    title: "Adjuntar archivo",
    description: "Elige una ubicación y sube documentos o archivos desde tu dispositivo."
  },
  "2-14": {
    title: "Seleccionar ubicación",
    description: "Define la carpeta o destino donde guardar los datos."
  },
  "2-15": {
    title: "Más",
    description: "Accede rápidamente a las opciones para añadir nuevos elementos."
  },
  "2-16": {
    title: "Nuevo Documento",
    description: "Genera o sube un documento directamente a FacturaGPT."
  },
  "2-17": {
    title: "Nuevo contacto",
    description: "Añade un contacto a tu tabla."
  },
  "2-18": {
    title: "Nuevo activo",
    description: "Registra un activo y su información asociada."
  },
  "2-19": {
    title: "Nuevo chat",
    description: "Crea un chat con el último agente que hayas usado."
  },
  "2-20": {
    title: "Nueva Automatización",
    description: "Crea un flujo de automatización paso a paso. Integra APIs dentro de tus flujos para automatizar procesos avanzados."
  },
  "2-21": {
    title: "Nueva Tabla",
    description: "Crea una tabla personalizada para organizar tus datos."
  },
  "2-22": {
    title: "Noticias y oportunidades",
    description: "Filtra páginas relevantes según tus intereses y accede a oportunidades destacadas."
  },
  "2-23": {
    title: "Actividad",
    description: "Consulta en formato timeline todas las notificaciones y cambios recientes."
  },
  "2-24": {
    title: "Nuevo Agente",
    description: "Crea y personaliza un agente inteligente con funciones específicas."
  },
  "2-25": {
    title: "Explorar comunidad",
    description: "Accede a agentes, flujos y recursos compartidos por otros usuarios."
  },
  "2-26": {
    title: "Añadir relación",
    description: "Conecta tablas entre sí para vincular registros."
  },
  "2-27": {
    title: "Seleccionar salida",
    description: "Elige las acciones que se ejecutarán con los datos procesados."
  },
  "2-28": {
    title: "Configurar destino",
    description: "Decide dónde guardar o enviar la información procesada."
  },
  "2-29": {
    title: "Panel Integral",
    description: "Accede directamente a tu panel del espacio de trabajo seleccionado."
  },
  "2-30": {
    title: "Documentos",
    description: "Consulta todos tus documentos con navegación por carpetas y aprueba rápidamente los pendientes."
  },
  "2-31": {
    title: "Automatizaciones",
    description: "Diseña, ejecuta y gestiona flujos automatizados."
  },
  "2-32": {
    title: "Seleccionar entrada",
    description: "Define la fuente de datos que FacturaGPT procesará."
  },
  "2-33": {
    title: "Configurar filtros y reglas",
    description: "Ajusta condiciones para extraer información clave."
  },
  "2-34": {
    title: "Agregar conexión",
    description: "Conecta nuevas aplicaciones o servicios externos mediante credenciales seguras."
  },
  "2-35": {
    title: "Agentes orquestadores",
    description: "Asigna la automatización a un agente para que pueda ejecutarla sin intervención manual."
  },
  "2-36": {
    title: "Transacciones",
    description: "Revisa los documentos que impactan directamente en el balance financiero."
  },
  "2-37": {
    title: "Editar Tabla",
    description: "Modifica la estructura y los campos de una tabla existente."
  },
  "2-38": {
    title: "Equipo",
    description: "Gestiona usuarios, permisos y gastos asociados al equipo."
  }
};

export const useHelpData = (helpId) => {
  const data = useMemo(() => {
    return helpData[helpId] || {
      title: "Ayuda",
      description: "Información de ayuda no disponible."
    };
  }, [helpId]);

  return data;
};

export default useHelpData; 