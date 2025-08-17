import { apiUrl } from "../../../../../../apiBackend";

export const imageUrlToBase64 = async (imageUrl) => {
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