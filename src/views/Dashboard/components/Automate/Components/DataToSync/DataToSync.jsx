import React, { useState } from "react";
import CustomAutomationsWrapper from "../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import styles from "./DataToSync.module.css";
import { ReactComponent as GrayChevron } from "../../../../assets/grayChevron.svg";
import { ReactComponent as GreenTable } from "../../../../assets/TableGreen.svg";
import { ReactComponent as WhiteTable } from "../../../../assets/WhiteTable.svg";
import { ReactComponent as GreenArrow } from "../../../../assets/GreenArrowSquare.svg";
import { ReactComponent as WhiteArrow } from "../../../../assets/WhiteArrowSquare.svg";
import CustomNotify from "../TelamatelFormAutomate/CustomNotify/CustomNotify";
import Button from "../../../Button/Button";
import CardAutomate from "../CardAutomate/CardAutomate";
import { data } from "../../utils/automatesJson";

const DataToSync = ({
  configuration,
  handleConfigurationChange,
  formAutomateContainerRef,
  typeContent,
  type,
}) => {
  const [showVariablesToAutomate, setShowVariablesToAutomate] = useState({
    automate1: false,
    automate2: false,
  });
  const [showContent, setShowContent] = useState({
    info1: false,
    info2: false,
    info3: false,
    info4: false,
    info5: false,
    info6: false,
    info7: false,
    info8: false,
    info9: false,
  });
  return (
    <CustomAutomationsWrapper
      Icon={<WhiteArrow />}
      showContent={showContent.info1}
      minWidth={40}
    >
      <div
        className={styles.infoContainerWrapper}
        onClick={() =>
          setShowContent((prev) => {
            handleConfigurationChange("showContentDataToSync", {
              ...prev,
              info1: !prev.info1,
            });
            return { ...prev, info1: !prev.info1 };
          })
        }
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          {showContent.info1 && <GreenArrow />}
          <div className={styles.infoContainer}>
            <div>Selecciona los datos que quieres sincronizar</div>
            <span>
              Conecta y mapea los campos entre tu origen de datos y la
              plataforma.
            </span>
          </div>
        </div>
        <GrayChevron
          style={{
            transform: showContent.info1 ? "rotate(180deg)" : "",
            transition: "transform 0.3s ease-in-out",
          }}
        />
      </div>
      <div
        className={`${styles.contentContainer} ${showContent.info1 ? styles.active : styles.disabled}`}
      >
        <CustomAutomationsWrapper
          Icon={<WhiteTable />}
          showContent={showContent.info2}
          minWidth={40}
        >
          <div
            className={styles.infoContainerWrapper}
            onClick={() =>
              setShowContent((prev) => {
                handleConfigurationChange("showContentDataToSync", {
                  ...prev,
                  info2: !prev.info2,
                });
                return { ...prev, info2: !prev.info2 };
              })
            }
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              {showContent.info2 && <GreenTable />}
              <div className={styles.infoContainer}>
                <div>Segmentador de datos</div>
                <span>Empareja campos entre sistemas</span>
              </div>
            </div>

            {showContent.info2 && (
              <Button>
                <div>Acoplar variables</div>
              </Button>
            )}
            <GrayChevron
              style={{
                transform: showContent.info2 ? "rotate(180deg)" : "",
                transition: "transform 0.3s ease-in-out",
              }}
            />
          </div>
          <div
            className={`${styles.contentContainer} ${showContent.info2 ? styles.active : styles.disabled}`}
          >
            <div className={styles.contentContainerWrapper}>
              <div>
                <div
                  style={{
                    border: "1px solid #E0E0E0",
                    borderBottom: "none",
                    borderTopRightRadius: "8px",
                    borderTopLeftRadius: "8px",
                  }}
                >
                  <CardAutomate
                    name={"Nombre automatización"}
                    image={data[0].image}
                    nameTitle={"Gmail Automata"}
                    customStyles={{
                      fontSize: "12px",
                      borderTopRightRadius: "8px",
                      borderTopLeftRadius: "8px",
                    }}
                    action={() =>
                      setShowVariablesToAutomate({
                        ...showVariablesToAutomate,
                        automate1: !showVariablesToAutomate.automate1,
                      })
                    }
                  />
                </div>
                {showVariablesToAutomate.automate1 && (
                  <div className={styles.variablesContainer}>
                    <div className={styles.variableItem}>
                      <input type="checkbox" />
                      <label>name</label>
                    </div>
                    <div className={styles.variableItem}>
                      <input type="checkbox" />
                      <label>last_name</label>
                    </div>
                    <div className={styles.variableItem}>
                      <input type="checkbox" />
                      <label>email</label>
                    </div>
                    <div className={styles.variableItem}>
                      <input type="checkbox" />
                      <label>company</label>
                    </div>
                    <div className={styles.variableItem}>
                      <input type="checkbox" />
                      <label>status</label>
                    </div>
                  </div>
                )}
              </div>
              <div>
                <div
                  style={{
                    border: "1px solid #E0E0E0",
                    borderBottom: "none",
                    borderTopRightRadius: "8px",
                    borderTopLeftRadius: "8px",
                  }}
                >
                  <CardAutomate
                    name={"Nombre automatización"}
                    image={data[19].image}
                    nameTitle={"Exporta a HubSpot"}
                    customStyles={{
                      fontSize: "12px",
                      borderTopRightRadius: "8px",
                      borderTopLeftRadius: "8px",
                    }}
                    action={() =>
                      setShowVariablesToAutomate({
                        ...showVariablesToAutomate,
                        automate2: !showVariablesToAutomate.automate2,
                      })
                    }
                  />
                </div>
                {showVariablesToAutomate.automate2 && (
                  <div className={styles.variablesContainer}>
                    <div className={styles.variableItem}>
                      <input type="checkbox" />
                      <label>name</label>
                    </div>
                    <div className={styles.variableItem}>
                      <input type="checkbox" />
                      <label>last_name</label>
                    </div>
                    <div className={styles.variableItem}>
                      <input type="checkbox" />
                      <label>email</label>
                    </div>
                    <div className={styles.variableItem}>
                      <input type="checkbox" />
                      <label>company</label>
                    </div>
                    <div className={styles.variableItem}>
                      <input type="checkbox" />
                      <label>status</label>
                    </div>
                    <button className={styles.addManualMapping}>
                        + Agregar mapeo manual
                    </button>

                  </div>
                )}
              </div>
            </div>
          </div>
        </CustomAutomationsWrapper>
      </div>
    </CustomAutomationsWrapper>
  );
};

export default DataToSync;
