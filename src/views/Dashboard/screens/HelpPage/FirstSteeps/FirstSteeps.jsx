import React, { useEffect, useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "./FirstSteeps.module.css";
import { ReactComponent as SettingGreenIcon } from "../../../assets/SettingGreenIcon.svg";
import { ReactComponent as SettingGrayIcon } from "../../../assets/SettingGrayIcon.svg";
import { ReactComponent as GrayDotsAppIcon } from "../../../assets/GrayDotsAppIcon.svg";
import { ReactComponent as ConectionsGrayIcon } from "../../../assets/ConectionsGrayIcon.svg";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";
import { useTranslation } from "react-i18next";
import { ReactComponent as GreenExclamationIcon } from "../../../assets/GreenExclamationIcon.svg";

const YourAccount = ({setSelectedCategory, setSelectedSubCategory}) => {
  const { t } = useTranslation("helpPage");
  const [activeArticles, setActiveArticles] = useState({
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
    6: true,
  });

  const handleClick = (index) => {
    setActiveArticles((prevState) => ({
      ...prevState,
      [index]: !prevState[index],
    }));
  };

  return (
    <div>
      <TemplateArticleHelp
           title={t("firstSteeps")}
        Icon={SettingGreenIcon}
        setSelectedCategory={setSelectedCategory}
      />
        <div id="createAccountAndActivateFirstToken" className={styles.articlesContent}>
          <div className={styles.subtitle}>
            Crear tu cuenta y activar el primer token
          </div>

          <div className={styles.article}>
            <h4>Pasos para registrarse:</h4>
            <ol>
              <li>
                <h3>Accede a la página de registro</h3>
                <ul>
                  <li>
                    Entra en <a href="https://facturagpt.com" target="_blank" rel="noopener noreferrer">facturagpt.com</a> y haz clic en "Probar Gratis".
                  </li>
                </ul>
              </li>

              <li>
                <h3>Completa el formulario de registro</h3>
                <ul>
                  <li>Introduce tu nombre completo y correo electrónico.</li>
                  <li>Crea una contraseña segura (mínimo 8 caracteres; recomendamos incluir números y símbolos para mayor seguridad).</li>
                  <li>Lee y acepta los Términos y Condiciones y la Política de Privacidad.</li>
                  <li>Pulsa en “Crear cuenta”.</li>
                </ul>
              </li>

              <li>
                <h3>Confirma tu correo electrónico</h3>
                <ul>
                  <li>Tras registrarte, recibirás un correo de confirmación con un código de verificación.</li>
                  <li>Copia y pega este código en la pantalla de FacturaGPT para activar tu cuenta.</li>
                </ul>
                
                <p><strong>Si no encuentras el correo:</strong></p>
                <ul>
                  <li>Revisa tu carpeta de spam o promociones.</li>
                  <li>Si aún no lo recibes, pulsa “Reenviar correo de confirmación” en la pantalla de inicio de sesión.</li>
                </ul>
              </li>

              <li>
                <h3>¡Listo! Accede a tu cuenta y confi</h3>
              </li>
            </ol>
          <div className={styles.card}>
            <div>
              <GreenExclamationIcon/>
            </div>
            <div>
              <h4>¡Comienza ahora!</h4>
              <p>
                Entra, prueba <strong>FacturaGPT</strong> y suscríbete a un plan para desbloquear todo su potencial.
                <br />
                
                Consulta precios y elige el plan que mejor se ajuste a tu negocio en {' '}
                <a href="https://facturagpt.com/pricing" target="_blank" rel="noopener noreferrer">
                  facturagpt.com/pricing
                </a>.
                <br />
                Aprende cómo gestionar tu suscripción en {''}
                <a href="/help/subscription" target="_blank" rel="noopener noreferrer">
                  [Centro de Ayuda &gt; Suscripción]
                </a>.
              </p>
            </div>
          </div>
          <div className={styles.secondarySubTitle} >Primeros pasos tras el registro </div>
          <ol>
            <li>
              <h3>Crea tu primer Workspace</h3>
              <p>Este será tu centro de operaciones.</p>
              <ul>
                <li>Asigna un nombre identificativo</li>
                <li>Sube un icono o imagen personalizada</li>
                <li>Personaliza tu rol de Owner (propietario) para tener control total sobre flujos, permisos y configuración</li>
              </ul>
              <p>Desde aquí podrás invitar a tu equipo, gestionar documentos y automatizar tu día a día.</p>
            </li>

            <li>
              <h3>Activar tu primer token de IA</h3>
              <p>Antes de usar el chat, automatizar documentos o configurar agentes inteligentes, necesitas activar un token válido de IA. Este token te permite conectar con modelos como OpenAI (GPT), Claude (Anthropic), Gemini (Google) y otros que vamos integrando.</p>

              <div className={styles.secondarySubTitle}>¿Dónde introducir tu token?</div>
              <p>Tienes tres formas de conectarlo:</p>
              <ol>
                <li>
                  <p><strong>Desde los ajustes generales</strong></p>
                  <p>Ve a: Ajustes &gt; General &gt; LLMs y Tokens</p>
                  <p>Pulsa “Ingresar Token” y selecciona el modelo correspondiente.</p>
                </li>
                <li>
                  <p><strong>Desde las apps conectadas</strong></p>
                  <p>Ve a: Ajustes &gt; Apps Conectadas</p>
                  <p>Aquí puedes gestionar todos los modelos conectados, cambiar entre ellos y añadir nuevos tokens.</p>
                </li>
                <li>
                  <p><strong>Directamente desde el chat (solo para OpenAI)</strong></p>
                  <p>Pega tu token en el chat. Detectamos automáticamente si es válido y lo activamos al instante.</p>
                  <p>Solo disponible para OpenAI por ahora.</p>
                </li>
              </ol>

              <div className={styles.secondarySubTitle}>¿Dónde consigo mi token?</div>
              <p><strong>Para OpenAI:</strong></p>
              <ul>
                <li>Token/API Key: <a href="https://platform.openai.com/account/api-keys" target="_blank" rel="noopener noreferrer">https://platform.openai.com/account/api-keys</a></li>
                <li>Organización ID (si se requiere): <a href="https://platform.openai.com/account/org-settings" target="_blank" rel="noopener noreferrer">https://platform.openai.com/account/org-settings</a></li>
                <li>¿Cuánto cuesta? Consulta: <a href="https://openai.com/pricing" target="_blank" rel="noopener noreferrer">OpenAI Pricing</a></li>
                <li>Guía de modelos y usos: <a href="https://platform.openai.com/docs/models/model-reasoning" target="_blank" rel="noopener noreferrer">Reasoning Models Guide</a></li>
              </ul>

              <p><strong>Para otros modelos (Claude, Gemini, etc.)</strong></p>
              <ul>
                <li>Muy pronto podrás gestionar tus tokens directamente desde el mismo panel. Actualmente, algunas integraciones están en fase beta y se habilitan desde el equipo de soporte o por invitación.</li>
              </ul>
              
              <div className={styles.secondarySubTitle}>¿Y ahora qué?</div>
              
                <p>Una vez conectado tu token ya puedes usar todas las funcionalidades de IA.</p>
                <div className={styles.card}>
                  <div>
                    <GreenExclamationIcon/>
                  </div>
                  <p className={styles.inline}><h4>¿Tienes dudas?</h4>Visita: <a href="/help/chat-ia/add-token" target="_blank">[Centro de Ayuda &gt; Chat e IA &gt; Añadir token]</a></p>
                </div>
            </li>

            <li>
              <h3>Sube tu primer documento</h3>
              <p>Puedes hacerlo de varias formas:</p>
              <ul>
                <li>Haz clic en “Subir documento” si ya tienes un archivo (PDF, imagen, etc.)</li>
                <li>Usa “Nuevo documento” para generar uno desde cero con IA</li>
                <li>Si prefieres automatizarlo desde el primer momento, visita:<p>[Centro de Ayuda &gt; Workflow &gt; Subida automática de documentos]</p></li>
              </ul>
              <p>Cualquier archivo que subas puede ser estructurado, etiquetado y automatizado. Sin manos.</p>
            </li>

            <li>
              <h3>Activa tu primer flujo</h3>
              <p>Empieza a automatizar tareas repetitivas con IA y reglas personalizadas.</p>
              <p>Puedes hacerlo de dos formas:</p>
              <ol>
                <ul>
                  <li>
                    <p><strong>Desde el chat:</strong> describe lo que quieres automatizar y se generará una propuesta inicial paso a paso. A partir de ahí, deberás ir configurando cada bloque del workflow:</p>
                    <ul>
                      <li>Conectar la fuente (ej. correo, Drive, tabla, etc.)</li>
                      <li>Definir condiciones (importe, tipo de documento, remitente...)</li>
                      <li>Elegir acciones (enviar, guardar, etiquetar, generar otro documento, etc.)</li>
                      <li>Conectar APIs o endpoints si es necesario</li>
                    </ul>
                  </li>
                  <li>
                    <p><strong>Desde el panel de Workflows:</strong> crea manualmente cada paso de forma visual, con total control sobre los campos, filtros, mapeo de datos y activadores.</p>
                  </li>
                </ul>
                  <div className={styles.card}>
                    <div>
                      <GreenExclamationIcon/>
                    </div>
                    <p>Aprende a hacerlo paso a paso en: <a href="/help/workflow/create-first" target="_blank">[Centro de Ayuda &gt; Workflow &gt; Crear tu primer flujo]</a>
                      <br /><strong>Importante:</strong> Aunque el chat te guíe, la configuración siempre debe revisarse y completarse antes de activar el flujo.
                    </p>
                </div>
              </ol>
            </li>

            <li>
              <h3>Activa el modo oscuro (si trabajas de noche)</h3>
              <p>Desde Ajustes &gt; Modo Oscuro o con el comando rápido (⌘) Ctrl + J</p>
            </li>
          </ol>
        </div>
    </div>

{/* 
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(2)} 
            >
               {t("language")}  <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[2] ? "auto" : "0px", 
                overflow: "hidden", 
              }}
            >
         {t("languageDescription")}
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(3)} 
            >
               {t("currency")}  <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[3] ? "auto" : "0px", 
                overflow: "hidden", 
              }}
            >
               {t("currencyDescription")}
            </div>
          </div>

          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(4)} 
            >
               {t("chats")}  <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[4] ? "auto" : "0px", 
                overflow: "hidden", 
              }}
            >
          {t("chatsDescription")}
            </div>
          </div>
          <div className={styles.article}>
            <div
              className={styles.articleTitle}
              onClick={() => handleClick(5)} 
            >
               {t("connections")} <ArrowDownBold />
            </div>
            <div
              className={styles.articleInfo}
              style={{
                height: activeArticles[5] ? "auto" : "0px", 
                overflow: "hidden", 
              }}
            >
             {t("connectionsDescription")}
             <ol>
                <li>{t("setupAutomation")}</li>
                <li>{t("workflowOrchestration")}</li>
              </ol>
              <ConectionsGrayIcon />
              <p>{t("manageConnections")}</p>
              <div className={styles.YourAccountConfigIcons}>
                <SettingGrayIcon /> &gt; <GrayDotsAppIcon />
              </div>
            </div>
          </div> */}

          <div className={styles.subtitle} id="whatIsFacturaGPT">{t('whatIsFacturaGPT')}</div>
          <p>FacturaGPT es una plataforma SaaS que te permite:</p>
          <ul>
            <li>Automatizar la gestión de documentos (facturas, presupuestos, tickets…)</li>
            <li>Extraer, clasificar y procesar datos con IA sin necesidad de código</li>
            <li>Generar workflows personalizados</li>
            <li>Usar sistemas inteligentes que conversan, trabajan en red y automatizan tareas por sí solos</li>
            <li>Centralizar operaciones en tablas, paneles y calendarios</li>
          </ul>

          <p>¿Para quién está pensado?</p>
          <p>Empresas de todos los tamaños, autónomos, equipos financieros, legales, RRHH y más.</p>
          <div className={styles.card}>
            <div>
              <GreenExclamationIcon/>
            </div>
            <div>
              <p>¿Listo para empezar?</p>
              <p>
                Ve a{" "}
                <a href="https://facturagpt.com" target="_blank" rel="noopener noreferrer">
                  facturagpt.com
                </a>
                , crea tu cuenta y activa tu primer token para comenzar a automatizar y simplificar la gestión operativa.
              </p>
            </div>
          </div>

          <h4>¿Por qué registrarte en FacturaGPT?</h4>
          <p>
            FacturaGPT te permite automatizar la gestión de facturas, gastos y documentos con inteligencia artificial generativa de forma ágil, segura y escalable.
          </p>
          <p>Registrar tu cuenta es el primer paso para:</p>
          <ul>
            <li>Reducir tareas manuales repetitivas</li>
            <li>Tener control sobre tus facturas y documentos en un solo lugar</li>
            <li>Configurar automatizaciones que ahorran tiempo y reducen errores</li>
          </ul>
          <p>
            FacturaGPT es una plataforma de automatización documental y financiera basada en IA. En esta sección aprenderás a crear tu cuenta, activar tu primer token, crear documentos y flujos automáticos sin necesidad de saber programar. <br />
          </p>
          <p>Este bloque está diseñado para acompañarte paso a paso hasta que logres tus primeras automatizaciones con confianza. Todo lo que necesitas para arrancar.</p>
        </div>
      
  );
};

export default YourAccount;
