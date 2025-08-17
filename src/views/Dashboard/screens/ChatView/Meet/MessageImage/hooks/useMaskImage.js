import { useState } from "react";
import { apiUrl } from "../../../../../../../apiBackend";
import { imageUrlToBase64 } from "../util";

const useMaskImage = ({
  url,
  selectedOption,
}) => {
  const [isLoadingMask, setIsLoadingMask] = useState(false);


  const handleImageMask = async () => {
    setIsLoadingMask(true);
    console.log("handleImageMask", url, selectedOption)
    try {
      let imageBase64;

      if (url && url.startsWith('http')) {
        imageBase64 = await imageUrlToBase64(url);
      }

      const userStorage = localStorage.getItem("user");
      const userJson = JSON.parse(userStorage);
      const accessToken = userJson?.accessToken;

      const response = await fetch(`${apiUrl}/api/image-analysis/create-mask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
        body: JSON.stringify({
          image: imageBase64,
          selectedOption: selectedOption ?? "fondo",
          userId: 'current-user-id',
          agentId: 'image-analysis-agent',
          chatId: 'analysis-session'
        }),
      });

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const { success, data, error } = await response.json();

      if (success && data) {
        console.log("Mascara generada")
      } else {
        throw new Error(error || 'Respuesta de API inválida');
      }

    } catch (error) {
      console.error('Error al obtener mascara de la imagen:', error);
    } finally {
      setIsLoadingMask(false);
    }
  };

  return {
    isLoadingMask,
    handleImageMask,
  }
}

export default useMaskImage;