import React, { useState, useRef } from "react";
import styles from "./ProfileImage.module.css";
import ImageEmpty from "../../assets/ImageEmpty.svg";
import { ReactComponent as CamIconBW } from "../../assets/camIconBW.svg";
import editProfile from "../../assets/editProfile.svg";

const MAX_WIDTH = 500;
const MAX_HEIGHT = 500;

const ProfileImage = ({ initials, letters }) => {
  const [image, setImage] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = (e) => {
        const img = new Image();
        img.src = e.target.result;

        img.onload = () => {
          const canvas = document.createElement("canvas");
          let width = img.width;
          let height = img.height;

          if (width > MAX_WIDTH || height > MAX_HEIGHT) {
            const scaleFactor = Math.min(
              MAX_WIDTH / width,
              MAX_HEIGHT / height
            );
            width *= scaleFactor;
            height *= scaleFactor;
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "white";
          ctx.fillRect(0, 0, width, height); // Fondo blanco para SVG
          ctx.drawImage(img, 0, 0, width, height);

          // Convertir a JPG
          const resizedImage = canvas.toDataURL("image/jpeg", 0.9);
          setImage(resizedImage);
        };
      };
    }
  };

  const handleClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div
      className={styles.profileImage}
      style={{ overflow: !initials && "hidden" }}
    >
      {initials ? (
        <>
          {image ? (
            <img src={image || ImageEmpty} alt="Profile" />
          ) : (
            <div className={styles.initials}>{letters}</div>
          )}
          <div onClick={handleClick} className={styles.editProfile}>
            <img src={editProfile} alt="" />
          </div>
        </>
      ) : (
        <>
          <img src={image || ImageEmpty} alt="Profile" />
          <div className={styles.changeProfileImage} onClick={handleClick}>
            <CamIconBW />
          </div>
        </>
      )}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleImageUpload}
      />
    </div>
  );
};

export default ProfileImage;
