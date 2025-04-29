import i18n from "i18next";
import Español from "./languages/Español";
import English from "./languages/English";
import 日本語 from "./languages/日本語";
import 普通话 from "./languages/普通话";
import Deutsch from "./languages/Deutsch";
import Français from "./languages/Français";
import Italiano from "./languages/Italiano";
import Português from "./languages/Português";

// Importar traducciones específicas por ID
import EduGpt from "./languages/CustomPages/EduGptIndex/Español/index"
import EduGptEnglish from "./languages/CustomPages/EduGptIndex/English"
import football from "./languages/CustomPages/Football/Español/index"
import footballEnglish from "./languages/CustomPages/Football/English/index"
// Agregar más importaciones según sea necesario

const getLanguageResources = (id) => {
  const defaultResources = {
    Español,
    English,
    日本語,
    普通话,
    Deutsch,
    Français,
    Italiano,
    Português,
  };

  // Si hay un ID específico, usar las traducciones correspondientes
  if (id) {
    console.log(`el id es ${id}`)
    switch (id) {
      case 'edugpt':
        console.log('activando edu')
        return {
          Español: EduGpt,
          English:EduGptEnglish
          
        };
        case 'football':
        console.log('activando football')
        return {
          Español: football,
          English:footballEnglish
          
        };
      // Agregar más casos según sea necesario
      default:
        return defaultResources;
    }
  }

  return defaultResources;
};
// ⚡ CREAR una función que puedas llamar después
export const reinitI18n = () => {
  const language = localStorage.getItem("language") || "Español";
  const specificId = localStorage.getItem("translationId");

  console.log('Reinicializando i18n');
  console.log('lenguaje:', language);
  console.log('ID específico:', specificId);

  i18n.init({
    interpolation: { escapeValue: false },
    lng: language,
    resources: getLanguageResources(specificId),
  });
};

// Inicialización normal al cargar
reinitI18n();

export default i18n;
