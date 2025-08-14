const improvementOptions = {
    character: {
      label: 'Personaje',
      options: [
        { id: 'clothes', label: 'Ropa' },
        { id: 'skin', label: 'Piel' },
        { id: 'hair', label: 'Pelo' },
        { id: 'tattoos', label: 'Tatuajes' }
      ]
    },
    hairStyle: {
      label: 'Cabello',
      options: [
        { id: 'hairstyle', label: 'Estilo del Peinado' },
        { id: 'long', label: 'Largo' },
        { id: 'short', label: 'Corto' },
        { id: 'hairColor', label: 'Color del Cabello' },
        { id: 'texture', label: 'Textura' }
      ]
    },
    clothing: {
      label: 'Ropa',
      options: [
        { id: 'clothingType', label: 'Tipo de Ropa' },
        { id: 'era', label: 'Época' },
        { id: 'material', label: 'Material de la Ropa' },
        { id: 'colors', label: 'Colores' }
      ]
    },
    accessories: {
      label: 'Accesorios',
      options: [
        { id: 'glasses', label: 'Gafas' },
        { id: 'hat', label: 'Sombrero' },
        { id: 'jewelry', label: 'Joyas' }
      ]
    },
    facialExpression: {
      label: 'Expresión Facial',
      options: [
        { id: 'happy', label: 'Feliz' },
        { id: 'serious', label: 'Seria' },
        { id: 'angry', label: 'Enfadada' },
        { id: 'surprised', label: 'Sorprendida' }
      ]
    },
    age: {
      label: 'Edad',
      options: [
        { id: 'infant', label: 'Infante' },
        { id: 'young', label: 'Joven' },
        { id: 'adult', label: 'Adulto' },
        { id: 'elderly', label: 'Anciano' }
      ]
    },
    gender: {
      label: 'Género',
      options: [
        { id: 'male', label: 'Hombre' },
        { id: 'female', label: 'Mujer' },
        { id: 'animal', label: 'Animal' }
      ]
    },
    gaze: {
      label: 'Dirección de Mirada',
      options: [
        { id: 'lookingUp', label: 'Mirando arriba' },
        { id: 'lookingSide', label: 'Mirando de lado' },
        { id: 'lostGaze', label: 'Mirada perdida' }
      ]
    },
    landscape: {
      label: 'Paisaje',
      options: [
        { id: 'changeBackground', label: 'Cambiar Fondo' },
        { id: 'changeWeather', label: 'Cambiar Clima' },
        { id: 'changeLighting', label: 'Cambiar Iluminación' }
      ]
    },
    scenario: {
      label: 'Escenario',
      options: [
        { id: 'urban', label: 'Urbano' },
        { id: 'natural', label: 'Natural' },
        { id: 'futuristic', label: 'Futurista' },
        { id: 'abstract', label: 'Abstracto' }
      ]
    },
    weather: {
      label: 'Clima',
      options: [
        { id: 'sunny', label: 'Soleado' },
        { id: 'cloudy', label: 'Nublado' },
        { id: 'rainy', label: 'Lluvioso' },
        { id: 'dayNight', label: 'Noche / Día' },
        { id: 'storm', label: 'Rayos / Tormenta' }
      ]
    },
    lightTone: {
      label: 'Tonalidad de Luz',
      options: [
        { id: 'softLight', label: 'Luz Suave' },
        { id: 'lightSource', label: 'Fuente de Luz' },
        { id: 'warmTone', label: 'Tonalidad Cálida' },
        { id: 'coldTone', label: 'Tonalidad Fría' },
        { id: 'shadows', label: 'Sombras' }
      ]
    },
    imageFilter: {
      label: 'Filtro de Imagen',
      options: [
        { id: 'retro', label: 'Retro' },
        { id: 'blackAndWhite', label: 'Blanco y Negro' },
        { id: 'sepia', label: 'Sepia' },
        { id: 'glitch', label: 'Glitch' }
      ]
    },
    proportions: {
      label: 'Cambiar Proporciones',
      options: [
        { id: 'head', label: 'Cabeza' },
        { id: 'body', label: 'Cuerpo' },
        { id: 'background', label: 'Fondo' }
      ]
    },
    artStyle: {
      label: 'Estilo Artístico',
      options: [
        { id: 'realistic', label: 'Realista' },
        { id: 'anime', label: 'Anime' },
        { id: 'cartoon', label: 'Cartoon' },
        { id: 'surreal', label: 'Surrealista' }
      ]
    },
    mask: {
      label: 'Máscara',
      options: [
        { id: 'changeColor', label: 'Cambiar Color' },
        { id: 'changeMaterial', label: 'Cambiar Material' },
        { id: 'changeShape', label: 'Cambiar Forma' },
        { id: 'addDetails', label: 'Agregar Detalles' }
      ]
    }
  };
  
  export default improvementOptions;