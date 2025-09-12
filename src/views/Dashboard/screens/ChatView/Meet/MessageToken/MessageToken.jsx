import React from 'react';
import styles from './MessageToken.module.css';
import { ReactComponent as IconAnthropic } from './assets/icon-anthropic.svg';
import { ReactComponent as IconCircle } from './assets/icon-circle.svg';
import { ReactComponent as IconClaude } from './assets/icon-claude.svg';
import { ReactComponent as IconCohere } from './assets/icon-cohere.svg';
import { ReactComponent as IconEdit } from './assets/icon-edit.svg';
import { ReactComponent as IconError } from './assets/icon-error.svg';
import { ReactComponent as IconGroq } from './assets/icon-groq.svg';
import { ReactComponent as IconLock } from './assets/icon-lock.svg';
import { ReactComponent as IconOpenAI } from './assets/icon-openai.svg';
import { ReactComponent as IconPerplexity } from './assets/icon-perplexity.svg';
import { ReactComponent as IconSuccess } from './assets/icon-success.svg';
import { ReactComponent as IconClose } from './assets/icon-close.svg';
// import svgPaths from './imports/svg-le9x65twvt.ts';
import { ReactComponent as IconAlertSuccess } from './assets/icon-alert-success.svg';
import { ReactComponent as IconAlertInfo } from './assets/icon-alert-info.svg';
import { apiUrl } from '../../../../../../apiBackend';

const ModelBadge = ({ text, width }) => (
  <div
    className={styles.modelBadge}
    style={{ width: width }}
  >
    <div className={styles.modelBadgeContent}>
      <div className={styles.modelBadgeText}>
        <p className={styles.modelBadgeTextSpan}>{text}</p>
      </div>
    </div>
  </div>
);


const ProviderCard = ({
  icon,
  name,
  description,
  models,
  enabled,
  onClick
}) => (
  <div
    className={`${styles.providerCard} ${enabled ? styles.enabled : styles.disabled}`}
    // style={{ opacity: enabled ? 1 : 0.5 }}
    onClick={onClick}
  >
    {/* <div className={styles.providerCardBorder} aria-hidden="true" /> */}
    <div className={styles.providerCardInner}>
      <div className={styles.providerName}>
        <div className={styles.providerIcon}>
          <div className={styles.providerIconInner}>
            {icon}
          </div>
          <div className={styles.providerIconBorder} aria-hidden="true" />
        </div>
        <p className={styles.providerNameText}>{name}</p>
      </div>
      <div className={styles.providerDescription}>
        <p className={styles.providerDescriptionText}>{description}</p>
      </div>
      <div className={styles.modelBadgesContainer}>
        {models?.slice(0, 2).map((model, index) => (
          <ModelBadge key={index} text={model} />
        ))}
        {models?.length > 2 && (
          <ModelBadge text={`+ ${models?.length - 2}`} />
        )}
      </div>

    </div>
  </div>
);

