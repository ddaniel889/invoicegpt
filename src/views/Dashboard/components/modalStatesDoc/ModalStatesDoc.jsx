import { useTranslation } from "react-i18next";
import styles from "./ModalStatesDoc.module.css";
import DynamicTable from "../DynamicTable/DynamicTable";
import HeaderCard from "../HeaderCard/HeaderCard";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import useCloseOnEsc from "../../../../utils/useClose";
import { ReactComponent as PadlockIcon } from "../../assets/padlockIcon.svg";
import Button from "../Button/Button";

const ModalStatesDoc = ({
  icons,
  tableHeaders,
  statesStripe,
  renderRow,
  optionsName,
  setShowStatesStripes,
  father
}) => {
  const [t] = useTranslation('Preview')
  const close = () => {
    setShowStatesStripes(false);
  };

  console.log('statesStripe', statesStripe);

  useCloseOnEsc(setShowStatesStripes)
const setOrderedTable=() => {}
  return (
    <div>
      <ModalBlackBgTemplate
        close={close}
        customStyle={{
          maxHeight: "fit-content",
          minHeight: "fit-content",
          minWidth: "600px",
          width: "600px",
          overflow:"initial"
        }}
        customStyleBg={{
          top: father === 'NewBIll' && "-50vh" ,
          left: father === 'NewBIll' && "-50vw"
        }}
        >
        <HeaderCard
          title={t('stateHistory')}
          setState={setShowStatesStripes}
        >
          {father === 'NewBIll' && <Button type="white">
            <div className={styles.cancelDocumentIcon}><PadlockIcon /></div> {t('cancelDocument')}
          </Button>}
          <Button > {t('approve')} <div className={styles.approveDocumentIcon}><PadlockIcon /></div></Button>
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
              setOrderedTable={setOrderedTable}
              />
        </div>
      </ModalBlackBgTemplate>
    </div>
  );
};

export default ModalStatesDoc;
