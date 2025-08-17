import { ReactComponent as AccessoriesIcon } from "./assets/accessoriesIcon.svg";
import { ReactComponent as AgeIcon } from "./assets/ageIcon.svg";
import { ReactComponent as ArtStyleIcon } from "./assets/artStyleIcon.svg";
import { ReactComponent as ClothingIcon } from "./assets/clothingIcon.svg";
import { ReactComponent as FacialExpressionIcon } from "./assets/facialExpressionIcon.svg";
import { ReactComponent as GazeIcon } from "./assets/gazeIcon.svg";
import { ReactComponent as GenderIcon } from "./assets/genderIcon.svg";
import { ReactComponent as HairStyleIcon } from "./assets/hairStyleIcon.svg";
import { ReactComponent as ImageFilterIcon } from "./assets/imageFilterIcon.svg";
import { ReactComponent as LandscapeIcon } from "./assets/landscapeIcon.svg";
import { ReactComponent as LightToneIcon } from "./assets/lightToneIcon.svg";
import { ReactComponent as MaskIcon } from "./assets/maskIcon.svg";
import { ReactComponent as Person } from "./assets/person.svg";
import { ReactComponent as Pelo } from "./assets/pelo.svg";
import { ReactComponent as ProportionsIcon } from "./assets/proportionsIcon.svg";
import { ReactComponent as ScenarioIcon } from "./assets/scenarioIcon.svg";
import { ReactComponent as Skin } from "./assets/skin.svg";
import { ReactComponent as Tattoo } from "./assets/tattoo.svg";
import { ReactComponent as WeatherIcon } from "./assets/weatherIcon.svg";

