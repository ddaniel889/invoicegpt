import { useState } from "react";
import { apiUrl } from "../../../../../../../apiBackend";

const useImageEdit = ({
	message,
	url,
	improvementOptions,
	setImageContext,
    setUrl,
}) => {

const [isEditing, setIsEditing] = useState(false);





	const imageUrlToBase64 = async (imageUrl) => {
		try {
			const response = await fetch(`${apiUrl}/api/image-analysis/fetch-image`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ url: imageUrl }),
			});

			if (!response.ok) {
				throw new Error("Failed to fetch image from backend");
			}

			const { imageBase64 } = await response.json();
			// La respuesta ya viene en formato base64, solo necesitamos la parte de los datos
			return imageBase64.split(",")[1];
		} catch (error) {
			console.error("Error fetching image via backend:", error);
			throw error;
		}
	};

	const removeBackground = async () => {
		setIsEditing(true);
		try {
			let imageBase64 = message.text;

			if (url && url.startsWith("http")) {
				imageBase64 = await imageUrlToBase64(url);
			}

			const response = await fetch(`${apiUrl}/api/image-analysis/remove-bg`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ image: imageBase64 }),
			});

			if (!response.ok) {
				throw new Error("Failed to remove background");
			}

			const { maskBase64 } = await response.json();
            setUrl(`data:image/png;base64,${maskBase64}`);
			setIsEditing(false);

			//return editedImage;
		} catch (error) {
			console.error("Error removing background:", error);
			throw error;
		}
	};

	return {
		removeBackground,
		isEditing,
	};
};

export default useImageEdit;
