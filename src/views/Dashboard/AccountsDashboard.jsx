import React, { useEffect, useRef, useState } from "react";
import styles from "./Dashboard.module.css";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import * as XLSX from "xlsx";
import profilePlus from "./assets/profilePlus.svg";
import circuit from "./assets/circuit.svg";
// import magnify from "./assets/magnify.svg";
import openEmail from "./assets/openEmail.svg";
// import plus from "./assets/plus.svg";
import profiles from "./assets/profiles.svg";
import analyticsIcon from "./assets/analyticsIcon.svg";
import greenArrow from "./assets/greenArrow.svg";
import redArrow from "./assets/redArrow.svg";
// import optionDots from "./assets/optionDots.svg";
import { ReactComponent as DownloadIcon } from "./assets/downloadIconGray.svg";
import KIcon from "./assets/KIcon.svg";
import Button from "./components/Button/Button";
// import emptyImage from "./assets/ImageEmpty.svg";

import { createSetupIntent } from "../../actions/stripe";
import { getStatsPolling } from "../../actions/automate";

import IconProcess from "./assets/icon-process.svg";
import IconTask from "./assets/icon-tasks.svg";
import IconPerformance from "./assets/icon-performance.svg";


import {
  deleteAccount,
  getAllAccounts,
  getBackup,
  getImageAccunt,
  updateAccount,
  updateAcount,
  uploadBackup,
  processBackupImport,
  // createPaymentIntent
} from "../../actions/user";

import { useDispatch, useSelector } from "react-redux";
import { MdOutlineMarkEmailRead } from "react-icons/md";
import Payment from "./screens/AccountSettings/StripeComponents/Payment";
import SetupPayment from "./screens/AccountSettings/StripeComponents/SetupPayment";
import AccountSettings from "./screens/AccountSettings/AccountSettings";
// import { loadStripe } from "@stripe/stripe-js";
// const stripePromise = loadStripe(
//   "pk_test_51RN35zQ4aaP8AJy7HHcwnhM2EqrDNRyPWIohL4cTCQTV7xdeDcKjkYNrcY1yXZeDdcRaUIyupOujuQCgigStxkXZ001iU32eOG"
// );

import { setPaginationSlice } from "../../slices/paginationSlices";
// import PanelTemplate from "./components/PanelTemplate/PanelTemplate";
import PaginationTables from "./components/PaginationTables/PaginationTables";
import SearchIconWithIcon from "./components/SearchIconWithIcon/SearchIconWithIcon";
import FiltersDropdownContainer from "./components/FiltersDropdownContainer/FiltersDropdownContainer";
import DynamicTable from "./components/DynamicTable/DynamicTable";
import OptionsPopup from "./components/OptionsPopup/OptionsPopup";
import DeleteAccountModal from "./components/DeleteAccountModal/DeleteAccountModal";
import DeleteChatAgents from "./components/DeleteChatAgents/DeleteChatAgents";

