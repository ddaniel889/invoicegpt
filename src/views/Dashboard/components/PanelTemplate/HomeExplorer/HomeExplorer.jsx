import { useEffect, useState } from "react";
import styles from "./HomeExplorer.module.css";
import {

    DndContext,
    closestCenter,
    useSensor,
    useSensors,
    PointerSensor,
} from "@dnd-kit/core";
import {
    arrayMove,
    SortableContext,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useNavigate, useLocation } from "react-router-dom";
import { shallowEqual, useDispatch, useSelector } from "react-redux";

import SortableItem from '../../NavigationPopups/ContactAssetNavigation/SortableItem'

import { ReactComponent as IconExpand } from "./assets/icon-expand.svg";
import { ReactComponent as IconAddAsset } from "./assets/icon-add-asset.svg";
import { ReactComponent as IconAddContact } from "./assets/icon-add-contact.svg";
import { ReactComponent as IconContracted } from "./assets/iconContracted.svg";
import { ReactComponent as IconAddFolder } from "./assets/icon-add-folder.svg";
import { ReactComponent as IconAddTable } from "./assets/icon-add-table.svg";
import { ReactComponent as IconChats } from "./assets/icon-chats.svg";
import { ReactComponent as IconAddWorkflow } from "./assets/icon-add-workflow.svg";
import { ReactComponent as IconBots } from "./assets/icon-bots.svg";
import { ReactComponent as IconConf } from "./assets/icon-conf.svg";
import { ReactComponent as IconExploreCommunity } from "./assets/icon-explore-community.svg";
import { ReactComponent as IconHelp } from "./assets/icon-help.svg";
import { ReactComponent as IconMore } from "./assets/icon-more.svg";
import { ReactComponent as IconLess } from "./assets/icon-star.svg";
import { ReactComponent as IconStar } from "./assets/icon-star.svg";
import { ReactComponent as IconSuggestion } from "./assets/icon-suggestion.svg";
import { ReactComponent as IconUpload } from "./assets/icon-upload.svg";
import { ReactComponent as IconWorkflows } from "./assets/icon-workflows.svg";
import { ReactComponent as IconAddTransaction } from "./assets/icon-add-transaction.svg";
import { ReactComponent as IconWorkspace } from "./assets/icon-workspace.svg";
import { ReactComponent as IconDoc } from "./assets/icon-doc.svg";
import { ReactComponent as IconAddChat } from "./assets/icon-add-chat.svg";
import { ReactComponent as IconMagic } from "./assets/icon-magic.svg";
import { ReactComponent as ContactIconColor } from "../../../assets/contactIconColor.svg";
import { ReactComponent as AssetIconColor } from "../../../assets/assetIconColor.svg";
import { ReactComponent as DocIconColor } from "../../../assets/docIconColor.svg";
// import { ReactComponent as TableIconColor } from "../../../assets/tableIconColor.svg";
import { ReactComponent as TableIconDefault } from "../../../assets/tableIconDefault.svg";
import { ReactComponent as TableIconAdd } from "../../../assets/tableIconAddDefault.svg";
import { ReactComponent as StarPlus } from "../../../assets/starPlus.svg";

import TruncatedText from "../../FileExplorer/TruncatedText/TruncatedText";
import { setGlobalSearch, setShowModal } from "../../../../../slices/userSlices";
import { cancelHoverHideTimer, startHoverHideTimer } from "../../../../../slices/userSlices";
import { 
    createTable, 
    getTablesWithCounts, 
    reorderedTable, 
    getTables, 
    getTableDataFiltered,
    getTableDataMain,
    exportTable,
    deleteTable,
    createTableData,
    refreshTableInfo
} from "../../../../../actions/user";
import { useTranslation } from "react-i18next";
import { setCurrentPath } from "../../../../../slices/scalewaySlices";

import { usePermissions } from "../../../../../utils/usePermissions";
import { getUserFiles } from "../../../../../actions/scaleway";
import useExcelFile from "../../../../../hooks/useExcelFile";

