import React, { useState } from "react";
import Button from "../../../Button/Button";
import styles from "./ConnectedApps.module.css";
import { ReactComponent as OpenaiIcon } from "../../../../assets/openaiIcon.svg";
import { data } from "../../../Automate/utils/automatesJson";
import { useSelector } from "react-redux";
import CardAutomate from "../../../Automate/Components/CardAutomate/CardAutomate";
const ConnectedApps = ({openModalAutomate}) => {
  const automates = [
    {
      name: "OpenAi",
      token: "tokenid",
      logo: <OpenaiIcon />,
    },
    {
      name: "OpenAi",
      token: "tokenid",
      logo: <OpenaiIcon />,
    },
    {
      name: "OpenAi",
      token: "tokenid",
      logo: <OpenaiIcon />,
    },
    {
      name: "OpenAi",
      token: "tokenid",
      logo: <OpenaiIcon />,
    },
    {
      name: "OpenAi",
      token: "tokenid",
      logo: <OpenaiIcon />,
    },
    {
      name: "OpenAi",
      token: "tokenid",
      logo: <OpenaiIcon />,
    },
    {
      name: "OpenAi",
      token: "tokenid",
      logo: <OpenaiIcon />,
    },
    {
      name: "OpenAi",
      token: "tokenid",
      logo: <OpenaiIcon />,
    },
  ];
  const { userAutomations } = useSelector((state) => state.automate);

  const filteredData = userAutomations.filter((item) => {
    // if (selectedType === "all") return true;
    // if (selectedType === "input") return item.inputType;
    // if (selectedType === "output") return !item.inputType;
    return true;
  });

  
  const typeContent = (type, automationData) => {
    setIsModalAutomate(false);
    setTypeContentAutomate(type);
    setSelectedAutomationData(automationData);
  };
  const [dataFilter, setDataFilter] = useState(data || newData);
  return (
    <div>
      <div className={styles.headerConnectedApps}>
        <p>Tokens</p>
        <Button headerStyle={{ borderRadius: "999px", background: "#10A37F" }} action={openModalAutomate}>
          Automatiza
        </Button>
      </div>
      <span className={styles.noFoundAutomate}>
        No se han encontrado automatizaciones activas
      </span>
      <div className={styles.automatesConnectedApps}>
        {filteredData.map((card) => {
            const filteredAutomation = data.find(
                      (automation) => automation?.type === card?.type
                    );

          return(
            <div className={styles.automateConnectedApps}>
            <div className={styles.container}>
              <img src={filteredAutomation?.image} alt="" />
              <div className={styles.automateConnectedAppsInfo}>
                <div>
                  <p>{filteredAutomation?.automateName}</p>
                  <Button headerStyle={{ fontSize: "9px", padding: "4px 2px" }}>
                    Conectado
                  </Button>
                </div>
                <p>tokenId</p>{" "}
              </div>
            </div>
            <Button
              type="white"
              headerStyle={{
                borderRadius: "999px",
                fontSize: "9px",
                padding: "7px",
              }}
            >
              Desconectar
            </Button>
          </div>)
          })}
        
      </div>
    </div>
  );
};

export default ConnectedApps;
