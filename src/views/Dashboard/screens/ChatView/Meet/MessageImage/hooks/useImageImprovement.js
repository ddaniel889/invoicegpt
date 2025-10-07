import { useState, useCallback } from 'react';
import { IMAGE_ACTIONS, REGENERATION_SERVICES } from '../imageConfig';

/**
 * Hook personalizado para manejar la lógica de mejora de imágenes
 * @param {Object} imageData - Datos de la imagen
 * @param {Function} sendMessage - Función para enviar mensajes
 * @returns {Object} - Estado y funciones para manejar la mejora de imágenes
 */
export const useImageImprovement = (imageData, sendMessage) => {
  const [selectedModel, setSelectedModel] = useState(imageData?.model || 'dall-e-2');
  const [isLoading, setIsLoading] = useState(false);

  const handleOptionClick = useCallback((improveOption) => {
    if (!imageData || !sendMessage) return;

    sendMessage(
      {
        action: IMAGE_ACTIONS.EDIT_IMAGE,
        mask: improveOption.mask,
        option: improveOption.option,
        prompt: improveOption.prompt,
        model: improveOption.model,
        imageId: imageData.imageId,
      },
      null,
    );

    setIsLoading(true);
  }, [imageData, sendMessage]);

  /**
   * Maneja la regeneración con un servicio específico
   */
  const handleRegenerateClick = useCallback((serviceKey) => {
    if (!imageData || !sendMessage) return;

    const service = REGENERATION_SERVICES[serviceKey];
    if (!service) return;

    sendMessage(
      {
        action: IMAGE_ACTIONS.REGENERATE_IMAGE,
        model: service.model,
        imageId: imageData.imageId,
        prompt: imageData.prompt,
      },
      null,
    ()=>{
      setIsLoading(false);
      alert("Imagen editada correctamente");
    }
    );

    setIsLoading(true);
  }, [imageData, sendMessage]);

  /**
   * Maneja el cambio de modelo seleccionado
   */
  const handleModelChange = useCallback((newModel) => {
    setSelectedModel(newModel);
  }, []);

  /**
   * Resetea el estado de carga
   */
  const resetLoading = useCallback(() => {
    setIsLoading(false);
  }, []);

  return {
    selectedModel,
    isLoading,
    handleOptionClick,
    handleRegenerateClick,
    handleModelChange,
    resetLoading,
  };
};
