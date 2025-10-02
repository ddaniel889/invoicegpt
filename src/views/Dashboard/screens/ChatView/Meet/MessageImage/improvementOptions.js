import { ReactComponent as Abstract } from "./assets/abstract.svg";
import { ReactComponent as AccessoriesIcon } from "./assets/accessoriesIcon.svg";
import { ReactComponent as AddDetails } from "./assets/addDetails.svg";
import { ReactComponent as Adult } from "./assets/adult.svg";
import { ReactComponent as AgeIcon } from "./assets/ageIcon.svg";
import { ReactComponent as Angry } from "./assets/angry.svg";
import { ReactComponent as Animal } from "./assets/animal.svg";
import { ReactComponent as Anime } from "./assets/anime.svg";
import { ReactComponent as ArtStyleIcon } from "./assets/artStyleIcon.svg";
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
import { ReactComponent as ClothingIcon } from "./assets/clothingIcon.svg";
import { ReactComponent as Cloudy } from "./assets/cloudy.svg";
import { ReactComponent as ColdTone } from "./assets/coldTone.svg";
import { ReactComponent as Colors } from "./assets/colors.svg";
import { ReactComponent as DayNight } from "./assets/dayNight.svg";
import { ReactComponent as Elderly } from "./assets/elderly.svg";
import { ReactComponent as Era } from "./assets/era.svg";
import { ReactComponent as FacialExpressionIcon } from "./assets/facialExpressionIcon.svg";
import { ReactComponent as Female } from "./assets/female.svg";
import { ReactComponent as Futuristic } from "./assets/futuristic.svg";
import { ReactComponent as GazeIcon } from "./assets/gazeIcon.svg";
import { ReactComponent as GenderIcon } from "./assets/genderIcon.svg";
import { ReactComponent as Glasses } from "./assets/glasses.svg";
import { ReactComponent as Glitch } from "./assets/glitch.svg";
import { ReactComponent as Hair } from "./assets/hair.svg";
import { ReactComponent as HairColor } from "./assets/hairColor.svg";
import { ReactComponent as Hairstyle } from "./assets/hairstyle.svg";
import { ReactComponent as HairStyleIcon } from "./assets/hairStyleIcon.svg";
import { ReactComponent as Happy } from "./assets/happy.svg";
import { ReactComponent as Hat } from "./assets/hat.svg";
import { ReactComponent as Head } from "./assets/head.svg";
import { ReactComponent as ImageFilterIcon } from "./assets/imageFilterIcon.svg";
import { ReactComponent as Infant } from "./assets/infant.svg";
import { ReactComponent as Jewelry } from "./assets/jewelry.svg";
import { ReactComponent as LandscapeIcon } from "./assets/landscapeIcon.svg";
import { ReactComponent as LightSource } from "./assets/lightSource.svg";
import { ReactComponent as LightToneIcon } from "./assets/lightToneIcon.svg";
import { ReactComponent as Long } from "./assets/long.svg";
import { ReactComponent as LookingSide } from "./assets/lookingSide.svg";
import { ReactComponent as LookingUp } from "./assets/lookingUp.svg";
import { ReactComponent as LostGaze } from "./assets/lostGaze.svg";
import { ReactComponent as Male } from "./assets/male.svg";
import { ReactComponent as MaskIcon } from "./assets/maskIcon.svg";
import { ReactComponent as Material } from "./assets/material.svg";
import { ReactComponent as Natural } from "./assets/natural.svg";
import { ReactComponent as Person } from "./assets/person.svg";
import { ReactComponent as ProportionsIcon } from "./assets/proportionsIcon.svg";
import { ReactComponent as Rainy } from "./assets/rainy.svg";
import { ReactComponent as Realistic } from "./assets/realistic.svg";
import { ReactComponent as Retro } from "./assets/retro.svg";
import { ReactComponent as ScenarioIcon } from "./assets/scenarioIcon.svg";
import { ReactComponent as Sepia } from "./assets/sepia.svg";
import { ReactComponent as Serious } from "./assets/serious.svg";
import { ReactComponent as Shadows } from "./assets/shadows.svg";
import { ReactComponent as Short } from "./assets/short.svg";
import { ReactComponent as Skin } from "./assets/skin.svg";
import { ReactComponent as SoftLight } from "./assets/softLight.svg";
import { ReactComponent as Storm } from "./assets/storm.svg";
import { ReactComponent as Sunny } from "./assets/sunny.svg";
import { ReactComponent as Surprised } from "./assets/surprised.svg";
import { ReactComponent as Surreal } from "./assets/surreal.svg";
import { ReactComponent as Tattoos } from "./assets/tattoos.svg";
import { ReactComponent as Texture } from "./assets/texture.svg";
import { ReactComponent as Urban } from "./assets/urban.svg";
import { ReactComponent as WarmTone } from "./assets/warmTone.svg";
import { ReactComponent as WeatherIcon } from "./assets/weatherIcon.svg";
import { ReactComponent as Young } from "./assets/young.svg";

