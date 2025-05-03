
import React, { useState, memo, useEffect } from "react";
import styles from "./ProfileImage.module.css";

const ProfileImage = ({profileImage, nombre}) => {
  const [imageError, setImageError] = useState(false);
  const [localNombre, setLocalNombre] = useState()
  const [localProfileImage, setLocalProfileImage] = useState()

  // useEffect(()=>{
  //   nombre && setLocalNombre(nombre)
  //   profileImage && setLocalProfileImage(profileImage)
  // },[profileImage, nombre])
console.log('entra al react memooooooooooooooooooooooooooooooo', profileImage)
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


// import React, { useState } from "react";
// import styles from "./ProfileImage.module.css";

// // Definís el componente normalmente
// const ProfileImageComponent = ({ profileImage, nombre }) => {
//   const [imageError, setImageError] = useState(false);

//   if (profileImage && !imageError) {
//     return (
//       <img
//         className={styles.profileImage}
//         src={profileImage}
//         onError={() => setImageError(true)}
//       />
//     );
//   }

//   return (
//     <div className={styles.initials}>
//       {nombre?.split(" ").map((word) => word[0] || "U")}
//     </div>
//   );
// };

// // Y luego lo envolvés con React.memo usando comparación personalizada
// const ProfileImage = React.memo(ProfileImageComponent, (prevProps, nextProps) => {
//   return prevProps.profileImage === nextProps.profileImage &&
//          prevProps.nombre === nextProps.nombre;
// });

// export default ProfileImage;
