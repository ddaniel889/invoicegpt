
import React, { useState, memo, useEffect } from "react";
import styles from "./ProfileImage.module.css";

const ProfileImage = ({profileImage, nombre}) => {
  const [imageError, setImageError] = useState(false);
  const [localNombre, setLocalNombre] = useState()
  const [localProfileImage, setLocalProfileImage] = useState()



  if (profileImage && !imageError) {
    return (
      <img
        className={styles.localProfileImage}
        src={profileImage}
        onError={() => setImageError(true)}
      />
    );
  }else{

  return (
    <div className={styles.initials}>
      {nombre}
    </div>
  );
}
}

export default memo(ProfileImage);