const MessageToken = ({ message, setMessages, insertMessage, conf }) => {

  console.log('status message token', message)

  const { timestamp } = message;
  const { status } = message.text;
  const { agentId, chatId } = conf;

  console.log('status message token', status)
  const handleProvider = async (item) => {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;

    let data = {
      type: 'token',
      timestamp: timestamp,
      isToken: true,
    }

    if(item.type === 'selected') {
      data.text = 'fn-addToken-selected';
    } else if(item.type === 'changed') {
      data.text = 'fn-addToken-changed';
    } else if(item.type === 'canceled') {
      data.text = 'fn-addToken-canceled';
    }

    const res = await fetch(`${apiUrl}/api/chat/${agentId}/${chatId}/messages`, {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/octet-stream",
        Authorization: `Bearer ${token}`,
      },

    }).then((response) => {
      if (response.ok) {
        const reader = response.body.getReader();

        const decoder = new TextDecoder();
        let accumulatedChunks = "";

        const processStream = async () => {
          while (true) {
            const { done, value } = await reader.read();
            if (done) {
              break;
            }

            const chunk = decoder.decode(value, { stream: true });
            accumulatedChunks += chunk;

            let lines = accumulatedChunks.split("\n");
            accumulatedChunks = lines.pop();



            for (const line of lines) {
              if (line.trim()) {
                try {
                  const chunk = JSON.parse(line);
                  const { text, type } = chunk.data;

                  if (type === 'token') {

                    console.log('chunk meet token', text)
                    // const index = messages.findIndex(message => message.timestamp === timestamp);

                    // console.log('index!!!!!!!!!!!!!!!!!', index)

                    // if(index !== 1) {

                    // if (text.status == 202) {
                    if (text.status) {
                      setMessages(prev => {
                        let updatedMessages = [...prev];

                        const index = updatedMessages.findIndex(message => message.timestamp === text.timestamp);

                        if (index > -1) {
                          updatedMessages[index] = {
                            ...updatedMessages[index],
                            text
                          }
                        }

                        return updatedMessages;

                      })
                    }
                  }


                } catch (error) {
                  console.error("Failed to parse JSON:", error);
                }
              }
            }
          }
        };

        processStream()
          .then(() => { })
          .catch(console.error);
      }
    });

  }


  const providers = [
    {
      name: 'OpenAI',
      description: 'GPT-4, GPT-3.5, DALL-E, y más',
      models: ['GPT-4o', 'GPT-4o-mini', '+7'],
      icon: <IconOpenAI />,
      enabled: true
    },
    {
      name: 'Anthropic',
      description: 'Claude 3.5 Sonnet, Opus, Haiku',
      models: ['Claude 3.5 Sonnet', 'Claude 3 Opus', '+4'],
      icon: <IconAnthropic />,
      enabled: false
    },
    {
      name: 'Google Gemini',
      description: 'Gemini 1.5 Pro, Flash, y PaLM',
      models: ['Gemini 1.5 Pro', 'Gemini 1.5 Flash', '+3'],
      icon: <IconClaude />,
      enabled: false
    },
    {
      name: 'Groq',
      description: 'Llama 3, Mixtral ultra-rápidos',
      models: ['Llama 3.1 70B', 'Llama 3.1 8B', '+2'],
      icon: <IconGroq />,
      enabled: false
    },
    {
      name: 'Perplexity',
      description: 'Modelos con acceso a internet',
      models: ['Sonar Small Online', 'Sonar Medium Online', '+1'],
      icon: <IconPerplexity />,
      enabled: false
    }
  ];

  /*
   200 => añadido token
   300 => cancelado token
   400 => error al validar token
   201 => token detectado
   202 => cambiar token
   203 => seleccionar modelo token
  */

  return (
    <>
      {status === 200 ? (
        <div className={styles.containerTokenSuccess}>

        <IconAlertSuccess />
        <p>
          El token ha sido ingresado correctamente. ¡Acceso autorizado!
        </p>
        </div>
      ) : status == 300 ? (
        <div className={styles.containerTokenError}>

        <IconAlertInfo />
        <p>
          Has cancelado  el ingreso del token detectado
        </p>
        </div>
      ) : status == 400 ? (
        <div className={styles.containerTokenError}>
          <IconAlertInfo />
        <p>
          Error al validar tu token
        </p>
        </div>
      ) : status == 201 ? (
        <div className={styles.containerTokenChange}>
          icon openai
          OpenAI

          icon error
          Error
          icon validado
          Validado

          Se ha detectado un token OpenAI

          34543456543

          icon check
          Sí, validar token

          icon cancelar
          No es un token
        </div>
      ) : status == 202 ? (
        <div className={styles.containerTokenChange}>
          <div className={styles.containerTokenChangeHeader}>
            <div>
              <IconOpenAI />
            </div>
            <b>
              OpenAI
            </b>
          </div>

          <b className={styles.containerTokenChangeTitle}>
            ¿Qué token deseas usar?
          </b>

          <ul className={styles.containerTokenChangeList}>
            {[1, 2].map((item, index) => (
              <li>
                <input type="check" name="token" id="token" />
                <span>
                  34565434567
                </span>
                <button>
                <IconClose />
                </button>
              </li>
            ))}
          </ul>
          <div className={styles.containerTokenChangeButtons}>
            <button
            onClick={() => handleProvider({ type: 'changed' })}
            >
              <IconSuccess />
              Usar token
            </button>
            <button 
            className={styles.containerTokenChangeButtonsCancel}
            onClick={() => handleProvider({ type: 'canceled' })}
            >
              <IconClose />
              Descartar cambios
            </button>
          </div>



        </div>
      ) : status == 203 && (
        <div className={styles.containerTokenSelect}>
          <div className={styles.headerTitle}>
            <p >
              ¿Qué proveedor de IA quieres añadir?
            </p>
            <span >
              Selecciona el servicio de IA para el que tienes una API key
            </span>
          </div>

          <div className={styles.callout}>
            <div className={styles.calloutContent}>
              <IconSuccess />
              <div className={styles.calloutTextContainer}>
                <div className={styles.calloutText}>
                  <p className={styles.calloutTitle}>¿Qué puedes hacer?</p>
                  <ul className={styles.calloutList}>
                    <li className={styles.calloutListItem}>2
                      <span className={styles.calloutListText}>
                        Añadir tokens de OpenAI, Anthropic, Google, Cohere, Groq y más
                      </span>
                    </li>
                    <li className={styles.calloutListItem}>
                      <span className={styles.calloutListText}>
                        Gestionar múltiples tokens por proveedor
                      </span>
                    </li>
                    <li className={styles.calloutListItem}>
                      <span className={styles.calloutListText}>
                        Validar automáticamente tus tokens
                      </span>
                    </li>
                    <li className={styles.calloutListItem}>
                      <span className={styles.calloutListText}>
                        Configurar tokens predeterminados
                      </span>
                    </li>
                    <li className={styles.calloutListItem}>
                      <span className={styles.calloutListText}>
                        Ver qué modelos están disponibles
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.providerCardRow}>
            <ProviderCard {...providers[0]} onClick={() => handleProvider({type: 'selected', ...providers[0]})} />
            <ProviderCard {...providers[1]} onClick={() => handleProvider({type: 'selected', ...providers[1]})} />
          </div>

          <div className={styles.providerCardRow}>
            <ProviderCard {...providers[2]} onClick={() => handleProvider({type: 'selected', ...providers[2]})} />
            <ProviderCard {...providers[3]} onClick={() => handleProvider({type: 'selected', ...providers[3]})} />
          </div>

          <div className={styles.providerCardRow}>
            <ProviderCard {...providers[4]} onClick={() => handleProvider({type: 'selected', ...providers[4]})} />
            <ProviderCard {...providers[5]} onClick={() => handleProvider({type: 'selected', ...providers[5]})} />
          </div>


          <div className={styles.securityMessage}>
            <div className={styles.securityMessageContent}>
              <IconLock />
              <div className={styles.securityText}>
                <p className={styles.securityTextSpan}>
                  Tus tokens se almacenan localmente y nunca se envían a servidores externos.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

    </>
  );
};

export default MessageToken;