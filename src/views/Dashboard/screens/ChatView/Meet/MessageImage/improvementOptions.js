// Íconos de secciones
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
import { ReactComponent as ProportionsIcon } from "./assets/proportionsIcon.svg";
import { ReactComponent as ScenarioIcon } from "./assets/scenarioIcon.svg";
import { ReactComponent as Skin } from "./assets/skin.svg";
import { ReactComponent as WeatherIcon } from "./assets/weatherIcon.svg";

import { ReactComponent as Abstract } from "./assets/abstract.svg";
import { ReactComponent as AddDetails } from "./assets/addDetails.svg";
import { ReactComponent as Adult } from "./assets/adult.svg";
import { ReactComponent as Angry } from "./assets/angry.svg";
import { ReactComponent as Animal } from "./assets/animal.svg";
import { ReactComponent as Anime } from "./assets/anime.svg";
import { ReactComponent as Background } from "./assets/background.svg";
import { ReactComponent as BlackAndWhite } from "./assets/blackAndWhite.svg";
import { ReactComponent as Body } from "./assets/body.svg";
import { ReactComponent as Cartoon } from "./assets/cartoon.svg";
import { ReactComponent as ChangeBackground } from "./assets/changeBackground.svg";
import { ReactComponent as ChangeColor } from "./assets/changeColor.svg";
import { ReactComponent as ChangeLighting } from "./assets/changeLighting.svg";
import { ReactComponent as ChangeMaterial } from "./assets/changeMaterial.svg";
import { ReactComponent as ChangeShape } from "./assets/changeShape.svg";
import { ReactComponent as ChangeWeather } from "./assets/changeWeather.svg";
import { ReactComponent as Clothing } from "./assets/clothing.svg";
import { ReactComponent as Cloudy } from "./assets/cloudy.svg";
import { ReactComponent as ColdTone } from "./assets/coldTone.svg";
import { ReactComponent as Colors } from "./assets/colors.svg";
import { ReactComponent as DayNight } from "./assets/dayNight.svg";
import { ReactComponent as Elderly } from "./assets/elderly.svg";
import { ReactComponent as Era } from "./assets/era.svg";
import { ReactComponent as Female } from "./assets/female.svg";
import { ReactComponent as Futuristic } from "./assets/futuristic.svg";
import { ReactComponent as Glasses } from "./assets/glasses.svg";
import { ReactComponent as Glitch } from "./assets/glitch.svg";
import { ReactComponent as Hair } from "./assets/hair.svg";
import { ReactComponent as HairColor } from "./assets/hairColor.svg";
import { ReactComponent as Hairstyle } from "./assets/hairstyle.svg";
import { ReactComponent as Happy } from "./assets/happy.svg";
import { ReactComponent as Hat } from "./assets/hat.svg";
import { ReactComponent as Head } from "./assets/head.svg";
import { ReactComponent as Infant } from "./assets/infant.svg";
import { ReactComponent as Jewelry } from "./assets/jewelry.svg";
import { ReactComponent as LightSource } from "./assets/lightSource.svg";
import { ReactComponent as Long } from "./assets/long.svg";
import { ReactComponent as LookingSide } from "./assets/lookingSide.svg";
import { ReactComponent as LookingUp } from "./assets/lookingUp.svg";
import { ReactComponent as LostGaze } from "./assets/lostGaze.svg";
import { ReactComponent as Male } from "./assets/male.svg";
import { ReactComponent as Material } from "./assets/material.svg";
import { ReactComponent as Natural } from "./assets/natural.svg";
import { ReactComponent as Rainy } from "./assets/rainy.svg";
import { ReactComponent as Realistic } from "./assets/realistic.svg";
import { ReactComponent as Retro } from "./assets/retro.svg";
import { ReactComponent as Sepia } from "./assets/sepia.svg";
import { ReactComponent as Serious } from "./assets/serious.svg";
import { ReactComponent as Shadows } from "./assets/shadows.svg";
import { ReactComponent as Short } from "./assets/short.svg";
import { ReactComponent as SoftLight } from "./assets/softLight.svg";
import { ReactComponent as Storm } from "./assets/storm.svg";
import { ReactComponent as Sunny } from "./assets/sunny.svg";
import { ReactComponent as Surprised } from "./assets/surprised.svg";
import { ReactComponent as Surreal } from "./assets/surreal.svg";
import { ReactComponent as Tattoos } from "./assets/tattoos.svg";
import { ReactComponent as Texture } from "./assets/texture.svg";
import { ReactComponent as Urban } from "./assets/urban.svg";
import { ReactComponent as WarmTone } from "./assets/warmTone.svg";
import { ReactComponent as Young } from "./assets/young.svg";

