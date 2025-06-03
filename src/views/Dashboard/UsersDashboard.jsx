import React, { useEffect, useRef, useState } from "react";
import * as XLSX from "xlsx";

import styles from "./Dashboard.module.css";
import style from "./UsersDashboard.module.css";
import userTick from "./assets/profile-tick.svg";
import userPlus from "./assets/userPlus.svg";
import monitor from "./assets/monitor.svg";
import profilePlus from "./assets/profilePlus.svg";
import circuit from "./assets/circuit.svg";
import magnify from "./assets/magnify.svg";
import openEmail from "./assets/openEmail.svg";
import plus from "./assets/plus.svg";
import listIcon from "./assets/listIcon.svg";
import profiles from "./assets/profiles.svg";
import dbIcon from "./assets/dbIcon.svg";
import analyticsIcon from "./assets/analyticsIcon.svg";
import { ReactComponent as EyePassword } from "./assets/eyePassword.svg";
import { ReactComponent as EyePasswordSlash } from "./assets/eyePasswordSlash.svg";
import monitorIcon from "./assets/monitorIcon.svg";
import greenArrow from "./assets/greenArrow.svg";
import { ReactComponent as DownloadIcon } from "./assets/downloadIconGray.svg";
import redArrow from "./assets/redArrow.svg";
import SearchIconWithIcon from "./components/SearchIconWithIcon/SearchIconWithIcon";
import KIcon from "./assets/KIcon.svg";
import FiltersDropdownContainer from "./components/FiltersDropdownContainer/FiltersDropdownContainer";
import DynamicTable from "./components/DynamicTable/DynamicTable";
import Button from "./components/Button/Button";

import PanelTemplate from "./components/PanelTemplate/PanelTemplate";

import PaginationTables from "./components/PaginationTables/PaginationTables";

import { useNavigate } from "react-router-dom";
import {
  deleteAccount,
  // getAllClients,
  getAllAccounts,
  getImageAccunt,
  updateAccount,
  // goAutomate,
  // updateAccount,
} from "../../actions/user";
import { useDispatch, useSelector } from "react-redux";

import { MdOutlineMarkEmailRead } from "react-icons/md";
import Payment from "./screens/AccountSettings/StripeComponents/Payment";
import { getPreviousPaymentDate, hasDatePassed } from "./utils/constants";
import { Elements } from "@stripe/react-stripe-js";
import SetupPayment from "./screens/AccountSettings/StripeComponents/SetupPayment";
import { loadStripe } from "@stripe/stripe-js";
import AccountSettings from "./screens/AccountSettings/AccountSettings";

