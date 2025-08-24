import { useState } from "react";
import { apiUrl } from "../../../../../../../apiBackend";

const useImageAnalyze = ({ 
  message, 
  url,
  improvementOptions,
  setImageContext
}) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);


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
          userId: 'current-user-id', // TODO: Obtener del estado del usuario
          agentId: 'image-analysis-agent',
          chatId: 'analysis-session'
        }),
      });

      /*

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const { success, data, error } = await response.json();
      console.log("Respuesta de análisis de imagen:", { success, data, error });
      if (success && data) {
        // El contexto debe ser un array con las claves más relevantes de improvementOptions
        if (data.context && Array.isArray(data.context)) {
          setImageContext(data.context);
        } else if (data.suggestions && Array.isArray(data.suggestions)) {
          // Fallback si la API devuelve 'suggestions' en lugar de 'context'
          setImageContext(data.suggestions);
        } else {
          // Fallback por defecto si no hay contexto
          const fallbackOptions = []; // TODO: Verificar que una respuesta vasia no rompa nada
          setImageContext(fallbackOptions);
          console.log('Hups!!!, no se obtuvieron categorias de mejora');
        }
      } else {
        throw new Error(error || 'Respuesta de API inválida');
      }
*/
    } catch (error) {
      console.error('Error al analizar la imagen:', error);
      // Fallback: mostrar opciones por defecto si hay error
      /*const fallbackOptions = [];
      setImageContext(fallbackOptions);*/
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