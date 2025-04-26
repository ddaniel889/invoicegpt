import Xml from "../../../../assets/XmlsCircle.svg";

export const json = [
  {
    endpoint: "url1/url2",
    method: "POST",
    name: "Importar a XML",
    description: "Tus datos se importarán a un archivo XML",
    type: "XML",
    image: Xml,
    data: [
      {
        type: "data 1",
        required: false,
        description: "Description Variable 1",
        title: "Title Variable 1",
      },
      {
        type: "type 2",
        required: true,
        description: "Description Variable 2",
        title: "Title Variable 2",
      }
    ],
  },

];
