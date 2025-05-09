import React, { useState, useRef, useEffect } from "react";
import PanelTemplate from "../../components/PanelTemplate/PanelTemplate";
import styles from "./NotificationsView.module.css";
import NotificationComponent from "../../components/NotificationComponent/NotificationComponent";
import { useDispatch } from "react-redux";
import { getAllNotifications } from "@src/actions/user";
import ClientsHeader from "../../components/ClientsHeader/ClientsHeader";
import KIcon from "../../assets/KIcon.svg";
import FiltersDropdownContainer from "../../components/FiltersDropdownContainer/FiltersDropdownContainer";
import { useTranslation } from "react-i18next";
import PaginationTables from "../../components/PaginationTables/PaginationTables";
import SkeletonScreen from "../../components/SkeletonScreen/SkeletonScreen";
import { deleteNotification } from "../../../../actions/user";
import Button from "../../components/Button/Button";

const ButtonsOptions = ({ option, index }) => {
  const { t } = useTranslation("ArticlesTransactions");

  const shareOption = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: t("shareDocument"),
          text: t("lookThisDocument"),
          url: window.location.href,
        });
      } else {
        alert(t("notAvailableThisDevice"));
      }
    } catch (error) {
      console.error("Error al compartir:", error);
    }
  };

  const handleClick = (value) => {
    switch (value) {
      case "Reenviar":
        alert(1);
        break;
      case "Responder":
        alert(1);
        break;
      case "Compartir":
        shareOption();
        break;
      case "Ver Email":
        alert(1);
        break;
    }
  };
  return (
    <button
      onClick={() => handleClick(option)}
      key={index}
      style={{
        color: option === "Reenviar" ? "#7B7575" : "#04614b",
        textDecoration: option === "Ver Email" && "underline",
      }}
    >
      {option}
    </button>
  );
};

