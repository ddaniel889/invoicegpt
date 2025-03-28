import React, { useEffect, useRef, useState } from "react";
import styles from "./selectInfoToProcces.module.css";
import OptionsSwitchComponent from "../../../../OptionsSwichComponent/OptionsSwitchComponent";
import InputComponent from "../../../../InputComponent/InputComponent";
import CheckboxWithText from "../../../../CheckboxWithText/CheckboxWithText";
import CustomDropdown from "../../../../CustomDropdown/CustomDropdown";
import CustomAutomationsWrapper from "../../../../CustomAutomationsWrapper/CustomAutomationsWrapper";
import { ReactComponent as ArrowSquare } from "../../../../../assets/whiteArrowSquareIn.svg";
import { ReactComponent as GrayChevron } from "../../../../../assets/grayChevron.svg";
import { ReactComponent as WhiteFolder } from "../../../../../assets/whiteFolder.svg";
import { ReactComponent as WhiteClock } from "../../../../../assets/whiteClock.svg";
import { ReactComponent as GrayArrow } from "../../../../../assets/arrowDownBold.svg";
import { ReactComponent as SearchWhite } from "../../../../../assets/searchWhite.svg";
import { ReactComponent as CircuitryIcon } from "../../../../../assets/CircuitryIcon.svg";
import { ReactComponent as WindMagic } from "../../../../../assets/WindMagic.svg";
import { ReactComponent as Imagen } from "../../../../../assets/telematelImage.svg";
import { ReactComponent as Texto } from "../../../../../assets/telematelText.svg";
import { ReactComponent as Fecha } from "../../../../../assets/telematelCalendar.svg";
import { ReactComponent as Archivo } from "../../../../../assets/telematelFile.svg";
import { ReactComponent as Codigo } from "../../../../../assets/telematelCode.svg";
import { ReactComponent as Retry } from "../../../../../assets/retry.svg";
import SearchSVG from "../../../svgs/SearchSVG";
import Button from "../../../../Button/Button";
import DeleteButton from "../../../../DeleteButton/DeleteButton";
import FiltersLabelOptionsTemplate from "../../FiltersLabelOptionsTemplate/FiltersLabelOptionsTemplate";
import { filter } from "jszip";
import SelectCurrencyPopup from "../../../../SelectCurrencyPopup/SelectCurrencyPopup";
import { ifft, log } from "@tensorflow/tfjs";
import { data } from "../../../utils/automatesJson";

import { Currency, Dice1 } from "lucide-react";
import CardAutomate from "../../CardAutomate/CardAutomate";
import RulesFilterAvanced from "./RulesFilterAvanced/RulesFilterAvanced";
import { useSelector } from "react-redux";

const mockDataCarrucel = [
  {
    image:
      "https://st.depositphotos.com/1016440/2534/i/450/depositphotos_25344733-stock-photo-sunrise-at-the-beach.jpg",
    name: "Nombre",
    range: "Tú",
    id: 1,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Admin",
    id: 2,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
    id: 3,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
    id: 4,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
    id: 5,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
    id: 6,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
    id: 7,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
    id: 8,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
    id: 9,
  },
  {
    image:
      "https://r-charts.com/es/miscelanea/procesamiento-imagenes-magick_files/figure-html/importar-imagen-r.png",
    name: "Nombre",
    range: "Colaborador",
    id: 10,
  },
  {
    image:
      "https://st.depositphotos.com/1016440/2534/i/450/depositphotos_25344733-stock-photo-sunrise-at-the-beach.jpg",
    name: "Nombre",
    range: "Colaborador",
    id: 11,
  },
];

const mockDataAutomatesKson = data.map((ele, index) => {
  return (
    <CardAutomate
      fullContent={true}
      type={ele.type}
      typeContent={() => console.log("text")}
      key={ele.id}
      name={ele?.automateName}
      nameTitle={ele.inputValue || "Nombre de la automatización"}
      image={ele.image}
      contactType={ele.contactType}
      automationData={""}
      isBorders={true}
      last={index === data.length - 1}
      contentTelematel="contentTelematel"
      id={index}
    />
  );
});

const mockBoxes = [
  { name: "Imagen", icon: <Imagen />, id: "image" },
  { name: "Texto", icon: <Texto />, id: "text" },
  { name: "Fecha", icon: <Fecha />, id: "date" },
  { name: "Archivo", icon: <Archivo />, id: "file" },
  { name: "Código", icon: <Codigo />, id: "code" },
];