const improvementOptions = {
  character: {
    label: 'Personaje',
    mask: "person",
    icon: Person,
    options: [
      { id: 'clothes', label: 'Ropa', icon: Clothing },
      { id: 'skin', label: 'Piel', icon: Skin },
      { id: 'hair', label: 'Pelo', icon: Hair },
      { id: 'tattoos', label: 'Tatuajes', icon: Tattoos }
    ]
  },
  hairStyle: {
    label: 'Cabello',
    mask: "hair",
    icon: HairStyleIcon,
    options: [
      { id: 'hairstyle', label: 'Estilo del Peinado', icon: Hairstyle },
      { id: 'long', label: 'Largo', icon: Long },
      { id: 'short', label: 'Corto', icon: Short },
      { id: 'hairColor', label: 'Color del Cabello', icon: HairColor },
      { id: 'texture', label: 'Textura', icon: Texture }
    ]
  },
  clothing: {
    label: 'Ropa',
    mask: "clothing",
    icon: ClothingIcon,
    options: [
      { id: 'clothingType', label: 'Tipo de Ropa', icon: Clothing },
      { id: 'era', label: 'Época', icon: Era },
      { id: 'material', label: 'Material de la Ropa', icon: Material },
      { id: 'colors', label: 'Colores', icon: Colors }
    ]
  },
  accessories: {
    label: 'Accesorios',
    mask: "accessories",
    icon: AccessoriesIcon,
    options: [
      { id: 'glasses', label: 'Gafas', icon: Glasses },
      { id: 'hat', label: 'Sombrero', icon: Hat },
      { id: 'jewelry', label: 'Joyas', icon: Jewelry }
    ]
  },
  facialExpression: {
    label: 'Expresión Facial',
    mask: "face",
    icon: FacialExpressionIcon,
    options: [
      { id: 'happy', label: 'Feliz', icon: Happy },
      { id: 'serious', label: 'Seria', icon: Serious },
      { id: 'angry', label: 'Enfadada', icon: Angry },
      { id: 'surprised', label: 'Sorprendida', icon: Surprised }
    ]
  },
  age: {
    label: 'Edad',
    mask: "person",
    icon: AgeIcon,
    options: [
      { id: 'infant', label: 'Infante', icon: Infant },
      { id: 'young', label: 'Joven', icon: Young },
      { id: 'adult', label: 'Adulto', icon: Adult },
      { id: 'elderly', label: 'Anciano', icon: Elderly }
    ]
  },
  gender: {
    label: 'Género',
    mask: "person",
    icon: GenderIcon,
    options: [
      { id: 'male', label: 'Hombre', icon: Male },
      { id: 'female', label: 'Mujer', icon: Female },
      { id: 'animal', label: 'Animal', icon: Animal }
    ]
  },
  gaze: {
    label: 'Dirección de Mirada',
    mask: "eyes",
    icon: GazeIcon,
    options: [
      { id: 'lookingUp', label: 'Mirando arriba', icon: LookingUp },
      { id: 'lookingSide', label: 'Mirando de lado', icon: LookingSide },
      { id: 'lostGaze', label: 'Mirada perdida', icon: LostGaze }
    ]
  },
  landscape: {
    label: 'Paisaje',
    mask: "landscape",
    icon: LandscapeIcon,
    options: [
      { id: 'changeBackground', label: 'Cambiar Fondo', icon: ChangeBackground },
      { id: 'changeWeather', label: 'Cambiar Clima', icon: ChangeWeather },
      { id: 'changeLighting', label: 'Cambiar Iluminación', icon: ChangeLighting }
    ]
  },
  scenario: {
    label: 'Escenario',
    mask: "landscape",
    icon: ScenarioIcon,
    options: [
      { id: 'urban', label: 'Urbano', icon: Urban },
      { id: 'natural', label: 'Natural', icon: Natural },
      { id: 'futuristic', label: 'Futurista', icon: Futuristic },
      { id: 'abstract', label: 'Abstracto', icon: Abstract }
    ]
  },
  weather: {
    label: 'Clima',
    mask: "landscape",
    icon: WeatherIcon,
    options: [
      { id: 'sunny', label: 'Soleado', icon: Sunny },
      { id: 'cloudy', label: 'Nublado', icon: Cloudy },
      { id: 'rainy', label: 'Lluvioso', icon: Rainy },
      { id: 'dayNight', label: 'Noche / Día', icon: DayNight },
      { id: 'storm', label: 'Rayos / Tormenta', icon: Storm }
    ]
  },
  lightTone: {
    label: 'Tonalidad de Luz',
    mask: "landscape",
    icon: LightToneIcon,
    options: [
      { id: 'softLight', label: 'Luz Suave', icon: SoftLight },
      { id: 'lightSource', label: 'Fuente de Luz', icon: LightSource },
      { id: 'warmTone', label: 'Tonalidad Cálida', icon: WarmTone },
      { id: 'coldTone', label: 'Tonalidad Fría', icon: ColdTone },
      { id: 'shadows', label: 'Sombras', icon: Shadows }
    ]
  },
  imageFilter: {
    label: 'Filtro de Imagen',
    mask: "landscape",
    icon: ImageFilterIcon,
    options: [
      { id: 'retro', label: 'Retro', icon: Retro },
      { id: 'blackAndWhite', label: 'Blanco y Negro', icon: BlackAndWhite },
      { id: 'sepia', label: 'Sepia', icon: Sepia },
      { id: 'glitch', label: 'Glitch', icon: Glitch }
    ]
  },
  proportions: {
    label: 'Cambiar Proporciones',
    mask: "person",
    icon: ProportionsIcon,
    options: [
      { id: 'head', label: 'Cabeza', icon: Head },
      { id: 'body', label: 'Cuerpo', icon: Body },
      { id: 'background', label: 'Fondo', icon: Background }
    ]
  },
  artStyle: {
    label: 'Estilo Artístico',
    mask: "person",
    icon: ArtStyleIcon,
    options: [
      { id: 'realistic', label: 'Realista', icon: Realistic },
      { id: 'anime', label: 'Anime', icon: Anime },
      { id: 'cartoon', label: 'Cartoon', icon: Cartoon },
      { id: 'surreal', label: 'Surrealista', icon: Surreal }
    ]
  },
  mask: {
    label: 'Máscara',
    mask: "landscape",
    icon: MaskIcon,
    options: [
      { id: 'changeColor', label: 'Cambiar Color', icon: ChangeColor },
      { id: 'changeMaterial', label: 'Cambiar Material', icon: ChangeMaterial },
      { id: 'changeShape', label: 'Cambiar Forma', icon: ChangeShape },
      { id: 'addDetails', label: 'Agregar Detalles', icon: AddDetails }
    ]
  }
};

export default improvementOptions;