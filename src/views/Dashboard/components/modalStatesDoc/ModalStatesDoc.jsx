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
  father,
  setShowSecurityModal,
  disabled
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
          minWidth: "700px",
          width: "700px",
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
          {father === 'NewBIll' && <Button disabledOption={disabled} type="white" action={() => setShowSecurityModal("cancelDocument")}>
            <div className={styles.cancelDocumentIcon}><PadlockIcon /></div> {t('cancelDocument')}
          </Button>}
          <Button disabledOption={disabled} action={() => setShowSecurityModal("noApproveDocument")}> {t('noApprove')} <div className={styles.approveDocumentIcon}><PadlockIcon /></div></Button>
          <Button disabledOption={disabled} action={() => setShowSecurityModal("approveDocument")}> {t('approve')} <div className={styles.approveDocumentIcon}><PadlockIcon /></div></Button>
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
