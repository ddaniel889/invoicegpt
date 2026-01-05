const modelOptions = [
	{
		label: "Imagen 4 Fast",
		description:
			"Imagen 4 Fast es un modelo de generación de imágenes que utiliza una arquitectura de red neuronal profunda para crear imágenes realistas y detalladas.",
		value: "google",
		precie: "0.02",
		type: "image",
		model: "google/imagen-4-fast",
		supportsFiles: true,
		maxFiles: 1,
	},
	{
		label: "Prunaai",
		description:
			"Prunaai es un modelo de generación de imágenes que utiliza una arquitectura de red neuronal profunda para crear imágenes realistas y detalladas.",
		value: "prunaai",
		precie: "0.02",
		type: "image",
		model: "prunaai/wan-2.2-image",
		supportsFiles: true,
		maxFiles: 1,
	},
	{
		label: "GPT Image 1",
		description:
			"GPT Image 1 es un modelo de generación de imágenes que utiliza una arquitectura de red neuronal profunda para crear imágenes realistas y detalladas.",
		value: "gpt-image-1",
		precie: "-.--",
		type: "image",
		model: "gpt-image-1",
		supportsFiles: true,
		maxFiles: 1,
	},
	{
		label: "Seedance (Video 5s)",
		description:
			"Seedance es un modelo de generación de videos que utiliza una arquitectura de red neuronal profunda para crear videos realistas y detallados.",
		value: "seedance",
		precie: "0.09",
		type: "video",
		model: "bytedance/seedance-1-lite",
		supportsFiles: true,
		maxFiles: 1,
	},
	{
		label: "Seedance Pro (Video 5s)",
		description:
			"Seedance Pro es un modelo de generación de videos que utiliza una arquitectura de red neuronal profunda para crear videos realistas y detallados.",
		value: "seedance-pro",
		precie: "0.09",
		type: "video",
		model: "bytedance/seedance-1-pro",
		supportsFiles: true,
		maxFiles: 1,
	},
	{
		label: "Nano Banana",
		description:
			"Nano Banana es un modelo de generación de imágenes que utiliza una arquitectura de red neuronal profunda para crear imágenes realistas y detalladas, mas util para edicion de imágenes",
		value: "nano-banana",
		precie: "0.049",
		type: "image",
		model: "google/nano-banana",
		supportsFiles: true,
		maxFiles: 2,
	},
	{
		label: "Flux Kontext Apps (Multi Image Kontext Pro)",
		description:
			"Multi Image Kontext Pro es un modelo de generación de imágenes que permite la edición y manipulación de múltiples imágenes a la vez, utilizando una arquitectura de red neuronal profunda.",
		value: "flux-kontext-apps/multi-image-kontext-pro",
		precie: "0.04",
		type: "image",
		model: "flux-kontext-apps/multi-image-kontext-pro",
		supportsFiles: true,
		maxFiles: 2,
		requires: { prompt: true, files: 2 },
	},
	{
		label: "Bria Expand Image",
		description:
			"Bria Expand Image permite ampliar imágenes de manera realista y detallada utilizando prompts de texto o referencia de imagen.",
		value: "bria/expand-image",
		precie: "0.04",
		type: "image",
		model: "bria/expand-image",
		supportsFiles: true,
		maxFiles: 1,
		requires: { prompt: false, files: 1 },
	},
	{
		label: "Bria Generate Background",
		description:
			"Bria Background Generation permite intercambiar fácilmente fondos en imágenes a través de prompts de texto o referencia de imagen, brindando resultados realistas y pulcros. Desarrollado exclusivamente en datos licenciados para uso comercial seguro sin riesgos",
		value: "bria/generate-background",
		precie: "0.04",
		type: "image",
		model: "bria/generate-background",
		supportsFiles: true,
		maxFiles: 1,
	},
	{
		label: "Invsr",
		description:
			"Invsr es un modelo de generación de imágenes que se utiliza para mejorar la calidad de las imágenes de baja resolución",
		value: "invsr",
		precie: "0.060",
		type: "image",
		model: "zsyoaoa/invsr",
		supportsFiles: true,
		maxFiles: 1,
	},
	{
		label: "GFP-GAN",
		description:
			"GFP-GAN es un modelo de generación de imágenes que se utiliza para mejorar la calidad de las imágenes de baja resolución",
		value: "gfp-gan",
		precie: "0.002",
		type: "image",
		model: "tencentarc/gfpgan",
		supportsFiles: true,
		maxFiles: 1,
	},
	{
		label: "BNB Icon (Youngbloodcyber)",
		description:
			"Genera un icono de BNB (Binance Coin) estilizado y personalizado, ideal para aplicaciones financieras y criptomonedas.",
		value: "youngbloodcyb/bnb-icon",
		precie: "0.02",
		type: "image",
		model: "youngbloodcyb/bnb-icon",
		supportsFiles: true,
		maxFiles: 1,
	},
	{
		label: "Flux Ico (Miike AI)",
		description:
			"Genera iconos estilizados y personalizados, ideales para aplicaciones y sitios web que requieren gráficos distintivos.",
		value: "miike-ai/flux-ico",
		precie: "0.02",
		type: "image",
		model: "miike-ai/flux-ico",
		supportsFiles: true,
		maxFiles: 1,
	},
];

export default modelOptions;
