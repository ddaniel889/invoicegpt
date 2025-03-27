import React from "react";
import styles from "./Solutions.module.css";
import { ReactComponent as AutomateGreenIcon } from "../../../assets/AutomateGreenIcon.svg";
import { ReactComponent as ChatGreenIcon } from "../../../assets/ChatGreenIcon.svg";
import { ReactComponent as AssistantGreenIcon } from "../../../assets/AssistantGreenIcon.svg";
import { ReactComponent as ConectionsWithAppsGreenIcon } from "../../../assets/ConectionsWithAppsGreenIcon.svg";
import { ReactComponent as TransactionsGreenIcon } from "../../../assets/TransactionsGreenIcon.svg";
import { ReactComponent as DocumentManagementGreenIcon } from "../../../assets/DocumentManagementGreenIcon.svg";
import { ReactComponent as AssetsManagementGreenIcon } from "../../../assets/AssetsManagementGreenIcon.svg";
import { ReactComponent as ContactsManagement } from "../../../assets/ContactsManagement.svg";
import { ReactComponent as ConsultingGreenIcon } from "../../../assets/ConsultingGreenIcon.svg";
import { ReactComponent as CloudSecurityGreenIcon } from "../../../assets/CloudSecurityGreenIcon.svg";
import { ReactComponent as CustomerSuccessGreenIcon } from "../../../assets/CustomerSuccessGreenIcon.svg";
import { ReactComponent as TecnichalSupport } from "../../../assets/TecnichalSupport.svg";
import { ReactComponent as HelpCenter } from "../../../assets/HelpCenter.svg";
const Solutions = () => {
  const sections = [
    {
      title: "Core Product – Centro del ecosistema",
      description:
        "FacturaGPT automatiza, analiza y traduce datos financieros en decisiones accionables en tiempo real. Es el corazón del sistema, su diferenciador competitivo y el principal generador de margen y retención.",
      cards: [
        {
          icon: <AutomateGreenIcon />,
          title: "Automatización",
          description:
            "Configura flujos de datos automáticos con monitoreo en tiempo real. Ejecuta acciones sin intervención humana mediante reglas condicionales.",
        },
        {
          icon: <ChatGreenIcon />,
          title: "Análisis Generativo con IA (LLMs)",
          description:
            "Incluye una interfaz conversacional que permite consultar, analizar y decidir usando lenguaje natural (voz o texto).",
        },
        {
          icon: <AssistantGreenIcon />,
          title: "Asistentes GPTs",
          description:
            "Configurables por tono, contexto y conexión con sistemas. Se adapta al conocimiento interno y ejecuta tareas con autonomía.",
        },
        {
          icon: <ConectionsWithAppsGreenIcon />,
          title: "Conexión con Apps",
          description:
            "Integración nativa con ERPs, CRMs, bancos, plataformas fiscales y de pagos. Permite flujos en tiempo real y sincronización bidireccional segura.",
        },
      ],
    },
    {
      title: "Colaboración Operativa – Entrada estructurada al motor de IA",
      description:
        "Invita a tu equipo con accesos específicos y ejecuta los procesos diarios para generar los datos que alimentan al Core Product.",
      secondDescription:
        "Cada acción se convierte en input estructurado que activa la automatización y el análisis.",
      cards: [
        {
          icon: <TransactionsGreenIcon />,
          title: "Transacciones",
          description:
            "Facturación y pagos automatizados. Conciliaciones, flujos de aprobación, alertas y domiciliaciones.",
        },
        {
          icon: <DocumentManagementGreenIcon />,
          title: "Gestión Documental",
          description:
            "Carpetas inteligentes, OCR, firma digital y workflows. Soporta flujos documentales contables, fiscales, legales y laborales.",
        },
        {
          icon: <AssetsManagementGreenIcon />,
          title: " Gestión de Activos",
          description:
            "Registro de inventario, amortizaciones, parámetros técnicos, descuentos y automatización de seguimiento.",
        },
        {
          icon: <ContactsManagement />,
          title: "Gestión de Contactos",
          description:
            "CRM financiero. Condiciones de pago, segmentación avanzada y trazabilidad proveedor-cliente. Compatible con importaciones masivas y CRMs externos.",
        },
      ],
    },
    {
      title: "Plataforma & Soporte - Capa Habilitadora",
      description:
        "Sostiene la experiencia SaaS: seguridad, escalabilidad y continuidad operativa. Permite el despliegue por fases, verticalización por sector y soporte integral.",
      cards: [
        {
          icon: <ConsultingGreenIcon />,
          title: "Consultoría y Desarrollo de Soluciones",
          description:
            "Adaptación a medida de procesos, flujos e integraciones. Personalización sin perder el modelo SaaS. Ideal para grandes cuentas y sectores complejos.",
        },
        {
          icon: <CloudSecurityGreenIcon />,
          title: "Infraestructura & Seguridad Cloud",
          description:
            "Hosting en la UE, backups automáticos, cumplimiento RGPD, control de accesos (SSO, MFA), auditoría completa y borrado seguro.",
        },
        {
          icon: <CustomerSuccessGreenIcon />,
          title: "Soporte Comercial / Customer Success",
          description:
            "Acompañamiento postventa, onboarding estratégico, retención y upselling.",
        },
        {
          icon: <TecnichalSupport />,
          title: "Soporte Técnico",
          description:
            "Mantenimiento, resolución de incidencias, despliegues personalizados y escalabilidad cloud garantizada.",
        },
        {
          icon: <HelpCenter />,
          title: "Centro de Ayuda / Documentación",
          description:
            "Recursos y artículos, soporte interactivo, centro de ayuda, contenido formativo, FAQs...",
        },
      ],
    },
  ];

  return (
    <div className={styles.solutionsContainer}>
      {sections.map((section, index) => (
        <div key={index} className={styles.section}>
          <h2>{section.title}</h2>
          <p>{section.description}</p>
          {index === 2 ? (
           <div
           className={`${styles.grid} ${index === 2 ? styles.specialGrid : ""}`}
         >
           {section.cards.map((card, cardIndex) => (
             <div
               key={cardIndex}
               className={`${styles.card} ${index === 2 ? styles[`card${cardIndex}`] : ""}`}
             >
               <div className={styles.cardHeader}>
                 {card.icon}
                 <h3>{card.title}</h3>
               </div>
               <p>{card.description}</p>
             </div>
           ))}
         </div>
         
          ) : (
            <div className={styles.grid}>
              {section.cards.map((card, cardIndex) => (
                <div key={cardIndex} className={styles.card}>
                  <div className={styles.cardHeader}>
                    {card.icon}
                    <h3>{card.title}</h3>
                  </div>
                  <p>{card.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Solutions;
