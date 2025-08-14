import React from 'react';
import styles from './MessageToken.module.css';
import svgPaths from './imports/svg-le9x65twvt.ts';

// Componente para el icono de verificación (check)
const CheckIcon = () => (
  <div className={styles.checkIcon}>
    <svg
      className={styles.checkIconSvg}
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 14 14"
    >
      <g id="Frame 2087326123">
        <circle
          cx="7"
          cy="7"
          fill="var(--fill-0, #10A37F)"
          id="Ellipse 5"
          r="7"
        />
        <path
          d={svgPaths.p12823680}
          fill="var(--fill-0, white)"
          id="Vector"
        />
      </g>
    </svg>
  </div>
);

// Componente para el icono de candado
const LockIcon = () => (
  <div className={styles.lockIcon}>
    <svg
      className={styles.lockIconSvg}
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 10 12"
    >
      <path
        d={svgPaths.p16dd6b80}
        fill="var(--fill-0, #1A1A1A)"
        id="Icon/Lock"
      />
    </svg>
  </div>
);

// Componente para el icono de ChatGPT
const ChatGPTIcon = () => (
  <div className="relative shrink-0 w-[38px] h-[38px]">
    <svg
      className="block size-full"
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 38 38"
    >
      <g id="chatgpt-1 1">
        <g id="Vector"></g>
        <path
          d={svgPaths.p14d84700}
          fill="var(--fill-0, #18181B)"
          id="Vector_2"
        />
        <g id="Vector_3"></g>
        <g id="Vector_4"></g>
        <g id="Vector_5"></g>
        <g id="Vector_6"></g>
        <g id="Vector_7"></g>
        <g id="Vector_8"></g>
        <path
          d={svgPaths.p142fcd00}
          fill="var(--fill-0, #FAFAFA)"
          id="Vector_9"
        />
      </g>
    </svg>
  </div>
);

// Componente para Header
const Header = () => (
  <div className={styles.frame} data-name="Frame">
    <div className={styles.headerTitle}>
      <p className={styles.headerTitleText}>
        ¿Qué proveedor de IA quieres añadir?
      </p>
    </div>
    <div className={styles.headerSubtitle}>
      <p className={styles.headerSubtitleText}>
        Selecciona el servicio de IA para el que tienes una API key
      </p>
    </div>
  </div>
);

// Componente para la sección informativa
const InfoCallout = () => (
  <div className={styles.callout}>
    <div className={styles.calloutInner}>
      <div className={styles.calloutContent}>
        <CheckIcon />
        <div className={styles.calloutTextContainer}>
          <div className={styles.calloutText}>
            <p className={styles.calloutTitle}>¿Qué puedes hacer?</p>
            <ul className={styles.calloutList}>
              <li className={styles.calloutListItem}>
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
    <div className={styles.calloutBorder} aria-hidden="true" />
  </div>
);

// Componente para Badge de modelo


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
    <div className={styles.modelBadgeBorder} aria-hidden="true" />
  </div>
);

// Componente para tarjeta de proveedor estándar


