import React, { useMemo, useState } from 'react';
import { Sidebar } from '../../../ScrapView/Sidebar';
import { ScrapingWorkspace } from '../../../ScrapView/ScrapingWorkspace';
import { ResultsTable } from '../../../ScrapView/ResultsTable';
import styles from './ScrapingRightPanel.module.css';


import { 
  CheckList,
  Data,
  DoClick,
  Drag,
  FillText,
  Html,
  Image,
  Link,
  Menu,
  OnMouse,
  Radio,
  Reload,
  Return,
  Screen,
  Script,
  Scroll,
  Source,
  Table,
  Text,
  UploadFile,
  ValidateElement,
  ValidateText,
  WaitElement,
  WaitLoad,
  WaitTime,
  WebHook,
  Zoom,
} from './actions';



import { ReactComponent as IconAction } from './assets/icon-action.svg';
import { ReactComponent as IconArrowDown } from './assets/icon-arrow-down.svg';
import { ReactComponent as IconCaptureScreen } from './assets/icon-capture-screen.svg';
import { ReactComponent as IconChecklist } from './assets/icon-checklist.svg';
import { ReactComponent as IconChernDown } from './assets/icon-chern-down.svg';
import { ReactComponent as IconChernUp } from './assets/icon-chern-up.svg';
import { ReactComponent as IconClick } from './assets/icon-click.svg';
import { ReactComponent as IconClose } from './assets/icon-close.svg';
import { ReactComponent as IconDelete } from './assets/icon-delete.svg';
import { ReactComponent as IconDoScroll } from './assets/icon-do-scroll.svg';
import { ReactComponent as IconDrag } from './assets/icon-drag.svg';
import { ReactComponent as IconEdit } from './assets/icon-edit.svg';
import { ReactComponent as IconExpand } from './assets/icon-expand.svg';
import { ReactComponent as IconExtractImage } from './assets/icon-extract-image.svg';
import { ReactComponent as IconExtractLink } from './assets/icon-extract-link.svg';
import { ReactComponent as IconExtractTable  } from './assets/icon-extract-table.svg';
import { ReactComponent as IconExtractText } from './assets/icon-extract-text.svg';
import { ReactComponent as IconFillText } from './assets/icon-fill-text.svg';
import { ReactComponent as IconHtml } from './assets/icon-html.svg';
import { ReactComponent as IconInfo } from './assets/icon-info.svg';
import { ReactComponent as IconKey } from './assets/icon-key.svg';
import { ReactComponent as IconMenu } from './assets/icon-menu.svg';
import { ReactComponent as IconNumber } from './assets/icon-number.svg';
import { ReactComponent as IconOnMouse } from './assets/icon-onmouse.svg';
import { ReactComponent as IconPlay } from './assets/icon-play.svg';
import { ReactComponent as IconProgress } from './assets/icon-progress.svg';
import { ReactComponent as IconRadio } from './assets/icon-radio.svg';
import { ReactComponent as IconReload } from './assets/icon-reload.svg';
import { ReactComponent as IconReturn } from './assets/icon-return.svg';
import { ReactComponent as IconRule } from './assets/icon-rule.svg';
import { ReactComponent as IconSaveData } from './assets/icon-save-data.svg';
import { ReactComponent as IconSave } from './assets/icon-save.svg';
import { ReactComponent as IconSendWebhook } from './assets/icon-send-webhook.svg';
import { ReactComponent as IconSource } from './assets/icon-source.svg';
import { ReactComponent as IconSucess } from './assets/icon-sucess.svg';
import { ReactComponent as IconTable } from './assets/icon-table.svg';
import { ReactComponent as IconText } from './assets/icon-text.svg';
import { ReactComponent as IconUploadDocument } from './assets/icon-upload-document.svg';
import { ReactComponent as IconUploadFile } from './assets/icon-upload-file.svg';
import { ReactComponent as IconValidateElement } from './assets/icon-validate-element.svg';
import { ReactComponent as IconValidateText } from './assets/icon-validate-text.svg';
import { ReactComponent as IconView } from './assets/icon-view.svg';
import { ReactComponent as IconWaitElement } from './assets/icon-wait-element.svg';
import { ReactComponent as IconWaitLoad } from './assets/icon-wait-load.svg';
import { ReactComponent as IconWaitTime } from './assets/icon-wait-time.svg';
import { ReactComponent as IconWorld } from './assets/icon-world.svg';
import { ReactComponent as IconZoom } from './assets/icon-zoom.svg';

