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
import { createTable, getTableDataFiltered, getTables, getTablesWithCounts, getTableDataMain, SendEmailInvitation} from "../../../../../actions/user";
import { setShowModal } from "../../../../../slices/userSlices";
import { v4 as uuidv4 } from 'uuid';

const NewTable = () => {
  const {selectedWorkspaceId, workspaces } = useSelector(
    (state) => ({
      selectedWorkspaceId: state.workspace.selectedWorkspaceId,
      workspaces: state.workspace.workspaces,

    }),
    shallowEqual
  );
  
  const { t } = useTranslation("navbarAdmin");
  const dispatch = useDispatch();
  const [showAddTags, setShowAddTags] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [tags, setTags] = useState([]);
  const [invitedEmails, setInvitedEmails] = useState([]);
  const [workspacesShare, setWorkspacesShare] = useState(false);
  const [selectedWorkspaces, setSelectedWorkspaces] = useState([]);
  const [tableData, setTableData] = useState({
    id: uuidv4(),
    name: "",
    type: {key: "blank", value: t("newTable")},
    columns: "",
    AccessPermitType: "public",
    color: "#000000",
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

  const [permissions, setPermissions] = useState({
  read: true,
  write: false
});

const permissionValue = permissions.write ? 2 : (permissions.read ? 1 : 0);

  const handlePermissionChange = (type) => {
    setPermissions(prev => {
      if (type === 'write') {
        return {
          ...prev,
          write: !prev.write,
          read: !prev.write ? true : prev.read
        };
      } else if (type === 'read') {
        return {
          ...prev,
          read: !prev.read,
          write: prev.write && !prev.read ? false : prev.write
        };
      }
      return prev;
    });
  };

  const closeWorkspace = () => {
    setWorkspacesShare(false);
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
  const [initialTablesColorMapArray, setInitialTablesColorMapArray] = useState([
    "#0000ff",
    "#10a37f",
    "#F6851b",
    "#000000",
    "#d4af37",
    "#FF6B6B",
    "#4ECDC4",
    "#45B7D1",
    "#96CEB4",
    "#FFEAA7",
    "#DDA0DD",
    "#98D8C8",
    "#F7DC6F",
    "#BB8FCE",
    "#85C1E9"
  ]

  )

  const handleWorkspaceToggle = (workspace) => {
  setSelectedWorkspaces(prev => {
    const isSelected = prev.some(w => w._id === workspace._id);
    if (isSelected) {
      return prev.filter(w => w._id !== workspace._id);
    } else {
      return [...prev, workspace];
    }
  });
};
console.log(selectedWorkspaces,'selectedWorkspaces')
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
        id: tableData.id,
        headers: tableData.columns,
        name: tableData.name,
        type: tableData.type.key,
        color: tableData.color,
        selectedTags: tableData.selectedTags,
        userEmail: tableData.userEmail,
        activateAlerts: tableData.activateAlerts,
        accessPermitType: tableData.AccessPermitType,
        selectedColumnOption: tableData.selectedColumnOption,
        tags: tableData.tags,
        workspacestotable: selectedWorkspaces,
        tableVariables: tableData.tableVariables || [],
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
const baseUrl = window.location.origin;
const acceptUrl = `${baseUrl}/admin/home/accept-invite-table/${selectedWorkspaceId}/settings/workspace?tableId=${encodeURIComponent(tableData.id)}`;
const handleSendInvitation = async () => {
  const input = tableData?.userEmail?.trim();
  if (!input) return;

  const emails = input
    .split(',')
    .map(email => email.trim())
    .filter(email => email.length > 0);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const validEmails = emails.filter(email => emailRegex.test(email));
  const invalidEmails = emails.filter(email => !emailRegex.test(email));

  if (invalidEmails.length > 0) {
    console.warn("Correos inválidos:", invalidEmails);
  }
  if (validEmails.length === 0) return;

  try {
    const promises = validEmails.map(email =>
      dispatch(
        SendEmailInvitation({
          link: acceptUrl,
          email,
          workspaceId: selectedWorkspaceId,
          tableId : tableData.id,
          permissionValue
        })
      )
    );

    await Promise.all(promises);

    setInvitedEmails((prev) => [...prev, ...validEmails]);
    handleChange({ target: { name: "userEmail", value: "" } });
  } catch (error) {
    console.error("Error al enviar invitaciones:", error);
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
              <p className={styles.fieldLabel}>{t("tableType")}</p>
           <div style={{ width: "fit-content" }}>
           <CustomDropdown
                father="tablesType"
                typeIcons={iconMap}
                height="35px"
                options={typeOptions.map(option => option.key)}
                selectedOption={tableData.type.key}
                setSelectedOption={(options) => {
                  if (options.type) {
                    const selectedTypeOption = typeOptions.find(opt => opt.key === options.type);
                    if (selectedTypeOption) {
                      setTableData({
                        ...tableData,
                        type: selectedTypeOption,
                        color: options.color || tableData.color
                      });
                    }
                  } else if (options.color) {
                    setTableData({ ...tableData, color: options.color });
                  } else {
                    // Manejo para cuando se selecciona solo el tipo
                    const selectedTypeOption = typeOptions.find(opt => opt.key === options);
                    if (selectedTypeOption) {
                      setTableData({
                        ...tableData,
                        type: selectedTypeOption
                      });
                    }
                  }
                }}
                placeholder="Seleccione el tipo"
                generalStyleFilterSort={{
                  background: "transparent",
                  minWidth: "10px",
                  color: "var(--black)",
                }}
                arrowSizeCustom={12}
                stateStripe={false}
                doubleScroll={true}
                secondOptions={["#0000ff", "#10a37f", "#F6851b", "#000000", "#d4af37"]}
                initialTablesColorMapArray={initialTablesColorMapArray}
                currentColor={tableData.color}
                setCurrentColor={(color) => {
                  setTableData({ ...tableData, color });
                }}
              />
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
           <div className={styles.fieldContainer}>
              <p className={styles.fieldLabel}>{t("permissions")}</p>
              <div>
                <label>
                  <input
                    type="checkbox"
                    checked={permissions.read}
                    onChange={() => handlePermissionChange('read')}
                  />{' '}
                  {t("lectura")}
                </label>
                <label style={{ marginLeft: '16px' }}>
                  <input
                    type="checkbox"
                    checked={permissions.write}
                    onChange={() => handlePermissionChange('write')}
                  />{' '}
                  {t("edición")}
                </label>
              </div>
            </div>
            <Columns tableData={tableData} setTableData={setTableData} columnsOptions={columnsOptions} />
            <AccessPermit acceptUrl={acceptUrl} tableData={tableData} setTableData={setTableData} />

            <div className={`${styles.fieldContainer} ${styles.invitationContainer}`}>
                <div className={styles.inputContainer}>
                  <TwoPeopleGreen />
                  <input
                    type="text"
                    name="userEmail"
                    placeholder="ejemplo1@gmail.com, ejemplo2@gmail.com"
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

             <div className={styles.fieldContainer}>
              <Button
                  action={() => setWorkspacesShare(prev => !prev)}
                  headerStyle={{ borderRadius: "999px" }}
                >
                {t('shareTable')}
                </Button>

              {workspacesShare && (
              <ModalBlackBgTemplate
               customStyle={{
                  maxWidth: "200px",
                  width: "90%",
                  margin: "40px auto",
                  height: "20vh",
                  maxHeight: "60vh",
                  minHeight: "60vh",
                }}
                close={closeWorkspace}
              >
                  <div className={styles.workspacesList}>
                    <span>{t('sharedTablewithWorkspaces')}</span>
                    {workspaces
                      .filter(workspace => workspace._id !== selectedWorkspaceId)
                      .map((workspace) => (
                        <label key={workspace._id} className={styles.workspaceCheckboxItem}>
                          <input
                            type="checkbox"
                            checked={selectedWorkspaces.some(w => w._id === workspace._id)}
                            onChange={() => handleWorkspaceToggle(workspace)}
                          />
                          <span>{workspace.title || workspace.name}</span>
                          {workspace._id === selectedWorkspaceId && (
                            <span style={{ color: 'gray', marginLeft: '8px' }}>({t('current')})</span>
                          )}
                        </label>
                      ))}
                  </div>
              </ModalBlackBgTemplate>
              )}
            </div>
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
