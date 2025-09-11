import i18n from "i18next";
import Deutsch from "./languages/Deutsch";
import English from "./languages/English";
import Italiano from "./languages/Italiano";
import AgroGpt from "./languages/CustomPages/TicketGpt/Español/index";
import AutoGpt from "./languages/CustomPages/AutoGpt/Español/index";
import DeporteGpt from "./languages/CustomPages/DeporteGpt/Español/index";
import EduGpt from "./languages/CustomPages/EduGptIndex/Español/index";
import Español from "./languages/Español";
import EventosGpt from "./languages/CustomPages/TalkGpt/Español/index";
import FinanzasGpt from "./languages/CustomPages/ContaGpt/Español/index";
import Français from "./languages/Français";
import HogarGpt from "./languages/CustomPages/RepoGpt/Español/index";
import HorecaGpt from "./languages/CustomPages/HorecaGpt/Español/index";
import ImmoGpt from "./languages/CustomPages/IndustryGpt/Español/index";
import IndustriaGpt from "./languages/CustomPages/ClinicGpt/Español/index";
import InnovaGpt from "./languages/CustomPages/InnovaGpt/Español/index";
import LegalGpt from "./languages/CustomPages/LegalGpt/Español/index";
import LogisticaGpt from "./languages/CustomPages/DocGpt/Español/index";
import ObraGpt from "./languages/CustomPages/ObraGpt/Español/index";
import Português from "./languages/Português";
import ReciboGpt from "./languages/CustomPages/VitaeGpt/Español/index";
import SaludGpt from "./languages/CustomPages/SaludGpt/Español/index";
import TalentoGpt from "./languages/CustomPages/DeliverGpt/Español/index";
import TiendaGpt from "./languages/CustomPages/TiendaGpt/Español/index";
import TurismoGpt from "./languages/CustomPages/TurismoGpt/Español/index";
import 日本語 from "./languages/日本語";
import 普通话 from "./languages/普通话";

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

  const customVariants = {
    autogpt: AutoGpt,
    industriagpt: IndustriaGpt,
    finanzasgpt: FinanzasGpt,
    talentogpt: TalentoGpt,
    legalgpt: LegalGpt,
    edugpt: EduGpt,
    immogpt: ImmoGpt,
    logisticagpt: LogisticaGpt,
    obragpt: ObraGpt,
    hogargpt: HogarGpt,
    eventosgpt: EventosGpt,
    agrogpt: AgroGpt,
    recibogpt: ReciboGpt,
    tiendagpt: TiendaGpt,
    horecagpt: HorecaGpt,
    saludgpt: SaludGpt,
    turismogpt: TurismoGpt,
    deportegpt: DeporteGpt,
    innovagpt: InnovaGpt,
  };

  if (id && customVariants[id]) {
    return {
      Español: {
        ...Español,
        ...customVariants[id],
      },
    };
  }

  return defaultResources;
};

export const reinitI18n = () => {
  const language = localStorage.getItem("language") ;
  const specificId = localStorage.getItem("translationId");
  i18n.init({
    interpolation: { escapeValue: false },
    lng: language,
    fallbackLng: "Español", 
    resources: getLanguageResources(specificId),
    pluralSeparator: "_",
    pluralRules: {
        Español: function(count) {
          return count === 1 ? "one" : "other";
        }
      }
      
  });
};

reinitI18n();

export default i18n;
