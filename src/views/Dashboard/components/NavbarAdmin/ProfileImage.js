
import React, { useState, memo } from "react";
import styles from "./ProfileImage.module.css";

const ProfileImage = ({ profileImage, nombre }) => {
  const [imageError, setImageError] = useState(false);

  if (profileImage && !imageError) {
    return (
      <img
        className={styles.profileImage}
        src={profileImage}
        onError={() => setImageError(true)}
      />
    );
  }

  return (
    <div className={styles.initials}>
      {nombre?.split(" ").map((word) => word[0] || "U")}
    </div>
  );
}

export default memo(ProfileImage);


// import React, { useState } from "react";
// import styles from "./ProfileImage.module.css";

// // Definís el componente normalmente
// const ProfileImageComponent = ({ profileImage, nombre }) => {
//     console.log('entraaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa')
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
