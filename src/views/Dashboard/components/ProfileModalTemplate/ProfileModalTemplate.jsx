import React, { useState, useRef } from "react";
import emptyImage from "../../assets/ImageEmpty.svg";
import styles from "./ProfileModalTemplate.module.css";
import { ReactComponent as CameraIcon } from "../../assets/camIconBW.svg";
import { getContactImage } from "../../../../actions/contacts";
import { useDispatch } from "react-redux";

const ProfileModalTemplate = ({
  id,
  image,
  handleContactData,
  handleAssetData,
  initials,
  letters,
  customStyle={},
  camStyles={},
  sticky,
  type,
  farher
}) => {
  const fileInputRef = useRef(null);
  const dispatch = useDispatch();
  const [imgSrc, setImgSrc] = useState(image || emptyImage);
  // Función para redimensionar la imagen a 500x500px
  const resizeImage = (
    file,
    maxWidth = 500,
    maxHeight = 500,
    quality = 0.7
  ) => {
    return new Promise((resolve) => {
      const reader = new FileReader();

      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;

        img.onload = () => {
          let width = img.width;
          let height = img.height;

          const aspectRatio = width / height;
          if (width > height) {
            width = maxWidth;
            height = maxWidth / aspectRatio;
          } else {
            height = maxHeight;
            width = maxHeight * aspectRatio;
          }

          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");

          canvas.width = width;
          canvas.height = height;

          ctx.drawImage(img, 0, 0, width, height);

          // Convertir canvas a base64 (dataURL)
          const base64Image = canvas.toDataURL("image/jpeg", quality);
          resolve(base64Image);
        };
      };
    });
  };

  // Maneja la subida y redimensionamiento de la imagen
  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const base64Image = await resizeImage(file, 500, 500, 0.7);
      if (handleContactData) {
        initials
          ? handleContactData({ name: "profileImage", newValue: base64Image })
          : handleContactData("image", base64Image);
      } // Aquí ya tienes el base64
      if (handleAssetData) handleAssetData("image", base64Image);
    }
  };

  // Simula el clic en el input file oculto
  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

    // Actualizar imgSrc cuando cambie la prop image
    React.useEffect(() => {
      setImgSrc(image || emptyImage);
    }, [image]);
  

  return (
    <div className={styles.profileModalContainer} style={{
      position:sticky &&'initial', width: type === "popup" && " 70%",
    marginLeft: type === "popup" && farher !== "doc" && "40px", pointerEvents: type === "popup" && "auto"
    }}>
      <div className={styles.profileModalTemplate} style={customStyle}>
        {initials && !image ? (
          <div className={styles.initials}>
            {letters}
          </div>
        ) : (
          <img
          src={imgSrc}
          alt="Profile"
          onError={() => setImgSrc(emptyImage)} // <-- Esto maneja error de carga
        />
        )}

        <div className={styles.camContainer} style={camStyles} onClick={triggerFileInput}>
          <CameraIcon className={styles.icon} />
        </div>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleImageUpload}
          style={{ display: "none" }} // Oculta el input
        />
      </div>
    </div>
  );
};

export default ProfileModalTemplate;
