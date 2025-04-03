import React, { useEffect, useRef, useState } from "react";
import {
  FaArrowUp,
  FaArrowDown,
  FaChevronDown,
  FaCheck,
  FaPlus,
} from "react-icons/fa";
import styles from "./Dashboard.module.css";

import profilePlus from "./assets/profilePlus.svg";
import circuit from "./assets/circuit.svg";
import magnify from "./assets/magnify.svg";
import openEmail from "./assets/openEmail.svg";
import plus from "./assets/plus.svg";
import profiles from "./assets/profiles.svg";
import dbIcon from "./assets/dbIcon.svg";
import analyticsIcon from "./assets/analyticsIcon.svg";
import monitorIcon from "./assets/monitorIcon.svg";
import greenArrow from "./assets/greenArrow.svg";
import redArrow from "./assets/redArrow.svg";

import { useNavigate } from "react-router-dom";
import {
  getAllAccounts,
  updateAccount,
  updateAcount,
  // createPaymentIntent
} from "../../actions/user";

import { useDispatch, useSelector } from "react-redux";

import { MdOutlineMarkEmailRead } from "react-icons/md";
import Payment from "./screens/AccountSettings/StripeComponents/Payment";
import { getPreviousPaymentDate, hasDatePassed } from "./utils/constants";
import SetupPayment from "./screens/AccountSettings/StripeComponents/SetupPayment";
import { loadStripe } from "@stripe/stripe-js";
import AccountSettings from "./screens/AccountSettings/AccountSettings";
const stripePromise = loadStripe(
  "pk_live_51QUTjnJrDWENnRIxIm6EQ1yy5vckKRurXT3yYO9DcnzXI3hBB38LNtvILX2UgG1pvWcWcO00OCNs1laMyATAl320000RoIx74j"
);
import { useTranslation } from "react-i18next";
import i18n from "../../i18";
import PanelTemplate from "./components/PanelTemplate/PanelTemplate";

