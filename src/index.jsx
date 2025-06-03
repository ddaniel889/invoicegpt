import React, { Suspense, lazy, useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Provider } from "react-redux";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

import { createRoot } from "react-dom/client";

import { I18nextProvider } from "react-i18next";
import i18n from "./i18.js";

// import { iniAutomate } from "./actions/automate";

import { AppProvider } from "./context/AppContext.js";

import store from "./utils/store";


import LandingPage from "./views/Dashboard/screens/Landing/Landing.jsx";
import Pricing from "./views/Dashboard/screens/Pricing/Pricing.jsx";
import Terms from "./views/Dashboard/screens/Terms/TermsAndConditions.jsx";
import ContactForm from "./views/Dashboard/components/ContactForm/ContactForm.jsx";
import FreeTrial from "./views/Dashboard/screens/FreeTrial/FreeTrial.jsx";
import DashboardLogin from "./views/Dashboard/screens/DashboardLogin/DashboardLogin.jsx";

import Transactions from "./views/Dashboard/screens/Transactions/Transactions.jsx";
import UnPayment from "./views/Dashboard/screens/UnPayment/UnPayment.jsx";
import ArticlesTransactions from "./views/Dashboard/screens/ArticlesTransactions/ArticlesTransactions.jsx";
import Assets from "./views/Dashboard/screens/Assets/Assets.jsx";
import NewAsset from "./views/Dashboard/components/NewAsset/NewAsset.jsx"
import Dashboard from "./views/Dashboard/Dashboard.jsx";
import InvoicePanel from "./views/Dashboard/screens/InvoicePanel/InvoicePanel.jsx";
import Contacts from "./views/Dashboard/screens/Contacts/Contacts.jsx";
import NewContact from "./views/Dashboard/components/NewContact/NewContact.jsx";
import UsersDashboard from "./views/Dashboard/UsersDashboard.jsx";
import ChatView from "./views/Dashboard/screens/ChatView/ChatView.jsx";
import AccountsDashboard from "./views/Dashboard/AccountsDashboard.jsx";
import NotificationsView from "./views/Dashboard/screens/NotificationsView/NotificationsView.jsx";
import Loading from "./views/Dashboard/components/Loading/Loading.jsx";
import ErrorPage from "./views/Dashboard/screens/ErrorPage/ErrorPage.jsx";


import HelpPage from "./views/Dashboard/screens/HelpPage/HelpPage.jsx";
import SharePDF from "./views/Dashboard/screens/SharePDF/SharePDF.jsx";
import NewBIll from "./views/Dashboard/components/NewBIll/NewBIll.jsx";
import NewAgentComponent from "./views/Dashboard/components/NewAgentComponent/NewAgentComponent.jsx";
import "./index.css";
import tinycolor from 'tinycolor2';

import PanelTemplateWrapper from "./views/Dashboard/components/PanelTemplate/PanelTemplateWrapper.jsx";