import HelpPopup from "../../HelpPopup/HelpPopup";
import DeleteChatAgents from "../../DeleteChatAgents/DeleteChatAgents";
import useTables from "../../../../../hooks/useTables";
import SelectAgentModal from "../../../screens/ChatView/SelectAgentModal/SelectAgentModal";




const HomeExplorer = ({
    isOpen,
    setIsOpen,
    isTransparent,
    setActiveFileExplore,
    zIndex,
    handleSidebarClose
}) => {
    const { t } = useTranslation(["Contacts", "Assets"]);

    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();
    const { handleExcelFile } = useExcelFile();

        
    const { currentUserWorkspaceInfo, loadingUserWorkspaceInfo, errorUserInfo } = useSelector(
        (state) => ({
            currentUserWorkspaceId: state.workspace.selectedWorkspaceId,
            currentUserWorkspaceInfo: state.workspace.currentUserWorkspaceInfo,
            loadingUserInfo: state.workspace.loadingUserInfo,
            errorUserInfo: state.workspace.errorUserInfo,
        }),
        shallowEqual
    );

    const {
        tableDataMain,
        setFeedBackIsOpen,
        setActiveSelectIndex,
        setTalkToAIAssetInfo,
        setSelectedRowIndex,
        talkToAi,
        talkToAIAssetInfo,
        showSelectAgent,
        setShowSelectAgent,
        setSelectedAgent
    } = useTables({});
    const {
        shouldShowWorkflows,
        shouldShowBots,
        shouldShowConversations,
        shouldShowTables,
        canCreateWorkflows,
        canCreateBots,
        canCreateConversations,
        canCreateTables,
        permissionsUserInWorkspace
    } = usePermissions();

    const {
        user,
        tablesSidebar,
        tableDataMap
    } = useSelector((state) => state.user);
    console.log(tablesSidebar, "tablesSidebar")
    console.log(tableDataMap, "tableDataMap")
    const { workspaceSelected } = useSelector((state) => state.workspace)     
    const currentMember = workspaceSelected?.members?.find(
        (member) => member._id === user.id
    );

    const tableAccessIds = currentMember?.tableAccess || [];
    const sortByOrder = (arr) => {
        if (!arr || !Array.isArray(arr)) return [];
        return [...arr].sort((a, b) => a.order - b.order);
    }
    const ordered = sortByOrder(tablesSidebar)
    const [tables, setTables] = useState(ordered)

    const { chatCount } = useSelector((state) => state.chat);
    const { userAutomations } = useSelector((state) => state.automate);
    const { userFiles, currentPath } = useSelector((state) => state.scaleway);
    const { chatList, searchTerm: searchTermState } = useSelector(
        (state) => state.chat
    );
    useEffect(() => {
        const getFilesS3 = async () => {
            const userLocalStorage = localStorage.getItem("user");
            const parsedUser = userLocalStorage ? JSON.parse(userLocalStorage) : null;
            await dispatch(
                getUserFiles({ currentPath })
            );
        }

        getFilesS3()
    }, [])
    useEffect(() => {
        setTables(ordered)
    }, [tablesSidebar])

    useEffect(() => {
        setMenuSections(prevSections =>
            prevSections.map(section => {
                if (section.name === t('Workflows')) {
                    return {
                        ...section,
                        disabled: !shouldShowWorkflows,
                        label: userAutomations?.length || 0
                    };
                }
                if (section.name === t('bots')) {
                    return {
                        ...section,
                        disabled: !shouldShowBots
                    };
                }
                if (section.name === t('conversations')) {
                    return {
                        ...section,
                        disabled: !shouldShowConversations,
                        label: chatList?.length || 0
                    };
                }
                if (section.name === t('docs')) {
                    return {
                        ...section,
                        label: userFiles?.length || 0   
                    };
                }
                return section;
            })
        );

        setMenuPoints(prevPoints =>
            prevPoints.map(point => {
                if (point.name === t('newWorkflow')) {
                    return {
                        ...point,
                        disabled: !canCreateWorkflows
                    };
                }
                if (point.name === t('newTable')) {
                    return {
                        ...point,
                        disabled: !canCreateTables
                    };
                }
                if (point.name === t('newChat')) {
                    return {
                        ...point,
                        disabled: !canCreateConversations
                    };
                }
                return point;
            })
        );

        // setMenuTables(prevTables =>
        //     prevTables.map(table => {
        //         if (table.name === t('tables')) {
        //             return {
        //                 ...table,
        //                 disabled: !shouldShowTables
        //             };
        //         }
        //         return table;
        //     })
        // );

    }, [permissionsUserInWorkspace, t, chatList, userAutomations, userFiles]);


    let isExpanded = isOpen;

    const [menuSections, setMenuSections] = useState([{
        name: t('expand'),
        icon: <IconExpand />,
        iconContracted: <IconContracted style={{ width: "30px", height: "30px" }} />,
        action: () => {
            if (isExpanded) {
                setIsOpen(false);
                isExpanded = false;
            } else {
                setIsOpen(true);
                isExpanded = true;
            }
        }
    }, {
        name: t('docs'),
        icon: <IconDoc />,
        label: userFiles?.length || 0,
        helpId: '2-30',
        action: (() => {
            let clickTimeout = null;
            return () => {
                if (clickTimeout !== null) {
                    clearTimeout(clickTimeout);
                    clickTimeout = null;
                    navigate("/admin/panel/");
                    dispatch(setCurrentPath(user.id + "/"));
                    dispatch(setGlobalSearch(""))
                } else {
                    clickTimeout = setTimeout(() => {
                        setIsOpen(true);
                        setActiveFileExplore(prev => !prev);
                        clickTimeout = null;
                    }, 250);
                }
            };
        })()
    },  {
        name: t('Workflows'),
        icon: <IconWorkflows />,
        label: userAutomations?.length || 0,
        helpId: '2-31',
        action: () => {
            navigate("/admin/workflow");
        },
        disabled: false 
    }, {
        name: t('conversations'),
        icon: <IconChats />,
        label: chatList?.length || 0,
        action: () => {
            setIsOpen(true);
            setActiveFileExplore(false);
            navigate("/admin/chats");
        },
        disabled: false 
    },{
        name: t('agents'),
        icon: <IconBots />,
        action: () => {
            dispatch(setShowModal('selectAgent'));
        },
        disabled: false 
    }, 
    ])
    const [showMoreMenuPoints, setShowMoreMenuPoints] = useState(false);

    const [menuPoints, setMenuPoints] = useState([{
        name: t('newDocument'),
        icon: <IconAddTransaction />,
        helpId: '2-16',
        action: () => {
            dispatch(setShowModal('newDocument'));
        }
    }, {
        name: t('uploadFile'),
        icon: <IconUpload />,
        helpId: '2-13',
        action: () => {
            dispatch(setShowModal('location'));

        }
    }, {
        name: t('more'),
        icon: <IconMore />,
        helpId: '2-15',
        action: () => {
            setShowMoreMenuPoints(prev => !prev);
        }
    }, {
        name: t('less'),
        icon: <IconLess />,
        action: () => {
            setShowMoreMenuPoints(prev => !prev);
        }
    }, {
        name: t('newTable'),
        icon: <IconAddTable />,
        helpId: '2-21',
        action: () => {
            dispatch(setShowModal('newTable'));
            // navigate("/admin/tables");
        },
        disabled: false 
    }, {
        name: t('newFolder'),
        icon: <IconAddFolder />,
        helpId: '2-14',
        disabled: false, 
        action: () => {
            dispatch(setShowModal('createFolder'));
        }
    }, {
        name: t('newContact'),
        icon: <IconAddContact />,
        helpId: '2-17',
        disabled: false, 
        action: () => {
            dispatch(setShowModal('newContact'));
        }
    }, {
        name: t('newAsset'),
        helpId: '2-18',
        icon: <IconAddAsset />,
        disabled: false, 
        action: () => {
            dispatch(setShowModal('newAsset'));
        }
    }, {
        name: t('newChat'),
        helpId: '2-19',
        icon: <IconAddChat />,
        action: () => {
            navigate("/admin/chats");
        },
        disabled: false
    }, {
        name: t('newWorkflow'),
        helpId: '2-20',
        icon: <IconAddWorkflow className={styles.noFill} />,
        action: () => {
            dispatch(setShowModal('automate'));
        },
        disabled: false
    }
    ])
    const tablePagination = 5
    const [menuTable, setMenuTable] = useState(0)
    const [less, setLess] = useState([{
        name: t('less'),
        icon: <IconMore />,
        action: () => {
            setMenuTable((prev) => prev - 1)
        }
    }])
    const [more, setMore] = useState([
        {
            name: t('more'),
            icon: <IconMore />,
            action: () => {
                setMenuTable((prev) => prev + 1)
            }
        }])

    const [menuTables, setMenuTables] = useState([{
        name: t('tables'),
        icon: <TableIconDefault className={styles.iconTable} />,
        action: () => {
            navigate("/admin/tables");
        },
        disabled: location.pathname === "/admin/tables"
    }])


    const [menuMore, setMenuMore] = useState([{
        name: t('explorerCommunity'),
        icon: <IconExploreCommunity />,
        helpId: '2-25',
        action: () => {
            navigate('/admin/marketplace')
        }
    }, {
        name: t('getPlus'),
        icon: <IconStar />,
        helpId: '2-10',
        className: 'plusIcon',
        action: () => {
            dispatch(setShowModal('plus'));
        }
    }, {
        name: t('setting'),
        icon: <IconConf />,
        action: () => {
            let path = location.pathname.split("/");

            if (path[2]) {
                path = '/' + path[2]
            }

            navigate(`/admin${path}/settings/general`);
            dispatch(setShowModal('settings'));
        }
    }, {
        name: t('helpCenter'),
        icon: <IconHelp />,
        action: () => {
            navigate('/admin/help');
        }
    }, {
        name: t('sendSuggestion'),
        icon: <IconSuggestion />,
        action: () => {
            window.open('/contact', '_blank');
        }
    }
    ]);





    const [isHoverPoint, setIsHoverPoint] = useState(null);
    const [selectedOption, setSelectedOption] = useState(null);
    const [showDeleteTableModal, setShowDeleteTableModal] = useState(null);
    const [selectedTableId, setSelectedTableId] = useState(null);



    const isHover = (e, name) => {
        if (!e) return setIsHoverPoint(null);

        const x = e.target.getBoundingClientRect().x;
        const y = e.target.getBoundingClientRect().y;
        setIsHoverPoint({ x, y, name });
    }

    const handleContextMenu = (e, table, tableData) => {
        e.preventDefault();
        e.stopPropagation();
        
        setSelectedOption({
            table: table,
            tableData: tableData,
            x: e.clientX,
            y: e.clientY,
        });
    };

    const handleOpenTable = (table) => {
        navigate(`/admin/tables/${table._id}`);
        setSelectedOption(null);
    };

    const handleExportTable = (table) => {
        console.log('exportando', table)
        // Buscar en tableDataMain el objeto que tenga tableId igual al _id de la tabla
        const tableData = tableDataMain.find(data => data.tableId === table._id);
        if (tableData) {
            dispatch(exportTable(tableData))
        } else {
            console.error('No se encontró tableData para la tabla:', table._id);
        }
    };

    const deleteTableAndUpdateView = async (
        dispatch,
        table,
        tableView,
        setActiveSelectIndex,
        id,
        navigate
    ) => {
        await dispatch(deleteTable({ tableId: table._id }));
        await dispatch(getTablesWithCounts());
        await dispatch(getTableDataMain());
        
        setActiveSelectIndex && setActiveSelectIndex(null);
        if (id) {
            navigate("/admin/tables");
        }
    };

    const handleDeleteTable = (table) => {
        setShowDeleteTableModal(table);
        setSelectedOption(null);
    };
    
    const handleImportTable = (table) => {
        // Buscar en tableDataMain el objeto que tenga tableId igual al _id de la tabla
        const tableData = tableDataMain.find(data => data.tableId === table._id);
        if (!tableData) {
            console.error('No se encontró tableData para la tabla:', table._id);
            return;
        }

        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.xlsx,.xls,.csv,.ods';
        input.onchange = async (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          try {
            const data = await handleExcelFile(file);
    
            let headersArray = [];
            if (data && data.length > 0) {
              const firstObject = data[0];
              const properties = Object.keys(firstObject);
              headersArray = properties.map(prop => ({
                title: prop,
                key: prop,
                label: prop,
                type: "textBox",
                selected: false,
                editing: false
              }));
    
            }
    
    
    
            const allPromise = Promise.all(data.map(async (item, index) => {
              const stringItem = Object.fromEntries(
                Object.entries(item).map(([key, value]) => [
                  key,
                  value !== null && value !== undefined ? String(value) : ''
                ])
              );
    
              const shouldUpdateHeaders = index === 0 ? "update" : false;
    
              return await dispatch(
                createTableData({
                  tableId: tableData.tableId,
                  headers: headersArray,
                  data: stringItem,
                  type: "blank",
                  changeHeaders: shouldUpdateHeaders
                })
              );
            }));
    
            await allPromise;
    
            dispatch(refreshTableInfo({ tableId: tableData.tableId }));
            await dispatch(getTableDataMain())
    
          } catch (err) {
            console.error('Error processing Excel:', err);
          } finally {
            setFeedBackIsOpen(false);
            setActiveSelectIndex(null);
          }
        };
        input.click();
      }
    
    const typeIcons = {
        contacts: <ContactIconColor />,
        docs: <DocIconColor />,
        assets: <AssetIconColor />,
        // blank: <TableIconColor />,
        blank: <TableIconDefault />,
    };

    useEffect(() => {
        const getTables = async () => {
            const res = await dispatch(getTablesWithCounts())
        }
        getTables()
    }, [workspaceSelected])

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (selectedOption && !event.target.closest(`.${styles.menuOptions}`)) {
                setSelectedOption(null);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === 'Escape' && selectedOption) {
                setSelectedOption(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedOption]);

    // Actualizar el estado del botón de tables cuando cambie la ruta
    useEffect(() => {
        setMenuTables(prevTables =>
            prevTables.map(table => {
                if (table.name === t('tables')) {
                    return {
                        ...table,
                        disabled: location.pathname === "/admin/tables"
                    };
                }
                return table;
            })
        );
    }, [location.pathname, t]);

    const sensors = useSensors(useSensor(PointerSensor));

    const handleDragEnd = (event) => {
        const { active, over } = event;
        if (!over) return;

        if (active.id !== over.id) {
            const oldIndex = tables.findIndex((p) => p._id === active.id);
            const newIndex = tables.findIndex((p) => p._id === over.id);

            const reordered = arrayMove(tables, oldIndex, newIndex);


            setTables(reordered);

            const fn = async () => {

                await dispatch(reorderedTable(reordered))

                let res;
                let tables = [];
                res = await dispatch(getTables());
                if (res.payload?.tables) {
                    tables = res.payload.tables;
                }


                if (tables.length > 0) {
                    for (let table of tables) {
                        await dispatch(getTableDataFiltered({ tableId: table._id }));
                    }
                }
            }
            fn()


        }
    };
    console.log(tables, "tablesasd")
    return (
        <>
            <div className={`${styles.container} ${isOpen ? styles.activeTab : ""} ${isTransparent ? styles.isTransparent : ""}`} style={zIndex} >

                {user?.payMethod?.length == 0 && (
                    <div className={styles.workspaceContainer}>
                        <div>
                            <IconWorkspace />
                        </div>
                        <b>
                            Workspace 1
                        </b>
                        <IconStar />
                    </div>
                )}

                <div className={styles.menuSections}>
                    {menuSections.map((item) => (
                        <div
                            key={item.name}
                            className={styles.menuItem}
                            onClick={(e) => {
                                e.stopPropagation()
                                item.action()
                                handleSidebarClose && handleSidebarClose()
                            }}
                            style={{
                                display: item.disabled ? "none" : "flex"
                            }}
                            onMouseEnter={(e) => isHover(e, item.name)}
                            onMouseLeave={(e) => isHover(null)}
                        >

                            {item.helpId ? (
                                <HelpPopup helpId={item.helpId}>
                                    <div className={styles.menuItemIcon}>
                                        {item.name == t('expand') && isOpen ? item.iconContracted : item.icon}
                                        {(item.label && isOpen) ? (
                                            <label>{item.label}</label>
                                        ): null}
                                    </div>
                                </HelpPopup>
                            ) : (
                                <div className={styles.menuItemIcon}>
                                    {item.name == t('expand') && isOpen ? item.iconContracted : item.icon}
                                    {(item.label && isOpen) ? (
                                        <label>{item.label}</label>
                                    ): null}
                                </div>
                            )}
                            <span>{item.name}</span>
                            {(item.label && item.label > 0) ? (
                                <label>{item.label}</label>
                            ): null}

                        </div>
                    ))}
                </div>
                <div className={styles.menuSections}>
                    {menuPoints.filter(item => {
                        if (item.name === t('newDocument') || item.name === t('uploadFile')) {
                            return !item.disabled;
                        }
                        if (item.name === t('more')) {
                            return !showMoreMenuPoints;
                        }
                        if (item.name === t('less')) {
                            return showMoreMenuPoints;
                        }
                        if (showMoreMenuPoints) {
                            if (item.name === t('newTable') || item.name === t('newChat') || item.name === t('newWorkflow')) {
                                return !item.disabled;
                            }
                            return true;
                        }
                        return false;
                    }).map((item) => (
                        <div
                            key={item.name}
                            className={styles.menuItem}
                            onClick={() => {
                                item.action()
                                handleSidebarClose && handleSidebarClose()
                            }}
                            onMouseEnter={(e) => isHover(e, item.name)}
                            onMouseLeave={(e) => isHover(null)}
                        >
                            {item.helpId ? (
                                <HelpPopup helpId={item.helpId}>
                                    <div className={styles.menuItemIcon}>
                                        {item.icon}
                                    </div>
                                </HelpPopup>
                            ) : (
                                <div className={styles.menuItemIcon}>
                                    {item.icon}
                                </div>
                            )}
                            <span>{item.name}</span>
                            {(item.label && item.label > 0) ? (
                                <label>{item.label}</label>
                            ): null}
                        </div>
                    ))}
                </div>

                {(shouldShowTables || (currentMember?.tableAccess?.length > 0)) && (
                    <div className={styles.menuSections}>

                        {canCreateTables && (

                            <div
                                className={styles.menuItem}
                                onMouseEnter={(e) => {
                                    dispatch(cancelHoverHideTimer());
                                    dispatch(setShowModal({
                                        name: "add",
                                        x: 60,
                                        y: e.target.getBoundingClientRect().y - 160
                                    }))
                                }}
                                onMouseLeave={() => {
                                    dispatch(startHoverHideTimer(3000));
                                }}
                                onClick={async () => {

                                    if (canCreateTables) {
                                        await dispatch(
                                            createTable({
                                                headers: [

                                                    {
                                                        "title": "parameter 1",
                                                        "key": "parameter 1",
                                                        "label": "parameter 1",
                                                        "type": "",
                                                        "selected": false,
                                                        "editing": false
                                                    }
                                                ],
                                                name: "newTable",
                                                type: "blank",
                                                color: "black",
                                                selectedTags: [],
                                                userEmail: user.email,
                                                activateAlerts: false,
                                                accessPermitType: "public",
                                                selectedColumnOption: "none",
                                                tags: []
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
                                    }


                                }}
                            >
                                <div className={styles.menuItemIcon}>
                                    <TableIconAdd />
                                </div>
                                <span>
                                    Nueva tabla
                                </span>
                                <label>
                                    <IconMagic />
                                </label>
                            </div>
                        )}

                        {menuTables.map((item) => (
                            <div
                                key={item.name}
                                className={`${styles.menuItem} ${item.disabled ? styles.disabled : ''}`}
                                onClick={() => {
                                    if (!item.disabled) {
                                        item.action()
                                        handleSidebarClose && handleSidebarClose()
                                    }
                                }}
                                onMouseEnter={(e) => !item.disabled && isHover(e, item.name)}
                                onMouseLeave={(e) => isHover(null)}
                            >
                                <div className={styles.menuItemIcon} style={{ color: item.color }} >
                                    {item.icon}
                                </div>
                                <span>{item.name}</span>
                                {(item.label && item.label > 0) ? (
                                    <label>{item.label}</label>
                                ): null}
                            </div>
                        ))}

                        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                            <SortableContext items={tables?.length > 0 ? tables?.slice(0, (menuTable + 1) * tablePagination).map(p => p._id) : []} strategy={verticalListSortingStrategy}>
                                <ul>
                                    {tables?.slice(0, (menuTable + 1) * tablePagination).map((table, index) => {
                                        const hasAccess = Array.isArray(tableAccessIds) && tableAccessIds.includes(table._id);

                                      return (
                                            <SortableItem
                                            key={table._id}
                                            tableAccess={hasAccess}
                                            parameter={table}
                                            tableData={tableDataMap[table._id]?.filter(tab => tab.main == true)[0] || {}}
                                            index={index}
                                            action={() => {
                                                navigate(`/admin/tables/${table._id}`);
                                                handleSidebarClose && handleSidebarClose();
                                            }}
                                            father={'homeExplorerTable'}
                                            TruncatedText={TruncatedText}
                                            typeIcons={typeIcons}
                                            isOpen={isOpen}
                                            isHover={isHover}
                                            canEdit={canCreateTables}
                                            onContextMenu={handleContextMenu}
                                            />
                                        );
})}
                                </ul>
                            </SortableContext>
                        </DndContext>




                        {menuTable > 0 &&
                            (less.map((item) => (
                                <div
                                    key={item.name}
                                    className={styles.menuItem}
                                    onClick={() => {
                                        item.action()
                                        handleSidebarClose && handleSidebarClose()
                                    }}
                                    style={{
                                        display: item.disabled ? "none" : "flex"
                                    }}
                                    onMouseEnter={(e) => isHover(e, item.name)}
                                    onMouseLeave={(e) => isHover(null)}
                                >
                                    <div className={styles.menuItemIcon}>
                                        <p style={{ fontSize: "40px" }}>-</p>
                                    </div>
                                    <span>{item.name}</span>
                                    {(item.label && item.label > 0) ? (
                                        <label>{item.label}</label>
                                    ): null}
                                </div>
                            )))}
                        {(tables.length > 4 && (menuTable + 1) * tablePagination < tables.length) &&
                            (more.map((item) => (
                                <div
                                    key={item.name}
                                    className={styles.menuItem}
                                    onClick={() => {
                                        item.action()
                                        handleSidebarClose && handleSidebarClose()
                                    }}
                                    style={{
                                        display: item.disabled ? "none" : "flex"
                                    }}
                                    onMouseEnter={(e) => isHover(e, item.name)}
                                    onMouseLeave={(e) => isHover(null)}
                                >
                                    <div className={styles.menuItemIcon}>
                                        {item.icon}
                                    </div>
                                    <span>{item.name}</span>
                                    {(item.label && item.label > 0) ? (
                                        <label>{item.label}</label>
                                    ): null}
                                </div>
                            )))}

                    </div>
                )}
                <div className={styles.menuSections}>
                    {menuMore.map((item) => (
                        <div
                            key={item.name}
                            className={styles.menuItem}
                            onClick={() => {
                                item.action()
                                handleSidebarClose && handleSidebarClose()
                            }}
                            style={{
                                display: item.disabled ? "none" : "flex"
                            }}
                            onMouseEnter={(e) => isHover(e, item.name)}
                            onMouseLeave={(e) => isHover(null)}
                        >
                            {item.helpId ? (
                                <HelpPopup helpId={item.helpId}>
                                    <div 
                                    className={`${styles.menuItemIcon} ${item.className ? styles[item.className] : ''}`}
                                    
                                    >
                                        {item.icon}
                                    </div>
                                </HelpPopup>
                            ) : (

                                <div className={styles.menuItemIcon}>
                                    {item.icon}
                                </div>
                            )}
                            <span>{item.name}</span>
                            {(item.label && item.label > 0) ? (
                                <label>{item.label}</label>
                            ): null}
                        </div>
                    ))}
                </div>
            </div >
            {isHoverPoint && (
                <div
                    className={`${styles.tooltip} ${isOpen ? styles.active : ""}`}
                    style={{
                        position: "absolute",
                        top: isHoverPoint?.y || 100,
                        left: 64,
                        zIndex: 1000
                    }}>
                    {isHoverPoint?.name || "test"}
                </div>
            )}

            {selectedOption && (
                <ul
                    className={styles.menuOptions}
                    style={{
                        top: selectedOption.y,
                        left: selectedOption.x,
                    }}
                >
                    <li
                        onClick={(e) => {
                            e.stopPropagation();
                            handleOpenTable(selectedOption.table);
                        }}
                    >
                        {t("open")}
                    </li>
                    <li
                        onClick={(e) => {
                            e.stopPropagation();
                            handleExportTable(selectedOption.table);
                        }}
                    >
                        {t("export")}
                    </li>
                    <li
                        onClick={(e) => {
                            e.stopPropagation();
                            handleImportTable(selectedOption.table);
                        }}
                    >
                        {t("import")}
                    </li>
                    <li
                        onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteTable(selectedOption.table);
                        }}
                    >
                        {t("delete")}
                    </li>
                    <li
                        onClick={(e) => {
                            console.log('dandole click a talkToAI')
                            // Capturar el ID de la tabla antes de abrir el modal
                            setSelectedTableId(selectedOption.table._id);
                            setShowSelectAgent(true);
                        }}
                    >
                        {t("talkToAI")}
                    </li>
                </ul>
            )}



            {showDeleteTableModal && (
                <DeleteChatAgents
                    user={user}
                    variant={'confirm'}
                    type={'table'}
                    table={showDeleteTableModal}
                    deleteTableAndUpdateViewProps={{
                        tableView: null,
                        setActiveSelectIndex: null,
                        id: null,
                        navigate: navigate
                    }}
                    deleteTableAndUpdateView={deleteTableAndUpdateView}
                    setShowDeleteTableModal={setShowDeleteTableModal}
                    closeModal={() => setShowDeleteTableModal(null)}
                />
            )}

            {showSelectAgent && (
                <SelectAgentModal
                    close={() => {
                        setShowSelectAgent(false);
                        setSelectedTableId(null);
                    }}
                    setState={(value) => {
                        setShowSelectAgent(value);
                        if (!value) {
                            setSelectedTableId(null);
                        }
                    }}
                    finalTranscript={`Necesito más información sobre la tabla ${selectedTableId}`}
                />
            )}
          
        </>
    );
};

export default HomeExplorer;