const NotificationsView = () => {
  const { t } = useTranslation("ArticlesTransactions");

  const dispatch = useDispatch();

  // const [unreadEmails, setUnreadEmails] = useState(true);
  const [expandedNotifications, setExpandedNotifications] = useState({});
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setPage(0);
  }, [limit]);

  const toggleNotification = (id) => {
    setExpandedNotifications((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const [notifications, setNotifications] = useState([]);

  console.log("estas son las notificaciones", notifications);

  const [selectedOption, setSelectedOption] = useState({
    "Orden Alfabético": "A-Z", // Valor predeterminado para "Orden Alfabético"
    Estado: "Todos", // Valor predeterminado para "Estado"
    Generado: "Todos", // Valor predeterminado para "Generado"
    Contacto: "Contacto 1", // Valor predeterminado para "Contacto"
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
      name: "Estado",
      label: t("status"),
      subOptions: [
        { display: t("all"), value: "Todos" },
        { display: t("approved"), value: "Aprobados" },
        { display: t("notApproved"), value: "No aprobados" },
        { display: t("paid"), value: "Pagados" },
        { display: t("pending"), value: "Pendiente" },
        { display: t("defaulted"), value: "Incumplidos" },
        { display: t("expired"), value: "Vencido" },
        { display: t("cancelled"), value: "Anulados" },
      ],
    },
    {
      name: "Generado",
      label: t("generated"),
      subOptions: [
        { display: t("higherToLower"), value: "Mayor a menos" },
        { display: t("lowerToHigher"), value: "Menor a mayor" },
      ],
    },
    {
      name: "Contacto",
      label: t("contact"),
      subOptions: [
        { display: t("higherToLower"), value: "Mayor a menos" },
        { display: t("lowerToHigher"), value: "Menor a mayor" },
      ],
    },
  ];

  useEffect(() => {
    console.log("entra al use effect");
    const fn = async () => {
      console.log("entra al fn");
      const response = await dispatch(
        getAllNotifications({
          // search: searchTerm,
          limit,
          skip: page * limit,
          sortAlpha: selectedOption["Orden Alfabético"], // Ajuste aquí
          statusFilter: selectedOption.Estado,
          sortQuantity: selectedOption.Generado,
        })
      );
      // setNotifications(notifications);
      console.log("NOTIFICATIONS", response);
      if (response.payload.success) {
        setNotifications(response.payload.notification.docs);
        setTotal(response.payload.total.docs);
      }
    };

    fn();
  }, []);
  const [swiped, setSwiped] = useState(false);

  const searchInputRef = useRef(null);

  const getAllNotificationsFn = async () => {
    const response = await dispatch(
      getAllNotifications({
        // search: searchTerm,
        limit,
        skip: page * limit,
        sortAlpha: selectedOption["Orden Alfabético"], // Ajuste aquí
        statusFilter: selectedOption.Estado,
        sortQuantity: selectedOption.Generado,
      })
    );
    console.log("NOTIFICATIONS", response);
    if (response.payload.success) {
      setNotifications(response.payload.notification.docs);
    }
  };
  useEffect(() => {
    // dispatch(getAllContacts({ search: searchTerm, limit, skip: page * limit }));

    getAllNotificationsFn();

    // setContacts(data.contacts);
    // setTotalPages(data.pages);
  }, [limit, page, selectedOption]);

  const [selectedFileS3, setSelectedFileS3] = useState(null);
  return (
    <PanelTemplate
      setSwiped={setSwiped}
      swiped={swiped}
      setSelectedFileS3={setSelectedFileS3}
    >
      <div
        className={styles.container}
        // style={{
        //   display: 'flex',
        //   flexDirection: 'column'
        // }}
      >
        <ClientsHeader
          title={`${t("notificationManagement")} (${notifications.length})`}
          ref={searchInputRef}
          additionalInfo={
            <>
              <PaginationTables
                totalData={total.length}
                limit={limit}
                page={page}
                setPage={setPage}
                setLimit={setLimit}
              />
            </>
          }
          buttons={
            [
              // {
              //   label: (
              //     <>
              //       <img src={plusIcon} alt="Nuevo cliente" />
              //       Nuevo Activo
              //     </>
              //   ),
              //   onClick: () => {
              //     setCreatingBill(false);
              //     setShowNewClient(true);
              //     setNewContact(true);
              //   },
              // },
              // {
              //   label: <DownloadIcon />,
              //   headerStyle: { padding: "6px 10px" },
              //   type: "white",
              //   onClick: () => setShowImportAssets(true),
              // },
              // {
              //   label: <DownloadIcon />,
              //   headerStyle: { padding: "6px 10px" },
              //   type: "white",
              //   onClick: () => console.log("Importar datos"),
              // },
            ]
          }
          searchProps={
            {
              // searchTerm={searchTerm}
              // setSearchTerm={setSearchTerm}
              // iconRight={pencilSquareIcon}
              // classNameIconRight={styles.searchContainerL}
              // onClickIconRight={() => setIsFilterOpen(true)}
            }
          }
          searchChildren={
            <>
                <Button
                  // className={styles.delete}
                  headerStyle={{ padding: "0px 10px" }}
                  type="white"
                  action={async (e) => {
                    e.stopPropagation();
                  
                    const nonPayNotifications = notifications.filter(noti => noti.type !== "payNoti");
                  
                    for (const noti of nonPayNotifications) {
                      await dispatch(deleteNotification({ notification: noti }));
                    }
                  
                    getAllNotificationsFn();
                  }}
                  
                >
                  {t("delete")}
                </Button>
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
          }
        />
        {notifications.length > 0 && (
          <div className={styles.notificationCoontainer}>
            {notifications.map((notification) => (
              <NotificationComponent
                key={notification.id}
                handleHeaderClick={() => toggleNotification(notification.id)}
                isActive={expandedNotifications[notification.id]}
                data={notification}
                type="document"
                getAllNotificationsFn={getAllNotificationsFn}
              />
            ))}
          </div>
        )}

        {notifications.length === 0 && (
          <SkeletonScreen
            labelText={t("noNotification")}
            helperText={t("configureYourNotification")}
            showInput={true}
            enableLabelClick={false}
          />
          // <div className={styles.noNotifications}>
          //   <span>
          //     {t('noNotification')}
          //     <br />
          //     {t('configureYourNotification')}
          //   </span>
          // </div>
        )}
      </div>
    </PanelTemplate>
  );
};

export default NotificationsView;
