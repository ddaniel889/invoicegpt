import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./Dashboard.module.css";
import PanelTemplate from "./components/PanelTemplate/PanelTemplate";
import { ReactComponent as Dots } from "./assets/optionDots.svg";
import { ReactComponent as ChatGPTWhiteOutline } from "./assets/ChatGPTWhiteOutline.svg";
import { ReactComponent as GrayClock } from "./assets/GrayClock.svg";
import { ReactComponent as ChatIcon } from "./assets/chatIconGray.svg";
import { useNavigate } from "react-router-dom";
// import { createPaymentRecurrent } from "@src/actions/stripe";

import { useTranslation } from "react-i18next";
import i18n from "../../i18";


import {
  // getAllClients,
  // getAllNotifications,
  // getAllUsers,
  // updateClient,
  // getEmailsByQuery,
  getResumeAccount,

  addNotification,
  deleteResume
} from "@src/actions/user";


import {
  getAllContacts
} from "@src/actions/contacts"

import {
  getAllAssets
} from "@src/actions/assets"


import TeamSheet from "./components/DashboardComponents/TeamSheet/TeamSheet";
import DatePicker from "./components/DashboardComponents/DatePicker/DatePicker";
import TeamListSimple from "./components/DashboardComponents/TeamListSimple/TeamListSimple";

