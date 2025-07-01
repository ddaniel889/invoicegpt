import styles from "./HomeExplorer.module.css";
import { useState } from "react";

import { ReactComponent as IconAddAsset } from "./assets/icon-add-asset.svg";
import { ReactComponent as IconAddBot } from "./assets/icon-add-bot.svg";
import { ReactComponent as IconAddContact } from "./assets/icon-add-contact.svg";
import { ReactComponent as IconAddEvent } from "./assets/icon-add-event.svg";
import { ReactComponent as IconAddFolder } from "./assets/icon-add-folder.svg";
import { ReactComponent as IconAddTable } from "./assets/icon-add-table.svg";
import { ReactComponent as IconAddWorkflow } from "./assets/icon-add-workflow.svg";
import { ReactComponent as IconBots } from "./assets/icon-bots.svg";
import { ReactComponent as IconCalendar } from "./assets/icon-calendar.svg";
import { ReactComponent as IconChats } from "./assets/icon-chats.svg";
import { ReactComponent as IconConf } from "./assets/icon-conf.svg";
import { ReactComponent as IconContact } from "./assets/icon-contact.svg";
import { ReactComponent as IconDocument } from "./assets/icon-document.svg";
import { ReactComponent as IconExploreCommunity } from "./assets/icon-explore-community.svg";
import { ReactComponent as IconAsset } from "./assets/icon-asset.svg";
import { ReactComponent as IconHelp } from "./assets/icon-help.svg";
import { ReactComponent as IconMore } from "./assets/icon-more.svg";
import { ReactComponent as IconPanel } from "./assets/icon-panel.svg";
import { ReactComponent as IconStar } from "./assets/icon-star.svg";
import { ReactComponent as IconSuggestion } from "./assets/icon-suggestion.svg";
import { ReactComponent as IconTable } from "./assets/icon-table.svg";
import { ReactComponent as IconTables } from "./assets/icon-tables.svg";
import { ReactComponent as IconTransaction } from "./assets/icon-transaction.svg";
import { ReactComponent as IconUpload } from "./assets/icon-upload.svg";
import { ReactComponent as IconWorkflows } from "./assets/icon-workflows.svg";
import { ReactComponent as IconAddTransaction } from "./assets/icon-add-transaction.svg";
import { ReactComponent as IconWorkspace } from "./assets/icon-workspace.svg";


