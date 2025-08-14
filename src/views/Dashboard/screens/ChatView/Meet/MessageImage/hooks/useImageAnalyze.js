import { useEffect, useState } from "react";

const useImageAnalyze = ({ 
  message, 
  url,
  improvementOptions,
  setImageContext
}) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const apiUrl = 'http://localhost:3006';

  const imageUrlToBase64 = async (imageUrl) => {
    try {
      const response = await fetch(`${apiUrl}/api/image-analysis/fetch-image`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: imageUrl }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch image from backend');
      }

      const { imageBase64 } = await response.json();
      // La respuesta ya viene en formato base64, solo necesitamos la parte de los datos
      return imageBase64.split(',')[1];

    } catch (error) {
      console.error('Error fetching image via backend:', error);
      throw error;
    }
  };




  const handleImageAnalyze = async () => {
    setIsAnalyzing(true);

    try {
      let imageBase64 = message.text;
      // Si la imagen es una URL, la convertimos a base64 antes de enviarla
      if (url && url.startsWith('http')) {
        imageBase64 = await imageUrlToBase64(url);
      }

      const userStorage = localStorage.getItem("user");
      const userJson = JSON.parse(userStorage);
      const accessToken = userJson?.accessToken;

      const response = await fetch(`${apiUrl}/api/image-analysis/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
        body: JSON.stringify({ 
          image: imageBase64,
          availableOptions: Object.keys(improvementOptions),
          userId: 'current-user-id', // Esto deberías obtenerlo del estado del usuario
          agentId: 'image-analysis-agent',
          chatId: 'analysis-session'
        }),
      });

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const { success, data, error } = await response.json();
      
      if (success && data) {
        // El contexto debe ser un array con las claves más relevantes de improvementOptions
        if (data.context && Array.isArray(data.context)) {
          setImageContext(data.context);
          console.log(`IA sugirió ${data.context.length} categorías de mejora con confianza: ${data.confidence || 'N/A'}`);
        } else if (data.suggestions && Array.isArray(data.suggestions)) {
          // Fallback si la API devuelve 'suggestions' en lugar de 'context'
          setImageContext(data.suggestions);
          console.log(`IA sugirió ${data.suggestions.length} categorías de mejora`);
        } else {
          // Fallback por defecto si no hay contexto
          const fallbackOptions = ['character', 'clothing', 'facialExpression'];
          setImageContext(fallbackOptions);
          console.log('Usando opciones de mejora por defecto');
        }
      } else {
        throw new Error(error || 'Respuesta de API inválida');
      }

    } catch (error) {
      console.error('Error al analizar la imagen:', error);
      // Fallback: mostrar opciones por defecto si hay error
      const fallbackOptions = ['character', 'clothing', 'facialExpression'];
      setImageContext(fallbackOptions);
      console.log('Error en análisis de IA, usando opciones por defecto');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return {
    isAnalyzing,
    handleImageAnalyze,
  }
}

export default useImageAnalyze;