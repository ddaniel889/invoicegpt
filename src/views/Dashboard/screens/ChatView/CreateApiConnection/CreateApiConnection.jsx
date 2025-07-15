import React, { useRef, useState } from "react";
import styles from "./CreateApiConnection.module.css";
import { ReactComponent as IconFacturaGPT } from "../../../assets/FacturaLogoIconGreen.svg";
import { useTranslation } from "react-i18next";
import Button from "../../../components/Button/Button";
import SearchIconWithIcon from "../../../components/SearchIconWithIcon/SearchIconWithIcon";
import KIcon from "../../../assets/KIcon.svg";
import {ReactComponent as Outlook} from '../../../assets/outlook-icon.svg'
const CreateApiConnection = () => {
  const [step, setStep] = useState(1);
  const [t] = useTranslation();

  const [describeTaskValue, setDescribeTaskValue] = useState("");
  const [searchEndpoint, setSearchEndpoint] = useState("");
  const searchInputRef = useRef(null);
const [selectedService,setSelectedService] = useState('')

  const services = [
    {
      name: "Outlook",
      icon: <Outlook />,
    },
    {
      name: "googleDrive",
      icon: <Outlook />,
    },
    {
      name: "gmaiil",
      icon: <Outlook />,
    },
    {
      name: "stripe",
      icon: <Outlook />,
    },
    {
      name: "googleMeet",
      icon: <Outlook />,
    },
    {
      name: "oneDrive",
      icon: <Outlook />,
    },
    {
      name: "dropbox",
      icon: <Outlook />,
    },
    {
      name: "whatsapp",
      icon: <Outlook />,
    },
    {
      name: "googleCalendar",
      icon: <Outlook />,
    },
    {
      name: "googleTeam",
      icon: <Outlook />,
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
        <div>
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
              <div key={index} className={`${styles.serviceItem} ${selectedService == service.name && styles.activeService}`} onClick={() => setSelectedService(service.name)}>
                {service.icon}
                {/* <span>{service.name}</span> */}
              </div>
            ))}
          </div>

        </div>
      )}
      {step == 3 && <div>este es el 3</div>}
    </div>
  );
};

export default CreateApiConnection;
