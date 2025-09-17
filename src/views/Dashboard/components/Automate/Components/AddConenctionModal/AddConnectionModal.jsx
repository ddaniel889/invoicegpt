import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import React, { useEffect } from "react";
import { v4 as uuidv4 } from 'uuid';
import styles from "./addConnection.module.css";

import { ReactComponent as MoreInfoIcon } from "../../../../assets/moreInfoIcon.svg";

import Button from "../../../Button/Button";
import Header from "./components/Header";
import HeaderCard from "../../../HeaderCard/HeaderCard";

import { getUserDevices } from "../../../../../../actions/automate";
import { setShowModal } from "../../../../../../slices/userSlices";
import { setWhatsappQr } from "../../../../../../slices/automateSlices";
import { createAgent } from "../../../../../../actions/chat";

import { getDefaultAutomateAgent } from "../../../../../../actions/agents";


const AddConnectionModal = ({
  children,
  type,
  icon,
  close,
  headerColor,
  IconHeader,
  customCss,
  customCssChildernContent,
  showTitle = true,
  setQuestion,
  selectedAgent,
  showHelpButton = true
}) => {
  const { t } = useTranslation("Preview");
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const userId = useSelector((state) => state.user.user.id);

  useEffect(() => {
    return () => {
      dispatch(setWhatsappQr());
      // dispatch(getUserDevices(userId));
      dispatch(getUserDevices());
    };
  }, []);

  return (
    <div
      onClick={close}
      className={customCss ? styles.containerCustom : styles.container}
    >
      <div onClick={(e) => e.stopPropagation()} className={styles.content}>
        {true && (
          <HeaderCard
            title={
              <div
                className={styles.title}
                style={customCss && { fontSize: "16px" }}
              >
                {t("addConnectionWith")} {type}

              </div>
            }
            childrenLeft={showHelpButton && (

              <Button headerStyle={{ all: "unset", cursor: "pointer" }}
                action={async () => {
                  const responseDefaultAgent = await dispatch(getDefaultAutomateAgent());
                  if (responseDefaultAgent?.payload?.count == 0) {
                    const updatedUserData = {
                      name: 'agentDefault',
                      description: '',
                      category: '',
                      createdBy: user._id,
                      tone: 50,
                      answer: 50,
                      type: "public",
                      isGlobal: false,
                      isGlobalCopy: true,
                      isAutomateDefault: true,
                      recommended: true,
                      systemAgent: true,
                      Capabilities: [
                        {
                          webSearch: false,
                          dallEImageGeneration: false,
                          facturaGPTCodeInterpretor: false
                        }
                      ],
                    }
                    const responseCreateAgent = await dispatch(
                      createAgent({ userData: updatedUserData })
                    );

                    if (responseCreateAgent?.payload?.agent._id) {
                      navigate(`/admin/chat/${responseCreateAgent?.payload?.agent._id}/${uuidv4()}`, {
                        state: {
                          rowId: type,
                          useDefaultAgent: responseCreateAgent?.payload?.agent,
                          auther: true,
                        },
                      });
                    }
                  } else {
                    navigate(`/admin/chat/${responseDefaultAgent?.payload?.agents[0]._id}/${uuidv4()}`, {
                      state: {
                        rowId: type,
                        useDefaultAgent: responseDefaultAgent?.payload?.agents[0],
                        auther: true,
                      },
                    });
                  }
                  // setQuestion(`${t('automationQuestion', { type })}`)
                  // if (selectedAgent._id) {
                  dispatch(setShowModal(false))
                  // } else {
                  //   dispatch(setShowModal('selectAgent'))
                  // }

                }}>

                <MoreInfoIcon className={styles.moreInfoContainer} />

              </Button>
            )
            }
            setState={close}
          >   {IconHeader && (
            <div className={styles.iconTitle}>{IconHeader}</div>
          )}</HeaderCard>
        )}
        <div
          className={styles.children_content}
          style={customCssChildernContent}
        >
          --
          {children}
        </div>
      </div>
    </div>
  );
};

export default AddConnectionModal;
