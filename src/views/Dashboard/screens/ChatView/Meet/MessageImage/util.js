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
