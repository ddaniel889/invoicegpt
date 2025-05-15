
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../HeaderCard/HeaderCard";
import styles from "./ModalStatesStripe.module.css";
import useCloseOnEsc from "../../../../utils/useClose";
import { useTranslation } from "react-i18next";
import DynamicTable from "../DynamicTable/DynamicTable";

const ModalStatesStripe = ({
  icons,
  tableHeaders,
  statesStripe,
  renderRow,
  optionsName,
  setShowStatesStripes
}) => {
  const [t] = useTranslation('Preview')
  const close = () => {
    setShowStatesStripes(false);
  };

  useCloseOnEsc(setShowStatesStripes)

  return (
    <div>
      <ModalBlackBgTemplate
        close={close}
        customStyle={{
          maxHeight: "fit-content",
          minHeight: "fit-content",
          width: "600px",
          overflow:"initial"
        }}>
        <HeaderCard
          title={t('stateHistory')}
          setState={setShowStatesStripes}
        >
        </HeaderCard>
        <div className={styles.BeforeApproving}>
             <DynamicTable 
              columns={tableHeaders}
              data={statesStripe}
              renderRow={renderRow}
              hideCheckbox={true}
              icons={icons}
              limit={15}
              states={optionsName}
              />
        </div>
      </ModalBlackBgTemplate>
    </div>
  );
};

export default ModalStatesStripe;