const HomeExplorer = ({ isOpen, setIsOpen }) => {

    const [menuSections, setMenuSections] = useState([{
        name: "Panel",
        label: "Panle",
        icon: <IconPanel />,
        action: () => {
            console.log("Panel");
            navigate("/admin/panel");
        }
    }, {
        name: "Workflows",
        label: "Workflows",
        icon: <IconWorkflows />,
        label: 200,
        action: () => {
            console.log("Workflows");
            navigate("/admin/workflows");
        }
    }, {
        name: "Bots",
        label: "Bots",
        icon: <IconBots />,
        action: () => {
            console.log("Bots");
            navigate("/admin/chats");
        }
    }, {
        name: "Conversations",
        label: "Conversations",
        icon: <IconChats />,
        label: 200,
        action: () => {
            console.log("Conversations");
            navigate("/admin/chats");
        }
    }, {
        name: "Calendario",
        label: "Calendar",
        icon: <IconCalendar />,
        label: 200,
        action: () => {
            console.log("Calendar");
            navigate("/admin/calendar");
        }
    }])

    const [menuPoints, setMenuPoints] = useState([{
        name: "Nueva Transacción",
        icon: <IconAddTransaction />,
        action: () => {
            console.log("Tables");
            navigate("/admin/transactions");
        }
    }, {
        name: "Subir Archivo/s",
        icon: <IconUpload />,
        action: () => {
            console.log("Upload");
            navigate("/admin/assets");
        }
    }, {
        name: "Más",
        icon: <IconMore />,
        action: () => {
            console.log("More");
            setActiveTab(true);
        }
    }, {
        name: "Nueva tabla",
        icon: <IconAddTable />,
        disabled: true,
        action: () => {
            console.log("Tables");
            navigate("/admin/tables");
        }
    }, {
        name: "Nueva carpeta",
        icon: <IconAddFolder />,
        disabled: true,
        action: () => {
            console.log("Tables");
            alert(1)
        }
    }, {
        name: "Nuevo contacto",
        icon: <IconAddContact />,
        disabled: true,
        action: () => {
            console.log("Tables");
            navigate("/admin/contacts");
        }
    }, {
        name: "Nuevo activo",
        icon: <IconAddAsset />,
        disabled: true,
        action: () => {
            console.log("Tables");
            navigate("/admin/assets");
        }
    }, {
        name: "Nuevo bot",
        icon: <IconAddBot />,
        disabled: true,
        action: () => {
            console.log("Tables");
            navigate("/admin/bots");
        }
    }, {
        name: "Nueva chat",
        icon: <IconChats />,
        disabled: true,
        action: () => {
            console.log("Tables");
            alert(2)
        }
    }, {
        name: "Nueva Workflow",
        icon: <IconAddWorkflow />,
        disabled: true,
        action: () => {
            console.log("Tables");
            alert(3)
        }
    }, {
        name: "Nuevo evento",
        icon: <IconAddEvent />,
        disabled: true,
        action: () => {
            console.log("Tables");
            alert(5)
        }
    }])

    const [menuTables, setMenuTables] = useState([{
        name: "Tablas",
        icon: <IconTables />,
        action: () => {
            console.log("Tables");
            setActiveTab(true);
        }
    }, {
        name: "Documentos",
        icon: <IconDocument />,
        disabled: false,
        label: 200,
        action: () => {
            console.log("Tables");
        }
    }, {
        name: "Activos",
        icon: <IconAsset />,
        disabled: false,
        label: 300,
        action: () => {
            console.log("Tables");
        }
    }, {
        name: "Contactos",
        icon: <IconContact />,
        disabled: false,
        label: 400,
        action: () => {
            console.log("Tables");
        }
    }, {
        name: "Tabla",
        icon: <IconAddFolder />,
        disabled: false,
        label: 500,
        action: () => {
            console.log("Tables");
        }
    }])

    const [menuMore, setMenuMore] = useState([{
        name: "Explorar Community",
        icon: <IconExploreCommunity />,
        action: () => {
            console.log("Tables");
        }
    }, {
        name: "Obtener Plus",
        icon: <IconStar />,
        action: () => {
            console.log("Tables");
        }
    }, {
        name: "Plan Plus",
        icon: <IconTransaction />,
        label: 600,
        action: () => {
            console.log("Tables");
        }
    }, {
        name: "Configuración",
        icon: <IconConf />,
        action: () => {
            console.log("Tables");
            navigate("/admin/settings/general");
        }
    }, {
        name: "Centro de Ayuda",
        icon: <IconHelp />,
        action: () => {
            console.log("Tables");
            navigate("/help");
        }
    }, {
        name: "Enviar sugerencia",
        icon: <IconSuggestion />,
        action: () => {
            console.log("Tables");
            navigate("/contacts");
        }
    }
    ]);


    const [isHoverPoint, setIsHoverPoint] = useState(null);
    const isHover = (e, name) => {
        if (!e) return setIsHoverPoint(null);

        const x = e.target.getBoundingClientRect().x;
        const y = e.target.getBoundingClientRect().y;
        setIsHoverPoint({ x, y, name });
    }

    return (
        <>
            <div className={`${styles.container} ${isOpen ? styles.activeTab : ""} ${true ? styles.isTransparent : ""}`}>
                <div className={styles.workspaceContainer}>
                    <div>
                        <IconWorkspace />
                    </div>
                    <b>
                        Workspace 1
                    </b>
                    <IconStar />
                </div>

                <div className={styles.menuSections}>
                    {menuSections.map((item) => (
                        <div
                            key={item.name}
                            className={styles.menuItem}
                            onClick={item.action}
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
                            {item.label && (
                                <label>{item.label}</label>
                            )}
                        </div>
                    ))}
                </div>
                <div className={styles.menuSections}>
                    {menuPoints.map((item) => (
                        <div
                            key={item.name}
                            className={styles.menuItem}
                            onClick={item.action}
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
                            {item.label && (
                                <label>{item.label}</label>
                            )}
                        </div>
                    ))}
                </div>
                <div className={styles.menuSections}>
                    {menuTables.map((item) => (
                        <div
                            key={item.name}
                            className={styles.menuItem}
                            onClick={item.action}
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
                            {item.label && (
                                <label>{item.label}</label>
                            )}
                        </div>
                    ))}
                </div>
                <div className={styles.menuSections}>
                    {menuMore.map((item) => (
                        <div
                            key={item.name}
                            className={styles.menuItem}
                            onClick={item.action}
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
                            {item.label && (
                                <label>{item.label}</label>
                            )}
                        </div>
                    ))}
                </div>
            </div>
            {/* {isHoverPoint && ( */}
            {isHoverPoint && (
                <div
                    className={styles.tooltip}
                    style={{
                        position: "absolute",
                        top: isHoverPoint?.y || 100,
                        // left: isHoverPoint?.x || 40,
                        left: 34,
                        zIndex: 1000
                    }}>
                    {isHoverPoint?.name || "test"}
                </div>
            )}
        </>
    );
};

export default HomeExplorer;