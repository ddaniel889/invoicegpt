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
import NewAsset from "./components/NewAsset/NewAsset";

import {
  // getAllClients,
  // getAllNotifications,
  // getAllUsers,
  // updateClient,
  // getEmailsByQuery,
  getResumeAccount,

  addNotification,
  deleteResume,
  addRandom,
  deleteRandom
} from "@src/actions/user";

import {
  getAllContacts
} from "@src/actions/contacts"

import {
  getAllAssets
} from "@src/actions/assets"

import DatePicker from "./components/DashboardComponents/DatePicker/DatePicker";
import TeamListSimple from "./components/DashboardComponents/TeamListSimple/TeamListSimple";
import NewDashboard from "./components/DashboardComponents/Main";

const Dashboard = () => {
  const { t } = useTranslation("dashboard");

  const dispatch = useDispatch();
  const navigate = useNavigate();


  const { user } = useSelector((state) => state.user);
  const { contacts } = useSelector((state) => state.contacts);
  const { assets } = useSelector((state) => state.assets);
  const [firstDatePicker, setFirstDatePicker] = useState(new Date().toISOString().split("T")[0])
  const [secondDatePicker, setSecondDatePicker] = useState()
  const { tab } = useSelector(state => state.dashboard)

  console.log('assets', assets)
  const getAssets = async () => {
    const response = await dispatch(getAllAssets({

    }));

    if (response.payload) {
      console.log("resp asset", response);

      // setAssets(response.payload.assets);
      // setTotalAssets(response.payload.total)
    }
  };

  const [statistics, setStatistics] = useState([]);
  console.log('statisticsstatisticsstatistics', statistics)



  const [showNewAsset, setShowNewAsset] = useState(false)
  const [salesSummaries, setSalesSummaries] = useState([
    {
      title: t('salesSyummary'),
      total: "0,00€",
      month: "abril 2024",
      options: [], // Sin opciones
      value: []
    },
    {
      title: t('expenseSummary'),
      total: "0,00€",
      month: "abril 2024",
      options: [],
      value: [],
    },
  ]);

  let spentData = [
    {
      title: t('exceptionalExpenses'),
      amount: "0,00€",
      percentage: "0%",
      subCategory: "expense",
      type: "pay",
      category: "expense"
    },
    {
      title: t('otherLosses'),
      amount: "0,00€",
      percentage: "0%",
      subCategory: "other_management_losses",
      type: "pay",
      category: "expense"
    },
    {
      title: t('socialSecurity'),
      amount: "0,00€",
      percentage: "0%",
      subCategory: "company_social_security",
      type: "pay",
      category: "expense"
    },
    {
      title: t('compensations'),
      amount: "0,00€",
      percentage: "0%",
      subCategory: "compensations",
      type: "pay",
      category: "expense"
    },
    {
      title: t('salareisAndWages'),
      amount: "0,00€",
      percentage: "0%",
      subCategory: "wages_and_salaries",
      type: "pay",
      category: "expense"
    },
    {
      title: t('otherServices'),
      amount: "0,00€",
      percentage: "0%",
      subCategory: "other_services",
      type: "pay",
      category: "expense"
    },
    {
      title: t('supplies'),
      amount: "0,00€",
      percentage: "0%",
      subCategory: "utilities",
      type: "pay",
      category: "expense"
    },
    {
      title: t('publicRelations'),
      amount: "0,00€",
      percentage: "0%",
      subCategory: "advertising_and_pr",
      type: "pay",
      category: "expense"
    },
    {
      title: t('bankingAndSimilarServices'),
      amount: "0,00€",
      percentage: "0%",
      subCategory: "banking_services",
      type: "pay",
      category: "expense"
    },
    {
      title: t('productSales'),
      amount: "0,00€",
      percentage: "0%",
      subCategory: "product_sales",
      type: "pay",
      category: "expense"
    },
    {
      title: t('incomeFromServices'),
      amount: "0,00€",
      percentage: "0%",
      subCategory: "service_income",
      type: "pay",
      category: "expense"
    },
    {
      title: t('bankInterest'),
      amount: "0,00€",
      percentage: "0%",
      subCategory: "bank_interest",
      type: "pay",
      category: "expense"
    },
  ];



  const [selectedType, setSelectedType] = useState(t('expense'));

  // let filteredData = spentData.filter((item) => item.category === selectedType);
  const [filteredData, setFilteredData] = useState(spentData)

  const [swiped, setSwiped] = useState(false);
  const [selectedFileS3, setSelectedFileS3] = useState(null);
  useEffect(() => {
    const fn = async () => {
      console.log('id del usuario en dashboard', user)
      const response = await dispatch(getResumeAccount({ userId: user.id }));

      console.log("response account resume", response);
      if (response.payload && response.payload.success) {
        console.log("RESUME ACCOUNT", response.payload.resume);

        const updatedStatistics = [
          {
            title: t('tokens'),
            key: 'tokens',
          },
          {
            title: t('sales'),
            key: 'sales',
          },
          {
            title: t('bills'),
            key: 'bills',
          },
          {
            title: t('benefits'),
            key: 'benefits',
          },
          {
            title: t('gbPlatform'),
            key: 's3_usage_gb', // este es el nombre real en el backend
          },
        ].map((item) => ({
          title: item.title,
          year: t('currentMonth'),
          total: response.payload.resume[item.key] ? response.payload.resume[item.key] : "0.00",
        }));

        setStatistics(updatedStatistics);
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

    const response = await dispatch(
      addNotification({
        title: 'hello world',
        icon: 'https://facturagpt.com/assets/icon/logo.svg',
        data: [{
          title: "Titulo de la factura",
          email: "johndoe@email.com",
          icon: "https://facturagpt.com/assets/icon/logo.svg",
          location: "Q1>Facturas",
        }],
        category: ["supplies"],
        options: ["Compartir"],
        value: 100,
        type: "pay",
        subcategory: type || "product_sales"
      })
    );

    console.log("! ! ! ! !", response);
  };


  const handleDeleteResume = async () => {
    const response = await dispatch(
      deleteResume()
    )

    console.log('resume delete', response)
  }


  const handleAddRandom = async () => {
    const response = await dispatch(
      addRandom({
        count: 10000
      })
    )

    console.log('add random', response)
  }

  const handleDeleteRandom = async () => {
    const response = await dispatch(
      deleteRandom()
    )

    console.log('delete random', response)
  }

  const [selectedTab, setSelectedTab] = useState(t('incomeAndExpenses'));



  useEffect(() => {
    console.log('entra en el useeffect del tab', tab)
    tab && setSelectedTab(tab)
  }, [tab]);



  useEffect(() => {
    dispatch(getAllContacts({ userId: user?.id }));
    dispatch(getAllAssets({}));

  }, [user]);



  const renderContent = () => {
    switch (selectedTab) {
      case t('incomeAndExpenses'):
        return (
          <>
            <div className={styles.expenseAccountsOptions}>

              <span
                className={
                  selectedType == t('expense') && styles.selectedTypeExpense
                }
                onClick={() => setSelectedType(t('expense'))}
              >
                {t('expense')}
              </span>
              <span
                className={
                  selectedType == t('income') && styles.selectedTypeExpense
                }
                onClick={() => setSelectedType(t('income'))}
              >
                {t('income')}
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
      case t('contacts'):
        return <TeamListSimple teams={contacts} type="contact" />;

      case t('assets'):

        return <TeamListSimple teams={assets} type="asset" setShowNewAsset={setShowNewAsset} />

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

  const [fileNameS3, setFileNameS3] = useState(null);



  const OldDashboard = () => {
    return (
      <>
        <div>
          <button onClick={() => handleDeleteResume()} >
            {t('deleteResume')}
          </button>
          <button onClick={() => handleAddNotification()}>
            {t('addBenefit')}
          </button>
          <div>
            <input type="text" />
            <button onClick={() => handleAddRandom()}>
              {t('addRandom')}
            </button>
          </div>
          <button onClick={() => handleDeleteRandom()}>
            {t('deleteRandom')}
          </button>
        </div>

        <div className={styles.analitycsHeader}>
          <span className={styles.data}>
            <ChatIcon />
            {t('moreDataAndAnalytics')}
          </span>
          <div className={styles.analitycsHeaderRight}>
            <div
              className={styles.talkWithFacturaGPT}
              onClick={() => navigate("/admin/chat")}
            >
              <ChatGPTWhiteOutline /> {t('talkToFacturaGpt')}
            </div>
            <div className={styles.timerContainer}>
              <GrayClock />
              <DatePicker order={'first'} setDatePicker={setFirstDatePicker} firstDatePicker={firstDatePicker} secondDatePicker={secondDatePicker} />-
              <DatePicker order={'second'} firstDatePicker={firstDatePicker}
                secondDatePicker={secondDatePicker} setDatePicker={setSecondDatePicker} />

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
                  </div>
                  <span>{statistic.year}</span>
                  <p className={styles.statisticTotal}>{statistic.total}{statistic.title !== t('gbPlatform') ? '€' : 'GB'}</p>
                </div>
              ))}

            </div>
          ))}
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
                )}
              </div>
            </div>

            <div className={styles.expenseAccountsContent}>
              {renderContent()}
              {showNewAsset && <NewAsset setShowNewAsset={setShowNewAsset} fn={getAssets}
                // setShowNewClient={setShowNewClient}
                //   setShowAddTags={setShowAddTags}
                //   setSelectedTags={setSelectedTags}
                //   selectedTags={selectedTags}
                //   setTags={setTags}
                //   tags={tags}
                //   creatingBill={creatingBill}
                //   newContactProp={newContactProp}
                //   setShowNewContact={setShowNewContact}
                showNewContact={false}
              />}

            </div>
          </div>
        ))}
      </div>
      <div className={styles.expenseAccounts}>
        <div className={styles.expenseAccountsHeader}>
          {[t('incomeAndExpenses'), t('contacts'), t('assets')].map(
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
          {showNewAsset && <NewAsset setShowNewAsset = {setShowNewAsset} fn={getAssets} 
              // setShowNewClient={setShowNewClient}
              //   setShowAddTags={setShowAddTags}
              //   setSelectedTags={setSelectedTags}
              //   selectedTags={selectedTags}
              //   setTags={setTags}
              //   tags={tags}
              //   creatingBill={creatingBill}
              //   newContactProp={newContactProp}
              //   setShowNewContact={setShowNewContact}
                showNewContact={false}
              //   showAddTags={showAddTags}
              //   limit={limit}
              //   page={page}
              //   searchTerm={searchTerm}
              //   fn={fn}
              />}
        </div>
      </>
    );
  }

  return (
    <PanelTemplate setSwiped={setSwiped} swiped={swiped} setSelectedFileS3={setSelectedFileS3}
      setFileNameS3={setFileNameS3}>

      <div className={styles.homeContainer}>

        {/* NUEVO DISEÑO */}
        <NewDashboard />

        {/* DISEÑO ANTIGO */}
        {/* <OldDashboard /> */}
      </div>
    </div>
  </div>
  )


  // return (
  //   <PanelTemplate 
  //   setSwiped={setSwiped} 
  //   swiped={swiped} 
  //   setSelectedFileS3={setSelectedFileS3} 
  //   setFileNameS3={setFileNameS3}
  //   >
 
  //     <div className={styles.homeContainer}>
      
      
  //       <div>
  //         <button onClick={() => handleDeleteResume()} >
  //         {t('deleteResume')}
  //         </button>
  //         <button onClick={() => handleAddNotification()}>
  //         {t('addBenefit')}
  //         </button>
  //         <div>
  //         <input type="text" />
  //         <button onClick={() => handleAddRandom()}>
  //           {t('addRandom')}
  //         </button>
  //         </div>
  //         <button onClick={() => handleDeleteRandom()}>
  //           {t('deleteRandom')}
  //         </button>
  //       </div>
     
  //       <div className={styles.analitycsHeader}>
  //         <span className={styles.data}>
  //           <ChatIcon />
  //           {t('moreDataAndAnalytics')}
  //         </span>
  //         <div className={styles.analitycsHeaderRight}>
  //           <div
  //             className={styles.talkWithFacturaGPT}
  //             onClick={() => navigate("/admin/chat")}
  //           >
  //             <ChatGPTWhiteOutline /> {t('talkToFacturaGpt')}
  //           </div>
  //           <div className={styles.timerContainer}>
  //             <GrayClock />
  //             <DatePicker order={'first'} setDatePicker={setFirstDatePicker} firstDatePicker={firstDatePicker} secondDatePicker={secondDatePicker}   />-
  //             <DatePicker order={'second'} firstDatePicker={firstDatePicker}
  //             secondDatePicker={secondDatePicker} setDatePicker={setSecondDatePicker} />
            
  //           </div>
  //         </div>
  //       </div>
  //       <div className={styles.statisticsHeader}>
  //         <div>
  //           <div className={styles.staticsContainer}>
  //             {statistics.map((statistic) => (
  //               <div className={styles.statisticCard}>
  //                 <div className={styles.title}>
  //                   <p>{statistic.title}</p>
  //                 </div>
  //                 <span>{statistic.year}</span>
  //                 <p className={styles.statisticTotal}>{statistic.total}{statistic.title !== t('gbPlatform') ? '€' :'GB'}</p>
  //               </div>
  //             ))}
  //           </div>
  //         </div>
  //       </div>
  //       <div className={styles.homeContent}>
  //         <div className={styles.salesSummaryContainer}>
  //           {salesSummaries.map((summary, index) => (
  //             <div key={index} className={styles.salesSummary}>
  //               <div className={styles.salesSummaryHeader}>
  //                 <div
  //                   style={{
  //                     display: "flex",
  //                     gap: "10px",
  //                     alignItems: "center",
  //                   }}
  //                 >
  //                   <p>{summary.title}</p>
  //                   {summary.options.length > 0 && (
  //                     <div className={styles.salesSummaryOptions}>
  //                       {summary.options.map((option, optionIndex) => (
  //                         <span key={optionIndex}>{option}</span>
  //                       ))}
  //                     </div>
  //                   )}
  //                 </div>
  //               </div>
  //               <div className={styles.salesSummaryTotal}>
  //                 <p>{summary.total}</p>
  //               </div>
  //               <div className={styles.monthsContainer}>
  //                 {summary.value.map((item, index) => (
  //                   <p
  //                     key={item?.id}
  //                     data-percent={item?.value || 0}
  //                     style={{ '--percent': `${calculateRelativePercent(item)}%` }}
  //                   >
  //                     {months[index]}
  //                   </p>
  //                 ))}

  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //         <div className={styles.expenseAccounts}>
  //           <div className={styles.expenseAccountsHeader}>
  //             {[t('incomeAndExpenses'), t('contacts'), t('assets')].map(
  //               (tab) => (
  //                 <button
  //                   key={tab}
  //                   onClick={() => setSelectedTab(tab)}
  //                   className={selectedTab == tab && styles.selectedTabBtn}
  //                 >
  //                   {tab}
  //                 </button>
  //               )
  //             )}
  //           </div>
  //           <div className={styles.expenseAccountsContent}>
  //             {renderContent()}
  //             {showNewAsset && <NewAsset setShowNewAsset = {setShowNewAsset} fn={getAssets} 
  //                 // setShowNewClient={setShowNewClient}
  //                 //   setShowAddTags={setShowAddTags}
  //                 //   setSelectedTags={setSelectedTags}
  //                 //   selectedTags={selectedTags}
  //                 //   setTags={setTags}
  //                 //   tags={tags}
  //                 //   creatingBill={creatingBill}
  //                 //   newContactProp={newContactProp}
  //                 //   setShowNewContact={setShowNewContact}
  //                   showNewContact={false}
  //                 //   showAddTags={showAddTags}
  //                 //   limit={limit}
  //                 //   page={page}
  //                 //   searchTerm={searchTerm}
  //                 //   fn={fn}
  //                 />}
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </PanelTemplate>
  // );
};

export default Dashboard;
