import { useState, useEffect } from 'react';

const useVoskTranscriber = (language = 'es') => {
  const [model, setModel] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Modelos disponibles: https://alphacephei.com/vosk/models
  const modelUrls = {
    es: 'https://alphacephei.com/vosk/models/vosk-model-small-es-0.42.zip',
    en: 'https://alphacephei.com/vosk/models/vosk-model-small-en-us-0.15.zip',
  };

  useEffect(() => {
    const loadModel = async () => {
      if (!window.Vosk) {
        setError('Vosk no está cargado. Asegúrate de incluir el script en index.html');
        return;
      }

      if (model) return; // Ya cargado

      setIsLoading(true);
      try {
        const voskModel = new window.Vosk.Model(modelUrls[language] || modelUrls.es);
        setModel(voskModel);
      } catch (err) {
        setError('Error al cargar el modelo de Vosk: ' + err.message);
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    loadModel();
  }, [language]);

  const transcribeAudio = async (audioBlob) => {
    if (!model) throw new Error('Modelo de Vosk no cargado aún.');

    // 1. Convertir audioBlob a AudioBuffer (mono, 16kHz)
    const arrayBuffer = await audioBlob.arrayBuffer();
    const audioContext = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 16000 });
    const decoded = await audioContext.decodeAudioData(arrayBuffer);

    // 2. Extraer canal mono
    const channelData = decoded.getChannelData(0); // asumimos mono, o tomamos el primer canal

    // 3. Convertir Float32Array [-1, 1] a Int16Array PCM
    const pcmData = new Int16Array(channelData.length);
    for (let i = 0; i < channelData.length; i++) {
      pcmData[i] = Math.max(-32768, Math.min(32767, channelData[i] * 32768));
    }

    // 4. Transcribir con Vosk
    const recognizer = new window.Vosk.Recognizer(model, 16000);
    recognizer.acceptWaveform(pcmData);
    const result = JSON.parse(recognizer.finalResult());
    recognizer.free();

    return result.text || '';
  };

  return { transcribeAudio, isLoading, error, model };
};

export default useVoskTranscriber;