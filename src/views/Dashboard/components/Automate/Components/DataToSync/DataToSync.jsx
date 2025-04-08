import React, { useState, useRef, useEffect } from "react";
import CustomAutomationsWrapper from "../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import styles from "./DataToSync.module.css";
import { ReactComponent as GrayChevron } from "../../../../assets/grayChevron.svg";
import { ReactComponent as GreenTable } from "../../../../assets/TableGreen.svg";
import { ReactComponent as WhiteTable } from "../../../../assets/WhiteTable.svg";
import { ReactComponent as GreenArrow } from "../../../../assets/GreenArrowSquare.svg";
import { ReactComponent as WhiteArrow } from "../../../../assets/WhiteArrowSquare.svg";
import { ReactComponent as SearchIcon } from "../../../../assets/searchGray.svg";
import Button from "../../../Button/Button";
import CardAutomate from "../CardAutomate/CardAutomate";
import { data } from "../../utils/automatesJson";
import { json as Gmail } from "../../utils/endPoints/gmail";
import { json as Outlook } from "../../utils/endPoints/Outlook";
import { json as GoogleDrive } from "../../utils/endPoints/GoogleDrive";
import { json as Dropbox } from "../../utils/endPoints/Dropbox";
import { json as WhatsApp } from "../../utils/endPoints/WhatsApp";
import { json as OneDrive } from "../../utils/endPoints/OneDrive";
import { json as Sharepoint } from "../../utils/endPoints/Sharepoins";
import { useDispatch, useSelector } from "react-redux";
import {
  setShowEndPointVariables,
  setVariableSelectedToEnpoint,
} from "../../../../../../slices/automateSlices";

const endpoints = [
  Gmail,
  Outlook,
  GoogleDrive,
  Dropbox,
  WhatsApp,
  OneDrive,
  Sharepoint,
];

