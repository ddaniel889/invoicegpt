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
import InvoiceForm_en from "./translation/InvoiceForm/en/InvoiceForm.json";
import InvoiceForm_es from "./translation/InvoiceForm/es/InvoiceForm.json";
import InfoBill_en from "./translation/InfoBill/en/InfoBill.json";
import InfoBill_es from "./translation/InfoBill/es/InfoBill.json";
import InfoContact_en from "./translation/InfoContact/en/InfoContact.json";
import InfoContact_es from "./translation/InfoContact/es/InfoContact.json";
import Preview_en from "./translation/Preview/en/Preview.json";
import Preview_es from "./translation/Preview/es/Preview.json";
import Contacts_en from "./translation/Contacts/en/Contacts.json";
import Contacts_es from "./translation/Contacts/es/Contacts.json";
import Assets_en from "./translation/Assets/en/Assets.json";
import Assets_es from "./translation/Assets/es/Assets.json";
import Transctions_en from "./translation/Transctions/en/Transctions.json";
import Transctions_es from "./translation/Transctions/es/Transctions.json";
import ChatView_en from "./translation/ChatView/en/ChatView.json";
import ChatView_es from "./translation/ChatView/es/ChatView.json";
import ArticlesTransactions_en from "./translation/ArticlesTransactions/en/ArticlesTransactions.json";
import ArticlesTransactions_es from "./translation/ArticlesTransactions/es/ArticlesTransactions.json";
import PanelTemplate_en from "./translation/PanelTemplate/en/PanelTemplate.json";
import PanelTemplate_es from "./translation/PanelTemplate/es/PanelTemplate.json";
import Automate_en from "./translation/Automate/en/Automate.json";
import Automate_es from "./translation/Automate/es/Automate.json";
import Panelautomate_en from "./translation/Panelautomate/en/Panelautomate.json";
import Panelautomate_es from "./translation/Panelautomate/es/Panelautomate.json";
import AutomatesComponent_en from "./translation/AutomatesComponent/en/AutomatesComponent.json";
import AutomatesComponent_es from "./translation/AutomatesComponent/es/AutomatesComponent.json";

const language = localStorage.getItem("language") || "Español";
console.log('lenguaje:', language)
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
      cookiePopup:cookiePopup_es,
      InvoiceForm:InvoiceForm_es,
      InfoBill:InfoBill_es,
      InfoContact:InfoContact_es,
      Preview:Preview_es,
      Contacts:Contacts_es,
      Assets:Assets_es,
      Transctions:Transctions_es,
      ChatView:ChatView_es,
      ArticlesTransactions:ArticlesTransactions_es,
      PanelTemplate:PanelTemplate_es,
      Automate:Automate_es,
      Panelautomate_en:Panelautomate_es,
      AutomatesComponent_en:AutomatesComponent_es,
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
      cookiePopup:cookiePopup_en,
      InvoiceForm:InvoiceForm_en,
      InfoBill:InfoBill_en,
      InfoContact:InfoContact_en,
      Preview:Preview_en,
      Contacts:Contacts_en,
      Assets:Assets_en,
      Transctions:Transctions_en,
      ChatView:ChatView_en,
      ArticlesTransactions:ArticlesTransactions_en,
      PanelTemplate:PanelTemplate_en,
      Automate:Automate_en,
      Panelautomate_en:Panelautomate_en,
      AutomatesComponent_en:AutomatesComponent_en,
    },
  },
});

export default i18n;
