import React from "react";
import Slider from "./Slider";
import styles from "./ChatTags.module.css";
import Scroller from "./Scroller";
const ChatTags = ({
  handleChat
}) => {
  const tagsTop = [
    "¿Cómo puedo analizar mis facturas para detectar inconsistencias?",
    "¿Qué datos necesito para emitir una factura correcta?",
    "¿FacturaGPT puede identificar clientes con pagos atrasados?",
    "¿Cómo calcular correctamente el IVA o impuestos aplicables?",
    "¿Cómo comparar mis ingresos entre diferentes periodos?",
  ];
  const tagsMid = [
    "¿Puedo extraer información clave de mis facturas automáticamente?",
    "¿Cómo verifico si una factura cumple con los requisitos fiscales?",
    "¿Qué clientes generan más ingresos en mi negocio?",
    "¿Puedo detectar errores contables en mis registros?",
    "¿Cómo identificar clientes con historial de pagos tardíos?",
  ];
  const tagsBottom = [
    "¿FacturaGPT puede identificar gastos deducibles en mis facturas?",
    "¿Cómo puedo ver el historial de facturación de un cliente específico?",
    "¿Cómo gestionar facturas recurrentes de manera automática?",
    "¿Qué tendencias puedo identificar en mi facturación?",
    "¿Puedo visualizar gráficos de evolución de mis facturas?",
  ];
  return (
    <div className={styles.slider_container}>
      <Scroller
        direction="right"
        speed="slow"
        handleChat={handleChat}
        content={tagsTop}
      />
      <Scroller
        direction="left"
        speed="slow"
        handleChat={handleChat}
        content={tagsMid}
      />
      <Scroller
        direction="right"
        speed="slow"
        handleChat={handleChat}
        content={tagsBottom}
      />
    </div>
  );
};

export default ChatTags;
