const { Router } = require("express");
const { analyzeImage, fetchImageAsBase64, createMask } = require("../services/meet/image.js");
const { authenticateToken } = require("../middlewares/auth/auth.js");

const router = Router();

// Endpoint para análisis de imágenes
router.post("/analyze", authenticateToken, async (req, res) => {
    try {
        const { image, availableOptions, token, userId, agentId, chatId } = req.body;
        // Tomar el token de OpenAI desde la cuenta autenticada o del body como fallback
        const openaiToken = (req.user && req.user.tokenGPT) || token;

        // Validaciones básicas
        if (!image) {
            return res.status(400).json({
                error: 'Imagen requerida',
                message: 'Debe proporcionar una imagen en formato base64'
            });
        }

        // Validación del token de OpenAI (desde DB o body)
        if (!openaiToken) {
            return res.status(401).json({
                error: 'Token OpenAI no configurado',
                message: 'Configura tu token OpenAI en la cuenta o envíalo en el cuerpo como fallback'
            });
        }

        if (!availableOptions || !Array.isArray(availableOptions)) {
            return res.status(400).json({
                error: 'Opciones requeridas',
                message: 'Debe proporcionar un array de opciones disponibles'
            });
        }

        // Configuración para el análisis
        const conf = {
            userId: userId || 'anonymous',
            agentId: agentId || 'image-analysis',
            chatId: chatId || 'analysis-session'
        };

        // Llamar a la función de análisis
        const result = await analyzeImage({
            res,
            token: openaiToken,
            imageBase64: image,
            availableOptions,
            conf
        });

        if (result.success) {
            return res.json({
                success: true,
                data: result.data
            });
        } else {
            return res.status(500).json({
                success: false,
                error: result.error,
                data: result.data // Incluimos los datos de fallback
            });
        }

    } catch (error) {
        console.error('Error en endpoint de análisis de imagen:', error);
        return res.status(500).json({
            success: false,
            error: 'Error interno del servidor',
            message: error.message,
            data: {
                context: ['character', 'clothing', 'facialExpression'],
                confidence: 0.5,
                detectedElements: { person: true, clothing: true },
                priority: ['character', 'clothing']
            }
        });
    }
});



router.post("/create-mask", authenticateToken, async (req, res) => {
    console.log("create-mask endpoint called");
    console.log("Request body:", req.body);
    try {
        const { token, image, selectedOption, userId, agentId, chatId } = req.body;
        const openaiToken = (req.user && req.user.tokenGPT) || token;

        if (!image) {
            return res.status(400).json({
                error: 'Imagen requerida',
                message: 'Debe proporcionar una imagen en formato base64'
            });
        }

        // Validación del token de OpenAI (desde DB o body)
        if (!openaiToken) {
            return res.status(401).json({
                error: 'Token OpenAI no configurado',
                message: 'Configura tu token OpenAI en la cuenta o envíalo en el cuerpo como fallback'
            });
        }


        const conf = {
            userId: userId || 'anonymous',
            agentId: agentId || 'image-analysis',
            chatId: chatId || 'analysis-session'
        };









        const maskBase64 = await createMask({ token: openaiToken,imageBase64: image, selectedOption, conf });




        res.json({ success: true, maskBase64 });
    } catch (error) {
        console.error('Error in /create-mask endpoint:', error);
        res.status(500).json({ success: false, error: 'Failed to create mask' });
    }
});

// Endpoint de prueba para verificar que funciona
router.get("/test", (req, res) => {
    res.json({
        success: true,
        message: "API de análisis de imágenes funcionando correctamente",
        endpoints: {
            "POST /analyze": "Analiza una imagen y devuelve sugerencias de mejora"
        }
    });
});

// Endpoint para obtener una imagen desde una URL y devolverla en base64
router.post("/fetch-image", async (req, res) => {
    try {
        const { url } = req.body;
        if (!url) {
            return res.status(400).json({ success: false, error: 'URL is required' });
        }

        const imageBase64 = await fetchImageAsBase64(url);
        res.json({ success: true, imageBase64 });

    } catch (error) {
        console.error('Error in /fetch-image endpoint:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch image' });
    }
});

module.exports = router;
