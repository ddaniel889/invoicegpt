import React from "react";
import Button from "../../../Button/Button";
import styles from "./ConnectedApps.module.css";
import { ReactComponent as OpenaiIcon } from "../../../../assets/openaiIcon.svg";
const ConnectedApps = () => {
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
  return (
    <div>
      <div className={styles.headerConnectedApps}>
        <p>Tokens</p>
        <Button headerStyle={{ borderRadius: "999px", background: "#10A37F" }}>
          Automatiza
        </Button>
      </div>
      <span className={styles.noFoundAutomate}>
        No se han encontrado automatizaciones activas
      </span>
      <div className={styles.automatesConnectedApps}>
        {automates.map((automate) => (
          <div className={styles.automateConnectedApps}>
            <div className={styles.container}>
              {automate.logo}
              <div className={styles.automateConnectedAppsInfo}>
                <div>
                  <p>{automate.name}</p>
                  <Button headerStyle={{ fontSize: "9px", padding: "4px 2px" }}>
                    Conectado
                  </Button>
                </div>
                <p>{automate.token}</p>{" "}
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
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConnectedApps;