const AccountsDashboard = () => {
  const { t } = useTranslation("dashboard");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showAccountSettings, setShowAccountSettings] = useState(false);

  const { accounts, loading, account, totalAccounts, totalValue, user } = useSelector(
    (state) => state.user
  );
  const { user: userRedux } = useSelector((state) => state.user);
  const [filteredAccounts, setFilteredAccounts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const { contactLimitSlice, contactPageSlice } = useSelector(
    (state) => state.pagination
  );
  const [limit, setLimit] = useState(
    (contactLimitSlice && contactLimitSlice) || 20
  );
  const [page, setPage] = useState((contactPageSlice && contactPageSlice) || 0);

  const searchInputRef = useRef(null);
  const [localAccounts, setLocalAccounts] = useState([]);
  const [localTotalAccounts, setLocalTotalAccounts] = useState();
  const [showPopupCharge, setShowPopupCharge] = useState(false)

  // useEffect(() => {
  //   const fetchImages = async () => {
  //     if (!accounts?.length) return;
  //     const accountsWithImages = await Promise.all(
  //       accounts.map(async (account) => {
  //         try {
  //           const res = await dispatch(getImageAccunt({ id: account._id }));
  //           const profileImage = res.payload?.profileImage ?? null;
  //           return { ...account, profileImage };
  //         } catch (err) {
  //           console.error(`Error cargando imagen para ${account._id}`, err);
  //           return { ...account, profileImage: null };
  //         }
  //       })
  //     );

  //     setLocalAccounts(accountsWithImages);
  //   };

  //   // fetchImages();
  // }, [accounts]);

  useEffect(() => {
    setLocalTotalAccounts(totalAccounts);
  }, [totalAccounts]);

  const [selectedOption, setSelectedOption] = useState({
    "Orden Alfabético": "A-Z",
    documents: "Mayor a menor",
    contacts: "Mayor a menor",
    assets: "Mayor a menor",
    monthly: "Mayor a menor",
    total: "Mayor a menor",
  });

  const options = [
    {
      name: "Orden Alfabético",
      label: t("alphabeticOrder"),
      subOptions: [
        { display: "A-Z", value: "A-Z" },
        { display: "Z-A", value: "Z-A" },
      ],
    },
    {
      name: "documents",
      label: t("documents"),
      subOptions: [
        { display: t("higherToLower"), value: "Mayor a menor" },
        { display: t("lowerToHigher"), value: "Menor a mayor" },
      ],
    },
    {
      name: "contacts",
      label: t("contacts"),
      subOptions: [
        { display: t("higherToLower"), value: "Mayor a menor" },
        { display: t("lowerToHigher"), value: "Menor a mayor" },
      ],
    },
    {
      name: "assets",
      label: t("assets"),
      subOptions: [
        { display: t("higherToLower"), value: "Mayor a menor" },
        { display: t("lowerToHigher"), value: "Menor a mayor" },
      ],
    },
    // {
    //   name: "monthly",
    //   label: t("monthly"),
    //   subOptions: [
    //     { display: t("higherToLower"), value: "Mayor a menor" },
    //     { display: t("lowerToHigher"), value: "Menor a mayor" },
    //   ]
    // },
    // {
    //   name: "total",
    //   label: t("total"),
    //   subOptions: [
    //     { display: t("higherToLower"), value: "Mayor a menor" },
    //     { display: t("lowerToHigher"), value: "Menor a mayor" },
    //   ]
    // },
  ];




  const [showPaymentModal, setShowPaymentModal] = useState();
  const [showSetPaymentModal, setShowSetPaymentModal] = useState();
  const [clientIdForPaymentSetup, setClientIdForPaymentSetup] = useState();
  const [amountToPay, setAmountToPay] = useState();
  const [selectedFileS3, setSelectedFileS3] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);

  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const [swiped, setSwiped] = useState(false);
  const [allAssetsInfo, setAllAssetsInfo] = useState([]);
  const [accountSelected, setAccountSelected] = useState([]);
  const [accountsInfoSelecteds, setAccountsInfoSelecteds] = useState([])
  const dynamicTableRef = useRef(null);
  const popupButtonRef = useRef([]);


  const [showDeleteAccounts, setShowDeleteAccounts] = useState(false)
  const [showImportModal, setShowImportModal] = useState(false)
  const [backupStats, setBackupStats] = useState(null)
  const [backupData, setBackupData] = useState(null)
  const [importing, setImporting] = useState(false)



  const fn = async () => {
    const response = await dispatch(
      getAllAccounts({
        search: searchTerm,
        limit,
        skip: page * limit,
        sortAlpha: selectedOption["Orden Alfabético"], // Ajuste aquí
        sortDocuments: selectedOption.documents,
        sortContacts: selectedOption.contacts,
        sortAssets: selectedOption.assets,
        sortMontly: selectedOption.monthly,
        sortTotal: selectedOption.total,
      })
    );
    // "Orden Alfabético": "A-Z",
    // "documents": "Mayor a menor",
    // "contacts": "Mayor a menor",
    // "assets": "Mayor a menor",
    // "monthly": "Mayor a menos",
    // "total": "Mayor a menos",
    if (response.payload) {
      setLocalAccounts(response.payload.accounts);
      setLocalTotalAccounts(response.payload.total);
      setFilteredAccounts(response.payload.accounts);

    }
  };

  useEffect(() => {
    fn();
  }, [limit, page, searchTerm, selectedOption]);

  // Atajo de teclado para confirmar importación
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (showImportModal) {
        if (event.key === 'Y' || event.key === 'y') {
          event.preventDefault();
          handleConfirmImport();
        } else if (event.key === 'C' || event.key === 'c') {
          event.preventDefault();
          handleCancelImport();
        }
      }
    };

    if (showImportModal) {
      document.addEventListener('keydown', handleKeyPress);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [showImportModal, backupData]);

  // useEffect(() => {
  //   dispatch(getAllAccounts({
  //     search: searchQuery,
  //     limit,
  //     skip: page * limit,
  //     sortAlpha: selectedOption["Orden Alfabético"], // Ajuste aquí
  //     statusFilter: selectedOption.Estado,
  //     sortQuantity: selectedOption.Generado
  //   }));
  //   // }, [dispatch]);
  // }, [limit, page, searchQuery, selectedOption]);

  const [stats, setStats] = useState([
    {
      icon: IconProcess,
      title: `# Procesos`,
      value: 0,
      // change: "16%",
      // isPositive: true,
      // toUserPermission: true,
    },
    {
      icon: IconTask,
      title: `# Tareas`,
      value: 0,
      // change: "16%",
      // isPositive: true,
      // toUserPermission: true,
    },
    {
      icon: IconPerformance,
      title: `# Rendimiento`,
      value: 0,
      // change: "16%",
      // isPositive: true,
      // toUserPermission: true,
    },
    {
      icon: profiles,
      title: `# ${t("clients")}`,
      value: 0,
      change: "16%",
      isPositive: true,
      toUserPermission: true,
    },
    {
      icon: profilePlus,
      title: `# ${t("plusClients")}`,
      value: 0,
      change: "16%",
      isPositive: false,
    },
    {
      icon: profilePlus,
      title: `# ${t("proClients")}`,
      value: 0,
      change: "16%",
      isPositive: false,
    },
    {
      icon: profilePlus,
      title: `# ${t("enterpriseClients")}`,
      value: 0,
      change: "16%",
      isPositive: false,
    },
    {
      icon: analyticsIcon,
      title: t("eurGenerated"),
      change: "16%",
      isPositive: true,
      value: 0,
      currency: "EUR",
    },
  ]);

  useEffect(() => {
    if (!localAccounts) return;

    setFilteredAccounts(localAccounts);
  }, [localAccounts, searchQuery, selectedOption]);

  useEffect(() => {
    const renderStats = async () => {
      // let totalValue = 0
      // let totalClient = 0
      let clientPlus = 0;
      let clientPro = 0;
      let clientEnterprise = 0;

      for (const account of localAccounts) {
        // totalValue += account.tokenMonth || 0
        // totalClient++

        if (account.tokenMonth > 100) {
          clientEnterprise++;
        } else if (account.tokenMonth > 50) {
          clientPro++;
        } else if (account.tokenMonth > 20) {
          clientPlus++;
        }
      }



      let valueProcessed = 0;
      let valueTasks = 0;
      let valuePerformance = 0;


      const respStatsPolling = await dispatch(getStatsPolling())


      if (respStatsPolling.payload && respStatsPolling.payload.success) {
        valueProcessed = respStatsPolling.payload.metrics.activeProcesses;
        valueTasks = respStatsPolling.payload.metrics.totalTasks;
        valuePerformance = respStatsPolling.payload.metrics.averageLoad;
      }


      const valueMap = {
        0: valueProcessed,
        1: valueTasks,
        2: valuePerformance,
        3: localTotalAccounts,
        4: clientPlus,
        5: clientPro,
        6: clientEnterprise,
        7: totalValue,
      };

      setStats((prevStats) =>
        prevStats.map((stat, index) =>
          valueMap.hasOwnProperty(index)
            ? { ...stat, value: valueMap[index] }
            : stat
        )
      );
    };

    if (localAccounts?.length) {
      renderStats();
    }
    // }, [localAccounts]);
  }, []);

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };


  useEffect(() => {
    if (userRedux) {
      if (userRedux?.role === "user") {
        navigate("/panel");
      }
    }
  }, [userRedux]);

  const handlePay = async () => {
    // createPaymentIntent()
    // alert(2)
    dispatch(createSetupIntent())
  };

  const tableHeaders = [
    { label: t("tableCol1"), key: "tableCol1" },
    { label: t("tableCol4"), key: "monthly" },
    { label: t("referenceCode"), key: "referenceCode" },
    { label: t("documents"), key: "documents" },
    { label: t("contacts"), key: "contacts" },
    { label: t("assets"), key: "assets" },
    { label: t("monthly"), key: "monthly" },
    { label: t("total"), key: "total" },
    // { label: t("pay"), key: "pay" },
  ];

  const handleActions = (e, rowIndex, contact) => {
    e.stopPropagation();
    setSelectedRowIndex(selectedRowIndex === rowIndex ? null : rowIndex);
  };
  const selectAllAccounts = () => {
    if (accountSelected.length === filteredAccounts.length) {
      // Si todos los contactes están seleccionados, limpiar la selección
      setAccountSelected([]);
      setAllAssetsInfo([]);
      setAccountsInfoSelecteds([])
    } else {
      // Si no todos los contactes están seleccionados, agregar todos los índices
      const allAccountIndexes = filteredAccounts.map((account) => account._id); // Crear un arreglo con los índices
      setAllAssetsInfo(filteredAccounts);
      setAccountsInfoSelecteds(filteredAccounts)
      setAccountSelected(allAccountIndexes);
    }
  };

  const toggleSelection = (id) => { };

  const handleClick = (row) => {
    dispatch(
      setPaginationSlice({ contactLimitSlice: limit, contactPageSlice: page })
    );
  };
  const selectAccount = (rowIndex, account) => {
    setAccountSelected((prevItem) => {
      if (prevItem.includes(account._id)) {
        return prevItem.filter((i) => i !== account._id);
      } else {
        return [...prevItem, account._id];
      }
    });
    setAccountsInfoSelecteds([...accountsInfoSelecteds, account])
  };

  const toggleAccountSelection = async () => { };


  const handleDeleteAccount = () => {
    accountSelected.forEach(account => {
      dispatch(deleteAccount({ id: account }));
    });
    setAccountSelected([]);
    setAccountsInfoSelecteds([])
  };

  const handleExportAccount = () => {
    if (!accountsInfoSelecteds || !accountsInfoSelecteds.length) return;


    const formattedData = accountsInfoSelecteds.map(acc => ({
      Nombre: acc.email,
      tokenGPT: acc.tokenGPT,
      referralCode: acc.referralCode,
      documents: acc.docs.length,
      contacts: acc.contacts.length,
      assets: acc.assets.length,
      tokenMonth: acc.tokenMonth,
      tokenTotal: acc.tokenTotal,

    }));

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Cuentas");
    XLSX.writeFile(workbook, "cuentas.xlsx");
  }


  const [imageError, setImageError] = useState(false);


  const renderRow = (row, index, onSelect) => (
    <tr
      key={index}
      className={styles.optionsTr}
      onClick={() => handleClick(row)}
    >
      <td
        style={{
          position: selectedRowIndex === index && "static",
        }}
      >
        <div className={styles.optionsTd}>
          <div className={styles.inputWrapperHover}>
            <input
              type="checkbox"
              name="accountSelected"
              onChange={() => toggleAccountSelection()}
              onClick={(e) => {
                e.stopPropagation(); // Detener la propagación del clic al tr
                selectAccount(index, row);
              }}
              checked={accountSelected.includes(row._id) ? true : false}
            />
            <div className={styles.inputContainer}></div>
          </div>
          {/* <div className={styles.edit}>
            <div
              ref={(el) => (popupButtonRef.current[index] = el)}
              onClick={(e) => handleActions(e, index, row)}
              className={styles.dotsOptions}
            >
              <img src={optionDots} />
            </div>
          </div> */}
        </div>
        {selectedRowIndex === index && (
          <div className={styles.optionsPopupContainer}>
            <OptionsPopup
              style={{
                position: "fixed",
                top:
                  popupButtonRef.current[index].getBoundingClientRect().top +
                  popupButtonRef.current[index].offsetHeight,
                left: popupButtonRef.current[index].getBoundingClientRect()
                  .left,
              }}
              close={() => {
                setSelectedRowIndex(null);
              }}
              options={[
                {
                  label: t("edit"),
                  onClick: () => {
                    handleEditContact();
                    setSelectedRowIndex(null);
                    setSelectedContact(row?.id);
                    setNewContact(false);
                  },
                },
                {
                  label: t("delete"),
                  onClick: (e) => {
                    e.stopPropagation();
                    handleDeleteContact(e, row?._id);
                    setSelectedRowIndex(null);
                  },
                },
              ]}
            />
          </div>
        )}
      </td>
      <td>
        <div className={styles.name}>
          <div className={styles.infoProfilesContainer}>
            <div>
              {row?.profileImage && !imageError ? (
                <img
                  className={styles.profileImage}
                  src={row.profileImage}
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className={styles.initials}>
                  {row?.nombre?.split(" ").map((word) => word[0] || "U")}
                </div>
              )}
            </div>
            <span onClick={() => setShowAccountSettings(row)}>
              {row?.email}
            </span>
          </div>
        </div>
      </td>
      <td>
        <div className={styles.gapDiv}>
          <img src={openEmail} alt="Email" className={styles.icon} />
          {row.tokenEmail}
        </div>
        <div className={styles.gapDiv}>
          <img src={circuit} alt="circuit" className={styles.icon} />
          {row.tokenGPT}
        </div>
      </td>

      <td onClick={() => resetProcessedEmails(row)}>
        {" "}
        {row?.referralCode || ""}
      </td>
      <td onClick={() => resetProcessedEmails(row)}>
        {" "}
        {row?.docs?.length || "0"}
      </td>
      <td onClick={() => resetProcessedEmails(row)}>
        {" "}
        {row?.assets?.length || "0"}
      </td>
      <td onClick={() => resetProcessedEmails(row)}>
        {" "}
        {row?.contacts?.length || "0"}
      </td>
      <td>{parseFloat(row?.tokenTotal || 0).toFixed(2)}€</td>
      <td>{parseFloat(row?.tokenMonth || 0).toFixed(2)}€</td>
      {/* <td>
        <button onClick={() => handlePay(row._id)}>{t("pay")}</button>
      </td> */}
    </tr>
  );
  // {filteredAccounts.length > 0 ? (
  //   filteredAccounts.map((account, index) => (
  //     <div key={index} className={styles.tableRow}>
  //       <span
  //         onClick={() => setShowAccountSettings(account)}
  //         className={styles.columnName}
  //       >
  //         {account.email || t('notFound')}
  //       </span>

  //       <span className={styles.columnTokens}>
  //         <div className={styles.gapDiv}>
  //           <img
  //             src={openEmail}
  //             alt="Email"
  //             className={styles.icon}
  //           />
  //           {account.tokenEmail}
  //         </div>
  //         <div className={styles.gapDiv}>
  //           <img
  //             src={circuit}
  //             alt="circuit"
  //             className={styles.icon}
  //           />
  //           {account.tokenGPT}
  //         </div>
  //       </span>
  //       <span
  //         onClick={() => resetProcessedEmails(account)}
  //         className={styles.columnRecognitions}
  //       >
  //         {account.processedEmails?.length || '0'}
  //       </span>
  //       <span className={styles.columnMonth}>
  //         {parseFloat(account.tokenTotal || 0).toFixed(2)}€
  //       </span>
  //       <span className={styles.columnTotal}>
  //         {parseFloat(account.tokenMonth || 0).toFixed(2)}€
  //       </span>
  //       <span className={styles.columnPay}>
  //         <button onClick={() => handlePay(account._id)}>
  //           {t('pay')}
  //         </button>
  //       </span>
  //     </div>
  //   ))
  // const [fileNameS3, setFileNameS3] = useState(null);

  // const onImportAccount = async () => {
  //   alert(1)

  //   const response = await dispatch(getBackup())

  // }

  const onExportAccount = async () => {
    const response = await dispatch(getBackup())
  }



  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const fileContent = e.target.result;
        const response = await dispatch(uploadBackup(fileContent));

        if (response.payload && response.payload.success) {
          setBackupStats(response.payload.stats);
          setBackupData(response.payload.backupData);
          setShowImportModal(true);
        }
      } catch (error) {
        console.error('Error processing file:', error);
        alert('Error al procesar el archivo');
      }
    };
    reader.readAsText(file);
  };

  const handleConfirmImport = async () => {
    if (!backupData) return;

    setImporting(true);
    try {
      // const response = {}
      const response = await dispatch(processBackupImport(backupData));

      if (response.payload && response.payload.success) {
        // alert('Importación completada exitosamente');
        setShowImportModal(false);
        setBackupStats(null);
        setBackupData(null);
        // Recargar la lista de cuentas
        fn();
      }
    } catch (error) {
      console.error('Error importing backup:', error);
      alert('Error durante la importación');
    } finally {
      setImporting(false);
    }
  };

  const handleCancelImport = () => {
    setShowImportModal(false);
    setBackupStats(null);
    setBackupData(null);
  };

  return (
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



      <div className={styles.tableSection}>
        <div className={styles.tableTopContainer}>
          <div
            className={styles.tableHeaderContainer}
            style={{ alignItems: "normal" }}
          >
            <h1 className={styles.tableTitle}>{t("trackingAndStatuses")} </h1>
            {/* <span className={styles.tableSpan}>Asocidos y sus cuentas</span> */}
            <div className={styles.buttonContainerTableTop}>

              {userRedux?.role !== "user" && (
                <Button
                  // key={index}
                  className={styles.changeTabButton}
                  action={() => navigate("/admin/users")}
                // type={button.type}
                // headerStyle={button.headerStyle}
                >
                  {t("goToUsers")}
                </Button>
              )}

              {userRedux?.role === "superadmin" && (
                <Button
                  // key={index}
                  // action={() => setShowAccountSettings(true)}
                  // type={button.type}
                  className={styles.addClientButton}
                  // action={() => handlePay()}
                  action={() => setShowPopupCharge(true)}
                  headerStyle={{ padding: "11.5px" }}
                >
                  Cobrar
                </Button>
              )}

              {true && (
                <div>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleFileUpload}
                    style={{ display: 'none' }}
                    id="backup-file-input"
                  />
                  <label htmlFor="backup-file-input" style={{ cursor: 'pointer' }}>
                    <Button
                      type="white"
                      action={() => {
                        const fileInput = document.getElementById('backup-file-input');
                        if (fileInput) {
                          fileInput.click();
                        }
                      }}
                      // action={() => setShowImportModal(true)}
                      headerStyle={{ padding: "6px 10px" }}
                    >
                      Importar
                    </Button>
                  </label>
                  <Button
                    type="white"
                    action={() => onExportAccount()}
                    headerStyle={{ padding: "6px 10px" }}
                  >
                    Exportar
                  </Button>
                </div>
              )}

              {accountSelected?.length >= 1 && (
                <>
                  <Button
                    type="white"
                    action={() => setShowDeleteAccounts(true)}
                    headerStyle={{ padding: "6px 10px" }}
                  >
                    {t("delete")}
                  </Button>
                  <Button
                    type="white"
                    action={handleExportAccount}
                    headerStyle={{ padding: "6px 10px" }}
                  >
                    <DownloadIcon />
                  </Button></>
              )}
              {/* <button
                onClick={() => setShowAccountSettings(true)}
                className={styles.addClientButton}
              > */}
              {/* <img src={plus} alt="Add client" /> */}
              {/* Alta nueva cuenta */}
              {/* </button> */}
            </div>
          </div>
          <div></div>
          <div className={styles.filtersTableTop}>
            {localTotalAccounts > 20 && (

              <PaginationTables
                totalData={localTotalAccounts}
                limit={limit}
                page={page}
                setPage={setPage}
                setLimit={setLimit}
              />
            )}

            <div>
              <SearchIconWithIcon
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                ref={searchInputRef}
              >
                <>
                  <div
                    style={{ marginLeft: "5px" }}
                    className={styles.searchIconsWrappers}
                  >
                    <img src={KIcon} alt="kIcon" />
                  </div>
                  <FiltersDropdownContainer
                    setSelectedFilters={setSelectedOption}
                    selectedFilters={selectedOption}
                    options={options}
                  />
                </>
              </SearchIconWithIcon>
              {/* <img src={magnify} alt="search" />
                <input
                  type="text"
                  placeholder={t('placeholder')}
                  value={searchQuery}
                  onChange={handleSearchChange}
                /> */}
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
                        <span style={{ color: "#292D32" }}>
                          {t("thisMonth")}
                        </span>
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
                        {`${localAccounts?.map((account) => account?.processedEmails?.length).reduce((a, b) => a + b, 0)} ${t("processedMails")}`}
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
                      <span style={{ color: "#292D32" }}>{t("thisMonth")}</span>
                    </span>
                  )}
                  <h2 className={styles.statValue}>
                    {stat.value} {stat.currency}
                  </h2>
                  {stat.emails && (
                    <span className={`${styles.statChange} ${styles.positive}`}>
                      <MdOutlineMarkEmailRead size={25} color={"#16c098"} />
                      {`${localAccounts?.map((account) => account?.processedEmails?.length).reduce((a, b) => a + b, 0)} ${t("processedMails")}`}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
        {/* <div className={styles.tableContainer}>
            <div className={styles.tableHeader}>
              <span className={styles.columnName}>{t("tableCol1")}</span>
              <span className={styles.columnTokens}>{t("tableCol4")}</span>
              <span className={styles.columnRecognitions}>
                {t('documents')}
              </span>
              <span className={styles.columnMonth}>
                {t('monthly')}
              </span>
              <span className={styles.columnTotal}>
                {t('total')}
              </span>
              <span className={styles.columnPay}>
                {t('pay')}
              </span>

            </div>
            {filteredAccounts.length > 0 ? (
              filteredAccounts.map((account, index) => (
                <div key={index} className={styles.tableRow}>
                  <span
                    onClick={() => setShowAccountSettings(account)}
                    className={styles.columnName}
                  >
                    {account.email || t('notFound')}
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
                      {t('pay')}
                    </button>
                  </span>
                </div>
              ))
            ) : (
              <div className={styles.noResultsMessage}>{t("notResults")}</div>
            )}
          </div> */}
        <DynamicTable
          columns={tableHeaders}
          ref={dynamicTableRef}
          data={filteredAccounts || []}
          // data={tableData}
          renderRow={renderRow}
          selectedIds={accountSelected}
          onSelectAll={selectAllAccounts}
          onSelect={toggleSelection}
        />
      </div>
      {showPopupCharge &&
        <DeleteChatAgents
          user={user}
          setDeleteChats={setShowPopupCharge}
          handleDeleteCategory={handlePay}
          deleteCategory={""}
          type={'accounts'}
        />}

      {showDeleteAccounts && (
        <DeleteAccountModal
          setShowDeleteAccounts={setShowDeleteAccounts}
          accountSelected={accountSelected}
          user={userRedux}
          setAccountSelected={setAccountSelected}
          setAccountsInfoSelecteds={setAccountsInfoSelecteds}
        />
      )}
      {showAccountSettings && (
        <AccountSettings
          showAccountSettings={showAccountSettings}
          setShowAccountSettings={setShowAccountSettings}
        />
      )}

      {/* Modal de confirmación de importación */}
      {showImportModal && backupStats && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h2 style={{marginBottom: '0px'}}>Confirmar Importación</h2>
            <div className={styles.statsContainerImport}>
              <p><strong>Estadísticas del archivo de backup:</strong></p>
              <ul className={styles.statsContainerImportList}>
                <li>
                  <div>
                    <b> {backupStats.totalUsers} </b>
                    <span>
                      {backupStats.usersWithAutomations}
                    </span>
                  </div>
                  User
                </li>
                {/* <li>Usuarios con automatizaciones: {backupStats.usersWithAutomations}</li> */}
                <li>
                  <div>

                    <b> {backupStats.totalAutomations} </b>
                    <span>
                      {'-'}
                    </span>
                  </div>
                  Auto
                </li>
                {/* <li>Usuarios con autenticaciones: {backupStats.usersWithAuths}</li> */}
                <li>
                  <div>

                    <b> {backupStats.totalAuths} </b>
                    <span>
                      {backupStats.usersWithAuths}
                    </span>
                  </div>
                  Auths
                </li>
              </ul>
            </div>
            <p><strong>¿Desea continuar con la importación?</strong></p>
            <p>Los usuarios existentes no serán modificados, solo se crearán los nuevos.</p>
            <p style={{ fontSize: '12px', color: '#666', fontStyle: 'italic' }}>
              Atajos de teclado: Presiona Y para confirmar, C para cancelar
            </p>
            <div className={styles.modalButtons}>
              <Button
                type="white"
                action={handleCancelImport}
                disabled={importing}
                headerStyle={{ padding: "6px 10px" }}
              >
                Cancelar (C)
              </Button>
              <Button
                action={handleConfirmImport}
                disabled={importing}
                headerStyle={{ padding: "6px 10px" }}
              >
                {importing ? 'Importando...' : 'Confirmar (Y)'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
  // <PanelTemplate
  //   setSwiped={setSwiped}
  //   swiped={swiped}
  //   setSelectedFileS3={setSelectedFileS3}
  //   customContentTemplate={{
  //     width: "100vw",
  //   }}
  //   setFileNameS3={setFileNameS3}
  // >
  // </PanelTemplate>
};

export default AccountsDashboard;
