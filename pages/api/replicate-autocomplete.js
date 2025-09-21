// pages/api/replicate-autocomplete.js
const API_KEY = process.env.REPLICATE_API_TOKEN;
const MODEL_VERSION = "meta/llama-2-70b-chat:02e509c789964a7ea8736978a43525956ef40397be9033abf9fd2badfe68c9e3";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  const { text, maxNewTokens = 100 } = req.body;

  if (!text) {
    return res.status(400).json({ error: "El texto es requerido" });
  }

  try {
    // 1. Crear predicción
    const createResponse = await fetch(
      `https://api.replicate.com/v1/models/${MODEL_VERSION}/predictions`,
      {
        method: "POST",
        headers: {
          Authorization: `Token ${API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          input: {
            prompt: text,
            max_new_tokens: maxNewTokens,
            temperature: 0.7,
            top_p: 0.9,
          },
        }),
      }
    );

    if (!createResponse.ok) {
      const errorText = await createResponse.text();
      console.error("Error al crear predicción:", errorText);
      return res.status(createResponse.status).json({ error: errorText });
    }

    const prediction = await createResponse.json();

    // 2. Poll hasta que termine
    const result = await pollPrediction(prediction.id);
    res.status(200).json({ output: result });

  } catch (error) {
    console.error("Error en API Route:", error);
    res.status(500).json({ error: error.message });
  }
}

async function pollPrediction(predictionId) {
  const POLL_INTERVAL = 2000;
  const MAX_RETRIES = 30;

  for (let i = 0; i < MAX_RETRIES; i++) {
    const response = await fetch(
      `https://api.replicate.com/v1/predictions/${predictionId}`,
      {
        headers: {
          Authorization: `Token ${API_KEY}`,
        },
      }
    );

    const prediction = await response.json();

    if (prediction.status === "succeeded") {
      return prediction.output?.join("") || "";
    } else if (prediction.status === "failed") {
      throw new Error(`Falló: ${prediction.error}`);
    }

    await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL));
  }

  throw new Error("Timeout: la predicción tardó demasiado.");
}