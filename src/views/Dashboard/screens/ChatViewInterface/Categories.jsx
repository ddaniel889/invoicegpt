import React from 'react';

const Categories = () => {
  return (
    <div>
      <p>
        Las categroias van sesgadas a mensajes que se envian con 
      </p>
      <div>
        @sendRealMessage: envia un mensaje en tiempo real
        @sendTextMessage: envia un mensaje sin ser en tiempo real enviando un header y un payload
      </div>
      <p>
        Estos mensajes suelen tener un id que permite identificar en el frontend diferentes tareas, desde
        el frontend también se pueden enviar comandos especiales para interactuar con el backend siguiendo un tipo.
      </p>
    
      <p>
        Generamos mensaje en el chat que se guardan en la base de datos y se pueden recuperar para 
      </p>
      <p>
        Entonces se van creando diferentes categorias entre ellas:
      </p>
    </div>
  );
};

export default Categories;