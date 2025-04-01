import React, { useState, useEffect } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import styles from './LoginButton.module.css'
import { ReactComponent as GoogleLogo } from "../../../assets/googleLogo.svg";
import { useTranslation } from 'react-i18next';
const LoginButton = ({ setNombre, nombre, setStoredEmail,setEmail, storedEmail, handleSignup,handleSignin,mode, setStoredPassword,setPassword }) => {
  const [user, setUser] = useState(null);
  const [readyToSignup, setReadyToSignup] = useState(false);
  const { t } = useTranslation("dahsboardLogin");

  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        // Obtener información del usuario desde la API de Google
        const userInfoResponse = await fetch(
          'https://www.googleapis.com/oauth2/v3/userinfo',
          {
            headers: {
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
          }
        );

        const userInfo = await userInfoResponse.json();

        // Generar una contraseña basada en el ID único del usuario
        const generatedPassword = `google_${userInfo.sub.slice(-6)}`; // Ejemplo: google_123abc

        // Guardar datos en los estados
        setNombre(userInfo.name);
        setStoredEmail(userInfo.email);
        setEmail(userInfo.email);

        setStoredPassword(generatedPassword);
        setPassword(generatedPassword);
        setUser({
          name: userInfo.name,
          email: userInfo.email,
          picture: userInfo.picture, // Imagen de perfil
        });

        // Marcar que los datos están listos para ejecutar handleSignup
        setReadyToSignup(true);
      } catch (error) {
        console.error('Error fetching user info:', error);
      }
    },
    onError: (error) => console.error('Login Failed:', error),
  });

  // Ejecutar handleSignup solo cuando los estados han sido actualizados
  useEffect(() => {
    if (readyToSignup && nombre && storedEmail) {
        mode === "signin" ? handleSignin() : handleSignup()
      
      setReadyToSignup(false); // Reset para evitar re-ejecuciones innecesarias
    }
  }, [readyToSignup, nombre, storedEmail, handleSignup]);

  return (
    <div>
      <button onClick={(e) => {
        e.preventDefault();
        login();
      }}
      className={styles.buttonGoogle}>
          <GoogleLogo width="20" />
          <span>{t("loginGoogle")}</span>
      </button>

      {/* {user && (
        <div>
          <h3>Bienvenido, {nombre}</h3>
          <p>Email: {storedEmail}</p>
          <img
            src={user.picture}
            alt="User profile"
            style={{ borderRadius: '50%', width: '50px', height: '50px' }}
          />
        </div>
      )} */}
    </div>
  );
};

export default LoginButton;