// import { ReactComponent as IconEdit } from './assets/icon-capture.svg';


const ScrapingRightPanel = ({
  scrapId,
  apiUrl,
  onClose,
  setMessages, // Función para añadir mensajes al chat
  messageContainerRef
}) => {
  const [layers, setLayers] = useState([]);
  const [activeLayer, setActiveLayer] = useState(null);
  const [results, setResults] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [showAddSource, setShowAddSource] = useState(true);
  const [newUrl, setNewUrl] = useState('');

  // Añadir mensaje de ayuda cuando se abre el panel de scraping
  React.useEffect(() => {
    if (setMessages) {
      const helpMessage = {
        type: 'bot',
        text: '🔧 **Panel de Scraping abierto**\n\n¿Necesitas ayuda? Puedo ayudarte con:\n• Configurar selectores de datos\n• Añadir variables personalizadas\n• Extraer información de PDFs y páginas web\n• Resolver problemas de scraping\n\n¡Pregúntame lo que necesites!',
        timestamp: Date.now(),
        isScrapingHelp: true,
        scrapId: scrapId || 'not found'
      };
      
      setTimeout(() => {
        setMessages(prev => [...prev, helpMessage]);
      }, 1000);

      messageContainerRef.current.scrollTo({
        top: messageContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [setMessages]);

  const activeLayerObj = useMemo(
    () => (activeLayer ? layers.find((l) => l.id === activeLayer) : null),
    [activeLayer, layers]
  );

  const addLayer = (layer) => {
    const newLayer = {
      ...layer,
      id: Date.now().toString(),
      selectors: layer?.selectors || [],
      variables: layer?.variables || [],
    };
    setLayers((prev) => [...prev, newLayer]);
    setActiveLayer(newLayer.id);
    setShowAddSource(false);
    return newLayer.id;
  };

  const updateLayer = (layerId, updates) => {
    setLayers((prev) => prev.map((layer) => (layer.id === layerId ? { ...layer, ...updates } : layer)));
  };

  const deleteLayer = (layerId) => {
    setLayers((prev) => prev.filter((layer) => layer.id !== layerId));
    if (activeLayer === layerId) setActiveLayer(null);
  };

  const handleFileUpload = (fileData) => {
    setUploadedFile(fileData);
  };

  const handleClosePreview = () => {
    setUploadedFile(null);
  };

  const addUrlLayer = () => {
    let raw = (newUrl || '').trim();
    if (!raw) return;
    // Normaliza: añade https:// si falta
    const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    try {
      // Validación básica con URL sin lanzar error
      // eslint-disable-next-line no-new
      // new URL(normalized); // Si llega a fallar, capturamos
      addLayer({ name: normalized, url: normalized, type: 'web', selectors: [], variables: [] });
      setNewUrl('');
    } catch (e) {
      console.error('Invalid URL', e);
    }
  };

  const addDocumentLayer = async (file) => {
    if (!file) return;
    
    // Verificar que sea un PDF
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      alert('Solo se pueden subir archivos PDF');
      return;
    }
    
    const fileData = { 
      name: file.name, 
      type: 'pdf', 
      size: file.size,
      previewUrl: URL.createObjectURL(file) // Para mostrar preview del PDF
    };
    handleFileUpload(fileData);
    addLayer({ name: file.name, url: file.name, type: 'pdf', selectors: [], variables: [] });
  };

  const executeScrapingForLayer = async (layerId) => {
    const layer = layers.find((l) => l.id === layerId);
    if (!layer) return;

    setIsProcessing(true);

    try {
      // Integración backend: ejecutar scraping de una capa en el scrapId actual
      const user = localStorage.getItem('user');
      const userJson = JSON.parse(user || '{}');
      const token = userJson?.accessToken;

      const response = await fetch(`${apiUrl}/api/chat/scraping`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          scrapId,
          action: 'executeLayer',
          layer,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      // Esperar JSON con resultados de la capa (si el backend devuelve streaming, se puede adaptar)
      const data = await response.json();

      const resultPayload = data?.result || {};
      const result = {
        id: Date.now().toString(),
        layerName: layer.name,
        data: resultPayload,
        timestamp: new Date(),
      };

      setResults((prev) => [...prev, result]);
    } catch (error) {
      console.error('Error ejecutando scraping:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  

  return (
    <div>
      Scraping
      icon edit

      icon expand
      icon save
      icon close

      icon table
      Nombre de la tabla 
      Categoria 
      1 GB 
      icon info


      icon save
      Guardar tabla


      Completado
      icon success
      icon view


      icon play
      Ejecutar Scrap

      Pega una URL (https://...)
      Validar

      icon link
      Subir documento

      icon link
      Subir google


      Preview

      icon play
      Test

      checklist

      preview
      90% completado
      59s de 1m 20s

      icon dot
      0% Error
      0% Pendiente
      0% Éxito

      0 variables completadas

      Description icon edit

      Acciones
      icon rule
      Nueva Regla
      icon arrow

      icon search
      Añadir acción 
      icon arrow


      icon acciones configuradas
      No hay acciones configuradas
      Añade acciones para que el agente interactue

      icon Drag
      icon web
      icon dot
      Fuente 
      0 variables completadas

      Hace 1 min 
      icon play

      icon chern arrow




      Variables
      icon table
      table

      Actualizar tabla
      icon arrow

      icon search
      Search

      /



      check
      icon text
      Texto
      Campo de entrada de texto simple

    </div>
  )

  return (
    <aside className={styles.panel}>
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <span className={styles.title}>Scraping</span>
          <span className={styles.subTitle}>ID {scrapId?.slice?.(-6) || ''}</span>
        </div>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Cerrar scraping">
          ×
        </button>
      </div>

      <div className={styles.content}>
        {showAddSource && (
          <div className={styles.addSource}>
            <div className={styles.addRow}>
              <input
                className={styles.input}
                type="url"
                placeholder="Pega una URL (https://...)"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') addUrlLayer();
                  // Prevenir navegación no deseada con Alt, Shift, Ctrl
                  if (e.altKey || e.shiftKey || e.ctrlKey) {
                    e.preventDefault();
                  }
                }}
              />
              <button className={styles.primary} onClick={addUrlLayer}>Añadir</button>
            </div>
            <div className={styles.addRow}>
              <label className={styles.fileBtn}>
                Subir documento PDF
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => addDocumentLayer(e.target.files?.[0])}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
          </div>
        )}
        <div className={styles.section}>
          <Sidebar
            layers={layers}
            activeLayer={activeLayer}
            onLayerSelect={setActiveLayer}
            onLayerDelete={deleteLayer}
            onLayersReorder={setLayers}
            onAddUrl={() => setShowAddSource(true)}
            onAddDocument={() => setShowAddSource(true)}
          />
        </div>

        <div className={styles.section}>
          <ScrapingWorkspace
            activeLayer={activeLayerObj}
            onUpdateLayer={updateLayer}
            onExecuteScraping={executeScrapingForLayer}
            isProcessing={isProcessing}
            uploadedFile={uploadedFile}
            onClosePreview={handleClosePreview}
          />
        </div>

        <div className={styles.section}>
          <ResultsTable results={results} />
        </div>
      </div>
    </aside>
  );
};

export default ScrapingRightPanel;

