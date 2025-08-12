import React from 'react';
import styles from './MessageExitAgent.module.css';

const MessageExitAgent = ({ message }) => {
    return (
        <div>
            ¿Deseas finalizar con la configuración de [docname] [agentname] [appname] [assetname] [tablename]?
        

        icon verify
        Salir sin guardar

        icon save
        Sí, guardar

        icon close 
        No, seguir editando 


        Has finalizado tu configuración de [docname] [agentname] [appname] [assetname] [tablename] sastificatoriamente!
        </div>
    );
};

export default MessageExitAgent;