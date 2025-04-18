import React, { useState } from "react";
import Button from "../../../Button/Button";
import styles from "./ConnectedApps.module.css";
import { ReactComponent as OpenaiIcon } from "../../../../assets/openaiIcon.svg";
import {AutomateDataComponent  } from "../../../Automate/utils/automatesJson";
import { useDispatch, useSelector } from "react-redux";
import CardAutomate from "../../../Automate/Components/CardAutomate/CardAutomate";
import { deleteAutomation } from "../../../../../../actions/automate";
import { useTranslation } from "react-i18next";
const ConnectedApps = ({ openModalAutomate }) => {
  const [t] = useTranslation('accountSetting')
  const data =AutomateDataComponent()
  const { userAutomations } = useSelector((state) => state.automate);
  const dispatch = useDispatch();
  const filteredData = userAutomations.filter((item) => {
    // if (selectedType === "all") return true;
    // if (selectedType === "input") return item.inputType;
    // if (selectedType === "output") return !item.inputType;
    return true;
  });

  const handleDelete = async (automationData) => {
    console.log("Deleting automation...", automationData);
    const res = await dispatch(
      deleteAutomation({
        automationId: automationData.id,
        userId: automationData.userId,
      })
    );
    return res;
  };
  return (
    <div>
      <div className={styles.headerConnectedApps}>
        <p>{t('tokens')}</p>
        <Button
          headerStyle={{ borderRadius: "999px" }}
          action={openModalAutomate}
        >
          {t('automate')}
        </Button>
      </div>
      {filteredData.length == 0 ? (
        <span className={styles.noFoundAutomate}>
          {t('noActiveAutomationsFound')}
        </span>
      ) : (
        <div className={styles.automatesConnectedApps}>
          {filteredData.map((card) => {
            const filteredAutomation = data.find(
              (automation) => automation?.type === card?.type
            );
            console.log(filteredAutomation);

            return (
              <div className={styles.automateConnectedApps}>
                <div className={styles.container}>
                  <img src={filteredAutomation?.image} alt="" />
                  <div className={styles.automateConnectedAppsInfo}>
                    <div>
                      <p>{filteredAutomation?.automateName}</p>
                      <Button headerStyle={{ fontSize: "9px", padding: "6px" }}>
                        {t('conected')}
                      </Button>
                    </div>
                    <p>{t('tokenId')}</p>{" "}
                  </div>
                </div>
                <Button
                  type="white"
                  headerStyle={{
                    borderRadius: "999px",
                    fontSize: "9px",
                    padding: "7px",
                  }}
                  action={() => handleDelete(card)}
                >
                  {t('diconnect')}
                </Button>

                <div className={styles.option}>
                  <label className={styles.toggleSwitch}>
                    <input
                      type="checkbox"
                      onChange={(e) => {
                        if (e.target.checked) {
                          handleDelete(card); // Solo si el toggle queda activado
                        }
                      }}
                    />
                    <span className={styles.slider}></span>
                  </label>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ConnectedApps;
