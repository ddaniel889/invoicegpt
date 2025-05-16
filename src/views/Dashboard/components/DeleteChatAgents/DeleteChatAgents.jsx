import React, { useState } from "react";
import ModalBlackBgTemplate from "../ModalBlackBgTemplate/ModalBlackBgTemplate";
import styles from "./DeleteChatAgents.module.css";
import HeaderCard from "../HeaderCard/HeaderCard";
import { useTranslation } from "react-i18next";
import Button from "../Button/Button";
import { ReactComponent as WhiteLock } from "../../assets/WhiteLock.svg";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteAgent,
  deleteAllChatsAgent,
  deleteChat,
} from "../../../../actions/chat";
import { getAgents } from "../../../../actions/agents";
import { deleteAllContacts, getAllContacts } from "../../../../actions/contacts";
import { deleteAllAssets, getAllAssets } from "../../../../actions/assets";
import { deleteNotification } from "../../../../actions/user";
const DeleteChatAgents = ({
  type,
  user,
  setDeleteChats,
  selectedOption,
  setChats,
  chats,
}) => {
  const { t } = useTranslation("navbarAdmin");
  const dispatch = useDispatch();
  const [deleteChatsPassword, setDeleteChatsPassword] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  console.log("selectedOptionselectedOption", selectedOption);
  console.log("typetype", type);
  const { chatList, searchTerm: searchTermState } = useSelector(
    (state) => state.chat
  );
  console.log("chatschats", chats);
  const verifyPassword = async () => {
    if (btoa(deleteChatsPassword) === user?.password) {
      setPasswordError(false);
      console.log("se verifico y se procedera a eliminar");


      if (type == "agents") {


        try {
          await dispatch(
            deleteAgent({
              agentId: selectedOption?._id,
              agentName: selectedOption?.name,
            })
          ).unwrap();
          console.log("Agente eliminado correctamente");
          dispatch(getAgents({}));
        } catch (error) {
          console.error("Error eliminando el agente:", error);
          return; 
        }



      } else if (type == "chats") {
        const res = await dispatch(deleteChat({ chatId: selectedOption.id }));
        
        if (res?.payload?.success) {
          console.log("eliminado correctamente");
          // setChats(chatList);
          setChats((prevChats) =>
            prevChats.filter((chat) => chat.id !== selectedOption.id)
          );
        }


      } 
      else if (type == "contacts"){
        console.log('eliminando contactos')
        const res = await dispatch(deleteAllContacts({}));
       await dispatch(
          getAllContacts({
            search: '',
            limit:20,
            skip: 0 * 20,
          })
        );

      }
      else if (type == "assets"){
        
        const res = await dispatch(deleteAllAssets({}));
        const response = await dispatch(
          getAllAssets({
            search: '',
            limit:20,
            skip: 0 * 20,
          })
        );
        
      }
      else if (type == "notifications"){
 
          await dispatch(deleteNotification({ }));
      
      }
      else if (type == "allUserInformation"){

      }
      else {
        dispatch(getAgents({}));
        await dispatch(deleteAllChatsAgent({ type: "all" }));

      }

      setDeleteChats(false);
    } else {
      setPasswordError(true);
    }
  };
  const close = () => {
    setDeleteChats(false);
  };

  return (
    <ModalBlackBgTemplate
      close={close}
      customStyle={{
        minHeight: "10vh",
        width: "50vw",
        maxHeight: "700px",
        maxWidth: "600px",
      }}
    >
      <HeaderCard
        title={t("deleteAccount")}
        setState={setDeleteChats}
        titleStyle={{ fontSize: " clamp(9px, 1.5vw, 18px)" }}
      >
        <Button type="white" action={() => setDeleteChats(false)}>
          {t("cancel")}
        </Button>
        <Button type="discard" action={verifyPassword}>
          {t("delete")} <WhiteLock />
        </Button>
      </HeaderCard>
      <div className={styles.deleteChatContent}>
        <div className={styles.deleteChatsContainer}>
          <b>{t("wantDeleteYourChats")}</b>
          <p>{t("ifYouDeleteYourChats")}</p>
          <div className={styles.password}>
            <span>{t("enterYourPassword")}</span>
            <div>
              <input
                type="password"
                placeholder="****"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    verifyPassword();
                  }
                }}
                value={deleteChatsPassword}
                onChange={(e) => setDeleteChatsPassword(e.target.value)}
              />
              {/* <span>{t('youMustEnterYourPassword')}</span> */}
              {passwordError && (
                <p className={styles.errorText}>
                  {t("incorrectPassword") || "La contraseña no es correcta"}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </ModalBlackBgTemplate>
  );
};

export default DeleteChatAgents;
