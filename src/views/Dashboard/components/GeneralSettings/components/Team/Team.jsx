import React, { useEffect, useRef, useState } from "react";
import Button from "../../../Button/Button";
import styles from "./Team.module.css";
import SearchIconWithIcon from "../../../SearchIconWithIcon/SearchIconWithIcon";
import KIcon from "../../../../assets/KIcon.svg";
import useFocusShortcut from "../../../../../../utils/useFocusShortcut";
import { ReactComponent as RedTrash } from "../../../../assets/redTrash.svg";
import { ReactComponent as PencilEdit } from "../../../../assets/pencilEdit.svg";
import ModalBlackBgTemplate from "../../../ModalBlackBgTemplate/ModalBlackBgTemplate";
import CustomDropdown from "../../../CustomDropdown/CustomDropdown";
import HeaderCard from "../../../HeaderCard/HeaderCard";
import { ReactComponent as GreenStarIcon } from "../../../../assets/GreenStarIcon.svg";
import { ReactComponent as SearchGray } from "../../../../assets/searchGray.svg";
import { ReactComponent as AddGrayIcon } from "../../../../assets/AddGrayIcon.svg";
import DeleteButton from "../../../DeleteButton/DeleteButton";
import { useTranslation } from "react-i18next";
import { getMembersSelectedWorkspacesAction, getWorkspacesByIdAction } from "../../../../../../actions/workspaces";
import { useDispatch, useSelector } from "react-redux";
import { formatAgoDate } from "../../../../../../utils/agoDateUtil";
const Team = () => {
  const [t] = useTranslation(["accountSetting","Preview"]);
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");


  useEffect(() => {
    const getWorkspaces = async () => {
       await dispatch(getMembersSelectedWorkspacesAction({searchTerm}));
    };
    
    getWorkspaces();
  }, [searchTerm]);

  const { membersWorkspaceSelected,accountInfoInSelectedWorkspace } = useSelector((state) => state.workspace);




  const [showInvitation, setShowInvitation] = useState(false);
  const [accessType, setAccessType] = useState(t("collaborator"));
  const [timeZone, setTimeZone] = useState("");
  const [availability, setAvailability] = useState("");
  const searchInputRef = useRef();
  useFocusShortcut(searchInputRef, "k");
  const close = () => {
    setShowInvitation(false);
  };
  const accounts = [
    {
      id: 0,
      name: "",
      email: "info@FacturaGPT.com",
      typeAccount: "Admin",
      access: "Acceso Restringido",
      state: "pending",
    },
    {
      id: 1,
      name: "FacturaGPT",
      email: "info@FacturaGPT.com",
      typeAccount: "Admin",
      access: "Acceso Completo",
    },
    {
      id: 2,
      name: "FacturaGPT",
      email: "info@FacturaGPT.com",
      typeAccount: "Colaborador",
      access: "Sin Acceso",
    },
  ];

  // const getAccessClass = (access) => {
  //   switch (access) {
  //     case t("restrictedAccess"):
  //       return styles.restricted;
  //     case t("fullAccess"):
  //       return styles.full;
  //     case t("noAccess"):
  //       return styles.noAccess;
  //     default:
  //       return "";
  //   }
  // };

  const [image, setImage] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => setImage(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleButtonClick = () => {
    document.getElementById("fileInput").click();
  };

  return (
    <div className={styles.teamContainer}>
     
{accountInfoInSelectedWorkspace  && (
      <div className={styles.yourAccountInfo}>
      {accountInfoInSelectedWorkspace?.profileImage ? (
                <img src={accountInfoInSelectedWorkspace.profileImage} alt="" />
              ) : (
                <div className={styles.initial}>{accountInfoInSelectedWorkspace?.name?.slice(0,1)}</div>
              )}
        <div className={styles.info}>
          <div className={styles.row}>
            <strong>{t("you")}</strong>
          </div>
          <div className={styles.row}>
            <p>{accountInfoInSelectedWorkspace?.role?.type}</p>
          </div>
        </div>
            <span>{t('member')} {' '}
        {formatAgoDate({ dateString: accountInfoInSelectedWorkspace?.memberSince, t })}

            </span>
      </div>
)}

      <SearchIconWithIcon
        ref={searchInputRef}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        stylesComponent={{ padding: "0" }}

        classNameIconRight={styles.searchContainerL}
      >
        <img
          src={KIcon}
          alt="filterIcon"
          className={styles.searchContainerIcon}
        />
      </SearchIconWithIcon>

      <div className={styles.accounts}>
        {membersWorkspaceSelected.map((account) => (
          <div key={account.id} className={styles.account}>
            <div className={styles.container}>
             <div className={styles.profileImage}>
             {account?.profileImage ? (
                <img src={account.profileImage} alt="" />
              ) : (
                <div className={styles.initial}>{account.name.slice(0,1)}</div>
              )}
             </div>
              <div className={styles.infoAccount}>
                <div className={styles.row}>
                  <p>{account?.name} <GreenStarIcon/></p>{" "}
                  {account.status && (
                    <span className={styles.state}>{account?.status}</span>
                  )}
                </div>
                <div className={styles.row}>
                  <p>{account.email}</p>
                  .
                  <p
                    className={`${styles.access}`}
                  >
                    {account?.role?.type}
                  </p>
                </div>
              </div>
            </div>
            {account?.memberSince && (
              <span>{t('member')} {' '}
        {formatAgoDate({ dateString: account?.memberSince, t })}
            </span>
            )}
            <PencilEdit />
          </div>
        ))}
      </div>
    
    </div>
  );
};

export default Team;
