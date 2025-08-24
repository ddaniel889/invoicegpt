import ImprovePanel from "./ImprovePanel";


const MessageImageImprove = ({imageContext}) => {

const handleOptionClick = (option) => {
  // Aquí puedes manejar la lógica cuando se selecciona una opción
  console.log(`Opción seleccionada: ${option}`);
};

if(!imageContext){
  return <div style={{ color: "red" }}>Valla, parece que no hay contexto de imagen disponible, por favor, verifica tu conexión, si el problema persiste, contacta al soporte.</div>;
}

return <ImprovePanel context={imageContext} onOptionClick={handleOptionClick} />;
}

export default MessageImageImprove;