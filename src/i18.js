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
import AutoGpt from "./languages/CustomPages/AutoGpt/Español/index";
import ClinicGpt from "./languages/CustomPages/ClinicGpt/Español/index";
import ContaGpt from "./languages/CustomPages/ContaGpt/Español/index";
import DeliverGpt from "./languages/CustomPages/DeliverGpt/Español/index";
import DocGpt from "./languages/CustomPages/DocGpt/Español/index";
import EduGpt from "./languages/CustomPages/EduGptIndex/Español/index";
import IndustryGpt from "./languages/CustomPages/IndustryGpt/Español/index";
import LegalGpt from "./languages/CustomPages/LegalGpt/Español/index";
import ObraGpt from "./languages/CustomPages/ObraGpt/Español/index";
import RepoGpt from "./languages/CustomPages/RepoGpt/Español/index";
import StateGpt from "./languages/CustomPages/StateGpt/Español/index";
import TalkGpt from "./languages/CustomPages/TalkGpt/Español/index";
import TicketGpt from "./languages/CustomPages/TicketGpt/Español/index";
import VitaeGpt from "./languages/CustomPages/VitaeGpt/Español/index";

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
    console.log('este es el id:',id)
    switch (id) {
      case "autogpt":
        return {
          Español: AutoGpt,
        };
      case "clinicgpt":
        return {
          Español: ClinicGpt,
        };
      case "contagpt":
        return {
          Español: ContaGpt,
        };
      case "delivergpt":
        return {
          Español: DeliverGpt,
        };
      case "docgpt":
        return {
          Español: DocGpt,
        };
      case "edugpt":
        console.log("EduGpt", EduGpt);
        return {
          Español: EduGpt,
        };
      case "industrygpt":
        return {
          Español: IndustryGpt,
        };

      case "legalgpt":
        return {
          Español: LegalGpt,
        };

      case "obragpt":
        return {
          Español: ObraGpt,
        };

      case "repogpt":
        return {
          Español: RepoGpt,
        };

      case "stategpt":
        return {
          Español: StateGpt,
        };

      case "talkgpt":
        return {
          Español: TalkGpt,
        };

      case "ticketgpt":
        return {
          Español: TicketGpt,
        };

      case "vitaegpt":
        return {
          Español: VitaeGpt,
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
  const language = localStorage.getItem("language") ;
  const specificId = localStorage.getItem("translationId");
  i18n.init({
    interpolation: { escapeValue: false },
    lng: language,
    fallbackLng: "Español", 
    resources: getLanguageResources(specificId),
  });
};

// Inicialización normal al cargar
reinitI18n();

export default i18n;
