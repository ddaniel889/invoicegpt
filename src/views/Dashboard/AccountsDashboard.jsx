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

import PaginationTables from "./components/PaginationTables/PaginationTables";


const AccountsDashboard = () => {
  const { t } = useTranslation("dashboard");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showAccountSettings, setShowAccountSettings] = useState(false);

  const { accounts, loading, account, totalAccounts, totalValue } = useSelector((state) => state.user);
  const { user: userRedux } = useSelector((state) => state.user);
  const [filteredAccounts, setFilteredAccounts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // const [selectedOption, setSelectedOption] = useState("Todos");
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef(null);

  const options = ["Todos", "Activos", "Emails procesados", "Empresa A-Z"];

  // useEffect(() => {
  //   console.log("ALL CLIENTS", allAccounts);
  // }, [allAccounts]);

  const [stats, setStats] = useState([
    {
      icon: profiles,
      title: "# Clientes",
      value: 0,
      change: "16%",
      isPositive: true,
      toUserPermission: true,
    },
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
    {
      icon: analyticsIcon,
      title: "EUR Generado",
      change: "16%",
      isPositive: true,
      value: 0,
      currency: "EUR",
    }
  ]);

  const [selectedOption, setSelectedOption] = useState({
    "Orden Alfabético": "A-Z", // Subopción predeterminada
    Estado: "Todos", // Subopción predeterminada
    "Moneda Preferida": "USD", // Subopción predeterminada (puedes cambiarla si es necesario)
    "# Transacciones": "Mayor a menos", // Subopción predeterminada
    "Ingresos/Costes": "Ingresos de mayor a menor", // Subopción predeterminada
  });




  useEffect(() => {
    if (!accounts) return;
    let updatedAccounts = [...accounts];

    // if (searchQuery) {
    //   updatedAccounts = updatedAccounts.filter(
    //     (client) =>
    //       client.companyName
    //         ?.toLowerCase()
    //         .includes(searchQuery.toLowerCase()) ||
    //       client.tokenEmail
    //         .split("@")[0]
    //         ?.toLowerCase()
    //         .includes(searchQuery.toLowerCase())
    //   );
    // }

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

    // console.log("updatedAccounts updatedAccounts", updatedAccounts);

    setFilteredAccounts(updatedAccounts);
  }, [accounts, searchQuery, selectedOption]);

  useEffect(() => {
    const renderStats = async () => {
      // let totalValue = 0
      // let totalClient = 0
      let clientPlus = 0
      let clientPro = 0
      let clientEnterprise = 0
      for (const account of accounts) {
        // totalValue += account.tokenMonth || 0
        // totalClient++

        console.log('account.tokenMonth', account.tokenMonth)
        if (account.tokenMonth > 100) {
          clientEnterprise++
        } else if (account.tokenMonth > 50) {
          clientPro++
        } else if (account.tokenMonth > 20) {
          clientPlus++
        }

      }

      const valueMap = {
        0: totalAccounts,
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

    if (accounts?.length) {
      renderStats();
    }
  }, [accounts]);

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


  const handlePay = async () => {
    const response = await dispatch(
      // createPaymentIntent()
    )

    console.log('response pay', response)
    if (response) {

    }
  }


  const [swiped, setSwiped] = useState(false);

  // const [searchTerm, setSearchTerm] = useState("");
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(0);




  useEffect(() => {
    dispatch(getAllAccounts({
      search: searchQuery,
      limit,
      skip: page * limit,
      sortAlpha: selectedOption["Orden Alfabético"], // Ajuste aquí
      statusFilter: selectedOption.Estado,
      sortQuantity: selectedOption.Generado
    }));
    // }, [dispatch]);
  }, [limit, page, searchQuery, selectedOption]);



  return (
    <PanelTemplate setSwiped={setSwiped} swiped={swiped}   customContentTemplate={{
      width: "100vw",
    }}>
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
                        {`${accounts?.map((account) => account?.processedEmails?.length).reduce((a, b) => a + b, 0)} Emails procesados`}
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
                      {`${accounts?.map((account) => account?.processedEmails?.length).reduce((a, b) => a + b, 0)} Emails procesados`}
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

              </h1>
              {/* <span className={styles.tableSpan}>Asocidos y sus cuentas</span> */}
              <PaginationTables
                totalContacts={totalAccounts}
                limit={limit}
                page={page}
                setPage={setPage}
                setLimit={setLimit}
              />

            </div>
            <div>

            </div>
            <div className={styles.filters}>
                <button
                  onClick={() => navigate("/admin/users")}
                  className={styles.changeTabButton}
                >
                  Cobrar
                </button>
              {userRedux?.role !== "user" && (
                <button
                  onClick={() => navigate("/admin/users")}
                  className={styles.changeTabButton}
                >
                  Ir a usuarios
                </button>
              )}
              <button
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
              </div>
              {/* <div className={styles.dropdownContainer}>
                <div
                  className={styles.filterSort}
                  onClick={handleDropdownToggle}
                  ref={dropdownRef}
                >
                  {t("sortBy")}
                   <b>*selectedOption*</b>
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
              </div> */}
            </div>
          </div>
          <div className={styles.tableContainer}>
            <div className={styles.tableHeader}>
              <span className={styles.columnName}>{t("tableCol1")}</span>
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

            </div>
            {filteredAccounts.length > 0 ? (
              filteredAccounts.map((account, index) => (
                <div key={index} className={styles.tableRow}>
                  <span
                    onClick={() => setShowAccountSettings(account)}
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
