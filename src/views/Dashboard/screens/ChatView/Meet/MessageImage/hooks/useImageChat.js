import { useParams } from "react-router-dom";
import { useState } from "react";
import { apiUrl } from "../../../../../../../apiBackend";

const useImageChat = (insertMessage, imageId, messageType = "bot") => {
	const [isLoading, setIsLoading] = useState(false);
	const { agentId, chatId } = useParams();

	const sendMessage = async (text, file = null, onFinish) => {
		if (!agentId || !chatId) {
			console.error("agentId y chatId son requeridos");
			return;
		}

		setIsLoading(true);

		try {
			const user = localStorage.getItem("user");
			const userJson = JSON.parse(user || "{}");
			const token = userJson?.accessToken;

			// Determinar el tipo de mensaje basado en el contenido
			let finalType = messageType;
			if (typeof text === 'string') {
				try {
					const parsed = JSON.parse(text);
					if (parsed.action === "regenerate-image") {
						finalType = "image";
					}
				} catch (e) {
					// No es JSON, mantener el tipo original
				}
			}

			const message = {
				type: finalType,
				userId: "1234",
				text: text,
				timestamp: new Date().toISOString(),
				...(file && { file }),
				...(imageId && { imageId: imageId }),
			};

			const response = await fetch(
				`${apiUrl}/api/chat/${agentId}/${chatId}/messages`,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/octet-stream",
						...(token && { Authorization: `Bearer ${token}` }),
					},
					body: JSON.stringify(message),
				},
			);

			if (!response.ok) {
				throw new Error("Error al enviar el mensaje");
			}

			const reader = response.body.getReader();
			const decoder = new TextDecoder();
			let accumulated = "";

			while (true) {
				const { done, value } = await reader.read();
				if (done) break;

				accumulated += decoder.decode(value, { stream: true });

				let lines = accumulated.split("\n");
				accumulated = lines.pop();

				for (const line of lines) {
					if (!line.trim()) continue;

					try {
						const chunk = JSON.parse(line);
						if (insertMessage)
							insertMessage({
								...chunk.data,
								type: "bot",
								isImage: true,
								timestamp: new Date().toISOString(),
							});
					} catch (e) {
						console.error("Error parsing chunk:", e);
					}
				}
			}

			// if (accumulated.trim()) {
			// 	try {
			// 		const chunk = JSON.parse(accumulated);
			// 		if (insertMessage)
			// 			insertMessage({
			// 				...chunk.data,
			// 				type: "bot",
			// 				isImage: true,
			// 				timestamp: new Date().toISOString(),
			// 			});
			// 	} catch (e) {
			// 		console.error("Error parsing remaining chunk:", e);
			// 	}
			// }
		} catch (error) {
			console.error("Error al enviar el mensaje:", error);
			throw error;
		} finally {
			setIsLoading(false);
			if (onFinish && typeof onFinish === "function") {
				onFinish();
			}
		}
	};

	const simpleSendTextMessage = async (text) => {
		setIsLoading(true);

		try {
			if (insertMessage && typeof insertMessage === "function") {
				insertMessage({ text: text, timestamp: new Date().toISOString() });
			}
		} catch (error) {
			console.error("Error al enviar el mensaje:", error);
			throw error;
		} finally {
			setIsLoading(false);
		}
	};

	return {
		isLoading,
		sendMessage,
		simpleSendTextMessage,
	};
};

export default useImageChat;
