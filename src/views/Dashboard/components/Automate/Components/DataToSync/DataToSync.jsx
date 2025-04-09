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
// import { json as Gmail } from "../../utils/endPoints/Gmail";
import { json as Gmail } from "../../utils/endPoints/Gmails";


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
import DeleteButton from "../../../DeleteButton/DeleteButton";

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
  const [variablesEnpoints, setVariablesEnpoints] = useState([]);
  console.log("variablesEnpoints", variablesEnpoints);
  const [indexInterno, setIndexInterno] = useState(0);
  const [indexSelected, setIndexSelected] = useState(0);
  const [indexAutomate, setIndexAutomate] = useState(0);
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
    if (
      configuration.variablesEnpoints &&
      JSON.stringify(configuration.variablesEnpoints) !==
        JSON.stringify(variablesEnpoints)
    ) {
      setVariablesEnpoints(configuration.variablesEnpoints);
    } else if (
      configuration?.automateSelected?.length > 0 &&
      JSON.stringify(configuration.variablesEnpoints) !==
        JSON.stringify(variablesEnpoints)
    ) {
      console.log("entro aqui?");
      setVariablesEnpoints(
        endpoints.filter((endpoint) => {
          const findEndPoint = configuration?.automateSelected?.find(
            (item) => item.type === endpoint[0].type
          );

          return findEndPoint;
        })
      );
    }
  }, [configuration.automateSelected, configuration.variablesEnpoints]);

  useEffect(() => {
    console.log("variableSelectedToEnpoint", variableSelectedToEnpoint);
    if (variableSelectedToEnpoint) {
      setVariablesEnpoints((prev) => {
        const newVariablesEnpoints = [...prev];
        newVariablesEnpoints[indexAutomate][indexInterno].data[
          indexSelected
        ].title = variableSelectedToEnpoint;
        newVariablesEnpoints[indexAutomate][indexInterno].data[
          indexSelected
        ].show = true;

        console.log("newVariablesEnpoints", newVariablesEnpoints);
        return newVariablesEnpoints;
      });
      dispatch(setVariableSelectedToEnpoint(""));
    }
  }, [variableSelectedToEnpoint]);

  useEffect(() => {
    if (
      configuration?.inputSearchEnpoints &&
      JSON.stringify(configuration.inputSearchEnpoints) !==
        JSON.stringify(inputSearchEnpoints)
    ) {
      setInputSearchEnpoints(configuration.inputSearchEnpoints);
    }
  }, [configuration.inputSearchEnpoints]);

  useEffect(() => {
    if (
      configuration?.showContentDataToSync &&
      JSON.stringify(configuration.showContentDataToSync) !==
        JSON.stringify(showContent)
    ) {
      setShowContent(configuration.showContentDataToSync);
    }
  }, [configuration.showContentDataToSync]);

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
                    onChange={(e) => {
                      setInputSearchEnpoints(e.target.value);
                      handleConfigurationChange(
                        "inputSearchEnpoints",
                        e.target.value
                      );
                    }}
                    placeholder="Buscar endpoints"
                    className={styles.inputSearchEnpoints}
                    ref={inputSearchEnpointRef}
                    /* onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleAddConnection();
                        }
                      }} */
                    id="endpoints"
                  />
                  <button
                    className={styles.buttonInputSearchEndPoints}
                    onClick={() => {
                      setInputSearchEnpoints("todos");
                      handleConfigurationChange("inputSearchEnpoints", "todos");
                    }}
                  >
                    ver Todos
                  </button>
                </div>
              </div>

              {inputSearchEnpoints === "todos" ? (
                <div>
                  {variablesEnpoints.map((Endpoint, automateIndex) => {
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
                                action={() => {
                                  setVariablesEnpoints((prev) => {
                                    const updated = JSON.parse(
                                      JSON.stringify(prev)
                                    );
                                    updated[automateIndex][internoIndex].show =
                                      !updated[automateIndex][internoIndex]
                                        .show;
                                    handleConfigurationChange(
                                      "variablesEnpoints",
                                      updated
                                    );
                                    return updated;
                                  });
                                }}
                              />
                            </div>

                            {variablesEnpoints[automateIndex][internoIndex]
                              .show && (
                              <div className={styles.variablesContainer}>
                                {endpoint?.data?.map((variable, varIndex) => {
                                  return (
                                    <div
                                      key={varIndex}
                                      className={styles.variableItem}
                                    >
                                      <input
                                        type="checkbox"
                                        onChange={(e) => {
                                          console.log(
                                            "e.target.checked 123",
                                            variablesEnpoints[automateIndex][
                                              internoIndex
                                            ].data[varIndex]
                                          );
                                          if (!e.target.checked) {
                                            setVariablesEnpoints((prev) => {
                                              const updated = JSON.parse(
                                                JSON.stringify(prev)
                                              );
                                              // updated[automateIndex][
                                              //   internoIndex
                                              // ].data[varIndex].title = "";
                                              updated[automateIndex][
                                                internoIndex
                                              ].data[varIndex].show = false;
                                              handleConfigurationChange(
                                                "variablesEnpoints",
                                                updated
                                              );
                                              return updated;
                                            });
                                          }
                                          setIndexAutomate(automateIndex);
                                          setIndexInterno(internoIndex);
                                          setIndexSelected(varIndex);
                                          dispatch(
                                            setShowEndPointVariables(
                                              e.target.checked
                                            )
                                          );
                                        }}
                                        checked={
                                          variablesEnpoints[automateIndex][
                                            internoIndex
                                          ].data[varIndex].show
                                        }
                                      />

                                      {/* Name Variable */}
                                      <div
                                        style={{
                                          display: "flex",
                                          gap: "2px",
                                          flexDirection: "column",
                                        }}
                                      >
                                        <div
                                          style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "10px",
                                          }}
                                        >
                                          <label>{variable.type}</label>
                                          {variable.title && (
                                            <span className={styles.title}>
                                              {variable.title}
                                              <DeleteButton
                                                action={() => {
                                                  setVariablesEnpoints(
                                                    (prev) => {
                                                      const updated =
                                                        JSON.parse(
                                                          JSON.stringify(prev)
                                                        );
                                                      if (
                                                        updated[
                                                          automateIndex
                                                        ]?.[internoIndex]
                                                          ?.data?.[varIndex]
                                                      ) {
                                                        updated[automateIndex][
                                                          internoIndex
                                                        ].data[varIndex].title =
                                                          "";
                                                      }
                                                      handleConfigurationChange(
                                                        "variablesEnpoints",
                                                        updated
                                                      );
                                                      return updated;
                                                    }
                                                  );
                                                }}
                                              />
                                            </span>
                                          )}
                                        </div>
                                        <div style={{ fontSize: "12px" }}>
                                          {endpoint.endpoint}
                                        </div>
                                      </div>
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
              ) : (
                <div>
                  {variablesEnpoints.map((Endpoint, automateIndex) => {
                    // Asumimos que cada endpoint exporta un array json con la configuración
                    const endpointData = Endpoint.length > 0 && Endpoint;
                    const allEndPoints = endpointData.map(
                      (endpoint, internoIndex) => {
                        const endpointName =
                          endpoint?.name || `Automate ${automateIndex + 1}`;
                        const endpointImage = endpoint?.image;
                        const key = `automate${automateIndex}`;
                        console.log("key", key);

                        if (!inputSearchEnpoints) {
                          return null;
                        }

                        if (
                          endpointName
                            .toLowerCase()
                            .includes(inputSearchEnpoints.toLowerCase())
                        ) {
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
                                  action={() => {
                                    setVariablesEnpoints((prev) => {
                                      const updated = JSON.parse(
                                        JSON.stringify(prev)
                                      );
                                      updated[automateIndex][
                                        internoIndex
                                      ].show =
                                        !updated[automateIndex][internoIndex]
                                          .show;
                                      return updated;
                                    });
                                  }}
                                />
                              </div>

                              {variablesEnpoints[automateIndex][internoIndex]
                                .show && (
                                <div className={styles.variablesContainer}>
                                  {endpoint?.data?.map((variable, varIndex) => {
                                    return (
                                      <div
                                        key={varIndex}
                                        className={styles.variableItem}
                                      >
                                        <input
                                          type="checkbox"
                                          onChange={(e) => {
                                            console.log(
                                              "e.target.checked 123",
                                              variablesEnpoints[automateIndex][
                                                internoIndex
                                              ].data[varIndex]
                                            );
                                            if (!e.target.checked) {
                                              setVariablesEnpoints((prev) => {
                                                const updated = JSON.parse(
                                                  JSON.stringify(prev)
                                                );
                                                updated[automateIndex][
                                                  internoIndex
                                                ].data[varIndex].show = false;
                                                return updated;
                                              });
                                            }
                                            setIndexAutomate(automateIndex);
                                            setIndexInterno(internoIndex);
                                            setIndexSelected(varIndex);
                                            dispatch(
                                              setShowEndPointVariables(
                                                e.target.checked
                                              )
                                            );
                                          }}
                                          checked={
                                            variablesEnpoints[automateIndex][
                                              internoIndex
                                            ].data[varIndex].show
                                          }
                                        />

                                        {/* Name Variable */}
                                        <div
                                          style={{
                                            display: "flex",
                                            gap: "2px",
                                            flexDirection: "column",
                                          }}
                                        >
                                          <div
                                            style={{
                                              display: "flex",
                                              alignItems: "center",
                                              gap: "10px",
                                            }}
                                          >
                                            <label>{variable.type}</label>
                                            {variable.title && (
                                              <span className={styles.title}>
                                                {variable.title}
                                                <DeleteButton
                                                  action={() => {
                                                    setVariablesEnpoints(
                                                      (prev) => {
                                                        const updated =
                                                          JSON.parse(
                                                            JSON.stringify(prev)
                                                          );
                                                        if (
                                                          updated[
                                                            automateIndex
                                                          ]?.[internoIndex]
                                                            ?.data?.[varIndex]
                                                        ) {
                                                          updated[
                                                            automateIndex
                                                          ][internoIndex].data[
                                                            varIndex
                                                          ].title = "";
                                                        }
                                                        handleConfigurationChange(
                                                          "variablesEnpoints",
                                                          updated
                                                        );
                                                        return updated;
                                                      }
                                                    );
                                                  }}
                                                />
                                              </span>
                                            )}
                                          </div>
                                          <div style={{ fontSize: "12px" }}>
                                            {endpoint.endpoint}
                                          </div>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        }
                      }
                    );
                    return allEndPoints;
                  })}
                </div>
              )}
            </div>
          </div>
        </CustomAutomationsWrapper>
      </div>
    </CustomAutomationsWrapper>
  );
};

export default DataToSync;
