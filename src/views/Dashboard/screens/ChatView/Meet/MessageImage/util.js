// import { apiUrl } from "../../../../../../apiBackend";


// export const imageUrlToBase64 = async (imageUrl) => {
//     try {
//       const response = await fetch(`${apiUrl}/api/image-analysis/fetch-image`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ url: imageUrl }),
//       });

//       if (!response.ok) {
//         throw new Error('Failed to fetch image from backend');
//       }

//       const { imageBase64 } = await response.json();
//       // La respuesta ya viene en formato base64, solo necesitamos la parte de los datos
//       return imageBase64.split(',')[1];

//     } catch (error) {
//       console.error('Error fetching image via backend:', error);
//       throw error;
//     }
//   };


  export const formatSimpleDate = (isoDate) => {
	const date = new Date(isoDate);
	return date.toLocaleString("es-ES", {
		year: "numeric",
		month: "long",
		day: "numeric",
	});
};



export const downloadImage = async (url, name) => {
    const response = await fetch(url);
    const blob = await response.blob();
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = name;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }


export const sendImageMessage = async (url, prompt) => {
  try {
    const response = await fetch(`${apiUrl}/api/chat/send-image-message`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: { image: url, prompt } }),
    });

    if (!response.ok) {
      throw new Error('Failed to send image message to backend');
    }

  } catch (error) {
    console.error('Error sending image message to backend:', error);
    throw error;
  }
};