const DataToSync = ({
  configuration,
  handleConfigurationChange,
  formAutomateContainerRef,
  typeContent,
  type,
}) => {
  const [showVariablesToAutomate, setShowVariablesToAutomate] = useState(
    endpoints.reduce((acc, elemento, index) => {
      const key = `automate${index}`;
      // esto retorna un objeto cada prop es otro obejto q tiene props con valor booleano
      const varAutomate = {
        ...acc,
        [key]: elemento?.reduce((obj, item, i) => {
          return {
            ...obj,
            [`interno${i}`]: {
              [`interno${i}`]: false,
              ...item?.data?.reduce(
                (acc, _, l) => ({
                  ...acc,
                  [`selected${l}`]: { [`selected${l}`]: false, title: "" },
                }),
                {}
              ),
            },
          };
        }, {}),
      };
      return varAutomate;
    }, {})
  );
  console.log("showVariablesToAutomate", showVariablesToAutomate);
  const [indexInterno, setIndexInterno] = useState(0);
  const [indexSelected, setIndexSelected] = useState(0);
  const [indexKey, setIndexKey] = useState(0);
  const [inputSearchEnpoints, setInputSearchEnpoints] = useState("");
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
  const { variableSelectedToEnpoint } = useSelector((state) => state.automate);
  const dispatch = useDispatch();

  const inputSearchEnpointRef = useRef(null);

  useEffect(() => {
    console.log("variableSelectedToEnpoint", variableSelectedToEnpoint);
    if (variableSelectedToEnpoint) {
      console.log(
        "showVariablesToAutomate 123",
        showVariablesToAutomate[indexKey][indexInterno][indexSelected]
      );
      if (Object.keys(showVariablesToAutomate).length > 0) {
        console.log("entro en if mayor a 0", showVariablesToAutomate);
        setShowVariablesToAutomate((prev) => {
          const newShowVariablesToAutomate = {
            ...prev,
            [indexKey]: {
              ...prev[indexKey],
              [indexInterno]: {
                ...prev[indexKey][indexInterno],
                [indexSelected]: {
                  ...prev[indexKey][indexInterno][indexSelected],
                  title: variableSelectedToEnpoint,
                },
              },
            },
          };
          console.log("newShowVariablesToAutomate", newShowVariablesToAutomate);
          return newShowVariablesToAutomate;
        });
        dispatch(setVariableSelectedToEnpoint(""));
      }
    }
  }, [variableSelectedToEnpoint]);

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

            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              {showContent.info2 && (
                <Button>
                  <div>Conexión</div>
                </Button>
              )}
              <GrayChevron
                style={{
                  transform: showContent.info2 ? "rotate(180deg)" : "",
                  transition: "transform 0.3s ease-in-out",
                }}
              />
            </div>
          </div>
          <div
            className={`${styles.contentContainer} ${showContent.info2 ? styles.active : styles.disabled}`}
          >
            <div className={styles.contentContainerWrapper}>
              <div style={{ marginTop: "14px" }}>
                <label htmlFor="endpoints" className={styles.labelInput}>
                  Seleccionar endpoints
                </label>
                <div className={styles.inputContainer}>
                  <SearchIcon
                    height={24}
                    width={24}
                    onClick={() => inputSearchEnpointRef.current?.focus()}
                  />
                  <input
                    type={"text"}
                    value={inputSearchEnpoints}
                    onChange={(e) => setInputSearchEnpoints(e.target.value)}
                    placeholder="Contraseña de tu cuenta"
                    className={styles.inputSearchEnpoints}
                    ref={inputSearchEnpointRef}
                    /* onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleAddConnection();
                        }
                      }} */
                    id="endpoints"
                  />
                  <button className={styles.buttonInputSearchEndPoints}>
                    ver Todos
                  </button>
                </div>
              </div>

              <div>
                {endpoints
                  .filter((endpoint) => {
                    const findEndPoint = configuration.automateSelected?.find(
                      (item) => item.type === endpoint[0].name
                    );

                    return findEndPoint;
                  })
                  .map((Endpoint, automateIndex) => {
                    // Asumimos que cada endpoint exporta un array json con la configuración
                    const endpointData = Endpoint.length > 0 && Endpoint;
                    const allEndPoints = endpointData.map(
                      (endpoint, internoIndex) => {
                        const endpointName =
                          endpoint?.name || `Automate ${automateIndex + 1}`;
                        const endpointImage = endpoint?.image;
                        const key = `automate${automateIndex}`;
                        console.log("key", key);

                        return (
                          <div key={internoIndex}>
                            <div className={styles.cardContainer}>
                              <CardAutomate
                                name={"Nombre automatización"}
                                image={endpointImage}
                                nameTitle={
                                  <>
                                    {endpointName} Automata{" "}
                                    <button
                                      className={
                                        styles["method" + endpoint.method]
                                      }
                                    >
                                      {endpoint.method}
                                    </button>
                                  </>
                                }
                                customStyles={{
                                  fontSize: "12px",
                                  borderTopRightRadius: "8px",
                                  borderTopLeftRadius: "8px",
                                }}
                                action={() =>
                                  setShowVariablesToAutomate((prev) => {
                                    const interno = `interno${internoIndex}`;

                                    const dataPrev = {
                                      ...prev,
                                      [key]: {
                                        ...prev[key],
                                        [interno]: {
                                          ...prev[key][interno],
                                          [interno]:
                                            !prev[key][interno][interno],
                                        },
                                      },
                                    };

                                    return dataPrev;
                                  })
                                }
                              />
                            </div>
                            {showVariablesToAutomate[key][
                              `interno${internoIndex}`
                            ][`interno${internoIndex}`] && (
                              <div className={styles.variablesContainer}>
                                {endpoint?.data?.map((variable, varIndex) => {
                                  return (
                                    <div
                                      key={varIndex}
                                      className={styles.variableItem}
                                    >
                                      <input
                                        type="checkbox"
                                        checked={(function () {
                                          const interno = `interno${internoIndex}`;
                                          const selected = `selected${varIndex}`;
                                          const value =
                                            showVariablesToAutomate[key][
                                              interno
                                            ][selected][selected];
                                          return value;
                                        })()}
                                        onChange={(e) => {
                                          console.log(
                                            "qweqweqweqweqwe",
                                            showVariablesToAutomate[key][
                                              `interno${internoIndex}`
                                            ][`selected${internoIndex}`]
                                          );

                                          dispatch(
                                            setShowEndPointVariables(
                                              e.target.checked
                                            )
                                          );
                                          setShowVariablesToAutomate((prev) => {
                                            const interno = `interno${internoIndex}`;
                                            const selected = `selected${varIndex}`;
                                            setIndexInterno(interno);
                                            setIndexSelected(selected);
                                            setIndexKey(key);
                                            return {
                                              ...prev,
                                              [key]: {
                                                ...prev[key],
                                                [interno]: {
                                                  ...prev[key][interno],
                                                  [selected]: {
                                                    ...prev[key][interno][
                                                      selected
                                                    ],
                                                    [selected]:
                                                      e.target.checked,
                                                  },
                                                },
                                              },
                                            };
                                          });
                                        }}
                                      />
                                      <label>{variable.title}</label>
                                      <label>
                                        {
                                          showVariablesToAutomate[key][
                                            `interno${internoIndex}`
                                          ][`selected${internoIndex}`].title
                                        }
                                      </label>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      }
                    );
                    return allEndPoints;
                  })}
              </div>
            </div>
          </div>
        </CustomAutomationsWrapper>
      </div>
    </CustomAutomationsWrapper>
  );
};

export default DataToSync;
