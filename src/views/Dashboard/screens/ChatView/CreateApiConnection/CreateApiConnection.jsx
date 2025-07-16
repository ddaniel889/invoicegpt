import React, { useRef, useState } from "react";
import styles from "./CreateApiConnection.module.css";
import { ReactComponent as IconFacturaGPT } from "../../../assets/FacturaLogoIconGreen.svg";
import { useTranslation } from "react-i18next";
import Button from "../../../components/Button/Button";
import SearchIconWithIcon from "../../../components/SearchIconWithIcon/SearchIconWithIcon";
import KIcon from "../../../assets/KIcon.svg";
import { ReactComponent as Outlook } from "../../../assets/outlook-icon.svg";
import { ReactComponent as GoogleDrive } from "../../../assets/drive-icon.svg";
import { ReactComponent as Gmail } from "../../../assets/gmail-icon.svg";
import { ReactComponent as Stripe } from "../../../assets/stripePurple.svg";
import { ReactComponent as GoogleMeet } from "../../../assets/googleMeet-icon.svg";
import { ReactComponent as OneDrive } from "../../../assets/onedrive-icon.svg";
import { ReactComponent as Dropbox } from "../../../assets/dropbox-icon.svg";
import { ReactComponent as Whatsapp } from "../../../assets/whatsappIcon.svg";
import { ReactComponent as GoogleCalendar } from "../../../assets/GoogleCalenar-icon.svg";
import { ReactComponent as Teams } from "../../../assets/MicrosoftTeams-icon.svg";
import { ReactComponent as SearchIcon } from "../../../assets/searchGray.svg";
import { ReactComponent as WarningBlackIcon } from "../../../assets/WarningBlackIcon.svg";
import { ReactComponent as PencilEdit } from "../../../assets/pencilEdit.svg";
import { ReactComponent as TestingEndpointIcon } from "../../../assets/TestingEndpointIcon.svg";

const CreateApiConnection = () => {
  const [step, setStep] = useState(1);
  const [t] = useTranslation();

  const [describeTaskValue, setDescribeTaskValue] = useState("");
  const [searchEndpoint, setSearchEndpoint] = useState("");
  const searchInputRef = useRef(null);
  const [selectedService, setSelectedService] = useState("");

  const services = [
    {
      name: "Outlook",
      icon: <Outlook />,
    },
    {
      name: "googleDrive",
      icon: <GoogleDrive />,
    },
    {
      name: "gmaiil",
      icon: <Gmail />,
    },
    {
      name: "stripe",
      icon: <Stripe />,
    },
    {
      name: "googleMeet",
      icon: <GoogleMeet />,
    },
    {
      name: "oneDrive",
      icon: <OneDrive />,
    },
    {
      name: "dropbox",
      icon: <Dropbox />,
    },
    {
      name: "whatsapp",
      icon: <Whatsapp />,
    },
    {
      name: "googleCalendar",
      icon: <GoogleCalendar />,
    },
    {
      name: "googleTeam",
      icon: <Teams />,
    },
  ];

  return (
    <div className={styles.CreateApiConnectionContainer}>
      {step == 1 && (
        <div className={styles.step1Container}>
          <div className={styles.nameIconFactura}>
            <IconFacturaGPT className={styles.IconFacturaGPT} />
            <p>
              {t("createWith")} <strong>FacturaGPT</strong>
            </p>
          </div>
          <textarea
            onChange={(e) => setDescribeTaskValue(e.target.value)}
            value={describeTaskValue}
            placeholder={t("describeAutomate")}
          />
          <Button action={() => setStep(2)}>{t("generateWorkflow")}</Button>
        </div>
      )}
      {step == 2 && (
        <div style={{ height: "100%" }}>
          <textarea placeholder={t("whatAutomationWantCreate")}></textarea>
          <SearchIconWithIcon
            searchTerm={searchEndpoint}
            setSearchTerm={setSearchEndpoint}
            ref={searchInputRef}
            placeholder={t("searchApi")}
          >
            <>
              <div
                style={{ marginLeft: "5px" }}
                className={styles.searchIconsWrappers}
              >
                <img src={KIcon} alt="kIcon" />
              </div>
              {/* <FiltersDropdownContainer
                    setSelectedFilters={setSelectedOption}
                    selectedFilters={selectedOption}
                    options={options}
                    setLastSelectedOption={setLastSelectedOption}
                  /> */}
            </>
          </SearchIconWithIcon>
          <span className={styles.noConnection}>
            {t("noDetectedConnection")}
          </span>

          <div className={styles.servicesContainer}>
            {services.map((service, index) => (
              <div
                key={index}
                className={`${styles.serviceItem} ${selectedService == service.name && styles.activeService}`}
                onClick={() => setSelectedService(service.name)}
              >
                {service.icon}
                {/* <span>{service.name}</span> */}
              </div>
            ))}
          </div>

          <Button action={() => setStep(3)}>{t("goToProducction")}</Button>
        </div>
      )}
      {step == 3 && (
        <div className={styles.step3}>
          <div className={styles.apiInfo}>
            <textarea placeholder={t("whatAutomationWantCreate")}></textarea>
            <p className={styles.testApiConnection}>Test de Conexión de API</p>
            <span className={styles.visualizesEndpointStatus}>
              Visualiza el estado de cada endpoint antes de pasar a producción y
              monitoriza en tiempo real.
            </span>
          </div>
          <div className={styles.selectEndpoint}>
            <label htmlFor="endpoints" className={styles.labelInput}>
              {t("selectEndpoint")}
            </label>
            <div className={styles.inputContainer}>
              <SearchIcon height={24} width={24} />
              <input type="text" placeholder={t("searchEndpoint")} />
              <button className={styles.buttonInputSearchEndPoints}>
                {t("selectModule")}
              </button>
            </div>
            <div className={styles.noEndpointsFound}>
              <WarningBlackIcon /> {t("noEndpointsFound")}
            </div>
          </div>

          <div className={styles.endpoint}>
            <div className={styles.endpointInfo}>
              <p className={styles.endpointName}>/endpointname</p>
              <span
                className={`${styles.typeEndpoint} ${styles.typeEndpointPost}`}
              >
                POST
              </span>
            </div>
            <div className={styles.rightSection}>
              <span>Hace 1 min</span>
              <div className={styles.statusEndpoint}><TestingEndpointIcon/> Probando</div>
            <Button type="border">
              <PencilEdit />
            </Button>
            </div>
          </div>

          <div className={styles.endpointScrapperd}>
            <div className={styles.headerEndpoint}>
              <p>field</p>
              <span>nullable object</span>
            </div>

            <p className={styles.responseEndpointScrapper}>
              FacturaGPT ha scrapeado la documentación de la API y está
              validando automáticamente los endpoints seleccionados para tu
              workflow.
            </p>

            {/* 🔋 Barra de progreso visual */}
            <div className={styles.progressBarWrapper}>
              <div className={styles.progressBarFill}></div>
            </div>

            <span className={styles.percentageResponse}>45% de respuesta</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateApiConnection;
