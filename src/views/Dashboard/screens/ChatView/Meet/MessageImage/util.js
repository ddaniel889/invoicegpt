  export const formatSimpleDate = (isoDate) => {
	const date = new Date(isoDate);
	return date.toLocaleString("es-ES", {
		year: "numeric",
		month: "long",
		day: "numeric",
	});
};



export const downloadImage = async (url, name) => {
	const fileName = name || `imagen_${new Date().getTime()}`;
	try {
		// Intenta descargar la imagen usando fetch. Esto puede fallar por CORS.
		const response = await fetch(url, { mode: "cors" });
		if (!response.ok) {
			throw new Error("La respuesta de la red no fue correcta.");
		}
		const blob = await response.blob();
		const link = document.createElement("a");
		link.href = URL.createObjectURL(blob);
		link.download = fileName.endsWith(".png") ? fileName : `${fileName}.png`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(link.href); // Limpiar la URL del objeto
	} catch (error) {
		console.error("Error al descargar la imagen:", error);
		alert(
			"No se pudo descargar la imagen directamente por restricciones de seguridad (CORS).\n\nPor favor, haz clic derecho en la imagen y selecciona 'Guardar imagen como...'.",
		);
	}
};