const Layout = () => {

  const ComponentPrivate = () => {
    const { user } = useSelector((state) => state.user);
    const { theme, colorCustom } = useSelector(state => state.theme)
    const navigate = useNavigate()
    const [init, setInit] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const location = useLocation();
    const state = location.state;

    const dispatch = useDispatch()

    function generarColoresDesdeBase(baseHex) {
      const base = tinycolor(baseHex);

      const color2 = base.clone().lighten(10).toHexString(); // como #16c098
      const color3 = tinycolor.mix('#ffffff', base, 90).toHexString(); // como #e6fff9
      const color4 = base.clone().lighten(10).setAlpha(0.13).toHex8String(); // como #16c09821
      const color5 = color2; // mismo que color2
      const color6 = base.clone().lighten(10).setAlpha(0.18).toHex8String(); // 18% opacidad

      return {
        '--_10a37f-background': base.toHexString(),         // color base
        '--_16c098-background': color2,                     // más claro
        '--e6fff9-background': color3,                      // fondo casi blanco
        '--_16c09821-background': color4,                   // mismo que 2 pero con opacidad
        '--_16c098-color': color5,                           // texto (mismo que 2)
        '--_16c0982e-background': color6
      };
    }

    // useEffect(() => {
    //   console.log('desactive ini automate')
    //   // dispatch(iniAutomate())
    // }, [])

    useEffect(() => {
      setInit(true)

      const timer = setTimeout(() => {
        setIsLoading(false)
        if (user && user.success == false) {
          navigate(`/login`)
        }
      }, 200)

      return () => clearTimeout(timer)
    }, [user])

    useEffect(() => {
      if (user?.language) {
        localStorage.setItem('language', user.language);
        console.log(`agregando idioma del usuario, ${user?.language}`)
      }
    }, [user?.language]);


    useEffect(() => {
      if (theme === "custom" && colorCustom) {
        // Aplicamos la variable CSS directamente al root
        const colors = generarColoresDesdeBase(colorCustom);
        Object.entries(colors).forEach(([key, value]) => { document.documentElement.style.setProperty(key, value); });
        // document.documentElement.style.setProperty("--_10a37f-background", colorCustom);
      }

      // Cambiamos el tema como siempre
      document.documentElement.setAttribute("data-theme", theme);
      if (theme === "light") {
        document.documentElement.style.setProperty("--_10a37f-background", "#10a37f");
        document.documentElement.style.setProperty("--_16c098-background", "#16c098");
        document.documentElement.style.setProperty("--e6fff9-background", "#e6fff9");
        document.documentElement.style.setProperty("--_16c09821-background", "#16c09821");
        document.documentElement.style.setProperty("--_16c098-color", "#16c098");
        document.documentElement.style.setProperty("--_16c0982e-background", "#16c0982e");
        //--_16c098-background
        //--e6fff9-background
        //--_16c09821-background
        //--_16c098-color
        //--_16c0982e-background;
      }
    }, [theme, colorCustom]);


    if (!init || isLoading) {
      return (
        <Loading />
      )
    }

    if (!user) {
      return (
        <Routes>
          <Route path="*" element={<LandingPage />} />
        </Routes>
      )
    }


    // const PanelTemplate = lazy(() => import("./views/Dashboard/components/PanelTemplate/PanelTemplate.jsx"));



    return (
      <>
        <Routes location={state?.backgroundLocation || location} >
          <Route path="/home/*" element={<PanelTemplateWrapper><Dashboard /></PanelTemplateWrapper>}></Route>
          <Route path="/contacts*" element={<PanelTemplateWrapper><Contacts /></PanelTemplateWrapper>}></Route>
          <Route path="/contacts/:contactId" element={<PanelTemplateWrapper><NewContact /></PanelTemplateWrapper>}></Route>
          <Route path="/assets/*" element={<PanelTemplateWrapper><Assets /></PanelTemplateWrapper>}></Route>
          <Route path="/assets/:assetId" element={<PanelTemplateWrapper><NewAsset /></PanelTemplateWrapper>}></Route>
          <Route path="/notification/*" element={<PanelTemplateWrapper><NotificationsView /></PanelTemplateWrapper>}></Route>
          {/* <Route path="/un-payment" element={<UnPayment />} /> */}
          {/* <Route path="/home" element={<Dashboard />} /> */}

          <Route path="/accounts/*" element={<PanelTemplateWrapper><AccountsDashboard /></PanelTemplateWrapper>} />
          <Route path="/users/*" element={<PanelTemplateWrapper><UsersDashboard /></PanelTemplateWrapper>} />
          <Route path="/contacts/*" element={<PanelTemplateWrapper><Contacts /></PanelTemplateWrapper>} />
          <Route path="/docs/:id/settings/*" element={<PanelTemplateWrapper><Transactions /></PanelTemplateWrapper>} />

          <Route path="/docs/:id" element={<PanelTemplateWrapper><Transactions /></PanelTemplateWrapper>} />
          <Route path="/docs/:contactId/:docsId/*" element={<PanelTemplateWrapper><NewBIll /></PanelTemplateWrapper>} />
          {/* <Route path="/contacts/:contactId" element={<NewContact />} /> */}
          {/* <Route path="/assets" element={<Assets />} /> */}
          {/* <Route path="/assets/:assetId" element={<NewAsset />} /> */}
          <Route path="/chat" element={<PanelTemplateWrapper isOpenChat={true}><ChatView /></PanelTemplateWrapper>} />
          <Route path="/chat/:agentId" element={<PanelTemplateWrapper isOpenChat={true}><ChatView /></PanelTemplateWrapper>} />
          <Route path="/chat/:agentId/:chatId/*" element={<PanelTemplateWrapper isOpenChat={true}><ChatView /></PanelTemplateWrapper>} />
          <Route path="/agent" element={<PanelTemplateWrapper isOpenChat={true}><NewAgentComponent /></PanelTemplateWrapper>} />
          <Route path="/agent/:id" element={<PanelTemplateWrapper isOpenChat={true}><NewAgentComponent /></PanelTemplateWrapper>} />
          {/* <Route path="/chat" element={<ChatView />} />
          <Route path="/chat/agent/:id" element={<ChatView />} />
          <Route path="/chat/:agentId" element={<ChatView />} />
          <Route path="/chat/:agentId/:chatId" element={<ChatView />} />
          <Route path="/agent" element={<NewAgentComponent />} />
          <Route path="/agent/:id" element={<NewAgentComponent />} /> */}
          <Route path="/articlestransactions" element={<PanelTemplateWrapper><ArticlesTransactions /></PanelTemplateWrapper>} />
          {/* <Route path="/notification" element={<NotificationsView />} /> */}

          <Route path="/panel/path/:path/settings/account" element={<PanelTemplateWrapper><InvoicePanel /></PanelTemplateWrapper>} />
          <Route path="/panel/path/:path" element={<PanelTemplateWrapper><InvoicePanel /></PanelTemplateWrapper>} />
          <Route path="/panel/:id/settings/account" element={<PanelTemplateWrapper><InvoicePanel /></PanelTemplateWrapper>} />
          <Route path="/panel/:id" element={<PanelTemplateWrapper><InvoicePanel /></PanelTemplateWrapper>} />
          <Route path="/panel" element={<PanelTemplateWrapper><InvoicePanel /></PanelTemplateWrapper>} />

          {/* <Route path="*" element={<ChatView />} /> */}
          <Route path="*" element={<PanelTemplateWrapper isOpenChat={true}><ChatView /></PanelTemplateWrapper>} />
          <Route path="/error" element={<PanelTemplateWrapper><ErrorPage /></PanelTemplateWrapper>} />
        </Routes>

        {state?.backgroundLocation && (
          <Routes>
            <Route path="/agent" element={<NewAgentComponent />} />
            <Route path="/contacts/:contactId" element={<NewContact />} />
            <Route path="/assets/:assetId" element={<NewAsset />} />
            <Route path="/agent/:id" element={<NewAgentComponent />} />
             <Route path="/panel/:id" element={<InvoicePanel />} />
          </Routes>
        )}

      </>
    );

  }


  return (
    <>
      <I18nextProvider i18n={i18n}>
        <DndProvider backend={HTML5Backend}>
          <Provider store={store}>
            <AppProvider>
              <BrowserRouter>
                <Routes>
                  <Route path="/home" element={<LandingPage />} />
                  <Route path="/:referralCode" element={<LandingPage />} />
                  <Route path="/go/:id" element={<LandingPage />} />
                  <Route path="/contact" element={<ContactForm />} />
                  <Route path="/pricing" element={<Pricing />} />
                  <Route path="/help/:categoryId" element={<HelpPage />} />
                  <Route path="/help" element={<HelpPage />} />
                  <Route path="/terms" element={<Terms />} />

                  <Route path="/freetrial" element={<FreeTrial />} />
                  <Route path="/login" element={<DashboardLogin />} />
                  <Route path="/register" element={<DashboardLogin />} />
                  <Route path="/recover" element={<DashboardLogin />} />
                  <Route path="/otp" element={<DashboardLogin />} />

                  <Route path="/share/:id" element={<ContactForm />} />


                  <Route path="/view/:id" element={<SharePDF />} />

                  <Route path="/admin/*" element={<ComponentPrivate />} />

                  <Route path="*" element={<ComponentPrivate />} />
                </Routes>
              </BrowserRouter>
            </AppProvider>
          </Provider>
        </DndProvider>
      </I18nextProvider>
    </>
  );
};

const container = document.getElementById("app");
if (container) {
  const root = createRoot(container);
  root.render(<Layout />);
} else {
  console.log("Error No se encontró el contenedor con id 'root'.");
}