import { useTranslation } from "react-i18next";
import AddAdminModal from "./components/AddAdminModal/AddAdminModal";
import DeleteAccountModal from "./components/DeleteAccountModal/DeleteAccountModal";
const UsersDashboard = () => {
  const { t } = useTranslation("dashboard");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showAccountSettings, setShowAccountSettings] = useState(false);

  const {
    user: userData,
    accounts,
    loading,
    totalAccounts,
  } = useSelector((state) => state.user);
  // const { user: userData } = useSelector((state) => state.user);
  const { userAutomations } = useSelector((state) => state.automate);
  const [filteredAccounts, setFilteredAccounts] = useState([]); // Store filtered and sorted clients
  const [searchQuery, setSearchQuery] = useState(""); // Store search query
  const [accountSelected, setAccountSelected] = useState([]);
  const [selectedRowIndex, setSelectedRowIndex] = useState(null);
  const [accountsInfoSelecteds, setAccountsInfoSelecteds] = useState([]);

  const [isOpen, setIsOpen] = useState(false);
  const [showAddAdminModal, setShowAddAdminModal] = useState(false);

  const [selectedOption, setSelectedOption] = useState({
    "Orden Alfabético": "A-Z",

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
    // {
    //   name: "documents",
    //   label: t("documents"),
    //   subOptions: [
    //     { display: t("higherToLower"), value: "Mayor a menor" },
    //     { display: t("lowerToHigher"), value: "Menor a mayor" },
    //   ],
    // },

  ];

  const stats = [
    {
      key: "users",
      icon: profiles,
      title: `# ${t("users")}`,
      value: totalAccounts,
      change: "16%",

      isPositive: true,
      toUserPermission: true,
    },
    {
      key: "usersStatistics",
      icon: profilePlus,
      multiple: [
        {
          title: `# ${t("plusUsers")}`,
          value: 0,
          change: "1%",
          isPositive: false,
        },
        {
          title: `# ${t("proUsers")}`,
          value: 0,
          change: "1%",
          isPositive: false,
        },
        {
          title: `# ${t("enterpriseUsers")}`,
          value: 0,
          change: "1%",
          isPositive: false,
        },
      ],
    },
    {
      key: "recognitions",
      icon: monitorIcon,
      title: `# ${t("recognitions")}`,
      value: 0,
      change: "16%",
      isPositive: false,
    },
    {
      key: "income",
      icon: analyticsIcon,
      title: t("eurGenerated"),
      change: "16%",
      isPositive: true,
      value: 0,
      currency: "EUR",
    },
    {
      key: "storage",
      icon: dbIcon,
      title: "# GB",
      change: "16%",
      isPositive: true,
      value: 0,
      currency: "TB",
    },
  ];

  useEffect(() => {
    if (userData) {
      if (userData?.role === "user") {
        navigate("/admin/chat");
      }
    }
  }, [userData]);

  // useEffect(() => {
  //   console.log("userAutomations", userAutomations);
  // }, [userAutomations]);

  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(0);

  useEffect(() => {
    dispatch(
      getAllAccounts({
        search: searchQuery,
        limit,
        skip: page * limit,
        sortAlpha: selectedOption["Orden Alfabético"], // Ajuste aquí
 
      })
    );
    // dispatch(getAllUsers());
  }, [limit, page, searchQuery, selectedOption]);

  useEffect(() => {
    let updatedAccounts = [...accounts];

    // if (searchQuery) {
    //   updatedAccounts = updatedAccounts.filter((account) =>
    //     account.email?.toLowerCase().includes(searchQuery.toLowerCase())
    //   );
    // }

    // switch (selectedOption) {
    //   case "Empresa A-Z":
    //     updatedAccounts = updatedAccounts.sort((a, b) =>
    //       (a.email || "").localeCompare(b.email || "")
    //     );
    //     break;
    //   case "Rol":
    //     updatedAccounts = updatedAccounts.sort((a, b) =>
    //       (a.role || "").localeCompare(b.role || "")
    //     );
    //     break;
    //   case "Pin":
    //     updatedAccounts = updatedAccounts.sort((a, b) =>
    //       (a.pin || "").localeCompare(b.pin || "")
    //     );
    //     break;
    //   default:
    //     break;
    // }

    const fetchImages = async () => {
      if (!accounts?.length) return;
  console.log('imagenes desde front')
      const accountsWithImages = await Promise.all(
        accounts.map(async (account) => {
          try {
            const res = await dispatch(getImageAccunt({ id: account._id }));
            const profileImage = res.payload?.profileImage ?? null;
            return { ...account, profileImage };
          } catch (err) {
            console.error(`Error cargando imagen para ${account._id}`, err);
            return { ...account, profileImage: null };
          }
        })
      );
  
      setFilteredAccounts(accountsWithImages);
    };
  
    fetchImages();
    // setFilteredAccounts(accounts);
  }, [accounts, searchQuery, selectedOption]);

  const selectAllAccounts = () => {
    if (accountSelected.length === accounts.filter(account => account.role !== "user").length) {
      // Si todos los contactes están seleccionados, limpiar la selección
      setAccountSelected([]);
      setAccountsInfoSelecteds([])
    } else {
      
      // Si no todos los contactes están seleccionados, agregar todos los índices
      const allAccountIndexes = accounts.filter(account => account.role !== "user").map((account) => account._id); // Crear un arreglo con los índices
      console.log(allAccountIndexes);
      setAccountsInfoSelecteds(accounts)
      setAccountSelected(allAccountIndexes);
    }
  };

  const toggleSelection = (id) => {};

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

  const [showDeleteAccounts,setShowDeleteAccounts] = useState(false)

  const handleDeleteAccount = () => {
    accountSelected.forEach(account => {
      console.log('cuentas a eliminar',account)
      dispatch(deleteAccount({ id: account }));
    });
    setAccountSelected([]);
    setAccountsInfoSelecteds([])
  };
  
  const handleExportAccount= () => {
    if (!accountsInfoSelecteds || !accountsInfoSelecteds.length) return;

    // const formattedData = accountsInfoSelecteds.map(acc => {
    //   console.log('accaccacc',acc)
    // })
    const formattedData = accountsInfoSelecteds.map(acc => ({
      Nombre: acc.email,
      PIN: acc.PIN,
      role: acc.role,
 
      
    }));
  
    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
  
    XLSX.utils.book_append_sheet(workbook, worksheet, "Cuentas");
    XLSX.writeFile(workbook, "cuentas.xlsx");
  }

  const toggleAccountSelection = async (accountId) => {};

  // useEffect(() => {
  //   // Función para obtener los datos filtrados y ordenados del backend
  //   const fetchFilteredAccounts = async () => {
  //     try {
  //       const queryParams = new URLSearchParams({
  //         search: searchQuery || "",
  //         sortBy: selectedOption || "",
  //       });

  //       const response = await fetch(`/api/accounts/filter?${queryParams}`);
  //       const data = await response.json();

  //       setAllAccounts(data);
  //     } catch (error) {
  //       console.error("Error fetching filtered accounts:", error);
  //     }
  //   };

  //   // fetchFilteredAccounts();
  // }, [searchQuery, selectedOption]);

  const handleDropdownToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const toggleUserActive = (user) => {
    dispatch(
      updateAccount({
        data:{
          accountId: account.id,
          toUpdate: { active: !account.active },
        }
      })
    );
    // if (!user.active) {
    //   dispatch(
    //     goAutomate({
    //       userId: user?.id || "randomId",
    //       email: user.tokenEmail,
    //       password: user.tokenPassword,
    //       query: user.emailQueries,
    //       tokenGpt: user.tokenGPT,
    //       logs: user.processedEmails,
    //       ftpData: {
    //         host: user.host,
    //         port: user.port,
    //         user: user.tokenUser,
    //         password: user.tokenUserPassword,
    //       },
    //     })
    //   );
    // }
  };

  // const resetProcessedEmails = (user) => {
  //   dispatch(
  //     updateAccount({
  //       data:{
  //         accountId: user.id,
  //         toUpdate: { processedEmails: ["reset"] },
  //       }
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

  useEffect(() => {
    console.log("showPaymentModal changed to", showPaymentModal);
  }, [showPaymentModal]);
  const [showSidebar, setShowSidebar] = useState(false);

  const [userOptions, setUserOptions] = useState({});
  const [openRoleDropdown, setOpenRoleDropdown] = useState(null); // Track open dropdown by user ID
  const dropdownRoleRef = useRef(null);

  const roleOptions = ["user", "admin", "superadmin"];

  // Fetch all users on mount
  // useEffect(() => {
  //   dispatch(getAllAccounts());
  // }, [dispatch]);

  // Initialize userOptions with user roles
  // useEffect(() => {
  //   const initialOptions = {};
  //   allAccounts.forEach((account) => {
  //     initialOptions[account.id] = account.role || "user"; // Default to 'user' if role is not defined
  //   });
  //   setUserOptions(initialOptions);
  // }, [allAccounts]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        dropdownRoleRef.current &&
        !dropdownRoleRef.current.contains(event.target)
      ) {
        setOpenRoleDropdown(null); // Close dropdown
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const handleRoleDropdownToggle = (userId) => {
    setOpenRoleDropdown((prev) => (prev === userId ? null : userId));
  };

  const handleRoleOptionClick = (userId, option) => {
    setUserOptions((prevOptions) => ({
      ...prevOptions,
      [userId]: option,
    }));
    setOpenRoleDropdown(false);
    console.log(`Updated role for user ${userId}: ${option}`);
    dispatch(updateUser({ userId, toUpdate: { role: option } }));
  };

  if (!userData) return null;

  const [swiped, setSwiped] = useState(false);

  const [account, setAccount] = useState(null);

useEffect(() => {
  console.log('actualizando userData')
  setAccount(account);
  console.log(`accounts actualizados:`,accounts)
  dispatch(
    getAllAccounts({
      search: searchQuery,
      limit,
      skip: page * limit,
      sortAlpha: selectedOption["Orden Alfabético"], // Ajuste aquí

    })
  );
  setFilteredAccounts(accounts);
}, [userData])



  const handleOpenAccount = (account) => {
    console.log("account", account);
    setAccount(account);
    setShowAddAdminModal(true);
  };

  const [selectedFileS3, setSelectedFileS3] = useState(null);
  const searchInputRef = useRef(null);
  const tableHeaders = [
    { label: t("companyName"), key: "companyName" },
    { label: t("pin"), key: "pin" },
    { label: t("contact"), key: "contact" },
    { label: t("password"), key: "password" },
    { label: t("email"), key: "email" },
    { label: t("rol"), key: "rol" },
  ];
  const dynamicTableRef = useRef(null);
  const popupButtonRef = useRef([]);
  const PasswordCell = ({ password }) => {
    const [show, setShow] = useState(false);
  
    if (!password) return <td>-</td>;
  
    return (
      <td className={style.PasswordCell}>
        {show ? password : "*".repeat(password.length)}
        <button className={style.eyeButton} onClick={(e) => {
          e.stopPropagation()
          setShow(!show)
        }} >
           {show ? (
              <EyePassword className={style.eye} />
            ) : (
              <EyePasswordSlash className={style.eye} />
            )}
        </button>
      </td>
    );
  };


  const [imageError, setImageError] = useState(false);


  const renderRow = (row, index, onSelect) => (
    <tr
      key={index}
      className={styles.optionsTr}
      onClick={() => handleOpenAccount(row)}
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
              onChange={() => toggleAccountSelection(row?.id)}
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

      <td>    <div className={styles.name}>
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
        </div></td>

      <td> {row?.pin || "-"}</td>
      <td>{row?.email || "-"}</td>
      <td>{row?.password || "-"}</td>
      <PasswordCell password={row?.password}/>
      <td className={style.columnContact}>{row.email || "-"}</td>
      <td>{row?.role || "-"}</td>
      {/* {row.email === userData.email ? (
        <td style={{ cursor: "default" }} className={style.filterSort}>
          <b>{row.role}</b>
        </td>
      ) : userData.role !== "user" ? (
        <td
          className={style.filterSort}
          onClick={() => handleRoleDropdownToggle(row.id)}
        >
          <b>{userOptions[row.id]}</b>
          <FaChevronDown className={style.chevronIcon} />
          {openRoleDropdown === row.id && (
            <div ref={dropdownRoleRef} className={style.dropdownOptions}>
              {roleOptions.map((option, index) => (
                <div
                  key={option}
                  className={style.dropdownOption}
                  onClick={() => handleRoleOptionClick(row.id, option)}
                  style={{
                    borderBottom: index === roleOptions.length - 1 && "none",
                  }}
                >
                  {option}
                </div>
              ))}
            </div>
          )}
        </td>
      ) : (
        <td className={style.filterSort}>{row.role}</td>
      )} */}
    </tr>
  );
  const [fileNameS3, setFileNameS3] = useState(null);
  return (
    <PanelTemplate
      setSwiped={setSwiped}
      swiped={swiped}
      setSelectedFileS3={setSelectedFileS3}
      customContentTemplate={{
        width: "100vw",
      }}
      setFileNameS3={setFileNameS3}
    >
      <div className={styles.container} onClick={() => setShowSidebar(false)}>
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

        <div className={styles.statsContainer}>
          {stats.map((stat) => (
            <div key={stat.key} className={styles.statCard}>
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
                        {`${allClients?.map((client) => client?.processedEmails?.length).reduce((a, b) => a + b, 0)} ${t("processedMails")}`}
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
                      {`${allClients?.map((client) => client?.processedEmails?.length).reduce((a, b) => a + b, 0)} ${t("processedMails")}`}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className={style.contentContainer}>
          <div className={styles.tableTopContainer}>
            <div className={styles.tableHeaderContainer}>
              <h1 className={styles.tableTitle}>{t("usersAndPermissions")} </h1>
              {/* <span className={styles.tableSpan}>Todos los usuarios</span> */}

              <div className={styles.filters}>
                {userData?.role === "superadmin" && (
                  <Button
                    action={() => {
                      setAccount(null);
                      setShowAddAdminModal(true);
                    }}
                    headerStyle={{ padding: "11.5px" }}
                  >
                    <img src={plus} alt="Add admin" />
                    {/* Nuevo Admin */}
                  </Button>
                )}
                     <Button
                    // key={index}
                    className={styles.changeTabButton}
                    action={() => navigate("/admin/accounts")}
                    // type={button.type}
                    // headerStyle={button.headerStyle}
                  >
                                      {t("goToClients")}

                  </Button>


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
                {/* <div className={styles.dropdownContainer}>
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
              </div> */}
              </div>
            </div>
            <div className={style.filterTableTop}>
              {totalAccounts >20&& (

                <PaginationTables
                totalData={totalAccounts}
                limit={limit}
                page={page}
                setPage={setPage}
                setLimit={setLimit}
                />
              )}
              <SearchIconWithIcon
                searchTerm={searchQuery}
                setSearchTerm={setSearchQuery}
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

            {/* <div className={styles.filterSearch}>
                <img src={magnify} alt="search" />
                <input
                  type="text"
                  placeholder="Buscar"
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
              </div> */}
          </div>
          <div className={style.tableContainer}>
            <DynamicTable
              columns={tableHeaders}
              ref={dynamicTableRef}
              data={(filteredAccounts || []).filter(account => account.role !== "user")}
              // data={tableData}
              renderRow={renderRow}
              selectedIds={accountSelected}
              onSelectAll={selectAllAccounts}
              onSelect={toggleSelection}
            />
            {/* <div className={styles.tableHeader}>
              <span style={{ flex: 0.242 }} className={style.columnName}>
                {t("companyName")}
              </span>
              <span className={style.columnPin}>{t("pin")}</span>
              <span className={style.columnContact}>{t("contact")}</span>
              <span className={style.columnPassword}>{t("password")}</span>
              <span className={style.columnEmail}>{t("email")}</span>
              <span className={style.columnRole}>{t("rol")}</span>
            </div> */}
            {/* {filteredAccounts.filter((account) => account.role !== "user")
              .length > 0 ? (
              filteredAccounts
                .filter((account) => account.role !== "user")
                .map((account) => (
                  <div
                    key={account.id}
                    className={style.tableRow}
                    onClick={() => handleOpenAccount(account)}
                  >
                    <span className={style.columnName}>
                      {account.email || "-"}
                    </span>
                    <span className={style.columnPin}>
                      {account.pin || "-"}
                    </span>
                    <span className={style.columnContact}>
                      {account.email || "-"}
                    </span>
                    <span className={style.columnPassword}>-</span>
                    <span className={style.columnEmail}>{account.email}</span>
                    {account.email === userData.email ? (
                      <span
                        style={{ cursor: "default" }}
                        className={style.filterSort}
                      >
                        <b>{account.role}</b>
                      </span>
                    ) : userData.role !== "user" ? (
                      <div
                        className={style.filterSort}
                        onClick={() => handleRoleDropdownToggle(account.id)}
                      >
                        <b>{userOptions[account.id]}</b>
                        <FaChevronDown className={style.chevronIcon} />
                        {openRoleDropdown === account.id && (
                          <div
                            ref={dropdownRoleRef}
                            className={style.dropdownOptions}
                          >
                            {roleOptions.map((option, index) => (
                              <div
                                key={option}
                                className={style.dropdownOption}
                                onClick={() =>
                                  handleRoleOptionClick(account.id, option)
                                }
                                style={{
                                  borderBottom:
                                    index === roleOptions.length - 1 && "none",
                                }}
                              >
                                {option}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className={style.filterSort}>{account.role}</span>
                    )}
                  </div>
                ))
            ) : (
              <div className={styles.noResultsMessage}>{t("notResults")}</div>
            )} */}
          </div>
        </div>
        {showAccountSettings && (
          <AccountSettings
            showUserSettings={showAccountSettings}
            setShowUserSettings={setShowAccountSettings}
          />
        )}
      </div>

      {showDeleteAccounts && (
          <DeleteAccountModal
          setShowDeleteAccounts={setShowDeleteAccounts}
          accountSelected={accountSelected}
          user={userData}
          setAccountSelected={setAccountSelected}
          setAccountsInfoSelecteds={setAccountsInfoSelecteds}
          />
        )}
      {showAddAdminModal && (
        <AddAdminModal
          onClose={() => setShowAddAdminModal(false)}
          account={account}
        />
      )}
    </PanelTemplate>
  );
};

export default UsersDashboard;
