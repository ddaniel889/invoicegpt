const modelOptions = [
  { label: "DALL·E 2", value: "dall-e-2", precie: "0.02", type: "image", model:"dall-e-2", supportsFiles: true, maxFiles: 1 },
  { label: "Imagen 4 Fast", value: "google", precie: "0.02", type: "image", model:"google/imagen-4-fast", supportsFiles: true, maxFiles: 1 },
  { label: "Prunaai", value: "prunaai", precie: "0.02", type: "image", model:"prunaai/wan-2.2-image", supportsFiles: true, maxFiles: 1 },
  { label: "GPT Image 1", value: "gpt-image-1", precie: "-.--", type: "image", model:"gpt-image-1", supportsFiles: true, maxFiles: 1 },
  { label: "Seedance (Video 5s)", value: "seedance", precie: "0.09", type: "video", model:"bytedance/seedance-1-lite", supportsFiles: true, maxFiles: 1 },
];

export default modelOptions;