import React, { useState, useRef } from "react";
import emptyImage from "../../assets/ImageEmpty.svg";
import styles from "./ProfileModalTemplate.module.css";
import { ReactComponent as CameraIcon } from "../../assets/camIconBW.svg";
import { getContactImage } from "../../../../actions/contacts";
import { useDispatch } from "react-redux";

const ProfileModalTemplate = ({id,image,handleContactData}) => {
  const fileInputRef = useRef(null);
  const dispatch = useDispatch()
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
      handleContactData("image", base64Image); // Aquí ya tienes el base64
    }
  };
  
  // Simula el clic en el input file oculto
  const triggerFileInput = () => {
    fileInputRef.current.click();
  };


  return (
    <div className={styles.profileModalContainer}>
      <div className={styles.profileModalTemplate}>
        {/* Mostrar la imagen subida o la imagen por defecto */}
        <img src={image || emptyImage} alt="Profile" />

        <div className={styles.camContainer} onClick={triggerFileInput}>
          <CameraIcon className={styles.icon} />
        </div>

        {/* Input oculto para subir la imagen */}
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
