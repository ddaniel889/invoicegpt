import styles from "./index.module.css";
import { ReactComponent as IconSearch } from "./assets/icon-search.svg";
import Button from "../../../../../components/Button/Button";
import CreateParameterPopup from "../../../../../components/CreateParameterPopup/CreateParameterPopup";
import { createVariable, getVariable } from "../../../../../../../actions/user";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useRef } from "react";
import { ReactComponent as AmountIcon } from "../../../../../assets/AmountIcon.svg";
import { ReactComponent as AssessmentIcon } from "../../../../../assets/AssessmentIcon.svg";
import { ReactComponent as AssetIcon } from "../../../../../assets/AssetIcon.svg";
import { ReactComponent as BlackCircleChecked } from "../../../../../assets/blackCircleChecked.svg";
import { ReactComponent as CategoryIcon } from "../../../../../assets/CategoryIcon.svg";
import { ReactComponent as CharacterParamIcon } from "../../../../../assets/CharacterParamIcon.svg";
import { ReactComponent as ChecklistIcon } from "../../../../../assets/ChecklistIcon.svg";
import { ReactComponent as ChronometerIcon } from "../../../../../assets/ChronometerIcon.svg";
import { ReactComponent as ContactIcon } from "../../../../../assets/ContactIcon.svg";
import { ReactComponent as ContactIdentification } from "../../../../../assets/contactIdentificationIcon.svg";
import { ReactComponent as DateIcon } from "../../../../../assets/DateIcon.svg";
import { ReactComponent as DateParamIcon } from "../../../../../assets/DateParamIcon.svg";
import { ReactComponent as DateRangesIcon } from "../../../../../assets/DateRangesIcon.svg";
import { ReactComponent as DiscountIcon } from "../../../../../assets/DiscountIcon.svg";
import { ReactComponent as EmailIcon } from "../../../../../assets/EmailIconNew.svg";
import { ReactComponent as FilesMediaIcon } from "../../../../../assets/FilesMediaIcon.svg";
import { ReactComponent as FormulaIcon } from "../../../../../assets/FormulaIcon.svg";
import { ReactComponent as LanguageIcon } from "../../../../../assets/LanguageIcon.svg";
import { ReactComponent as listIcon } from "../../../../../assets/ListIconNew.svg";
import { ReactComponent as LocationIcon } from "../../../../../assets/LocationIcon.svg";
import { ReactComponent as LocationParamIcon } from "../../../../../assets/LocationParamIcon.svg";
import { ReactComponent as NumberIcon } from "../../../../../assets/NumberIcon.svg";
import { ReactComponent as PencilEditIcon } from "../../../../../assets/pencilEdit.svg";
import { ReactComponent as PercentageIcon } from "../../../../../assets/PercentageIcon.svg";
import { ReactComponent as PhoneIcon } from "../../../../../assets/phoneIcon.svg";
import { ReactComponent as StatusIcon } from "../../../../../assets/StatusIcon.svg";
import { ReactComponent as TagIcon } from "../../../../../assets/TagIconNew.svg";
import { ReactComponent as TextBoxIcon } from "../../../../../assets/TextBoxIcon.svg";
import { ReactComponent as TextBoxParamIcon } from "../../../../../assets/TextBoxParamIcon.svg";
import { ReactComponent as UnitMeasureParamIcon } from "../../../../../assets/UnitMeasureParamIcon.svg";
import { ReactComponent as UnitOfMeasurementIcon } from "../../../../../assets/UnitOfMeasurementIcon.svg";
import { ReactComponent as UrlIcon } from "../../../../../assets/UrlIcon.svg";
import { ReactComponent as VoiceRecorderIcon } from "../../../../../assets/VoiceRecorderIcon.svg";
const Value1View = ({ onComparasionSelect, onClose }) => {
  const [showCreateParameter, setShowCreateParameter] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const variables = useSelector((state) => state.variables.variables);

  useEffect(() => {
    const getVariables = async () => {
      const res = await dispatch(
        getVariable({ type: "global", search: searchTerm })
      );
    };
    getVariables();
  }, [dispatch, searchTerm]);

  const saveParameter = async (parameter) => {
    await dispatch(
      createVariable({
        variableData: {
          category: "global",
          title: parameter.name,
          type: "global",
          variables: [parameter],
        },
      })
    );
    await dispatch(
      getVariable({ type: "global", search: searchTerm })
    );
  };

  const handleVariableClick = (variable) => {
    const variableData = {
      type: 'value',
      name: variable.title,
      displayName: variable.title,
      title: variable.title,
      description: variable.description || `Variable: ${variable.title}`,
      variableType: variable?.variables?.[0]?.type || 'textBox',
      // variableIcon: typeVariable[variable?.variables?.[0]?.type] || <TextBoxIcon />
    };

    if (onComparasionSelect) {
      onComparasionSelect('value', variableData);
    }

    if (onClose) {
      onClose();
    }
  };

  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const typeVariable = {
    textBox: <TextBoxIcon />,
    number: <NumberIcon />,
    unitOfMeasurement: <UnitOfMeasurementIcon />,
    amount: <AmountIcon />,
    percentage: <PercentageIcon />,
    email: <EmailIcon />,
    url: <UrlIcon />,
    phone: <PhoneIcon />,
    date: <DateIcon />,
    hour: <DateIcon />,
    dateAndHour: <DateIcon />,
    chronometer: <ChronometerIcon />,
    richTextEditor: <ChronometerIcon />,
    tag: <TagIcon />,
    html: <TagIcon />,
    array: <TagIcon />,
    object: <TagIcon />,
    filesMedia: <FilesMediaIcon />,
    voiceRecorder: <VoiceRecorderIcon />,
    checklist: <ChecklistIcon />,
    json: <ChecklistIcon />,
    xml: <ChecklistIcon />,
    currency: <ChecklistIcon />,
    uuid: <ChecklistIcon />,
    qr: <ChecklistIcon />,
    barCode: <ChecklistIcon />,
    digitalSignature: <ChecklistIcon />,
    coordinates: <ChecklistIcon />,
    location: <LocationIcon />,
    colorList: <ContactIdentification />,
    status: <StatusIcon />,
    contact: <ContactIcon />,
    asset: <AssetIcon />,
    language: <LanguageIcon />,
    audio: <LanguageIcon />,
    formula: <FormulaIcon />,
    assessment: <AssessmentIcon />,
  };


  return (
    <>
      <div>
        <div className={styles.search}>
          <div>
            <IconSearch />
          </div>
          <input
            ref={inputRef}
            type="text"
            placeholder="Buscar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div>/</div>
        </div>
      <div className={styles.list}>
      {variables.data && variables.data.length > 0 ? (
          variables.data.map((variable) => (
            <div
              key={variable.id || variable.title}
              className={`${styles.variablesContent} ${styles.item}`}
              onClick={() => handleVariableClick(variable)}
              style={{ cursor: 'pointer' }}
            >
              <div>
                <p className={styles.variableName}>
                  {/* {variable?.variables?.[0]?.type} */}
                  <span className={styles.variableIcon}>
                    {typeVariable[variable?.variables?.[0]?.type]}
                  </span>
                  {variable.title} <span>{variable.type || "name"}</span>
                </p>
                <span>{variable.description}</span>
              </div>
            </div>
          ))
        ) : (
          <div className={styles.noResults}>
            <p>No hay variables disponibles</p>
          </div>
        )}
      </div>
        <div>
          <Button
            type="white"
            rounded={true}
            action={() => setShowCreateParameter(true)}
          >
            Añadir Variable
          </Button>
        </div>
      </div>
      {showCreateParameter && (
        <CreateParameterPopup
          saveParameter={saveParameter}
          setShowCreateParameter={setShowCreateParameter}
          setState={() => {}}
          setInitialParameterType={() => {}}
        />
      )}
    </>
  );
};

export default Value1View;