const ProviderCard = ({ 
  iconComponent, 
  name, 
  description, 
  models 
}) => (
  <div className={styles.providerCard}>
    <div className={styles.providerCardBorder} aria-hidden="true" />
    <div className={styles.providerCardInner}>
      <div className={styles.providerCardContent}>
        <div className={styles.providerMainInfo}>
          <div className={styles.providerIcon}>
            <div className={styles.providerIconInner}>
              {iconComponent}
            </div>
            <div className={styles.providerIconBorder} aria-hidden="true" />
          </div>
          <div className={styles.providerInfo}>
            <div className={styles.providerName}>
              <p className={styles.providerNameText}>{name}</p>
            </div>
            <div className={styles.providerDescription}>
              <p className={styles.providerDescriptionText}>{description}</p>
            </div>
            <div className={styles.modelBadgesContainer}>
              {models.slice(0, 2).map((model, index) => (
                <ModelBadge key={index} text={model} />
              ))}
              {models.length > 2 && (
                <ModelBadge text={`+ ${models.length - 2}`} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Componente para el mensaje de seguridad
const SecurityMessage = () => (
  <div className={styles.securityMessage}>
    <div className={styles.securityMessageContent}>
      <LockIcon />
      <div className={styles.securityText}>
        <p className={styles.securityTextSpan}>
          Tus tokens se almacenan localmente y nunca se envían a servidores externos.
        </p>
      </div>
    </div>
  </div>
);

// Componente principal
const AIProviderSelector = () => {
  const providers = [
    {
      name: 'OpenAI',
      description: 'GPT-4, GPT-3.5, DALL-E, y más',
      models: ['GPT-4o', 'GPT-4o-mini', '+7'],
      icon: <ChatGPTIcon />
    },
    {
      name: 'Anthropic',
      description: 'Claude 3.5 Sonnet, Opus, Haiku',
      models: ['Claude 3.5 Sonnet', 'Claude 3 Opus', '+4'],
      icon: <div className="shrink-0 size-8" />
    },
    {
      name: 'Google Gemini',
      description: 'Gemini 1.5 Pro, Flash, y PaLM',
      models: ['Gemini 1.5 Pro', 'Gemini 1.5 Flash', '+3'],
      icon: <div className="shrink-0 size-[29px]" />
    },
    {
      name: 'Cohere',
      description: 'Command R+, Embed, y Rerank',
      models: ['Command R+', 'Command R', '+3'],
      icon: <div className="bg-center bg-cover bg-no-repeat shrink-0 size-[50px]" />
    },
    {
      name: 'Groq',
      description: 'Llama 3, Mixtral ultra-rápidos',
      models: ['Llama 3.1 70B', 'Llama 3.1 8B', '+2'],
      icon: <div className="bg-center bg-cover bg-no-repeat h-3 shrink-0 w-[34px]" />
    },
    {
      name: 'Perplexity',
      description: 'Modelos con acceso a internet',
      models: ['Sonar Small Online', 'Sonar Medium Online', '+1'],
      icon: <div className="bg-center bg-cover bg-no-repeat shrink-0 size-[30px]" />
    }
  ];

  return (
    <div className={styles.container}>
        we.dewldk
      <div className={styles.innerContainer}>
        <div className={styles.mainContent}>
          <div className={styles.spaceY4}>
            <Header />
            <InfoCallout />
            
            {/* Primera fila de proveedores */}
            <div className={styles.providerCardRow}>
              <ProviderCard {...providers[0]} />
              <ProviderCard {...providers[1]} />
            </div>
            
            {/* Segunda fila de proveedores */}
            <div className={styles.providerCardRow}>
              <ProviderCard {...providers[2]} />
              <ProviderCard {...providers[3]} />
            </div>
            
            {/* Tercera fila de proveedores */}
            <div className={styles.providerCardRow}>
              <ProviderCard {...providers[4]} />
              <ProviderCard {...providers[5]} />
            </div>
            
            {/* Tarjeta de Deep Seek (más simple) */}
            <div className={styles.providerCardRow}>
              <div className={styles.providerCard}>
                <div className={styles.providerCardBorder} aria-hidden="true" />
                <div className={styles.providerCardInner}>
                  <div className={styles.providerCardContent}>
                    <div className={styles.providerCardSimple}>
                      <div className={styles.providerIcon}>
                        <div className={styles.providerIconInner}>
                          <div className="bg-center bg-cover bg-no-repeat shrink-0 size-8" />
                        </div>
                        <div className={styles.providerIconBorder} aria-hidden="true" />
                      </div>
                      <div className={styles.providerCardSpecial}>
                        <div className={styles.providerName}>
                          <p className={styles.providerNameText}>Deep Seek</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.providerCard}>
                {/* Espacio vacío para mantener el layout */}
              </div>
            </div>
            
            <SecurityMessage />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIProviderSelector;