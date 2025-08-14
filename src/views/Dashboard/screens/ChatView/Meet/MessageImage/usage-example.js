// Ejemplo de uso de la nueva funcionalidad de análisis de imágenes
// Este archivo muestra cómo usar el endpoint desde el frontend

// Ejemplo 1: Llamada básica al endpoint
const analyzeImageExample = async (imageBase64) => {
  try {
    const response = await fetch('/api/image-analysis/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        image: imageBase64,
        availableOptions: [
          'character', 'hairStyle', 'clothing', 'accessories',
          'facialExpression', 'age', 'gender', 'gaze',
          'landscape', 'scenario', 'weather', 'lightTone',
          'imageFilter', 'proportions', 'artStyle', 'mask'
        ],
        token: 'your-openai-token',
        userId: 'user123',
        agentId: 'image-analysis',
        chatId: 'session456'
      }),
    });

    const result = await response.json();
    
    if (result.success) {
      console.log('Análisis exitoso:', result.data);
      return result.data.context; // Array de categorías relevantes
    } else {
      console.error('Error en análisis:', result.error);
      return ['character', 'clothing', 'facialExpression']; // Fallback
    }
  } catch (error) {
    console.error('Error de red:', error);
    return ['character', 'clothing', 'facialExpression']; // Fallback
  }
};

// Ejemplo 2: Hook personalizado para análisis de imágenes
const createImageAnalysisHook = () => {
  let isAnalyzing = false;
  let analysisResult = null;
  let error = null;

  const analyzeImage = async (imageBase64) => {
    isAnalyzing = true;
    error = null;

    try {
      const result = await analyzeImageExample(imageBase64);
      analysisResult = result;
      return result;
    } catch (err) {
      error = err.message;
      throw err;
    } finally {
      isAnalyzing = false;
    }
  };

  const getState = () => ({
    isAnalyzing,
    analysisResult,
    error
  });

  return {
    analyzeImage,
    getState
  };
};

// Ejemplo 3: Integración con improvementOptions
const getRelevantImprovementOptions = (analysisContext, allOptions) => {
  if (!analysisContext || !Array.isArray(analysisContext)) {
    return allOptions; // Mostrar todas las opciones si no hay contexto
  }

  // Filtrar solo las opciones relevantes según el análisis de la IA
  return Object.entries(allOptions).filter(([key]) => 
    analysisContext.includes(key)
  );
};

// Ejemplo 4: Función para manejar el click de mejora
const handleImproveClick = async (imageBase64, setImageContext) => {
  try {
    const context = await analyzeImageExample(imageBase64);
    setImageContext(context);
    return context;
  } catch (error) {
    console.error('Error al analizar imagen:', error);
    // Fallback
    const fallbackContext = ['character', 'clothing', 'facialExpression'];
    setImageContext(fallbackContext);
    return fallbackContext;
  }
};

// Ejemplo 5: Testing del endpoint
const testImageAnalysisEndpoint = async () => {
  try {
    // Test del endpoint de prueba
    const testResponse = await fetch('/api/image-analysis/test');
    const testResult = await testResponse.json();
    console.log('Test endpoint:', testResult);

    // Test con una imagen de ejemplo (base64)
    const sampleImage = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD...';
    const analysisResponse = await fetch('/api/image-analysis/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        image: sampleImage,
        availableOptions: ['character', 'clothing', 'facialExpression'],
        token: 'test-token',
        userId: 'test-user',
        agentId: 'test-agent',
        chatId: 'test-chat'
      })
    });

    const analysisResult = await analysisResponse.json();
    console.log('Analysis result:', analysisResult);

  } catch (error) {
    console.error('Test failed:', error);
  }
};

// Ejemplo 6: Función para procesar la respuesta de la IA
const processAIResponse = (response) => {
  if (!response || !response.success) {
    return {
      context: ['character', 'clothing', 'facialExpression'],
      confidence: 0.5,
      detectedElements: { person: true, clothing: true },
      priority: ['character', 'clothing']
    };
  }

  const { data } = response;
  
  // Validar que tengamos el contexto
  if (!data.context || !Array.isArray(data.context)) {
    data.context = ['character', 'clothing', 'facialExpression'];
  }

  return {
    context: data.context,
    confidence: data.confidence || 0.8,
    detectedElements: data.detectedElements || {},
    priority: data.priority || data.context
  };
};

// Exportar para uso en otros archivos
export {
  analyzeImageExample,
  createImageAnalysisHook,
  getRelevantImprovementOptions,
  handleImproveClick,
  testImageAnalysisEndpoint,
  processAIResponse
};
