import React, { useState } from "react";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../HeaderCard/HeaderCard";
import styles from "./BeforeApprovingPopup.module.css";
import Button from "../Button/Button";
import { ReactComponent as CheckedGreenLockBlackIcon } from "../../assets/checkedGreenLockBlackIcon.svg";
import CustomDropdown from "../CustomDropdown/CustomDropdown";
import useCloseOnEsc from "../../../../utils/useClose";
import { useTranslation } from "react-i18next";

const BeforeApprovingPopup = ({
  setBeforeApproveDocument,
  setApproveDocument,
  icons
}) => {
  const [t] = useTranslation('Preview')
  const close = () => {
    setBeforeApproveDocument(false);
  };

  useCloseOnEsc(setBeforeApproveDocument)

  const [stateStripe, setStateStripe] = useState(t("Paid"));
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
          title={t('InformationBeforeApprove')}
          setState={setBeforeApproveDocument}
        >
          <Button action={() => setApproveDocument(true)}>{t('approve')}</Button>
        </HeaderCard>
        <div className={styles.BeforeApproving}>
          <CheckedGreenLockBlackIcon />
          <p>
            {" "}
            {t("yourDocumentIs")} <span className={styles.draft}>{t('draft')}</span>,
            {t('changeTheStatus')} <span className={styles.paid}>{t('Paid')}</span>{" "}
            {t('haveAnImpact')}
          </p>
          <p>{t('wantChangeStatus')}</p>
          <div className={styles.dropdownContainer}>
            <CustomDropdown
              editable={true}
              editing={true}
              scrollDropdown={true}
              heightScroll={"80px"}
              icons = {icons}
              options={[
                t("Paid"),
                t("pending"),
                t("defaulted"),
                t("due"),
                t("voided"),
              ]}
              stateStripe={true}
              selectedOption={stateStripe}
              setSelectedOption={(option) => {
                setStateStripe(option);
              }}
            />
          </div>
     
        </div>
      </ModalBlackBgTemplate>
    </div>
  );
};

export default BeforeApprovingPopup;
