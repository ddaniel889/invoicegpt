import React, { useMemo, useState } from 'react';
import { Sidebar } from '../../ScrapView/Sidebar';
import { ScrapingWorkspace } from '../../ScrapView/ScrapingWorkspace';
import { ResultsTable } from '../../ScrapView/ResultsTable';
import styles from './ScrapingRightPanel.module.css';


const ScrapingRightPanel = ({
  scrapId,
  apiUrl,
  onClose,
}) => {
  const [layers, setLayers] = useState([]);
  const [activeLayer, setActiveLayer] = useState(null);
  const [results, setResults] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [showAddSource, setShowAddSource] = useState(true);
  const [newUrl, setNewUrl] = useState('');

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
    const fileData = { name: file.name, type: 'pdf', size: file.size };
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
                }}
              />
              <button className={styles.primary} onClick={addUrlLayer}>Añadir</button>
            </div>
            <div className={styles.addRow}>
              <label className={styles.fileBtn}>
                Subir documento
                <input
                  type="file"
                  accept=".pdf,.txt,.doc,.docx"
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

