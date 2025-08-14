import React, { useEffect, useState } from "react";
import TemplateArticleHelp from "../TemplateArticleHelp/TemplateArticleHelp";
import styles from "./FirstSteeps.module.css";
import { ReactComponent as SettingGreenIcon } from "../../../assets/SettingGreenIcon.svg";
import { ReactComponent as SettingGrayIcon } from "../../../assets/SettingGrayIcon.svg";
import { ReactComponent as GrayDotsAppIcon } from "../../../assets/GrayDotsAppIcon.svg";
import { ReactComponent as ConectionsGrayIcon } from "../../../assets/ConectionsGrayIcon.svg";
import { ReactComponent as ArrowDownBold } from "../../../assets/arrowDownBold.svg";
import { ReactComponent as ShortCutIcon } from "../../../assets/ShortcutsIcon.svg";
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
  
const shortcuts = [
  {
    keys: ['⌘', 'Shift', 'Ctrl', 'S'],
    action: 'Ajustes',
  },
  {
    keys: ['⌘', 'Shift', 'Ctrl', 'space'],
    action: 'Chat',
    hasIcon: true,
  },
  {
    keys: ['⌘', 'Shift', 'Ctrl', 'W'],
    action: 'Lista de Workspaces',
  },
  {
    keys: ['Shift', 'Alt', 'D'],
    action: 'Nuevo documento',
    hasIcon: true,
  },
  {
    keys: ['⌘', 'Shift', 'Ctrl', 'H'],
    action: 'Panel',
  },
  {
    keys: ['Shift', 'Alt', 'A'],
    action: 'Nuevo Activo',
    hasIcon: true,
  },
  {
    keys: ['⌘', 'Shift', 'Ctrl', 'A'],
    action: 'Agents',
  },
  {
    keys: ['Shift', 'Alt', 'C'],
    action: 'Nuevo contacto',
    hasIcon: true,
  },
  {
    keys: ['⌘', 'Shift', 'Ctrl', 'F'],
    action: 'Workflows',
  },
  {
    keys: ['⌘', 'Ctrl', 'J'],
    action: 'Modo oscuro',
  },
  {
    keys: ['⌘', 'Shift', 'Ctrl', 'T'],
    action: 'Tablas',
  },
];

  
  const renderKey = (key) => {
  if (key === 'cmd') return '⌘';
  if (key === 'shift') return '⇧';
  if (key === 'ctrl') return '⌃';
  if (key === 'alt') return '⌥';
  if (key === 'space') return '␣';
  return key;
};

  return (
    <div>
      <TemplateArticleHelp
           title={t("firstSteeps")}
        Icon={SettingGreenIcon}
        setSelectedCategory={setSelectedCategory}
      />
        <div id="createAccountAndActivateFirstToken" >
          <div className={styles.subtitle}>
            {t('createAccountAndActivateFirstToken')}
          </div>

          <div className={styles.SteepCategory}>
            <h4>Pasos para registrarse:</h4>
            <ol className={styles.olstyle}>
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
            <div className={styles.cardContent}>
              <h4>¡Comienza ahora!</h4>
              <p>
                Entra, prueba FacturaGPT y suscríbete a un plan para desbloquear todo su potencial.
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
          <ol className={styles.olstyle}>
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
              <ol className={styles.olstyle}>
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
                  <div className={styles.cardContent}>
                    <p className={styles.inline}><h4>¿Tienes dudas?</h4>Visita: <a href="/help/chat-ia/add-token" target="_blank">[Centro de Ayuda &gt; Chat e IA &gt; Añadir token]</a></p>
                  </div>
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
              <ol className={styles.olstyle}>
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
                    <div className={styles.cardContent}>

                      <p>Aprende a hacerlo paso a paso en: <a href="/help/workflow/create-first" target="_blank">[Centro de Ayuda &gt; Workflow &gt; Crear tu primer flujo]</a>
                        <br /><strong>Importante:</strong> Aunque el chat te guíe, la configuración siempre debe revisarse y completarse antes de activar el flujo.
                      </p>
                    </div>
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

    <div className={styles.SteepCategory}  id="whatIsFacturaGPT">
      <div className={styles.subtitle}>{t('whatIsFacturaGPT')}</div>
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
        <div className={styles.cardContent}>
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
      <h3>Registrar tu cuenta es el primer paso para:</h3>
      <ul className={styles.padUl}>
        <li>Reducir tareas manuales repetitivas</li>
        <li>Tener control sobre tus facturas y documentos en un solo lugar</li>
        <li>Configurar automatizaciones que ahorran tiempo y reducen errores</li>
      </ul>
      <p>
        FacturaGPT es una plataforma de automatización documental y financiera basada en IA. En esta sección aprenderás a crear tu cuenta, activar tu primer token, crear documentos y flujos automáticos sin necesidad de saber programar. <br />
      </p>
      <p>Este bloque está diseñado para acompañarte paso a paso hasta que logres tus primeras automatizaciones con confianza. Todo lo que necesitas para arrancar.</p>
  </div>
  <div id="tourWorkspace">
      <div className={styles.subtitle}>
        {t('tourWorkspace')}
      </div>
      <div className={styles.SteepCategory}>
        <h3>Secciones clave del menú lateral</h3>
        <ul>
          <li><strong>Agentes y Conversaciones:</strong> Sistemas multiagente autónomos con IA generativa, donde consultas y automatizas tus datos.</li>
          <li><strong>Documentos:</strong> Donde subes, generas y clasificas documentación clave.</li>
          <li><strong>Tablas:</strong> Datos estructurados como documentos estructurados, contactos o activos y otras tablas a medida.</li>
          <li><strong>Workflows:</strong> Automatizaciones sin código mediante chat o configuración manual.</li>
          <li><strong>Actividad:</strong> Calendario de notificaciones, tareas (próximamente) y trazabilidad.</li>
          <li><strong>Panel:</strong> Visualiza gastos, ingresos, métricas y más.</li>
          <li><strong>Más:</strong> "Más" te permite añadir lo necesario para activar y utilizar las herramientas de la plataforma.</li>
        </ul>
      </div>
      <div className={styles.gptVideo}>VIDEO</div>
  </div>
  <div id="activeYourFirstIAgent">
      <div className={styles.subtitle}>
        {t('activeYourFirstIAgent')}
      </div>
      <div className={styles.SteepCategory}>
                  
          <p>
            Automatiza respuestas, tareas y clasificación documental desde un asistente inteligente conectado a tus datos.
          </p>

          <ol className={styles.olstyle}>
            <li>
              <strong>Accede a la creación </strong>
              <p>Haz clic en el icono de Chat en la barra de navegación superior o ve a la sección Agentes y selecciona “Nuevo agente”.</p>
            </li>
            <li>
              <strong>Define el propósito del agente </strong>
              <p>Elige un nombre descriptivo, añade una breve descripción de lo que hará y decide si quieres publicarlo en la Comunidad.</p>
              <p>Aprende cómo monetizar tu agente inteligente en 
                <a href="#">[Centro de Ayuda &gt; Agente]</a>.
              </p>
            </li>

            <li>
              <strong>Selecciona el modelo de lenguaje </strong>
              <p>Elige el motor de IA que utilizará el agente: GPT-4, Claude, Gemini u otros tokens disponibles. Puedes asignar uno diferente por cada agente.</p>
            </li>

            <li>
              <strong>Configura las instrucciones base </strong>
              <p>Especifica el idioma de interacción, el nivel de temperatura (más o menos creativo), e incluye respuestas programadas si quieres que el agente actúe a medida.</p>
            </li>

            <li>
              <strong>Configurar las capacidades de tu Agente </strong>
              <p>Activa solo las que necesites. Algunas requieren un token válido o un plan compatible.</p>
              
              <ul>
                <li>
                  <strong>Workspaces</strong>
                  <p>Si activas la opción “Restringido a [Nombre del Workspace]”, el agente será exclusivo de ese entorno y no podrá usarse fuera de él. Si lo dejas abierto, el agente podrá usarse en otros Workspaces donde esté publicado o compartido. Recomendado para espacios internos con acceso a datos sensibles o automatizaciones exclusivas de un equipo.</p>
                </li>
                
                <li>
                  <strong>Workflows</strong>
                  <p>Permite que el agente cree, edite o active flujos de automatización directamente desde el chat o por comandos predefinidos.</p>
                </li>
                
                <li>
                  <strong>Web Search</strong>
                  <p>Permite al agente realizar búsquedas externas en internet en tiempo real para enriquecer sus respuestas con información actualizada.</p>
                </li>
                
                <li>
                  <strong>App Code Editor</strong>
                  <p>Habilita al agente para leer, interpretar y modificar fragmentos de código fuente directamente desde el editor integrado.</p>
                </li>
                
                <li>
                  <strong>Document Editor</strong>
                  <p>Activa la capacidad de generar y editar documentos estructurados desde el chat o mediante flujos automatizados.</p>
                </li>
                
                <li>
                  <strong>Bluetooth Connection</strong>
                  <p>Permite al agente interactuar con dispositivos físicos cercanos vía Bluetooth.</p>
                </li>
                
                <li>
                  <strong>Image Generation</strong>
                  <p>Permite generar imágenes por IA a partir de texto, utilizando modelos como DALL·E u otros compatibles con tu token activo.</p>
                </li>
                
                <li>
                  <strong>Code Interpreter & Data Analysis</strong>
                  <p>Activa el modo analítico; el agente podrá ejecutar cálculos, analizar datasets o interpretar código para ayudarte con tareas complejas o técnicas.</p>
                </li>
              </ul>
            </li>

            <li>
              <strong>Prueba el agente en tiempo real </strong>
              <p>Usa el botón “Test” para abrir una ventana de prueba. Aquí podrás interactuar con él y comprobar si responde correctamente según lo configurado.</p>
            </li>

            <li>
              <strong>Guarda y empieza a usar tu agente </strong>
              <p>Usa el botón “Test” para abrir una ventana de prueba. Aquí podrás interactuar con él y comprobar si responde correctamente según lo configurado.</p>
            </li>
          </ol>
          <div className={styles.subtitle}>
              Consultas por chat y uso del comando @
          </div>
          <div className={styles.SteepCategory}>
              <p>
                Accede al chat desde el icono superior o usa el atajo <kbd>⌘ </kbd>+ espacio (Mac) o Alt + espacio (Windows).
              </p>
              
              <p>
                Desde ahí puedes interactuar con agentes configurados, consultar datos, generar acciones o automatizar tareas sin salir de la conversación.
              </p>

              <h3>¿Cómo funciona el @?</h3>
              
              <p>
                Accede al chat desde el icono superior o usa el atajo <kbd>⌘ </kbd>+ espacio (Mac) o Alt + espacio (Windows).<br/>
                Desde aquí puedes interactuar con agentes configurados, consultar datos, lanzar acciones y automatizar tareas.
              </p>

              <p>
                El comando <strong>@</strong> te permite mencionar elementos de tu Workspace para que la IA los tenga en cuenta al generar una respuesta precisa y contextualizada.
              </p>

              <p>Al escribir <strong>@</strong>, se desplegarán sugerencias como:</p>

              <ul>
                <li><strong>Documentos:</strong> facturas, tickets, contratos, imágenes, etc.</li>
                <li><strong>Contactos:</strong> clientes, proveedores, usuarios...</li>
                <li><strong>Activos y tablas personalizadas</strong></li>
                <li><strong>Variables específicas dentro de un elemento:</strong> por ejemplo: importe, fecha, estado</li>
                <li><strong>Operadores de comparación:</strong> para filtrar resultados (mayor que, antes de, contiene, etc.)</li>
              </ul>
              <div className={styles.card}> 
                <div>
                  <GreenExclamationIcon/>
                </div>
                <div className={styles.cardContent}>
                  <p>
                    Esta funcionalidad está disponible solo en modo texto. 
                    Más información en: 
                    <a href="#">[Centro de Ayuda &gt; Chat &gt; Uso del comando @]</a>
                  </p>
                </div>
              </div>
              
          </div>
          
      </div>
  </div>
  <div id="automatizeWorkflow">
    <div className={styles.subtitle}>
        {t('automatizeWorkflow')}
    </div>

    <div className={styles.SteepCategory}>
        <p>
          Los workflows te permiten automatizar tareas como clasificar documentos, lanzar notificaciones, generar archivos, etiquetar entradas o conectar con APIs externas.
        </p>

        <h3>Cómo empezar</h3>

      <ol className={styles.olstyle}>
        <li>
          <strong>Elige cómo configurarlo</strong>
          <p>Tienes dos formas de comenzar:</p>
          
          <ul>
            <li>
              <strong>Desde el chat</strong>
              Describe lo que quieres automatizar en lenguaje natural (ej. “cuando reciba una factura de más de 500 €, notifícame por email”).
              Se generará una propuesta inicial paso a paso, pero deberás configurar manualmente cada bloque del flujo, como:
              <ul>
                <li>Conectar la fuente de datos (ej. correo, Drive, tabla…)</li>
                <li>Definir condiciones y establecer las acciones</li>
                <li>Conectar APIs o endpoints si aplica</li>
              </ul>
            </li>

            <li>
              <strong>Desde el panel de Workflows</strong>
              Dirígete a <strong>Workflows &gt; Nuevo Workflow</strong> y crea cada paso de forma visual, con total control sobre condiciones, campos, filtros y salidas.
            </li>
          </ul>
        </li>

        <li>
          <strong>Conecta la fuente de datos</strong>
          <p>Elige qué elemento desencadenará el flujo:</p>
          <ul>
            <li>Documento subido</li>
            <li>Correo recibido</li>
            <li>Entrada en una tabla</li>
            <li>Cambio de estado</li>
          </ul>
          <p><strong>FacturaGPT</strong> detectará automáticamente las variables disponibles según el origen.</p>
        </li>

        <li>
          <strong>Establece condiciones y define acciones</strong>
          <p>Filtra cuándo se debe activar el flujo. </p>
          <p>Ejemplos:</p>
          <ul>
            <li>Importe &gt; 1.000 €</li>
            <li>Tipo de documento = “Contrato”</li>
            <li>Estado = “Pendiente”</li>
          </ul>
          <p>Puedes configurarlo manualmente o mediante el asistente conversacional.</p>
        </li>
        <li>
          <div className={styles.countClass}>
                <strong>Testea y activa el flujo</strong>
                <ol>
                  <li>Haz pruebas y valida el comportamiento del flujo con datos reales o simulados. Asegúrate de que las condiciones y acciones se ejecutan como esperas.</li>
                  <li>Guarda el flujo cuando esté listo, guarda tu configuración y vincúlalo a un agente si lo deseas.
                    Aprende a hacerlo en: 
                    <a href="#">[Centro de Ayuda &gt; Agentes &gt; Añadir capacidades a un agente]</a>
                  </li>
                  <li>
                    Activa y publica el flujo. Puedes activarlo solo para tu uso interno o publicarlo para compartirlo con tu equipo o la comunidad.
                    Más información en: 
                    <a href="#">[Centro de Ayuda &gt; Comunidad &gt; Publicar un workflow]</a>
                  </li>
                </ol>
          </div>
        </li>
      </ol>
    </div>
  </div>
  <div id="CreateFirstDocument"> 
        <div className={styles.subtitle}>{t('CreateFirstDocument')}</div>
        <div className={styles.SteepCategory}>

            <p>
              FacturaGPT te permite crear dos tipos de documentos según tus necesidades:
            </p>
            
            <ul>
              <li><strong>Documentos inteligentes generados por IA</strong> con formato libre (tipo PDF)</li>
              <li><strong>Documentos facturables estructurados</strong> como facturas, presupuestos o albaranes</li>
            </ul>

            <h3>Opción 1: Crear documentos con IA y editor simple</h3>
            
            <ol  className={styles.olstyle}>
              <li>
                <strong>Abre el chat y describe lo que necesitas</strong>
                <p>La IA generará el contenido directamente en el editor visual. Puedes modificarlo, añadir tablas, listas, imágenes o descargarlo como PDF.</p>
              </li>
            </ol>

            <h3>Opción 2: Crear documentos facturables</h3>
            
            <ol className={styles.olstyle}>
              <li>
                <strong>Haz clic en Nuevo documento &gt; Documento facturable</strong>
                <p>También puedes iniciar desde el chat con una instrucción como:
                  “Genera una factura de 350 € a @ClienteX con el concepto ‘Diseño Web’.”
                </p>
                
              </li>
              
              <li>
                <strong>Elige el tipo de documento que deseas crear:</strong>
                <ul>
                  <li>Factura de venta</li>
                  <li>Ticket de venta</li>
                  <li>Venta rectificativa</li>
                  <li>Proforma</li>
                  <li>Presupuesto</li>
                  <li>Pedido de compra</li>
                  <li>Pedido de venta</li>
                  <li>Albarán</li>
                  <li>Categoría personalizada</li>
                </ul>
              </li>
              
              <li>
                <strong>Completa los campos obligatorios</strong>
                Puedes rellenarlos manualmente o dejar que la IA te ayude:
                <ul>
                  <li>Cliente o proveedor</li>
                  <li>Conceptos y líneas de producto/servicio</li>
                  <li>Impuestos, fechas, condiciones de pago, etc.</li>
                </ul>
              </li>
              
              <li>
                <strong>Añade líneas de activos, etiquetas, variables o condiciones si aplica.</strong>
                <ul>
                  <li>Activos vinculados</li>
                  <li>Etiquetas y variables personalizadas</li>
                  <li>Condiciones o reglas (ej. retención, descuentos, vencimientos)</li>
                </ul>
              </li>
              
              <li>
                <strong>Guarda, comparte o aprueba el documento</strong>
              </li>
            </ol>
            <p>Puedes enviarlo por correo, compartirlo por enlace o integrarlo en un flujo automatizado con las herramientas que ya usas.</p>
            <br />
            <div className={styles.card}>
              <GreenExclamationIcon/>
              <div className={styles.cardContent}>

                <p>
                  Aprende a automatizar el recibo y tratamiento de documentos en: 
                  <a href="#">[Centro de Ayuda &gt; Workflows]</a>
                </p>
              </div>
            </div>
        </div>
  </div>
  
  <div id="useCasesBusiness">
      <div className={styles.subtitle}>{t('useCases')}</div>
      <div className={styles.SteepCategory}>
        <h3>Autónomos y Freelancers (1–5 usuarios)</h3>
        <p>Empiezas con lo esencial: emitir facturas y ahorrar tiempo.</p>
        <ul>
          <li>Caso de uso: crear facturas, presupuestos y tickets desde plantillas inteligentes o usando IA. Clasificas archivos por tipo y cliente, y generas resúmenes automáticos.</li>
          <li>Lo que desbloqueas: procesamiento de hasta 600 páginas al año, automatización básica (hasta 5 flujos), subida directa de archivos desde móvil y organización por carpetas.</li>
          <li>Cuándo escalar: cuando ya no te da la vida para clasificar tickets manualmente, gestionas más de 50 documentos al mes o necesitas IA para responder a tus clientes desde el chat.</li>
        </ul>

        <h3>PYMES y Equipos Profesionales (5–20 usuarios)</h3>
        <p>La operación crece. FacturaGPT se convierte en tu copiloto.</p>
        <ul>
          <li>Caso de uso: centralizar facturación, albaranes, pagos y documentos en un entorno compartido con reglas claras, permisos por rol y notificaciones por evento.</li>
          <li>Lo que desbloqueas: más de 6.000 páginas al año, 20–50 automatizaciones simultáneas, 120 tablas dinámicas para activos, proveedores y contactos, filtros avanzados y workflows encadenados.</li>
          <li>Cuándo escalar: si quieres que los agentes clasifiquen correos, extraigan datos de contratos y activen alertas según condiciones (importe, fecha, proveedor, etc.).</li>
        </ul>

        <h3>Corporaciones y Empresas con Volumen (+25 usuarios)</h3>
        <p>Tu estructura es compleja. Tus flujos también deben serlo.</p>
        <ul>
          <li>Caso de uso: integraciones personalizadas con ERPs, automatización de facturación por proyectos, validación cruzada de gastos, control por unidad de negocio.</li>
          <li>Lo que desbloqueas: procesamiento de hasta 12.000 páginas anuales (o más), almacenamiento ilimitado, flujos con condicionales anidados, gestión de documentos por países, y métricas por departamento o centro de coste.</li>
          <li>Cuándo escalar: si necesitas trazabilidad total, aprobación escalonada, IA entrenada por área y métricas vivas desde el panel sin intervención humana.</li>
        </ul>

        <h3>Partners, Asesorías y Consultoras</h3>
        <p>No usas FacturaGPT solo para ti, sino para automatizar a tus clientes.</p>
        <ul>
          <li>Caso de uso: gestionar la facturación y documentación de múltiples clientes con flujos adaptados a cada uno, sin duplicar trabajo.</li>
          <li>Lo que desbloqueas: Workspaces ilimitados, CRM embebido, formación oficial, comisiones por volumen, marca blanca, y generación de plantillas replicables.</li>
          <li>Cuándo escalar: si quieres ofrecer automatización como servicio, incluir soporte de agentes especializados o integrar FacturaGPT en tus propios procesos contables.</li>
        </ul>

        <h3>¿Qué incluye todos los planes?</h3>
        <p>Generación y procesamiento de documentos</p>
        <ul>
          <li>Tablas personalizables y sistemas multiagente autónomos con IA generativa</li>
          <li>Acceso a la comunidad</li>
          <li>Integraciones con Gmail, Drive, ERPs y más</li>
          <li>Panel de control y trazabilidad</li>
          <li>Seguridad por roles y cifrado de datos</li>
          <li>Acceso a actualizaciones y mejoras continuas</li>
        </ul>
      </div>
  </div>
  <div id="GlosarioBasic">
      <div className={styles.subtitle}>{t('GlosarioBasic')}</div>
      <div className={styles.SteepCategory}>
        <ul>
          <li>
            <strong>Workspace</strong>
            <p>Espacio de trabajo compartido donde gestionas tus documentos, equipos, tablas y automatizaciones.</p>
          </li>

          <li>
            <strong>Rol</strong>
            <p>Nivel de acceso dentro de un Workspace (Owner, Admin, Editor, Colaborador, etc.), que determina qué puedes ver o modificar.</p>
          </li>

          <li>
            <strong>Tablas</strong>
            <p>Información estructurada en formato de base de datos. Puedes gestionar contactos, activos, documentos o cualquier otro recurso.</p>
          </li>

          <li>
            <strong>Workflow</strong>
            <p>Flujo automatizado de acciones que se activa al cumplirse ciertas condiciones. Permite ahorrar tiempo y evitar tareas repetitivas.</p>
          </li>

          <li>
            <strong>Token</strong>
            <p>Clave de conexión que vincula tu cuenta con un modelo de IA (como GPT-4, Claude o Gemini). Necesario para activar agentes y funciones inteligentes.</p>
          </li>

          <li>
            <strong>Agente</strong>
            <p>Sistema inteligente diseñado para interactuar, razonar y actuar de forma autónoma o asistida. Puede responder por chat, clasificar información, generar documentos o ejecutar tareas complejas. Integra capacidades multiagente con coordinación avanzada, lo que le permite colaborar con otros agentes, planificar acciones y optimizar procesos en tiempo real.</p>
          </li>

          <li>
            <strong>Variables</strong>
            <p>Datos personalizados dentro de una tabla. Cada entrada (documento, contacto, activo…) se construye a partir de variables: nombre, importe, fecha, tipo, etc. Puedes crear nuevas variables según tus necesidades.</p>
          </li>

          <li>
            <strong>Estado</strong>
            <p>Representa la etapa del ciclo de vida de un documento o tarea (próximamente): pendiente, pagado, rechazado, vencido, en revisión, etc. Puedes usar estados para filtrar, aprobar o automatizar acciones.</p>
          </li>
        </ul>
      </div>
  </div>
  <div id="shortcuts">
    <div className={styles.subtitle}>
       <h3>{t("shortcuts")}</h3>
    </div>
    <div className={styles.shortcutsContainer}>
      {shortcuts.map((item, index) => (
        <div key={index} className={styles.shortcutsCard}>
          <div className={styles.shortcuts}>
            {item.hasIcon && <ShortCutIcon />}
            {item.keys.map((k, i) => (
              <React.Fragment key={i}>
                {renderKey(k)}
                {i < item.keys.length - 1 && ' + '}
              </React.Fragment>
            ))}
          </div>
          <p className={styles.action}>{item.action}</p>
        </div>
      ))}
    </div>
  </div>
  <div id="nowwhat">
      <div className={styles.subtitle}>
        {t('nowwhat')}
      </div>
      <div className={styles.SteepCategory}>
          
            <p>&rarr;Siguiente paso recomendado: Configura tu cuenta y gestiona tu espacio desde <a href="#">Tu cuenta</a>.</p>
            <p>&rarr;¿Listo para empezar? Explora cómo crear y automatizar en <a href="#">Workflows</a> y <a href="#agentes-chats">Agentes &gt; Chats</a>.</p>
            <p>&rarr;¿Prefieres aprender viendo? Visita nuestra <a href="#">biblioteca de vídeos breves</a>.</p>
          
      </div>
  </div>
</div>
      
  );
};

export default YourAccount;