const AccountsDashboard = () => {
  const { t } = useTranslation("dashboard");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showAccountSettings, setShowAccountSettings] = useState(false);

  const { allAccounts } = useSelector((state) => state.user);
  const { user: userRedux } = useSelector((state) => state.user);
  const [filteredAccounts, setFilteredAccounts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedOption, setSelectedOption] = useState("Todos");
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef(null);

  const options = ["Todos", "Activos", "Emails procesados", "Empresa A-Z"];

  useEffect(() => {
    console.log("ALL CLIENTS", allAccounts);
  }, [allAccounts]);

  const [stats, setStats] = useState([
    {
      icon: profiles,
      title: "# Clientes",
      value: allAccounts?.length,
      change: "16%",
      isPositive: true,
      toUserPermission: true,
    },
    // {
    //   icon: profilePlus,
    //   multiple: [
    //     {
    //       title: "# Clientes Plus",
    //       value: 0,
    //       change: "1%",
    //       isPositive: false,
    //     },
    //     {
    //       title: "# Clientes Pro",
    //       value: 0,
    //       change: "1%",
    //       isPositive: false,
    //     },
    //     {
    //       title: "# Clientes Enterprise",
    //       value: 0,
    //       change: "1%",
    //       isPositive: false,
    //     },
    //   ],
    // },
    {
      icon: profilePlus,
      title: "# Clientes Plus",
      value: 0,
      change: "16%",
      isPositive: false,
    },
    {
      icon: profilePlus,
      title: "# Clientes Pro",
      value: 0,
      change: "16%",
      isPositive: false,
    },
    {
      icon: profilePlus,
      title: "# Clientes Enterprise",
      value: 0,
      change: "16%",
      isPositive: false,
    },
    // {
    //   icon: monitorIcon,
    //   title: "# Reconocimientos",
    //   value: 0,
    //   change: "16%",
    //   isPositive: false,
    // },
    {
      icon: analyticsIcon,
      title: "EUR Generado",
      change: "16%",
      isPositive: true,
      value: 0,
      currency: "EUR",
    }
  ]);

  useEffect(() => {
    dispatch(getAllAccounts());
  }, [dispatch]);

  useEffect(() => {
    if (!allAccounts) return;
    let updatedAccounts = [...allAccounts];

    if (searchQuery) {
      updatedAccounts = updatedAccounts.filter(
        (client) =>
          client.companyName
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          client.tokenEmail
            .split("@")[0]
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase())
      );
    }

    switch (selectedOption) {
      case "Activos":
        updatedAccounts = updatedAccounts.sort((a, b) => b.active - a.active);
        break;
      case "Emails procesados":
        updatedAccounts = updatedAccounts.sort(
          (a, b) =>
            (b.processedEmails?.length || 0) - (a.processedEmails?.length || 0)
        );
        break;
      case "Empresa A-Z":
        updatedAccounts = updatedAccounts.sort((a, b) =>
          (a.companyName || "").localeCompare(b.companyName || "")
        );
        break;
      default:
        break;
    }

    console.log("updatedAccounts updatedAccounts", updatedAccounts);

    setFilteredAccounts(updatedAccounts);
  }, [allAccounts, searchQuery, selectedOption]);

  useEffect(() => {
    const checkUserPayments = async () => {
      let totalValue = 0
      let totalClient = 0
      let clientPlus = 0
      let clientPro = 0
      let clientEnterprise = 0
      for (const account of allAccounts) {
        totalValue += account.tokenMonth || 0
        totalClient++

        console.log('account.tokenMonth', account.tokenMonth)
        if(account.tokenMonth > 100){
          clientEnterprise++
        } else if(account.tokenMonth > 50){
          clientPro++
        } else if(account.tokenMonth > 20){
          clientPlus++
        } 
        // const hasToPay = hasDatePassed(account.nextPaymentDate);
        // console.log(
        //   `Checking payment for ${client.tokenEmail}, has to pay?`,
        //   hasToPay
        // );

        // if (hasToPay) {
        //   const startDate = getPreviousPaymentDate(account.nextPaymentDate);
        //   const endDate = account.nextPaymentDate;
        //   // const paymentData = await checkUserMonthlyPayment(
        //   //   account,
        //   //   startDate,
        //   //   endDate
        //   // );
        //   // console.log(
        //   //   `This client has to pay ${paymentData?.finalPrice} euros`
        //   // );

        //   // if (paymentData?.finalPrice >= 0.5) {
        //   //   console.log(
        //   //     `This client has to pay ${paymentData.finalPrice} euros`
        //   //   );
        //   //   setShowPaymentModal(account.id);
        //   //   setAmountToPay(paymentData.finalPrice * 100);
        //   //   break;
        //   // }
        // }
      }





      const valueMap = {
        0: totalClient,
        1: clientPlus,
        2: clientPro,
        3: clientEnterprise, 
        4: totalValue,
      };

      setStats(prevStats => 
        prevStats.map((stat, index) => 
          valueMap.hasOwnProperty(index)
            ? { ...stat, value: valueMap[index] }
            : stat
        )
      );
    };

    if (allAccounts?.length) {
      checkUserPayments();
    }
  }, [allAccounts]);

  const handleDropdownToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  // const toggleUserActive = async (singleUser) => {
  //   setFilteredAccounts(
  //     filteredAccounts.map((account) =>
  //       account.id === singleUser.id
  //         ? { ...account, active: !account.active }
  //         : account
  //     )
  //   );

  //   dispatch(
  //     updateAccount({
  //       id: singleUser.id,
  //       active: !singleUser.active,
  //     })
  //   );

  //   if (!singleUser.active) {
  //     alert(2);
  //     const response = await dispatch(
  //       goAutomate({
  //         userId: singleUser?.id || "randomId",
  //         email: singleUser.tokenEmail,
  //         password: singleUser.tokenPassword,
  //         query: singleUser.emailQueries,
  //         tokenGpt: singleUser.tokenGPT,
  //         // logs: singleUser.processedEmails,
  //         ftpData: {
  //           host: singleUser.host,
  //           port: singleUser.port,
  //           user: singleUser.tokenUser,
  //           password: singleUser.tokenUserPassword,
  //         },
  //       })
  //     );
  //     console.log("REPONSEEEE 1", response);
  //   }
  // };


  // const resetProcessedEmails = (user) => {
  //   dispatch(
  //     updateAccount({
  //       accountId: user.id,
  //       toUpdate: { processedEmails: ["reset"] },
  //     })
  //   );
  // };

  // const checkUserMonthlyPayment = async (user, start, end) => {
  //   const getMonthlyCosts = ({
  //     startDate,
  //     endDate,
  //     detailedTokenConsumption,
  //   }) => {
  //     const pricing = {
  //       20000: 0.2,
  //       30000: 0.15,
  //       50000: 0.12,
  //       80000: 0.1,
  //       100000: 0.08,
  //     };

  //     const start = new Date(startDate).toISOString();
  //     const end = new Date(endDate).toISOString();

  //     const results = [];
  //     let totalTokensConsumed = 0;
  //     let totalTokensPrice = 0;

  //     for (const emailId in detailedTokenConsumption) {
  //       const record = detailedTokenConsumption[emailId];
  //       const processedAt = new Date(record.processedAt).toISOString();

  //       if (processedAt >= start && processedAt <= end) {
  //         results.push({
  //           emailId,
  //           processedAt: record.processedAt,
  //           totalTokens: record.totalTokens,
  //           totalTokensPrice: record.totalTokensPrice,
  //           attachments: record.attachments,
  //         });

  //         totalTokensConsumed += record.totalTokens;
  //         totalTokensPrice += record.totalTokensPrice;
  //       }
  //     }

  //     const emailsProcessedCount = results.length;
  //     let pricePerRequest = 0;

  //     for (const [threshold, price] of Object.entries(pricing)) {
  //       if (emailsProcessedCount <= threshold) {
  //         pricePerRequest = price;
  //         break;
  //       }
  //     }

  //     const finalPrice = (emailsProcessedCount * pricePerRequest).toFixed(2);

  //     return {
  //       finalPrice,
  //       totalTokensConsumed,
  //       totalTokensPrice,
  //       emailsProcessed: results,
  //     };
  //   };

  //   const startDate = start || "2024-11-12T00:00:00.000Z";
  //   const endDate = end || "2025-01-12T23:59:59.999Z";

  //   const detailedTokenConsumption = user.detailedTokenConsumption || {};

  //   const result = getMonthlyCosts({
  //     startDate,
  //     endDate,
  //     detailedTokenConsumption,
  //   });
  //   console.log(`DETAILED MONTHLY COSTS FOR USER ${user.id}`, result);
  //   return result;
  // };

  const [showPaymentModal, setShowPaymentModal] = useState();
  const [showSetPaymentModal, setShowSetPaymentModal] = useState();
  const [clientIdForPaymentSetup, setClientIdForPaymentSetup] = useState();
  const [amountToPay, setAmountToPay] = useState();

  const [showSidebar, setShowSidebar] = useState(false);

  useEffect(() => {
    console.log("showPaymentModal changed to", showPaymentModal);
  }, [showPaymentModal]);

  useEffect(() => {
    if (userRedux) {
      if (userRedux?.role === "user") {
        navigate("/panel");
      }
    }
  }, [userRedux]);


  const handlePay = async() => {
    const response = await dispatch(
      // createPaymentIntent()
    )

    console.log('response pay', response)
    if(response) {

    }
  }


  const [swiped, setSwiped] = useState(false);
  return (
    <PanelTemplate setSwiped={setSwiped} swiped={swiped}>
      <div className={styles.container}>
        {showPaymentModal && amountToPay && (
          <Payment
            onClose={() => setShowPaymentModal(false)}
            amountToPay={amountToPay}
            clientId={showPaymentModal}
          />
        )}
        {showSetPaymentModal && clientIdForPaymentSetup && (
          <SetupPayment
            onClose={() => setShowSetPaymentModal(false)}
            clientId={clientIdForPaymentSetup}
          />
        )}

        <div
          className={styles.statsContainer}
          onClick={() => setShowSidebar(false)}
        >
          {stats.map((stat, index) => (
            <div key={index} className={styles.statCard}>
              <div
                onClick={() =>
                  stat.toUserPermission && navigate("/usersPermissions")
                }
                className={styles.iconWrapper}
              >
                <img src={stat.icon} alt={stat.title} />
              </div>
              {stat.multiple ? (
                stat.multiple.map((item, index) => (
                  <div
                    style={{ paddingRight: "10px" }}
                    className={styles.statContent}
                  >
                    <span className={styles.statTitle}>{item.title}</span>

                    {item.change && (
                      <span
                        className={`${styles.statChange} ${item.isPositive ? styles.positive : styles.negative}`}
                      >
                        {item.isPositive ? (
                          <img src={greenArrow} alt={item.title} />
                        ) : (
                          <img src={redArrow} alt={item.title} />
                        )}
                        {`${item.change}`}
                        <span style={{ color: "#292D32" }}>este mes</span>
                      </span>
                    )}
                    <h2 className={styles.statValue}>
                      {item.value} {item.currency}
                    </h2>
                    {stat.emails && (
                      <span
                        className={`${styles.statChange} ${styles.positive}`}
                      >
                        <MdOutlineMarkEmailRead size={25} color={"#16c098"} />
                        {`${allAccounts?.map((account) => account?.processedEmails?.length).reduce((a, b) => a + b, 0)} Emails procesados`}
                      </span>
                    )}
                  </div>
                ))
              ) : (
                <div className={styles.statContent}>
                  <span className={styles.statTitle}>{stat.title}</span>

                  {stat.change && (
                    <span
                      className={`${styles.statChange} ${stat.isPositive ? styles.positive : styles.negative}`}
                    >
                      {stat.isPositive ? (
                        <img src={greenArrow} alt={stat.title} />
                      ) : (
                        <img src={redArrow} alt={stat.title} />
                      )}
                      {`${stat.change}`}
                      <span style={{ color: "#292D32" }}>este mes</span>
                    </span>
                  )}
                  <h2 className={styles.statValue}>
                    {stat.value} {stat.currency}
                  </h2>
                  {stat.emails && (
                    <span className={`${styles.statChange} ${styles.positive}`}>
                      <MdOutlineMarkEmailRead size={25} color={"#16c098"} />
                      {`${allAccounts?.map((account) => account?.processedEmails?.length).reduce((a, b) => a + b, 0)} Emails procesados`}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className={styles.tableSection}>
          <div className={styles.tableTopContainer}>
            <div className={styles.tableHeaderContainer}>
              <h1 className={styles.tableTitle}>
                Seguimiento y estados{" "}
                {userRedux?.role !== "user" && (
                  <span
                    onClick={() => navigate("/admin/users")}
                    className={styles.changeTabButton}
                  >
                    Ir a usuarios
                  </span>
                )}
              </h1>
              <span className={styles.tableSpan}>Asocidos y sus cuentas</span>
            </div>
            <div className={styles.filters}>
              {/* {userRedux?.role === "superadmin" && (
              <button className={styles.addClientButton}>
                <img src={plus} alt="Add admin" />
                Nuevo Admin
              </button>
            )} */}
              <button
                // onClick={() => navigate("/userSettings")}
                onClick={() => setShowAccountSettings(true)}
                className={styles.addClientButton}
              >
                <img src={plus} alt="Add client" />
                {/* Alta nueva cuenta */}
              </button>
              <div className={styles.filterSearch}>
                <img src={magnify} alt="search" />
                <input
                  type="text"
                  placeholder="Buscar"
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
                {/* <div className={styles.listRight}>
                <img src={listIcon} alt="listIcon" />
              </div> */}
              </div>
              <div className={styles.dropdownContainer}>
                <div
                  className={styles.filterSort}
                  onClick={handleDropdownToggle}
                  ref={dropdownRef}
                >
                  {t("sortBy")} <b>{selectedOption}</b>
                  <FaChevronDown className={styles.chevronIcon} />
                </div>
                {isOpen && (
                  <div className={styles.dropdownOptions}>
                    {options.map((option, index) => (
                      <div
                        key={index}
                        className={styles.dropdownOption}
                        onClick={() => handleOptionClick(option)}
                      >
                        {option}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className={styles.tableContainer}>
            <div className={styles.tableHeader}>
              <span className={styles.columnName}>{t("tableCol1")}</span>
              {/* <span className={styles.columnStatus}>{t("tableCol2")}</span> */}
              <span className={styles.columnTokens}>{t("tableCol4")}</span>
              <span className={styles.columnRecognitions}>
                Documentos
              </span>
              <span className={styles.columnMonth}>
                Mensual
              </span>
              <span className={styles.columnTotal}>
                Total
              </span>
              <span className={styles.columnPay}>
                Pay
              </span>
              {/* <span className={styles.columnPort}>{t("tableCol7")}</span> */}
              {/* <span className={styles.columnActive}>{t("tableCol8")}</span> */}
            </div>
            {filteredAccounts.length > 0 ? (
              filteredAccounts.map((account, index) => (
                <div key={index} className={styles.tableRow}>
                  <span
                    onClick={() => setShowAccountSettings(account)}
                    // onClick={() => checkUserMonthlyPayment(account)}
                    className={styles.columnName}
                  >
                    {account.email || "Not Found"}
                  </span>
               
                  <span className={styles.columnTokens}>
                    <div className={styles.gapDiv}>
                      <img
                        src={openEmail}
                        alt="Email"
                        className={styles.icon}
                      />
                      {account.tokenEmail}
                    </div>
                    <div className={styles.gapDiv}>
                      <img
                        src={circuit}
                        alt="circuit"
                        className={styles.icon}
                      />
                      {account.tokenGPT}
                    </div>
                  </span>
                  <span
                    onClick={() => resetProcessedEmails(account)}
                    className={styles.columnRecognitions}
                  >
                    {account.processedEmails?.length || '0'}
                  </span>
                  <span className={styles.columnMonth}>
                    {parseFloat(account.tokenTotal || 0).toFixed(2)}€
                  </span>
                  <span className={styles.columnTotal}>
                    {parseFloat(account.tokenMonth || 0).toFixed(2)}€
                  </span>
                  <span className={styles.columnPay}>
                    <button onClick={() => handlePay(account._id)}>
                      Pay
                    </button>
                  </span>
                  {/* <span className={styles.columnPort}>{account.port}</span>
                  <span className={styles.columnActive}>
                    <label className={styles.switch}>
                      <input
                        type="checkbox"
                        checked={account.active || false}
                        onChange={() => toggleUserActive(account)}
                      />
                      <span className={styles.slider}></span>
                    </label>
                  </span> */}
                </div>
              ))
            ) : (
              <div className={styles.noResultsMessage}>{t("notResults")}</div>
            )}
          </div>
        </div>
        {showAccountSettings && (
          <AccountSettings
            showAccountSettings={showAccountSettings}
            setShowAccountSettings={setShowAccountSettings}
          />
        )}
      </div>
    </PanelTemplate>
  );
};

export default AccountsDashboard;