const SelectInfoToProcess = ({
  configuration,
  handleConfigurationChange,
  setShowSelectOutputLocation,
  typeContent,
  type,
  formAutomateContainerRef,
}) => {
  const [count, setCount] = useState(0);
  const [fileKeywords, setFileKeywords] = useState([]);
  const [labels, setLabels] = useState([]); // Ahora labels contiene toda la información necesaria
  const [editIndex, setEditIndex] = useState(null);
  const [teamCheckboxes, setTeamCheckboxes] = useState({
    team1: false,
    team2: false,
  });
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [symbolSelected, setSymbolSelected] = useState("$");
  const [showSelectCurrencyPopup, setShowSelectCurrencyPopup] = useState(false);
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

  /* imagenes de los colaboradores desde la base de datos */
  const [images, setImages] = useState(mockDataCarrucel);
  const [selectedImages, setSelectedImages] = useState([]);
  const [automateSelected, setAutomateSelected] = useState([]);
  const [checkBoxFromOutput, setCheckBoxFromOutput] = useState({
    image: {
      checkBox1: false,
      checkBox2: false,
    },
    text: {
      checkBox1: false,
      checkBox2: false,
    },
    date: {
      checkBox1: false,
      checkBox2: false,
    },
    file: {
      checkBox1: false,
      checkBox2: false,
    },
    code: {
      checkBox1: false,
      checkBox2: false,
    },
  });

  const carouselRef = useRef(null);
  const isScrollingRef = useRef(false);
  const { userAutomations } = useSelector((state) => state.automate);

  const handleSelect = (img) => {
    setSelectedImages((prev) => {
      const newSelectedImages = prev.includes(img)
        ? prev.filter((i) => i !== img)
        : [...prev, img];

      handleConfigurationChange("selectedImages", newSelectedImages);

      return newSelectedImages;
    });
  };

  const handleScroll = (event) => {
    if (carouselRef.current) {
      // event.preventDefault();
      carouselRef.current.scrollTo({
        left: carouselRef.current.scrollLeft + event.deltaY,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    if (userAutomations.length > 0) {
      const automateSelected = userAutomations?.filter((automate) => {
        const foundAutomate = data?.find((ele) => {
          return ele.type === automate.type && ele.role === "input";
        });

        console.log("foundAutomate ==>", foundAutomate);

        if (foundAutomate) {
          return foundAutomate;
        }

        return null;
      });
      console.log("automateSelected 999", automateSelected);
      setAutomateSelected(automateSelected);
    }
  }, [userAutomations]);

  useEffect(() => {
    const disableScroll = (event) => {
      if (isScrollingRef.current) {
        event.preventDefault();
      }
    };

    window.addEventListener("wheel", disableScroll, { passive: false });

    return () => {
      window.removeEventListener("wheel", disableScroll);
    };
  }, []);

  useEffect(() => {
    if (
      configuration?.selectedImages?.length > 0 &&
      JSON.stringify(configuration.selectedImages) !==
        JSON.stringify(selectedImages)
    ) {
      setSelectedImages(configuration.selectedImages);
    }
  }, [configuration?.selectedImages]);

  useEffect(() => {
    if (
      configuration?.teamCheckboxes &&
      JSON.stringify(configuration?.teamCheckboxes) !==
        JSON.stringify(teamCheckboxes)
    ) {
      setTeamCheckboxes(configuration?.teamCheckboxes);
    }
  }, [configuration?.teamCheckboxes]);

  useEffect(() => {
    if (
      configuration?.checkBoxFromOutput &&
      JSON.stringify(configuration?.checkBoxFromOutput) !==
        JSON.stringify(checkBoxFromOutput)
    ) {
      setCheckBoxFromOutput(configuration?.checkBoxFromOutput);
    }
  }, [configuration?.checkBoxFromOutput]);

  // const toggleCollapse = () => {
  //   setCollapsed(!collapsed);
  // };

  useEffect(() => {
    if (
      configuration?.showContentSelectInfoToProcess &&
      JSON.stringify(configuration?.showContentSelectInfoToProcess) !==
        JSON.stringify(showContent)
    ) {
      setShowContent(configuration?.showContentSelectInfoToProcess);
    }
  }, [configuration?.showContentSelectInfoToProcess]);

  useEffect(() => {
    if (configuration?.selectedFileTypes?.length == 6) {
      handleConfigurationChange("allowAllFileTypes", true);
    } else {
      handleConfigurationChange("allowAllFileTypes", false);
    }
  }, [configuration?.selectedFileTypes]);

  useEffect(() => {
    if (configuration?.totalAmount?.currency !== selectedCurrency) {
      setSelectedCurrency(configuration?.totalAmount?.currency);
    }
  }, [configuration?.totalAmount?.currency]);

  useEffect(() => {
    if (
      configuration?.labels &&
      JSON.stringify(configuration?.labels) !== JSON.stringify(labels)
    ) {
      setLabels(configuration?.labels);
    }
  }, [configuration?.labels]);

  console.log("configuration ==>", configuration);

  const handleSetShowContent = (infoNumber) => {
    setShowContent({ ...showContent, [infoNumber]: !showContent[infoNumber] });
    handleConfigurationChange("showContentSelectInfoToProcess", {
      ...showContent,
      [infoNumber]: !showContent[infoNumber],
    });
  };

  console.log("esto es type desde SelectInfoToProcess", type);
  console.log("esto es typeContent desde SelectInfoToProcess", typeContent);

  return (
    <div>
      <CustomAutomationsWrapper
        Icon={<ArrowSquare />}
        showContent={showContent.info1}
      >
        <div
          className={styles.infoContainerWrapper}
          onClick={() => handleSetShowContent("info1")}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            {showContent.info1 && (
              <ArrowSquare stroke="#10A37F" style={{ color: "#10A37F" }} />
            )}
            <div className={styles.infoContainer}>
              <div>Selecciona la información a procesar</div>
              <span>Conecta la fuente de datos que FacuraGPT procesará.</span>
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
            Icon={<SearchWhite />}
            showContent={showContent.info8}
          >
            <div
              className={styles.infoContainerWrapper}
              onClick={() => handleSetShowContent("info8")}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                {showContent.info8 && (
                  <SearchWhite stroke="#10A37F" style={{ color: "#10A37F" }} />
                )}
                <div className={styles.infoContainer}>
                  <div>Configura la identificación de datos clave</div>
                  <span>
                    Configura los filtros para extraer información clave.
                  </span>
                </div>
              </div>
              <GrayChevron
                style={{
                  transform: showContent.info8 ? "rotate(180deg)" : "",
                  transition: "transform 0.3s ease-in-out",
                }}
              />
            </div>
            <div
              className={` ${styles.contentContainer} ${showContent.info8 ? styles.active : styles.disabled}`}
              style={{
                gap: "20px",
                display: showContent.info8 ? "flex" : "none",
                flexDirection: "column",
              }}
            >
              {/* Check Box Equipo */}
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Equipo</label>
                <div className={styles.dateFilterOption}>
                  <input
                    type="checkbox"
                    checked={teamCheckboxes.team1}
                    onChange={() => {
                      setTeamCheckboxes({
                        ...teamCheckboxes,
                        team1: !teamCheckboxes.team1,
                      });
                      handleConfigurationChange("teamCheckboxes", {
                        ...teamCheckboxes,
                        team1: !teamCheckboxes.team1,
                      });
                    }}
                  />
                  <input
                    type="checkbox"
                    checked={teamCheckboxes.team2}
                    onChange={() => {
                      setTeamCheckboxes({
                        ...teamCheckboxes,
                        team2: !teamCheckboxes.team2,
                      });
                      handleConfigurationChange("teamCheckboxes", {
                        ...teamCheckboxes,
                        team2: !teamCheckboxes.team2,
                      });
                    }}
                  />
                  <button
                    className={styles.checkboxLabel}
                    onClick={() => {
                      /* aqui seleccionare todas la imagenes o deseleccionare todas las imagenes */
                      setSelectedImages(
                        images.map((ele, index) => ele.image + index)
                      );
                      handleConfigurationChange(
                        "selectedImages",
                        images.map((ele, index) => ele.image + index)
                      );
                    }}
                  >
                    Seleecionar todos
                  </button>
                </div>
              </div>

              {/* Carrucel de colaborador */}
              <div
                className={styles.carouselContainer}
                ref={carouselRef}
                onMouseEnter={() => (isScrollingRef.current = true)}
                onMouseLeave={() => (isScrollingRef.current = false)}
                onWheel={handleScroll}
              >
                {images.map((ele, index) => (
                  <div key={index}>
                    <div
                      key={index}
                      className={`${styles.story} ${selectedImages.includes(ele.image + index) ? styles.selected : ""}`}
                      onClick={() => handleSelect(ele.image + index)}
                    >
                      <img
                        src={ele.image}
                        alt={`Story ${index + 1}`}
                        className={styles.image}
                      />
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        fontSize: "10px",
                        justifyContent: "center",
                      }}
                    >
                      <span
                        style={{
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        {ele.name}
                      </span>
                      <span
                        style={{
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        {ele.range}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Seleccionar ubicacion */}
              <div>
                <label className={styles.formLabel}>
                  Seleccionar Ubicacíon
                </label>
                <InputComponent
                  readOnly={true}
                  value={configuration?.folderLocation || ""}
                  setValue={(value) => {
                    console.log("value ==>", value);
                    handleConfigurationChange("folderLocation", value);
                  }}
                  textButton="Seleccionar Ubicación"
                  placeholder="/Inicio"
                  icon={<SearchSVG />}
                  action={() => setShowSelectOutputLocation(true)}
                  fromImport={"fromImport"}
                />
              </div>

              {/* Concepto */}
              <div>
                <label className={styles.formLabel}>Concepto</label>
                <CustomDropdown
                  options={["Factura 1", "Factura 2", "Factura 3", "Factura 4"]}
                  selectedOption={configuration?.facturaConcepto || []}
                  height="31px"
                  textStyles={{
                    fontWeight: 300,
                    color: "#1E0045",
                    fontSize: "13px",
                    marginLeft: "6px",
                    userSelect: "none",
                  }}
                  placeholder="Factura"
                  setSelectedOption={(selected) =>
                    handleConfigurationChange(
                      "facturaConcepto",
                      configuration?.teamProcces?.includes(selected)
                        ? configuration?.teamProcces?.filter(
                            (option) => option !== selected
                          )
                        : [...(configuration?.teamProcces || []), selected]
                    )
                  }
                  formAutomateContainerRef={formAutomateContainerRef}
                />
              </div>

              {/* Seleccionar Automatización */}
              <div>
                <label className={styles.formLabel}>
                  Seleccionar Automatización
                </label>
                <CustomDropdown
                  options={automateSelected}
                  textStyles={{
                    fontWeight: 300,
                    color: "#1E0045",
                    fontSize: "13px",
                    marginLeft: "6px",
                    userSelect: "none",
                  }}
                  placeholder="Selecciona uno o varios fliujos"
                  contentTelematel={"contentTelematel"}
                  customOptions={"toComponent"}
                  type={type}
                  typeContent={typeContent}
                  configuration={configuration}
                  handleConfigurationChange={handleConfigurationChange}
                  // selectedOption={false}
                  /* setSelectedOption={(selected) =>
                    handleConfigurationChange(
                      "facturaConcepto",
                      configuration?.teamProcces?.includes(selected)
                        ? configuration?.teamProcces?.filter(
                            (option) => option !== selected
                          )
                        : [...(configuration?.teamProcces || []), selected]
                    )
                  } */
                  formAutomateContainerRef={formAutomateContainerRef}
                />
              </div>

              {/* Output */}
              <div className={styles.outputContainer}>
                <label className={styles.formLabel}>Output</label>
                <div className={styles.outputContent}>
                  {/* {mockBoxes.map((ele, index) => {
                    return (
                      <div
                        key={index}
                        style={{
                          background: "#f3f3f3",
                          width: "100%",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          padding: "10px",
                          flexDirection: "column",
                          borderRadius: "10px",
                        }}
                      >
                        <div
                          style={{
                            width: "100%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            flexDirection: "column",
                            gap: "10px",
                          }}
                        >
                          {ele.icon}
                          <label>{ele.name}</label>
                        </div>
                        <div>
                          <input
                            type="checkbox"
                            checked={checkBoxFromOutput[ele.id].checkBox1}
                            onChange={() => {
                              setCheckBoxFromOutput((prev) => {
                                const newCheckBoxFromOutput = {
                                  ...prev,
                                  [ele.id]: {
                                    ...prev[ele.id],
                                    checkBox1: !prev[ele.id].checkBox1,
                                  },
                                };
                                handleConfigurationChange(
                                  "checkBoxFromOutput",
                                  newCheckBoxFromOutput
                                );
                                return newCheckBoxFromOutput;
                              });
                            }}
                          />
                          <input
                            type="checkbox"
                            checked={checkBoxFromOutput[ele.id].checkBox2}
                            onChange={() => {
                              setCheckBoxFromOutput((prev) => {
                                const newCheckBoxFromOutput = {
                                  ...prev,
                                  [ele.id]: {
                                    ...prev[ele.id],
                                    checkBox2: !prev[ele.id].checkBox2,
                                  },
                                };
                                handleConfigurationChange(
                                  "checkBoxFromOutput",
                                  newCheckBoxFromOutput
                                );
                                return newCheckBoxFromOutput;
                              });
                            }}
                          />
                        </div>
                      </div>
                    );
                  })} */}
                  {configuration.automateSelected?.map((automate, index) => {
                    const filteredAutomates = data.filter(
                      (ele) => automate.type === ele.type
                    );

                    return filteredAutomates.map((ele, indexData) => (
                      <div
                        key={ele.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <input type="checkbox" checked={true} />
                        <CardAutomate
                          fullContent={false}
                          type={ele.type}
                          typeContent={typeContent}
                          key={ele.id}
                          name={""}
                          nameTitle={
                            automate.inputValue || "Nombre de la automatización"
                          }
                          image={ele.image}
                          automationData={automate}
                          isBorders={true}
                          last={
                            index === data.length - 1 &&
                            ele.id === filteredAutomates.slice(-1)[0]?.id
                          }
                          contentTelematel={"contentTelematel"}
                          id={ele.id}
                          prueba="elementoPrueba"
                          labelsNames={automate.labels}
                          actionSetLabels={(label) => {
                            console.log("label 123 ==>", label);
                            if (configuration?.labels) {
                              handleConfigurationChange("labels", [
                                ...configuration?.labels,
                                label,
                              ]);
                            } else {
                              handleConfigurationChange("labels", [label]);
                            }
                          }}
                        />
                        <DeleteButton
                          action={() => {
                            console.log(
                              "configuration?.automateSelected ==>",
                              configuration?.automateSelected[index]
                            );
                            const automateFilter =
                              configuration?.automateSelected?.filter(
                                (automateSelected, indexAutomate) =>
                                  indexAutomate !== index
                              );
                            handleConfigurationChange(
                              "automateSelected",
                              automateFilter
                            );
                          }}
                        />
                      </div>
                    ));
                  })}
                </div>
              </div>
            </div>
          </CustomAutomationsWrapper>
          <CustomAutomationsWrapper
            Icon={<CircuitryIcon />}
            showContent={showContent.info9}
          >
            <div
              className={styles.infoContainerWrapper}
              onClick={() => handleSetShowContent("info9")}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                {showContent.info9 && (
                  <CircuitryIcon
                    stroke="#10A37F"
                    style={{ color: "#10A37F" }}
                  />
                )}
                <div className={styles.infoContainer}>
                  <div>Reglas y filtros avanzados</div>
                  <span>
                    Configura los criterios para extraer información clave
                  </span>
                </div>
              </div>
              <GrayChevron
                style={{
                  transform: showContent.info9 ? "rotate(180deg)" : "",
                  transition: "transform 0.3s ease-in-out",
                }}
              />
            </div>
            <div
              className={`${styles.contentContainer} ${
                showContent.info9 ? styles.active : styles.disabled
              }`}
            >
              <RulesFilterAvanced
                handleConfigurationChange={handleConfigurationChange}
                configuration={configuration}
                formAutomateContainerRef={formAutomateContainerRef}
              />
            </div>
          </CustomAutomationsWrapper>
        </div>
      </CustomAutomationsWrapper>
      {showSelectCurrencyPopup && (
        <SelectCurrencyPopup
          setShowSelectCurrencyPopup={setShowSelectCurrencyPopup}
          setSelectedCurrency={setSelectedCurrency}
          selectedCurrency={selectedCurrency}
          symbolSelected={symbolSelected}
          setSymbolSelected={setSymbolSelected}
          configuration={configuration}
          handleConfigurationChange={handleConfigurationChange}
        />
      )}
    </div>
  );
};

export default SelectInfoToProcess;
