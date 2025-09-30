import { shallowEqual, useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import React, { useState, useRef, useEffect } from "react";
import styles from "./NewTable.module.css";
import { ReactComponent as GrayTagIcon } from "../../../assets/tagNewIcon.svg";
import { ReactComponent as IconAsset } from "../../PanelTemplate/HomeExplorer/assets/icon-asset.svg";
import { ReactComponent as IconContact } from "../../PanelTemplate/HomeExplorer/assets/icon-contact.svg";
import { ReactComponent as IconDocs } from "../../PanelTemplate/HomeExplorer/assets/icon-doc.svg";
import { ReactComponent as TwoPeopleGreen } from "../../../assets/TwoPeopleGreen.svg";
import { ReactComponent as IconDocument } from "../../PanelTemplate/HomeExplorer/assets/icon-document.svg";
import { ReactComponent as IconTables } from "../../PanelTemplate/HomeExplorer/assets/icon-tables.svg";
import AccessPermit from "./AccessPermit";
import Button from "../../Button/Button";
import Columns from "./Columns";
import CustomDropdown from "../../CustomDropdown/CustomDropdown";
import HeaderCard from "../../HeaderCard/HeaderCard";
import ModalBlackBgTemplate from "../../ModalBlackBgTemplate/ModalBlackBgTemplate";
import NewTag from "../../NewTag/NewTag";
import OptionsSwitchComponent from "../../OptionsSwichComponent/OptionsSwitchComponent";
import { createTable, getTableDataFiltered, getTables, getTablesWithCounts, getTableDataMain, SendEmailInvitation } from "../../../../../actions/user";
import { setShowModal } from "../../../../../slices/userSlices";
const NewTable = () => {
  const {  selectedWorkspaceId } = useSelector(
     (state) => ({
       selectedWorkspaceId: state.workspace.selectedWorkspaceId,
     }),
     shallowEqual
   );
  const { t } = useTranslation("navbarAdmin");
  const dispatch = useDispatch();
  const colorInputRef = useRef(null);
  const [showAddTags, setShowAddTags] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [tags, setTags] = useState([]);
  const [invitedEmails, setInvitedEmails] = useState([]);
  const [tableData, setTableData] = useState({
    name: "",
    type: {key: "blank", value: t("newTable")},
    columns: "",
    AccessPermitType: "public",
  });

  const iconMap = {
    contacts: <IconContact />,
    assets: <IconAsset />,
    docs: <IconDocument />,
    blank: <IconTables />,
  };
  
  // const typeIcons = {
  //   docs: <IconDocs />,
  //   assets: <IconAsset />,
  //   contacts: <IconContact />,
  // };


  const typeTranslationMap = {
    [t("contacts")]: "contacts",
    [t("assets")]: "assets",
    [t("docs")]: "docs",
  };

  const typeValueMap = {
    "contacts": t("contacts"),
    "assets": t("assets"),
    "docs": t("docs"),
  };

  const typeOptions = [{key: "contacts", value: t("contacts")}, 
    {key: "assets", value: t("assets")}, 
    {key: "docs", value: t("docs")}, 
    {key: "blank", value: t("newTable")}];
  const columnsOptions = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

  const close = () => {
    dispatch(setShowModal(false));
  };

  const handleChange = (e) => {
    setTableData({
      ...tableData,
      [e.target.name]: e.target.value,
    });
  };

  const handleTypeChange = (selectedType) => {
    // const englishValue = typeTranslationMap[selectedType];
    console.log(selectedType);
    setTableData({
      ...tableData,
      type: selectedType,
    });
  };

  const handleColumnsChange = (selectedColumns) => {
    setTableData({
      ...tableData,
      columns: selectedColumns,
    });
  };

  const handleColorClick = () => {
    colorInputRef.current?.click();
  };
  const getSelectedIcon = () => {
    return iconMap[tableData.type];
  };

  useEffect(() => {
    setTableData((prev) => ({
      ...prev,
      selectedTags: selectedTags,
      tags: tags,
    }));
  }, [selectedTags, tags]);

  const handleSave = async () => {
    await dispatch(
      createTable({
        headers: tableData.columns,
        name: tableData.name,
        type: tableData.type.key,
        color: tableData.color,
        selectedTags: tableData.selectedTags,
        userEmail: tableData.userEmail,
        activateAlerts: tableData.activateAlerts,
        accessPermitType: tableData.AccessPermitType,
        selectedColumnOption: tableData.selectedColumnOption,
        tags: tableData.tags
      })
    );
    let tables = [];

    const res = await dispatch(getTables());
    if (res.payload?.tables) {
      tables = res.payload.tables;
    }

    if (tables.length > 0) {
      for (let table of tables) {
        await dispatch(
          getTableDataFiltered({
            tableId: table._id,
          })
        );
      }
    }
    await dispatch(getTablesWithCounts())
    await dispatch(getTableDataMain())
    close();
  };
  const handleSendInvitation = async () => {
    const email = tableData?.userEmail?.trim();

    if (!email) {
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return;
    }
    const baseUrl = window.location.origin;

    const acceptUrl = `${baseUrl}/admin/home/accept-invite/${selectedWorkspaceId}/settings/workspace`;

    try {
      await dispatch(
        SendEmailInvitation({
          link: acceptUrl,
          email,
          workspaceId: selectedWorkspaceId,
        })
      );

      setInvitedEmails((prev) => [...prev, email]);

      handleChange({ target: { name: "userEmail", value: "" } });
    } catch (error) {
      console.error("Error al enviar invitación:", error);
    }
  };
  return (
    <>
      <ModalBlackBgTemplate
        customStyle={{
          maxWidth: "500px",
          width: "90%",
          margin: "40px auto",
          height: "60vh",
          maxHeight: "60vh",
          minHeight: "60vh",
        }}
        close={close}
      >
        <HeaderCard title={t("newTable")} setState={close}>
          <Button action={close} type="white">{t("cancel")}</Button>
          <Button action={handleSave}>{t("save")}</Button>
        </HeaderCard>

        <div className={styles.newTableContainer}>
          <div className={styles.newTableContent}>
            <div className={styles.fieldContainer}>
              <p className={styles.fieldLabel}>{t("tableName")}</p>
              <input
                type="text"
                name="name"
                value={tableData.name}
                onChange={handleChange}
                className={styles.fieldInput}
                placeholder="Ingrese el nombre de la tabla"
              />
            </div>

            <div className={styles.fieldContainer}>
              <div>
                <p className={styles.fieldLabel}>{t("tableType")}</p>
                <div className={styles.typeContainer}>
                  <div className={styles.dropdownTypeContainer}>
                    {/* aca*/ }
                    {/* {getSelectedIcon()} */}
                    <CustomDropdown
                      father="newTable"
                      typeIcons={iconMap}
                      options={typeOptions}
                      selectedOption={tableData.type}
                      setSelectedOption={handleTypeChange}
                      placeholder="Seleccione el tipo"
                    />
                  </div>
                  <div>
                    <div
                      onClick={handleColorClick}
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "50%",
                        background: tableData.color || "#cccccc",
                        border: "2px solid #e0e0e0",
                        cursor: "pointer",
                        boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
                      }}
                      title="Seleccionar color"
                    />
                    <span style={{ fontSize: "13px", color: "#555" }}>
                      {tableData.color
                        ? tableData.color.toUpperCase()
                        : "#CCCCCC"}
                    </span>
                    <input
                      ref={colorInputRef}
                      type="color"
                      value={tableData.color || "#cccccc"}
                      onChange={(e) => {
                        setTableData({ ...tableData, color: e.target.value });
                      }}
                      style={{
                        position: "absolute",
                        opacity: 0,
                        pointerEvents: "none",
                        width: "1px",
                        height: "1px",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>


            <div className={styles.fieldContainer}>
              <p className={styles.fieldLabel}>{t("addTags")}</p>
              <div className={styles.addTagsContainer}>
                <Button type="grayp" headerStyle={{ borderRadius: "999px" }} action={() => setShowAddTags(true)}>
                  <GrayTagIcon className={styles.tagIcon} />
                </Button>
                {tableData.selectedTags &&
                  tableData.selectedTags.length > 0 && (
                    <div
                      className={styles.tagsContainer}
                    >
                      {tableData.selectedTags.map((tag, idx) => {
                        function aclararColor(hex, porcentaje = 0.7) {
                          let r = parseInt(hex.slice(1, 3), 16);
                          let g = parseInt(hex.slice(3, 5), 16);
                          let b = parseInt(hex.slice(5, 7), 16);

                          r = Math.round(r + (255 - r) * porcentaje);
                          g = Math.round(g + (255 - g) * porcentaje);
                          b = Math.round(b + (255 - b) * porcentaje);

                          return `rgb(${r}, ${g}, ${b})`;
                        }

                        const backgroundColorClaro = aclararColor(tag.color || "#cccccc", 0.7);

                        return (
                          <span
                            key={tag.id}
                            className={styles.tagItem}
                            style={{
                              backgroundColor: backgroundColorClaro,
                              color: tag.color,
                            }}
                          >
                            <p
                              style={{ marginRight: "6px", fontWeight: "bold", color: tag.color, }}
                            >
                              {tag.name}
                            </p>
                            <span
                              onClick={() => {
                                const nuevasTags = tableData.selectedTags.filter(
                                  (_, i) => i !== idx
                                );
                                setSelectedTags(nuevasTags);
                                setTableData({
                                  ...tableData,
                                  selectedTags: nuevasTags,
                                });
                              }}
                            >
                              ×
                            </span>
                          </span>
                        );
                      })}
                    </div>
                  )}
              </div>
            </div>

            <Columns tableData={tableData} setTableData={setTableData} columnsOptions={columnsOptions} />
            <AccessPermit tableData={tableData} setTableData={setTableData} />

            <div className={`${styles.fieldContainer} ${styles.invitationContainer}`}>
                <div className={styles.inputContainer}>
                  <TwoPeopleGreen />
                  <input
                    type="text"
                    name="userEmail"
                    placeholder="example@gmail.com"
                    value={tableData?.userEmail}
                    onChange={handleChange}
                  />
                </div>
                <Button
                  action={() => handleSendInvitation()}
                  headerStyle={{ borderRadius: "999px" }}
                >
                  {t('invite')}
                </Button>
            </div>

              {invitedEmails.length > 0 && (
                <div className={styles.invitedList}>
                  {invitedEmails.map((email, index) => (
                    <div key={`${email}-${index}`} className={styles.invitedItem}>
                      <span className={styles.email}>{email}</span>
                      <span className={styles.status}>{t('waitingForAcceptance')}</span>
                    </div>
                  ))}
                </div>
              )}
          </div>
        </div>
      </ModalBlackBgTemplate>
      {showAddTags && (
        <NewTag
          setShowNewTagModal={setShowAddTags}
          setSelectedTags={setSelectedTags}
          selectedTags={selectedTags}
          setTags={setTags}
          tags={tags}
        />
      )}
    </>
  );
};

export default NewTable;
