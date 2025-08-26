import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import styles from "./ViewerContainer.module.css";

import { ReactComponent as IconDelete } from "../../assets/icon-delete.svg"
import { ReactComponent as IconSearch } from "../../assets/icon-search.svg"
import { ReactComponent as IconView } from "../../assets/icon-view.svg"
import { ReactComponent as IconLock } from "../../assets/icon-lock.svg"
import { ReactComponent as IconAutomate } from "../../assets/icon-automate.svg"
import { ReactComponent as IconEdit } from "../../assets/icon-edit.svg"
import { ReactComponent as IconPlus } from "../../assets/icon-plus.svg"

import { ReactComponent as IconTag } from "../../assets/icon-tag.svg"
import { ReactComponent as IconSend } from "../../assets/icon-tag.svg"
import { ReactComponent as IconEmail } from "../../assets/icon-tag.svg"
import { ReactComponent as IconPrint } from "../../assets/icon-tag.svg"
import { ReactComponent as IconCopy } from "../../assets/icon-tag.svg"
import { ReactComponent as IconDownload } from "../../assets/icon-tag.svg"
import { ReactComponent as IconShare } from "../../assets/icon-tag.svg"
import { ReactComponent as IconAttach } from "../../assets/icon-attach.svg"
import { ReactComponent as IconLocation } from "../../assets/icon-location.svg"

import ViewerDoc from "./ViewerDoc"
import ViewerAsset from "./ViewerAsset"
import ViewerContact from "./ViewerContact"
import ViewerAgent from "./ViewerAgent"
import ViewerApp from "./ViewerApp"
import ViewerWorkspace from "./ViewerWorkspace"
import ViewerTable from "./ViewerTable"

const ViewerContainer = ({ message }) => {
    const navigate = useNavigate()

    const data = message.text?.data || {}
    const type = message.text?.type || null

    const items = [
        {
            label: 'Categoría',
            value: 'Categoría'
        },
    ]

    const Tags = ({ items }) => {
        return (
            <div className={styles.viewerContainerTags}>
                {items.map((item, index) => (
                    <div
                        key={index}
                        className={styles.viewerContainerTagsItem}
                    >
                        {item.label}

                        <IconDelete />
                    </div>
                ))}
            </div>
        )
    }


    const [title, setTitle] = useState("")

    useEffect(() => {
        let text = ""
        if (type === 'docs') {
            text = "Buscar un nuevo documento"
        } else if (type === 'assets') {
            text = "Buscar un nuevo activo"
        } else if (type === 'contacts') {
            text = "Buscar un nuevo contacto"
        } else if (type === 'agents') {
            text = "Buscar un nuevo agente"
        }

        setTitle(text)
    }, [type])

    const [viewMore, setViewMore] = useState(false)

    const onViewMore = () => {
        setViewMore(!viewMore)
    }

    const onClick = () => {
        if (type === 'docs') {
            navigate(`/admin/docs/${data._id}`)
        } else if (type === 'assets') {
            navigate(`/admin/assets/${data._id}`)
        } else if (type === 'contacts') {
            navigate(`/admin/contacts/${data._id}`)
        } else if (type === 'agents') {
            navigate(`/admin/bots/${data._id}`)
        }
    }

    return (
        <div className={styles.viewerSection}>
            <div className={styles.viewerContainerSearch}>
                <p>
                    {title}
                </p>
                <div>
                    <IconSearch />
                    <input type="text" placeholder={title} />
                </div>
            </div>
            {type === 'docs' ? (
                <ViewerDoc />
            ) : type === 'assets' ? (
                <ViewerAsset />
            ) : type === 'contacts' ? (
                <ViewerContact />
            ) : type === 'agents' ? (
                <ViewerAgent />
            )  : type === 'apps' ? (
                <ViewerApp />
            )  : type === 'workspaces' ? (
                <ViewerWorkspace />
            )  : type === 'tables' ? (
                <ViewerTable />
            ): null}

        </div>
    );
};

export default ViewerContainer;


