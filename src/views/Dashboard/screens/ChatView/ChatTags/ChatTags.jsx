// import React, { useEffect, useRef, useState } from "react";
// import styles from "./ChatTags.module.css";

// const ChatTags = () => {
//   // Tres arreglos de tags
//   const tagsTop = [
//     "¿Cómo puedo analizar mis facturas para detectar inconsistencias?",
//     "¿Qué datos necesito para emitir una factura correcta?",
//     "¿FacturaGPT puede identificar clientes con pagos atrasados?",
//     "¿Cómo calcular correctamente el IVA o impuestos aplicables?",
//     "¿Cómo comparar mis ingresos entre diferentes periodos?",
//   ];
//   const tagsMid = [
//     "¿Puedo extraer información clave de mis facturas automáticamente?",
//     "¿Cómo verifico si una factura cumple con los requisitos fiscales?",
//     "¿Qué clientes generan más ingresos en mi negocio?",
//     "¿Puedo detectar errores contables en mis registros?",
//     "¿Cómo identificar clientes con historial de pagos tardíos?",
//   ];
//   const tagsBottom = [
//     "¿FacturaGPT puede identificar gastos deducibles en mis facturas?",
//     "¿Cómo puedo ver el historial de facturación de un cliente específico?",
//     "¿Cómo gestionar facturas recurrentes de manera automática?",
//     "¿Qué tendencias puedo identificar en mi facturación?",
//     "¿Puedo visualizar gráficos de evolución de mis facturas?",
//   ];

//   const [isHovered, setIsHovered] = useState(false); // Nuevo estado para controlar el hover

//   const handleMouseEnter = () => {
//     setIsHovered(true);
//   };

//   const handleMouseLeave = () => {
//     setIsHovered(false);
//   };

//   const tagsRefs = {
//     top: useRef([]),
//     mid: useRef([]),
//     bottom: useRef([]),
//   };

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           const tagIndex = entry.target.dataset.index;
//           const tagPosition = entry.target.dataset.position;

//           // Cambiar la clase "hiddenTag" solo si el tag no está completamente visible
//           if (!entry.isIntersecting) {
//             tagsRefs[tagPosition].current[tagIndex].classList.add(
//               styles.hiddenTag
//             );
//           } else {
//             tagsRefs[tagPosition].current[tagIndex].classList.remove(
//               styles.hiddenTag
//             );
//           }
//         });
//       },
//       {
//         threshold: 0.5, // Solo cuando el 50% del tag esté visible
//       }
//     );

//     tagsRefs.top.current.forEach((tag) => observer.observe(tag));
//     tagsRefs.mid.current.forEach((tag) => observer.observe(tag));
//     tagsRefs.bottom.current.forEach((tag) => observer.observe(tag));

//     return () => {
//       tagsRefs.top.current.forEach((tag) => observer.unobserve(tag));
//       tagsRefs.mid.current.forEach((tag) => observer.unobserve(tag));
//       tagsRefs.bottom.current.forEach((tag) => observer.unobserve(tag));
//     };
//   }, []);

//   return (
//     <div
//       className={styles.chatTagsContainer}
//       onMouseEnter={handleMouseEnter}
//       onMouseLeave={handleMouseLeave}
//     >
//       <div
//         className={`${styles.scrollWrapper} ${isHovered ? styles.paused : ""}`}
//       >
//         {/* Tags Top y Bottom se desplazan a la derecha */}
//         <div className={styles.scrollContentTopBottom}>
//           {tagsTop.map((tag, index) => (
//             <div
//               key={index}
//               ref={(el) => (tagsRefs.top.current[index] = el)}
//               data-index={index}
//               data-position="top"
//               className={styles.tag}
//             >
//               {tag}
//             </div>
//           ))}
//           {/* Duplicamos los tags para hacer el ciclo infinito */}
//           {tagsTop.map((tag, index) => (
//             <div
//               key={`duplicate-${index}`}
//               ref={(el) => (tagsRefs.top.current[index + tagsTop.length] = el)}
//               data-index={index + tagsTop.length}
//               data-position="top"
//               className={styles.tag}
//             >
//               {tag}
//             </div>
//           ))}
//         </div>
//       </div>

//       <div
//         className={`${styles.scrollWrapper} ${isHovered ? styles.paused : ""}`}
//       >
//         {/* Tags Mid se desplazan a la izquierda */}
//         <div className={styles.scrollContentMid}>
//           {tagsMid.map((tag, index) => (
//             <div
//               key={index}
//               ref={(el) => (tagsRefs.mid.current[index] = el)}
//               data-index={index}
//               data-position="mid"
//               className={styles.tag}
//             >
//               {tag}
//             </div>
//           ))}
//           {/* Duplicamos los tags para hacer el ciclo infinito */}
//           {tagsMid.map((tag, index) => (
//             <div
//               key={`duplicate-${index}`}
//               ref={(el) => (tagsRefs.mid.current[index + tagsMid.length] = el)}
//               data-index={index + tagsMid.length}
//               data-position="mid"
//               className={styles.tag}
//             >
//               {tag}
//             </div>
//           ))}
//         </div>
//       </div>

//       <div
//         className={`${styles.scrollWrapper} ${isHovered ? styles.paused : ""}`}
//       >
//         {/* Tags Bottom se desplazan a la derecha */}
//         <div className={styles.scrollContentTopBottom}>
//           {tagsBottom.map((tag, index) => (
//             <div
//               key={index}
//               ref={(el) => (tagsRefs.bottom.current[index] = el)}
//               data-index={index}
//               data-position="bottom"
//               className={styles.tag}
//             >
//               {tag}
//             </div>
//           ))}
//           {/* Duplicamos los tags para hacer el ciclo infinito */}
//           {tagsBottom.map((tag, index) => (
//             <div
//               key={`duplicate-${index}`}
//               ref={(el) =>
//                 (tagsRefs.bottom.current[index + tagsBottom.length] = el)
//               }
//               data-index={index + tagsBottom.length}
//               data-position="bottom"
//               className={styles.tag}
//             >
//               {tag}
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ChatTags;

import React from "react";
import Slider from "./Slider";
import styles from "./ChatTags.module.css";
import Scroller from "./Scroller";
const ChatTags = () => {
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
      <Scroller direction="right" speed="slow" content={tagsTop} />
      <Scroller direction="left" speed="slow" content={tagsMid} />
      <Scroller direction="right" speed="slow" content={tagsBottom} />
    </div>
  );
};

export default ChatTags;
