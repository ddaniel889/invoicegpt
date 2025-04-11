import googleSheets from "../../../../assets/excelCircle.svg";

export const json = [
  {
    endpoint: "url1/url2",
    method: "POST",
    name: "Crear un google sheets",
    description: "Este método permite crear un google sheets. Proporciona acceso directo al archivo solicitado mediante una conexión google sheets segura.",
    type: "Google Sheets",
    image: googleSheets,
    data: [
      {
        type: "type 1",
        required: true,
        description: "Description Variable 1",
        title: "Title Variable 1",
      }
    ],
  },
  {
    endpoint: "url1/url2",
    method: "POST",
    name: "Crear una nueva fila",
    description: "Este método permite crear una nueva fila en un google sheets. Proporciona acceso directo al archivo solicitado mediante una conexión google sheets segura.",
    type: "Google Sheets",
    image: googleSheets,
    data: [
      {
        type: "type 1",
        required: true,
        description: "Description Variable 1",
        title: "Title Variable 1",
      },
    ],
  },
  {
    endpoint: "url1/url2",
    method: "PUT",
    name: "Modificar una fila",
    description: "Este método permite modificar una fila en un google sheets. Proporciona acceso directo al archivo solicitado mediante una conexión google sheets segura.",
    type: "Google Sheets",
    image: googleSheets,
    data: [
      {
        type: "type 1",
        required: true,
        description: "Description Variable 1",
        title: "Title Variable 1",
      }
    ],
  },

];
