import React from "react";
import { useSelector } from "react-redux";
import styles from "./SelectAgentModal.module.css";
import ModalBlackBgTemplate from "../../../components/ModalBlackBgTemplate/ModalBlackBgTemplate";
import HeaderCard from "../../../components/HeaderCard/HeaderCard";
import Button from "../../../components/Button/Button";
import { useTranslation } from "react-i18next";
import ImageEmpty from "../../../assets/ImageEmpty.svg";

const SelectAgentModal = ({ setState, setSelectedAgent }) => {
  const {
    agents,
    loading: loadingAgent,
    error,
  } = useSelector((state) => state.agents);
  const [t] = useTranslation("ChatView");
  const close = () => {
    setState(false)
  }
  return (
    <ModalBlackBgTemplate
      close={close}
      customStyle={{
        maxHeight: "fit-content",
        minHeight: "fit-content",
        width: "550px",
      }}
    >
      <HeaderCard title={t("itIsNecessarySelectAgent")} setState={setState}>
        <Button>{t("confirm")}</Button>
      </HeaderCard>
      <div className={styles.selectAgentContainer}>
        <p>{t("selectAgentToEnableMessage")}</p>
        <div className={styles.selectAgent}>
          {agents.agents.map((agent) => (
            <div
              className={styles.agentInfo}
              onClick={() => {
                setSelectedAgent({
                  _id: agent._id,
                  img: agent.img,
                  name: agent.name,
                  pinned: agent.pinned,
                  instructions: agent.instructions,
                });
                setState(false)
              }}
            >
              <img src={agent.img || ImageEmpty} alt="" />
              {agent.name || t("newAgent")}
            </div>
          ))}
        </div>
      </div>
    </ModalBlackBgTemplate>
  );
};

export default SelectAgentModal;
