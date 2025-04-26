import i18n from "i18next";
import Español from "./languages/Español";
import English from "./languages/English";
import 日本語 from "./languages/日本語";
import 普通话 from "./languages/普通话";
import Deutsch from "./languages/Deutsch";
import Français from "./languages/Français";
import Italiano from "./languages/Italiano";
import Português from "./languages/Português";


const language = localStorage.getItem("language") || "Español";
console.log('lenguaje:', language)
i18n.init({
  interpolation: { escapeValue: false },
  lng: language,
  resources: {
    Español,
    English,
    日本語,
    普通话,
    Deutsch,
    Français,
    Italiano,
    Português,
    
  },
});

export default i18n;
