import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from "react-i18next";
import React, { useEffect, useRef, useState } from 'react';
import styles from "./NewDocument.module.css";
import { ReactComponent as ArrowDown } from "../../../assets/ArrowLeftWhite.svg";
import { ReactComponent as Camera } from "../../../assets/cameraSolidDoc.svg";
import { ReactComponent as ClipIcon } from "../../../assets/clipSolid.svg";
import { ReactComponent as GenerateIcon } from "../../../assets/generateDoc.svg";
import { ReactComponent as GenerateIconFacturable } from "../../../assets/documentFacturable.svg";
import {
    getUserFiles,
    uploadFiles,
} from "../../../../../actions/scaleway";
import { setFromHome } from "../../../../../slices/scalewaySlices";

export default function NewDocument({ setShowModal, setActiveFileExplore, setIsOpenSidebar }) {
    const { t } = useTranslation("navbarAdmin");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const handleSidebarClose = () => { setSidebarOpen(false) };

    const { user } = useSelector((state) => state.user);
    const { currentPath } = useSelector((state) => state.scaleway);

    const effectivePath = currentPath || `${user?.selectedWorkspace}/`;

    const draggedItem = null;
    const dropRef = useRef(null);

    const [loader, setLoader] = useState();
    const handleFileUpload = async (file, ETag, a, b, c, d, path) => {
        console.log("Procesando archivo:", file.name, "en", path);
    };


    const handleDropFiles = async (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (draggedItem) return;

        const files = Array.from(event.dataTransfer.files);
        if (files.length === 0) return;

        try {
            setLoader(true);
            const uploadResponse = await dispatch(
                uploadFiles({ files, currentPath: effectivePath })
            ).unwrap();

            const ETag = uploadResponse?.[0]?.ETag;
            if (!ETag) {
                console.warn("No se obtuvo ETag después de subir el archivo");
                return;
            }

            const pdfFiles = files.filter((file) => file.type === "application/pdf");

            if (pdfFiles.length > 0) {

                for (const file of pdfFiles) {
                    await handleFileUpload(file, ETag, "", "", "", "", effectivePath);
                }

                const userLocalStorage = localStorage.getItem("user");
                const parsedUser = userLocalStorage ? JSON.parse(userLocalStorage) : null;

                dispatch(setFromHome(true));
                await dispatch(
                    getUserFiles({})
                ).unwrap();
                dispatch(setShowModal(false))
                setIsOpenSidebar(true);
                setActiveFileExplore(true);
                setLoader(false);
            } else {
                console.warn("No se soltó ningún archivo PDF válido.");
            }
        } catch (error) {
            console.error("Error al procesar los archivos:", error);
        }
    };

    const [isMobile, setIsMobile] = useState(false);


    const options = [
        {
            icon: <GenerateIcon />,
            title: t("generateDoc"),
            desc: t("generateDesc"),
            available: false,
            action: () => {
                navigate("/admin/chat")
                dispatch(setShowModal(false))
            },
            type: "button"
        },
        {
            icon: <GenerateIconFacturable />,
            title: t("factDocu"),
            desc: t("factDesc"),
            available: true,
            action: () => {
                dispatch(setShowModal('newBill'))
            },
            type: "button"
        },
        {
            icon: <Camera />,
            title: t("TakePicture"),
            desc: t("pictureDesc"),
            available: true,
            action: () => {
                console.log("Abrir cámara no implementado aún");
            },
            type: "button",
            hideOnDesktop: true,
        },
        {
            icon: <ClipIcon />,
            title: t("uploadDocument"),
            desc: t("upDocDesc"),
            type: "dropzone",
            available: true,
            onDrop: handleDropFiles
        }
    ];


    useEffect(() => {
        const checkDevice = () => {
            const mobile = window.innerWidth <= 768;
            setIsMobile(mobile);
        };

        checkDevice();

        window.addEventListener('resize', checkDevice);
        if (isMobile) {
            const validateMobile = "isMobile"
        }
        return () => window.removeEventListener('resize', checkDevice);
    }, []);



    return (
        <div className={styles.containerNewDoc} onClick={() => dispatch(setShowModal(false))}>
            <div className={styles.containerModal} onClick={(e) => e.stopPropagation()}>
                <div className={styles.headerModal}>
                    <div className={styles.buttonText}>
                        <button
                            onClick={() => dispatch(setShowModal(false))}
                        >
                            <ArrowDown />
                        </button>
                        <p>{t('newInvoice')}</p>
                    </div>
                    <button
                        className={styles.cancelButton}
                        onClick={() => dispatch(setShowModal(false))}
                    >
                        Cancelar
                    </button>
                </div>

                <div className={styles.containerContent}>
                    {options.filter((item) => {
                        return isMobile ? true : !item.hideOnDesktop;
                    })
                        .map((item, index) => {
                            const isDropZone = item.type === "dropzone";

                            return (
                                <div
                                    key={index}
                                    className={`${styles.contentCard} ${loader && item.type === "dropzone" ? styles.loaderBorder : ''} ${!item.available ? styles.unavailable : ''}`}
                                    onClick={!isDropZone ? item.action : undefined}
                                    onDrop={isDropZone ? (e) => item.onDrop(e) : undefined}
                                    onDragOver={isDropZone ? (e) => {
                                        e.preventDefault();
                                        e.currentTarget.style.opacity = "0.7";
                                        e.currentTarget.style.transform = "scale(1.02)";
                                    } : undefined}
                                    onDragLeave={isDropZone ? (e) => {
                                        e.currentTarget.style.opacity = "1";
                                        e.currentTarget.style.transform = "scale(1)";
                                    } : undefined}
                                    style={{
                                        cursor: isDropZone ? "copy" : "pointer",
                                        transition: "all 0.2s ease"
                                    }}
                                >
                                    <div>{item.icon}</div>
                                    <p>{item.title}</p>
                                    <span>{item.desc}</span>

                                    <label>
                                        Soon
                                    </label>
                                </div>
                            );
                        })}
                </div>
            </div>
        </div>
    );
}