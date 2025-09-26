/**
 * Configuración centralizada para modelos y servicios de imagen
 */
export const IMAGE_MODELS = {
  DALL_E_2: {
    id: "dall-e-2",
    name: "DALL-E 2",
    cost: "0.01",
    service: "dall-e-2"
  },
  NANO_BANANA: {
    id: "google/nano-banana",
    name: "Nano Banana",
    cost: "0.39",
    service: "google"
  },
  BRIA_BACKGROUND: {
    id: "bria/generate-background",
    name: "Bria Generate Background",
    cost: "0.04",
    service: "bria"
  }
};

export const REGENERATION_SERVICES = {
  "dall-e-2": {
    model: "dall-e-2",
    label: "Regenerar con DALL-E-2",
    cost: "0.00"
  },
  "google": {
    model: "google/imagen-4-fast",
    label: "Regenerar con Google",
    cost: "0.02"
  },
  "prunaai": {
    model: "prunaai/wan-2.2-image",
    label: "Regenerar con Prunaai",
    cost: "0.02"
  },
  "gpt-image-1": {
    model: "gpt-image-1",
    label: "Regenerar con GPT Image 1",
    cost: "-.--"
  },
  "seedance": {
    model: "bytedance/seedance-1-lite",
    label: "Generar video 5s con Seedance",
    cost: "0.09"
  }
};

/**
 * Configuración de acciones disponibles
 */
export const IMAGE_ACTIONS = {
  EDIT_IMAGE: "edit-image",
  REGENERATE_IMAGE: "regenerate-image"
};

/**
 * Estados de carga y UI
 */
export const UI_STATES = {
  LOADING: "loading",
  IDLE: "idle",
  ERROR: "error"
};