const improvementOptions = {
  character: {
    label: 'Personaje',
    icon: Person,
    options: [
      { id: 'clothes', label: 'Ropa', icon: ClothingIcon },
      { id: 'skin', label: 'Piel', icon: Skin },
      { id: 'hair', label: 'Pelo', icon: Pelo },
      { id: 'tattoos', label: 'Tatuajes', icon: Tattoo }
    ]
  },
  hairStyle: {
    label: 'Cabello',
    icon: HairStyleIcon,
    options: [
      { id: 'hairstyle', label: 'Estilo del Peinado', icon: HairStyleIcon },
      { id: 'long', label: 'Largo', icon: Tattoo },
      { id: 'short', label: 'Corto', icon: Tattoo },
      { id: 'hairColor', label: 'Color del Cabello', icon: Tattoo },
      { id: 'texture', label: 'Textura', icon: Tattoo }
    ]
  },
  clothing: {
    label: 'Ropa',
    icon: ClothingIcon,
    options: [
      { id: 'clothingType', label: 'Tipo de Ropa', icon: ClothingIcon },
      { id: 'era', label: 'Época', icon: Tattoo },
      { id: 'material', label: 'Material de la Ropa', icon: Tattoo },
      { id: 'colors', label: 'Colores', icon: Tattoo }
    ]
  },
  accessories: {
    label: 'Accesorios',
    icon: AccessoriesIcon,
    options: [
      { id: 'glasses', label: 'Gafas', icon: AccessoriesIcon },
      { id: 'hat', label: 'Sombrero', icon: AccessoriesIcon },
      { id: 'jewelry', label: 'Joyas', icon: AccessoriesIcon }
    ]
  },
  facialExpression: {
    label: 'Expresión Facial',
    icon: FacialExpressionIcon,
    options: [
      { id: 'happy', label: 'Feliz', icon: FacialExpressionIcon },
      { id: 'serious', label: 'Seria', icon: FacialExpressionIcon },
      { id: 'angry', label: 'Enfadada', icon: FacialExpressionIcon },
      { id: 'surprised', label: 'Sorprendida', icon: FacialExpressionIcon }
    ]
  },
  age: {
    label: 'Edad',
    icon: AgeIcon,
    options: [
      { id: 'infant', label: 'Infante', icon: AgeIcon },
      { id: 'young', label: 'Joven', icon: AgeIcon },
      { id: 'adult', label: 'Adulto', icon: AgeIcon },
      { id: 'elderly', label: 'Anciano', icon: AgeIcon }
    ]
  },
  gender: {
    label: 'Género',
    icon: GenderIcon,
    options: [
      { id: 'male', label: 'Hombre', icon: GenderIcon },
      { id: 'female', label: 'Mujer', icon: GenderIcon },
      { id: 'animal', label: 'Animal', icon: Tattoo }
    ]
  },
  gaze: {
    label: 'Dirección de Mirada',
    icon: GazeIcon,
    options: [
      { id: 'lookingUp', label: 'Mirando arriba', icon: GazeIcon },
      { id: 'lookingSide', label: 'Mirando de lado', icon: GazeIcon },
      { id: 'lostGaze', label: 'Mirada perdida', icon: GazeIcon }
    ]
  },
  landscape: {
    label: 'Paisaje',
    icon: LandscapeIcon,
    options: [
      { id: 'changeBackground', label: 'Cambiar Fondo', icon: LandscapeIcon },
      { id: 'changeWeather', label: 'Cambiar Clima', icon: WeatherIcon },
      { id: 'changeLighting', label: 'Cambiar Iluminación', icon: LightToneIcon }
    ]
  },
  scenario: {
    label: 'Escenario',
    icon: ScenarioIcon,
    options: [
      { id: 'urban', label: 'Urbano', icon: ScenarioIcon },
      { id: 'natural', label: 'Natural', icon: ScenarioIcon },
      { id: 'futuristic', label: 'Futurista', icon: ScenarioIcon },
      { id: 'abstract', label: 'Abstracto', icon: ScenarioIcon }
    ]
  },
  weather: {
    label: 'Clima',
    icon: WeatherIcon,
    options: [
      { id: 'sunny', label: 'Soleado', icon: WeatherIcon },
      { id: 'cloudy', label: 'Nublado', icon: WeatherIcon },
      { id: 'rainy', label: 'Lluvioso', icon: WeatherIcon },
      { id: 'dayNight', label: 'Noche / Día', icon: WeatherIcon },
      { id: 'storm', label: 'Rayos / Tormenta', icon: WeatherIcon }
    ]
  },
  lightTone: {
    label: 'Tonalidad de Luz',
    icon: LightToneIcon,
    options: [
      { id: 'softLight', label: 'Luz Suave', icon: LightToneIcon },
      { id: 'lightSource', label: 'Fuente de Luz', icon: LightToneIcon },
      { id: 'warmTone', label: 'Tonalidad Cálida', icon: LightToneIcon },
      { id: 'coldTone', label: 'Tonalidad Fría', icon: LightToneIcon },
      { id: 'shadows', label: 'Sombras', icon: LightToneIcon }
    ]
  },
  imageFilter: {
    label: 'Filtro de Imagen',
    icon: ImageFilterIcon,
    options: [
      { id: 'retro', label: 'Retro', icon: ImageFilterIcon },
      { id: 'blackAndWhite', label: 'Blanco y Negro', icon: ImageFilterIcon },
      { id: 'sepia', label: 'Sepia', icon: ImageFilterIcon },
      { id: 'glitch', label: 'Glitch', icon: ImageFilterIcon }
    ]
  },
  proportions: {
    label: 'Cambiar Proporciones',
    icon: ProportionsIcon,
    options: [
      { id: 'head', label: 'Cabeza', icon: ProportionsIcon },
      { id: 'body', label: 'Cuerpo', icon: ProportionsIcon },
      { id: 'background', label: 'Fondo', icon: ProportionsIcon }
    ]
  },
  artStyle: {
    label: 'Estilo Artístico',
    icon: ArtStyleIcon,
    options: [
      { id: 'realistic', label: 'Realista', icon: ArtStyleIcon },
      { id: 'anime', label: 'Anime', icon: ArtStyleIcon },
      { id: 'cartoon', label: 'Cartoon', icon: ArtStyleIcon },
      { id: 'surreal', label: 'Surrealista', icon: ArtStyleIcon }
    ]
  },
  mask: {
    label: 'Máscara',
    icon: MaskIcon,
    options: [
      { id: 'changeColor', label: 'Cambiar Color', icon: MaskIcon },
      { id: 'changeMaterial', label: 'Cambiar Material', icon: MaskIcon },
      { id: 'changeShape', label: 'Cambiar Forma', icon: MaskIcon },
      { id: 'addDetails', label: 'Agregar Detalles', icon: MaskIcon }
    ]
  }
};

export default improvementOptions;