const Dashboard = () => {
  const { t } = useTranslation("dashboard");

  const dispatch = useDispatch();
  const navigate = useNavigate();


  const { user } = useSelector((state) => state.user);
  const { contacts } = useSelector((state) => state.contacts);
  const { assets } = useSelector((state) => state.assets);
  

  const statistics = [
    {
      title: "Tokens",
      year: "mes actual",
      total: "0,00",
    },
    {
      title: "Ventas",
      year: "mes actual",
      total: "0,00",
    },
    {
      title: "Gastos",
      year: "mes actual",
      total: "0,00",
    },
    {
      title: "Beneficios",
      year: "mes actual",
      total: "0,00",
    },
  ];

  const [salesSummaries, setSalesSummaries] = useState([
    {
      title: "Resumen ventas",
      total: "0,00€",
      month: "abril 2024",
      options: [], // Sin opciones
      value: []
    },
    {
      title: "Resumen gastos",
      total: "0,00€",
      month: "abril 2024",
      options: [],
      value: [],
    },
  ]);

  let spentData = [
    {
      title: "Gastos excepcionales",
      amount: "0,00€",
      percentage: "0%",
      type: "expense",
      category: "expense"
    },
    {
      title: "Otras pérdidas en gestión corriente",
      amount: "0,00€",
      percentage: "0%",
      type: "other_management_losses",
      category: "expense"
    },
    {
      title: "Seguridad Social a cargo de la empresa",
      amount: "0,00€",
      percentage: "0%",
      type: "company_social_security",
      category: "expense"
    },
    {
      title: "Indemnizaciones",
      amount: "0,00€",
      percentage: "0%",
      type: "compensations",
      category: "expense"
    },
    {
      title: "Sueldos y salarios",
      amount: "0,00€",
      percentage: "0%",
      type: "wages_and_salaries",
      category: "expense"
    },
    {
      title: "Otros servicios",
      amount: "0,00€",
      percentage: "0%",
      type: "other_services",
      category: "expense"
    },
    {
      title: "Suministros",
      amount: "0,00€",
      percentage: "0%",
      type: "utilities",
      category: "expense"
    },
    {
      title: "Publicidad, propaganda y relaciones públicas",
      amount: "0,00€",
      percentage: "0%",
      type: "advertising_and_pr",
      category: "expense"
    },
    {
      title: "Servicios bancarios y similares",
      amount: "0,00€",
      percentage: "0%",
      type: "banking_services",
      category: "expense"
    },
    {
      title: "Ventas de productos",
      amount: "0,00€",
      percentage: "0%",
      type: "product_sales",
      category: "expense"
    },
    {
      title: "Ingresos por servicios",
      amount: "0,00€",
      percentage: "0%",
      type: "service_income",
      category: "expense"
    },
    {
      title: "Intereses bancarios",
      amount: "0,00€",
      percentage: "0%",
      type: "bank_interest",
      category: "expense"
    },
  ];



  const [selectedType, setSelectedType] = useState("expense");

  // let filteredData = spentData.filter((item) => item.category === selectedType);
  const [filteredData, setFilteredData] = useState(spentData)

  const [swiped, setSwiped] = useState(false);

  useEffect(() => {
    const fn = async () => {
      const response = await dispatch(getResumeAccount());

      console.log("response account resume", response);
      if (response.payload && response.payload.success) {
        console.log("RESUME ACCOUNT", response.payload.resume);

        const keys = Object.keys(response.payload.resume)
        console.log('keys', keys)

        keys.map((key, _) => {
          const index = spentData.findIndex(x => x.type == key)

          console.log('index', key, index)
          if (index > -1 && response.payload.resume[key]) {
            // spentData[index].amount = response.payload.resume[key]
            // console.log('!!!', response.payload.resume[key])
            const amount = parseFloat(response.payload.resume[key]);
            spentData[index].amount = `${amount.toFixed(2)}€`;
          }
        })


        
        
        // filteredData = spentData.filter((item) => item.type === selectedType);
        // filteredData = spentData

        setFilteredData(spentData)
        console.log('spentData', filteredData)

        //

        let previeousMonth = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]

        if (response.payload.resume.previous_month) {
          const keys = Object.keys(response.payload.resume.previous_month)
          console.log('133456665', keys)

          for (let i = 0; i < keys.length; i++) {
            const ini = parseInt(keys[i].split('-')[0])

            previeousMonth[ini] = response.payload.resume.previous_month[keys[i]].value
          }
        }

        setSalesSummaries([{
          ...salesSummaries[0],
          value: previeousMonth
        }, {
          ...salesSummaries[1],
          value: previeousMonth
        }])


      }
    };

    fn();
  }, []);

  const handleAddNotification = async () => {
  
    const type = spentData[Math.floor(Math.random() * spentData.length)].type;
   
    console.log('Add notification', type)
    const response = await dispatch(
      addNotification({
        title: 'hello world',
        icon: 'https://aythen.com/logo.png',
        data: [{
          title: "Titulo de la factura",
          email: "johndoe@email.com",
          icon: "https://aythen.com/logo.png",
          location: "Q1>Facturas",
        }],
        category: ["supplies"],
        options: ["Compartir"],
        value: 100,
        type: type || "product_sales"
      })
    );

    console.log("! ! ! ! !", response);
  };


  const handleDeleteResume = async () => {
    const response  = await dispatch(
      deleteResume()
    )

    console.log('resume delete', response)
  }

  const handlePayStripe = async () => {
    // const response = await dispatch(createPaymentRecurrent());
    console.log("!", response);
  };
  const [firtsTimer, setFirtsTimer] = useState("25 Dec 2024");
  const [secondTimer, setSecondTimer] = useState("25 Dec 2024");

  const [selectedTab, setSelectedTab] = useState("Ingresos y Gastos");

  const clientsData = [
    { name: "Cliente A", totalSpent: "500,00€" },
    { name: "Cliente B", totalSpent: "1.200,00€" },
    { name: "Cliente C", totalSpent: "300,00€" },
  ];

  const assetsData = [
    { asset: "Oficina", value: "50.000,00€" },
    { asset: "Vehículo", value: "20.000,00€" },
    { asset: "Equipos", value: "10.000,00€" },
  ];

  const teamData = [
    { member: "Juan Pérez", role: "CEO" },
    { member: "María Gómez", role: "Finanzas" },
    { member: "Carlos Ruiz", role: "Desarrollador" },
  ];

  // const [activos, setActivos] = useState([
  //   {
  //     id: 1,
  //     name: "Nombre Activo",
  //     time: 3600,
  //     transactions: 5,
  //     recognitions: 3,
  //     hourWorkeds: 8,
  //     pvp: "0,99",
  //     status: "stop",
  //   },
  //   {
  //     id: 2,
  //     name: "Nombre Activo",
  //     time: 1800,
  //     transactions: 8,
  //     recognitions: 2,
  //     hourWorkeds: 7,
  //     pvp: "0,00",
  //     status: "pause",
  //   },
  //   // Puedes agregar más equipos aquí si lo deseas
  // ]);

  // const [contacts, setContacts] = useState([
  //   // {
  //   //   id: 1,
  //   //   name: "Nombre Contacto",
  //   //   time: 3600,
  //   //   transactions: 5,
  //   //   recognitions: 3,
  //   //   hourWorkeds: 8,
  //   //   status: "stop",
  //   //   firtsPrice: "0,00",
  //   //   secondPrice: "0,00",
  //   //   percent: 0,
  //   // },
  //   // {
  //   //   id: 2,
  //   //   name: "Nombre Contact",
  //   //   time: 1800,
  //   //   transactions: 8,
  //   //   recognitions: 2,
  //   //   hourWorkeds: 7,
  //   //   status: "pause",
  //   //   firtsPrice: "0,70",
  //   //   secondPrice: "0,10",
  //   //   percent: 20,
  //   // },
  //   // Puedes agregar más equipos aquí si lo deseas
  // ]);


  useEffect(() => {
    dispatch(getAllContacts({ userId: user?.id }));
    dispatch(getAllAssets({}));

  }, [user]);





  const renderContent = () => {
    switch (selectedTab) {
      case "Ingresos y Gastos":
        return (
          <>
            <div className={styles.expenseAccountsOptions}>
              <span
                className={
                  selectedType == "gasto" && styles.selectedTypeExpense
                }
                onClick={() => setSelectedType("expense")}
              >
                Gastos
              </span>
              <span
                className={
                  selectedType == "ingreso" && styles.selectedTypeExpense
                }
                onClick={() => setSelectedType("income")}
              >
                Ingresos
              </span>
            </div>

            {filteredData.map((item, index) => (
              <div key={index} className={styles.spent}>
                <div className={styles.row}>
                  <p>{item.title}</p>
                  <span>
                    {item.amount} - {item.amount} ({item.percentage})
                  </span>
                </div>
                <div className={styles.divider}></div>
              </div>
            ))}
          </>
        );
      case "Contactos":
        return <TeamListSimple teams={contacts} type="contact" />;

      case "Activos":
        return <TeamListSimple teams={assets} type="asset" />;
      // case "Equipo":
      //   return <TeamSheet />;
      default:
        return null;
    }
  };



  const calculateRelativePercent = (value) => {
    // Convertir el valor a número y calcular el porcentaje relativo
    const percent = parseInt(value, 10) / 10;
    // Limitar entre 0 y 100
    return Math.min(Math.max(percent, 0), 100);
  };

  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']

  return (
    <PanelTemplate setSwiped={setSwiped} swiped={swiped}>
      {/* </Elements>  */}

      {/* notification
      <NotificationDemo />
      notification */}
      <div className={styles.homeContainer}>
        <div>
          <button onClick={() => handleDeleteResume()} >
            Eliminar resume
          </button>
          <button onClick={() => handleAddNotification()}>
            Añadir Beneficio
          </button>
        </div>
        <div className={styles.analitycsHeader}>
          <span className={styles.data}>
            <ChatIcon />
            Más Datos y Analíticas en el Chat
          </span>
          <div className={styles.analitycsHeaderRight}>
            <div
              className={styles.talkWithFacturaGPT}
              onClick={() => navigate("/admin/chat")}
            >
              <ChatGPTWhiteOutline /> Habla con FacturaGPT
            </div>
            <div className={styles.timerContainer}>
              <GrayClock />
              <DatePicker />-
              <DatePicker />
              {/* <CustomDropdown
                options={["25 Dec 2024", "25 Dec 2025", "25 Dec 2026"]}
                selectedOption={firtsTimer}
                height="31px"
                textStyles={{
                  minWidth: "140px",
                }}
                setSelectedOption={(selected) => setFirtsTimer(selected)}
              />{" "}
              -
              <CustomDropdown
                options={["25 Dec 2024", "25 Dec 2025", "25 Dec 2026"]}
                selectedOption={secondTimer}
                height="31px"
                textStyles={{
                  minWidth: "140px",
                }}
                setSelectedOption={(selected) => setSecondTimer(selected)}
              /> */}
            </div>
          </div>
        </div>
        <div className={styles.statisticsHeader}>
          <div>
            <div className={styles.staticsContainer}>
              {statistics.map((statistic) => (
                <div className={styles.statisticCard}>
                  <div className={styles.title}>
                    <p>{statistic.title}</p>
                    {/* <Dots className={styles.icon} /> */}
                  </div>
                  <span>{statistic.year}</span>
                  <p className={styles.statisticTotal}>{statistic.total}€</p>
                </div>
              ))}
            </div>
            {/* <div className={styles.divider}></div> */}
          </div>
        </div>
        <div className={styles.homeContent}>
          <div className={styles.salesSummaryContainer}>
            {salesSummaries.map((summary, index) => (
              <div key={index} className={styles.salesSummary}>
                <div className={styles.salesSummaryHeader}>
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      alignItems: "center",
                    }}
                  >
                    <p>{summary.title}</p>
                    {summary.options.length > 0 && (
                      <div className={styles.salesSummaryOptions}>
                        {summary.options.map((option, optionIndex) => (
                          <span key={optionIndex}>{option}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  {/* <span>últimos 12 meses</span> */}
                </div>
                <div className={styles.salesSummaryTotal}>
                  <p>{summary.total}</p>
                  {/* <span>{summary.month}</span> */}
                </div>
                {/* {JSON.stringify(summary)} */}
                <div className={styles.monthsContainer}>
                  {summary.value.map((item, index) => (
                    <p
                      key={item?.id}
                      data-percent={item?.value || 0}
                      style={{ '--percent': `${calculateRelativePercent(item)}%` }}
                    >
                      {months[index]}
                    </p>
                  ))}

                </div>
              </div>
            ))}
          </div>
          <div className={styles.expenseAccounts}>
            <div className={styles.expenseAccountsHeader}>
              {/* {["Ingresos y Gastos", "Contactos", "Activos", "Equipo"].map( */}
              {["Ingresos y Gastos", "Contactos", "Activos"].map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setSelectedTab(tab)}
                    className={selectedTab == tab && styles.selectedTabBtn}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
            <div className={styles.expenseAccountsContent}>
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </PanelTemplate>
  );
};

export default Dashboard;