const improvementOptions = {
  character: {
    label: 'Personaje',
    mask: "person",
    model: "google/nano-banana",
    icon: Person,
    options: [
      { id: 'clothes', label: 'Ropa', icon: Clothing, prompt: 'Crea una versión del personaje con nuevas ropas, manteniendo proporciones y estilo' },
      { id: 'skin', label: 'Piel', icon: Skin, prompt: 'Crea una versión del personaje con una nueva piel, manteniendo proporciones y estilo' },
      { id: 'hair', label: 'Pelo', icon: Hair, prompt: 'Crea una versión del personaje con un nuevo pelo, manteniendo proporciones y estilo' },
      { id: 'tattoos', label: 'Tatuajes', icon: Tattoos, prompt: 'Crea una versión del personaje con nuevos tatuajes, manteniendo proporciones y estilo' }
    ]
  },
  hairStyle: {
    label: 'Cabello',
    mask: "hair",
    model: "google/nano-banana",
    icon: HairStyleIcon,
    options: [
      { id: 'hairstyle', label: 'Estilo del Peinado', icon: Hairstyle, prompt: 'Crea una versión del personaje con un nuevo estilo de peinado, manteniendo proporciones y estilo' },
      { id: 'long', label: 'Largo', icon: Long, prompt: 'Crea una versión del personaje con un nuevo largo, manteniendo proporciones y estilo' },
      { id: 'short', label: 'Corto', icon: Short, prompt: 'Crea una versión del personaje con un nuevo corto, manteniendo proporciones y estilo' },
      { id: 'hairColor', label: 'Color del Cabello', icon: HairColor, prompt: 'Crea una versión del personaje con un nuevo color de cabello, manteniendo proporciones y estilo' },
      { id: 'texture', label: 'Textura', icon: Texture, prompt: 'Crea una versión del personaje con una nueva textura, manteniendo proporciones y estilo' }
    ]
  },
  clothing: {
    label: 'Ropa',
    mask: "clothing",
    model: "google/nano-banana",
    icon: ClothingIcon,
    options: [
      { id: 'clothingType', label: 'Tipo de Ropa', icon: Clothing, prompt: 'Crea una versión del personaje con un nuevo tipo de ropa, manteniendo proporciones y estilo' },
      { id: 'era', label: 'Época', icon: Era, prompt: 'Crea una versión del personaje con una nueva época, manteniendo proporciones y estilo' },
      { id: 'material', label: 'Material de la Ropa', icon: Material, prompt: 'Crea una versión del personaje con un nuevo material de la ropa, manteniendo proporciones y estilo' },
      { id: 'colors', label: 'Colores', icon: Colors, prompt: 'Crea una versión del personaje con nuevos colores, manteniendo proporciones y estilo' }
    ]
  },
  accessories: {
    label: 'Accesorios',
    mask: "accessories",
    model: "google/nano-banana",
    icon: AccessoriesIcon,
    options: [
      { id: 'glasses', label: 'Gafas', icon: Glasses, prompt: 'Crea una versión del personaje con nuevas gafas, manteniendo proporciones y estilo' },
      { id: 'hat', label: 'Sombrero', icon: Hat, prompt: 'Crea una versión del personaje con un nuevo sombrero, manteniendo proporciones y estilo' },
      { id: 'jewelry', label: 'Joyas', icon: Jewelry, prompt: 'Crea una versión del personaje con nuevas joyas, manteniendo proporciones y estilo' }
    ]
  },
  facialExpression: {
    label: 'Expresión Facial',
    mask: "face",
    model: "google/nano-banana",
    icon: FacialExpressionIcon,
    options: [
      { id: 'happy', label: 'Feliz', icon: Happy, prompt: 'Crea una versión del personaje con una nueva expresión facial feliz, manteniendo proporciones y estilo' },
      { id: 'serious', label: 'Seria', icon: Serious, prompt: 'Crea una versión del personaje con una nueva expresión facial seria, manteniendo proporciones y estilo' },
      { id: 'angry', label: 'Enfadada', icon: Angry, prompt: 'Crea una versión del personaje con una nueva expresión facial enfadada, manteniendo proporciones y estilo' },
      { id: 'surprised', label: 'Sorprendida', icon: Surprised, prompt: 'Crea una versión del personaje con una nueva expresión facial sorprendida, manteniendo proporciones y estilo' }
    ]
  },
  age: {
    label: 'Edad',
    mask: "person",
    model: "google/nano-banana",
    icon: AgeIcon,
    options: [
      { id: 'infant', label: 'Infante', icon: Infant, prompt: 'Crea una versión infantil del personaje, manteniendo proporciones y estilo' },
      { id: 'young', label: 'Joven', icon: Young, prompt: 'Crea una versión joven del personaje, manteniendo proporciones y estilo' },
      { id: 'adult', label: 'Adulto', icon: Adult, prompt: 'Crea una versión adulta del personaje, manteniendo proporciones y estilo' },
      { id: 'elderly', label: 'Anciano', icon: Elderly, prompt: 'Crea una versión anciano del personaje, manteniendo proporciones y estilo' }
    ]
  },
  gender: {
    label: 'Género',
    mask: "person",
    model: "google/nano-banana",
    icon: GenderIcon,
    options: [
      { id: 'male', label: 'Hombre', icon: Male, prompt: 'Crea una versión masculina del personaje, manteniendo proporciones y estilo' },
      { id: 'female', label: 'Mujer', icon: Female, prompt: 'Crea una versión femenina del personaje, manteniendo proporciones y estilo' },
      { id: 'animal', label: 'Animal', icon: Animal, prompt: 'Crea una versión animal del personaje, manteniendo proporciones y estilo' }
    ]
  },
  gaze: {
    label: 'Dirección de Mirada',
    mask: "eyes",
    model: "google/nano-banana",
    icon: GazeIcon,
    options: [
      { id: 'lookingUp', label: 'Mirando arriba', icon: LookingUp, prompt: 'Crea una versión del personaje mirando arriba, manteniendo proporciones y estilo' },
      { id: 'lookingSide', label: 'Mirando de lado', icon: LookingSide, prompt: 'Crea una versión del personaje mirando de lado, manteniendo proporciones y estilo' },
      { id: 'lostGaze', label: 'Mirada perdida', icon: LostGaze, prompt: 'Crea una versión del personaje con mirada perdida, manteniendo proporciones y estilo' }
    ]
  },
  landscape: {
    label: 'Paisaje',
    mask: "landscape",
    model: "bria/generate-background",
    icon: LandscapeIcon,
    options: [
      { id: 'changeBackground', label: 'Cambiar Fondo', icon: ChangeBackground, prompt: 'Crea una versión del paisaje con un nuevo fondo, manteniendo proporciones y estilo' },
      { id: 'changeWeather', label: 'Cambiar Clima', icon: ChangeWeather, prompt: 'Crea una versión del paisaje con un nuevo clima, manteniendo proporciones y estilo' },
      { id: 'changeLighting', label: 'Cambiar Iluminación', icon: ChangeLighting, prompt: 'Crea una versión del paisaje con una nueva iluminación, manteniendo proporciones y estilo' }
    ]
  },
  scenario: {
    label: 'Escenario',
    mask: "landscape",
    model: "bria/generate-background",
    icon: ScenarioIcon,
    options: [
      { id: 'urban', label: 'Urbano', icon: Urban, prompt: 'Crea una versión del paisaje con un nuevo escenario urbano, manteniendo proporciones y estilo' },
      { id: 'natural', label: 'Natural', icon: Natural, prompt: 'Crea una versión del paisaje con un nuevo escenario natural, manteniendo proporciones y estilo' },
      { id: 'futuristic', label: 'Futurista', icon: Futuristic, prompt: 'Crea una versión del paisaje con un nuevo escenario futurista, manteniendo proporciones y estilo' },
      { id: 'abstract', label: 'Abstracto', icon: Abstract, prompt: 'Crea una versión del paisaje con un nuevo escenario abstracto, manteniendo proporciones y estilo' }
    ]
  },
  weather: {
    label: 'Clima',
    mask: "landscape",
    model: "google/nano-banana",
    icon: WeatherIcon,
    options: [
      { id: 'sunny', label: 'Soleado', icon: Sunny, prompt: 'Crea una versión del paisaje con un nuevo clima soleado, manteniendo proporciones y estilo' },
      { id: 'cloudy', label: 'Nublado', icon: Cloudy, prompt: 'Crea una versión del paisaje con un nuevo clima nublado, manteniendo proporciones y estilo' },
      { id: 'rainy', label: 'Lluvioso', icon: Rainy, prompt: 'Crea una versión del paisaje con un nuevo clima lluvioso, manteniendo proporciones y estilo' },
      { id: 'dayNight', label: 'Noche / Día', icon: DayNight, prompt: 'Crea una versión del paisaje con un nuevo clima noche/día, manteniendo proporciones y estilo' },
      { id: 'storm', label: 'Rayos / Tormenta', icon: Storm, prompt: 'Crea una versión del paisaje con un nuevo clima tormenta, manteniendo proporciones y estilo' }
    ]
  },
  lightTone: {
    label: 'Tonalidad de Luz',
    mask: "landscape",
    model: "google/nano-banana",
    icon: LightToneIcon,
    options: [
      { id: 'softLight', label: 'Luz Suave', icon: SoftLight, prompt: 'Crea una versión del paisaje con una nueva tonalidad de luz suave, manteniendo proporciones y estilo' },
      { id: 'lightSource', label: 'Fuente de Luz', icon: LightSource, prompt: 'Crea una versión del paisaje con una nueva fuente de luz, manteniendo proporciones y estilo' },
      { id: 'warmTone', label: 'Tonalidad Cálida', icon: WarmTone, prompt: 'Crea una versión del paisaje con una nueva tonalidad cálida, manteniendo proporciones y estilo' },
      { id: 'coldTone', label: 'Tonalidad Fría', icon: ColdTone, prompt: 'Crea una versión del paisaje con una nueva tonalidad fría, manteniendo proporciones y estilo' },
      { id: 'shadows', label: 'Sombras', icon: Shadows, prompt: 'Crea una versión del paisaje con una nueva tonalidad de sombras, manteniendo proporciones y estilo' }
    ]
  },
  imageFilter: {
    label: 'Filtro de Imagen',
    mask: "landscape",
    model: "google/nano-banana",
    icon: ImageFilterIcon,
    options: [
      { id: 'retro', label: 'Retro', icon: Retro, prompt: 'Crea una versión del paisaje con un nuevo filtro retro, manteniendo proporciones y estilo' },
      { id: 'blackAndWhite', label: 'Blanco y Negro', icon: BlackAndWhite, prompt: 'Crea una versión del paisaje con un nuevo filtro blanco y negro, manteniendo proporciones y estilo' },
      { id: 'sepia', label: 'Sepia', icon: Sepia, prompt: 'Crea una versión del paisaje con un nuevo filtro sepia, manteniendo proporciones y estilo' },
      { id: 'glitch', label: 'Glitch', icon: Glitch, prompt: 'Crea una versión del paisaje con un nuevo filtro glitch, manteniendo proporciones y estilo' }
    ]
  },
  proportions: {
    label: 'Cambiar Proporciones',
    mask: "person",
    model: "google/nano-banana",
    icon: ProportionsIcon,
    options: [
      { id: 'head', label: 'Cabeza', icon: Head, prompt: 'Crea una versión del personaje con nuevas proporciones de cabeza, manteniendo proporciones y estilo' },
      { id: 'body', label: 'Cuerpo', icon: Body, prompt: 'Crea una versión del personaje con nuevas proporciones de cuerpo, manteniendo proporciones y estilo' },
      { id: 'background', label: 'Fondo', icon: Background, prompt: 'Crea una versión del personaje con nuevas proporciones de fondo, manteniendo proporciones y estilo' }
    ]
  },
  artStyle: {
    label: 'Estilo Artístico',
    mask: "person",
    model: "google/nano-banana",
    icon: ArtStyleIcon,
    options: [
      { id: 'realistic', label: 'Realista', icon: Realistic, prompt: 'Crea una versión del personaje con un nuevo estilo artístico realista, manteniendo proporciones y estilo' },
      { id: 'anime', label: 'Anime', icon: Anime, prompt: 'Crea una versión del personaje con un nuevo estilo artístico anime, manteniendo proporciones y estilo' },
      { id: 'cartoon', label: 'Cartoon', icon: Cartoon, prompt: 'Crea una versión del personaje con un nuevo estilo artístico cartoon, manteniendo proporciones y estilo' },
      { id: 'surreal', label: 'Surrealista', icon: Surreal, prompt: 'Crea una versión del personaje con un nuevo estilo artístico surrealista, manteniendo proporciones y estilo' }
    ]
  },
  mask: {
    label: 'Máscara',
    mask: "landscape",
    model: "bria/generate-background",
    icon: MaskIcon,
    options: [
      { id: 'changeColor', label: 'Cambiar Color', icon: ChangeColor, prompt: 'Crea una versión del paisaje con un nuevo color, manteniendo proporciones y estilo' },
      { id: 'changeMaterial', label: 'Cambiar Material', icon: ChangeMaterial, prompt: 'Crea una versión del paisaje con un nuevo material, manteniendo proporciones y estilo' },
      { id: 'changeShape', label: 'Cambiar Forma', icon: ChangeShape, prompt: 'Crea una versión del paisaje con una nueva forma, manteniendo proporciones y estilo' },
      { id: 'addDetails', label: 'Agregar Detalles', icon: AddDetails, prompt: 'Crea una versión del paisaje con nuevos detalles, manteniendo proporciones y estilo' }
    ]
  }
};

export default improvementOptions;