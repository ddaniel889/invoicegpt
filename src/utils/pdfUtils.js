// pdfUtils.js

// Función para obtener la lista de archivos subidos
export const fetchFiles = async () => {
  try {
    const response = await fetch(
      "http://localhost:3006/api/user/get-uploaded-files"
    );
    if (!response.ok) {
      throw new Error("Error en la respuesta del servidor");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error al obtener archivos:", error);
    return [];
  }
};

export const handleFileUpload = async (file, fetchFilesCallback, ETag) => {
  if (!file) return;

  const formData = new FormData();
  formData.append("pdf", file);
  formData.append("ETag", ETag);
  console.log(ETag);
  try {
    const user = localStorage.getItem("user");
    const userJson = JSON.parse(user);
    const token = userJson.accessToken;
    console.log('useruseruseruser' + token)
    const response = await fetch(process.env.REACT_APP_API_CREATE_PDF || "https://facturagpt.com/api/user/upload", {
      method: "POST",
      body: formData,
      headers: { 
        Authorization: `Bearer ${token}` 
      }
    });
    

    if (!response.ok) {
      throw new Error("Error al subir archivo");
    }

    // Recargar la lista de archivos después de subir uno nuevo
    await fetchFilesCallback();
  } catch (error) {
    console.error("Error al subir archivo:", error);
  }
};
