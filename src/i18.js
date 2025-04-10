import i18n from "i18next";
import navbar_es from "./translation/navbar/es/navbar.json";
import navbar_en from "./translation/navbar/en/navbar.json";
import navbarHeader_es from "./translation/navBarHeader/es/navbarHeader.json";
import navbarHeader_en from "./translation/navBarHeader/en/navbarHeader.json";
import packs_es from "./translation/packs/es/packs.json";
import packs_en from "./translation/packs/en/packs.json";
import billingSlider_es from "./translation/billingSlider/es/billingSlider.json";
import billingSlider_en from "./translation/billingSlider/en/billingSlider.json";
import pricingCard_es from "./translation/pricingCard/es/pricingCard.json";
import pricingCard_en from "./translation/pricingCard/en/pricingCard.json";
import compatibleProgramsSection_es from "./translation/compatibleProgramsSection/es/compatibleProgramsSection.json";
import compatibleProgramsSection_en from "./translation/compatibleProgramsSection/en/compatibleProgramsSection.json";
import reviews_es from "./translation/reviews/es/reviews.json";
import reviews_en from "./translation/reviews/en/reviews.json";
import faq_es from "./translation/faq/es/faq.json";
import faq_en from "./translation/faq/en/faq.json";
import contactForm_es from "./translation/contactForm/es/contactForm.json";
import contactForm_en from "./translation/contactForm/en/contactForm.json";
import freeTrial_es from "./translation/freeTrial/es/freeTrial.json";
import freeTrial_en from "./translation/freeTrial/en/freeTrial.json";
import dahsboardLogin_es from "./translation/dashboardLogin/es/dashboardLogin.json";
import dahsboardLogin_en from "./translation/dashboardLogin/en/dashboardLogin.json";
import userSetting_es from "./translation/userSetting/es/userSetting.json";
import userSetting_en from "./translation/userSetting/en/userSetting.json";
import dashboard_es from "./translation/dashboard/es/dashboard.json";
import dashboard_en from "./translation/dashboard/en/dashboard.json";
import accountSetting_es from "./translation/accountSetting/es/accountSetting.json";
import accountSetting_en from "./translation/accountSetting/en/accountSetting.json";
import clients_es from "./translation/clients/es/clients.json";
import clients_en from "./translation/clients/en/clients.json";
import navbarAdmin_es from "./translation/navbarAdmin/es/navbarAdmin.json";
import navbarAdmin_en from "./translation/navbarAdmin/en/navbarAdmin.json";
import termsAndCondition_es from "./translation/termsAndConditions/es/termsAndConditions.json";
import termsAndCondition_en from "./translation/termsAndConditions/en/termsAndConditions.json";
import footer_en from "./translation/footer/en/footer.json";
import footer_es from "./translation/footer/es/footer.json";
import helpPage_en from "./translation/helpPage/en/helpPage.json";
import helpPage_es from "./translation/helpPage/es/helpPage.json";
import cookiePopup_en from "./translation/cookiePopup/en/cookiePopup.json";
import cookiePopup_es from "./translation/cookiePopup/es/cookiePopup.json";

const language = localStorage.getItem("language") || "es";

i18n.init({
  interpolation: { escapeValue: false },
  lng: language,
  resources: {
    Español: {
      navBar: navbar_es,
      navBarHeader: navbarHeader_es,
      packs: packs_es,
      billingSlides: billingSlider_es,
      pricingCard: pricingCard_es,
      compatibleProgramsSection: compatibleProgramsSection_es,
      reviews: reviews_es,
      faq: faq_es,
      contactForm: contactForm_es,
      freeTrial: freeTrial_es,
      dahsboardLogin: dahsboardLogin_es,
      userSetting: userSetting_es,
      dashboard: dashboard_es,
      accountSetting: accountSetting_es,
      clients: clients_es,
      navbarAdmin: navbarAdmin_es,
      termsAndCondition: termsAndCondition_es,
      footer:footer_es,
      helpPage:helpPage_es,
      cookiePopup:cookiePopup_es
    },
    English: {
      navBar: navbar_en,
      navBarHeader: navbarHeader_en,
      packs: packs_en,
      billingSlides: billingSlider_en,
      pricingCard: pricingCard_en,
      compatibleProgramsSection: compatibleProgramsSection_en,
      reviews: reviews_en,
      faq: faq_en,
      contactForm: contactForm_en,
      freeTrial: freeTrial_en,
      dahsboardLogin: dahsboardLogin_en,
      userSetting: userSetting_en,
      dashboard: dashboard_en,
      accountSetting: accountSetting_en,
      clients: clients_en,
      navbarAdmin: navbarAdmin_en,
      termsAndCondition: termsAndCondition_en,
      footer:footer_en,
      helpPage:helpPage_en,
      cookiePopup:cookiePopup_en
    },
  },
});

export default i18n;
