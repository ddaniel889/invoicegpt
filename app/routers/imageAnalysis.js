const { Router } = require("express");
const { analyzeImage } = require("../services/meet");

const router = Router();

// Endpoint para análisis de imágenes
router.post("/analyze", async (req, res) => {
    try {
        const { image, availableOptions, token, userId, agentId, chatId } = req.body;

        // Validaciones básicas
        if (!image) {
            return res.status(400).json({ 
                error: 'Imagen requerida',
                message: 'Debe proporcionar una imagen en formato base64'
            });
        }

        if (!token) {
            return res.status(400).json({ 
                error: 'Token requerido',
                message: 'Debe proporcionar un token de autenticación'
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
            token,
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

module.exports = router;
