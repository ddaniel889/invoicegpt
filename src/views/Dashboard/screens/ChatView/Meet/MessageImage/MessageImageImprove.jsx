import { useState } from "react";
import styles from "./MessageImageImprove.module.css";
import { ReactComponent as ExitIcon } from "./assets/exit.svg";
import { ReactComponent as ReplicateIcon } from "./assets/replicateIcon.svg";
import improvementOptions from "./improvementOptions.js";
import SelectModel from "./components/SelectModel.jsx";

const MessageImageImprove = ({
	imageContext,
	sendMessage,
	imageId,
	prompt,
	model,
	isPanelOpen,
	isLoading,
}) => {
	const [selectedModel, setSelectedModel] = useState(model);

	const handleOptionClick = (improveOption) => {
		sendMessage(
			{
				action: "edit-image",
				mask: improveOption.mask,
				option: improveOption.option,
				prompt: improveOption.prompt,
				model: selectedModel,
			},
			null,
		);
	};

	if (!imageContext) {
		return (
			<div style={{ color: "red" }}>
				Valla, parece que no hay contexto de imagen disponible, por favor,
				verifica tu conexión, si el problema persiste, contacta al soporte.
			</div>
		);
	}

	const MODEL_OPTIONS = [
		{ id: "dall-e-2", name: "DALL-E 2", cost: "0.01" },
		{ id: "google/nano-banana", name: "Nano Banana", cost: "0.39" },
		{ id: "bria/generate-background", name: "Bria Generate Background", cost: "0.04" },
	];

	const handleReplicateClick = (service) => {
		let serviceModel = "";
		switch (service) {
			case "dall-e-2":
				serviceModel = "dall-e-2";
				break;
			case "google":
				serviceModel = "google/imagen-4-fast";
				break;
			case "prunaai":
				serviceModel = "prunaai/wan-2.2-image";
				break;
			case "gpt-image-1":
				serviceModel = "gpt-image-1";
				break;
			case "seedance":
				serviceModel = "bytedance/seedance-1-lite";
				break;
			default:
				serviceModel = "dall-e-2";
		}

		sendMessage(
			{
				action: "regenerate-image",
				model: serviceModel,
				imageId: imageId,
				prompt: prompt,
			},
			null,
		);
	};

	return (
		<div className={styles.messageImproveMain}>
			<div className={styles.replicateButtonsContainer}>
				<ReplicateButton
					label="Regenerar con DALL-E-2"
					onClick={() => handleReplicateClick("dall-e-2")}
					precie="0.00"
				/>
				<ReplicateButton
					label="Regenerar con Google"
					onClick={() => handleReplicateClick("google")}
					precie="0.02"
				/>
				<ReplicateButton
					label="Regenerar con Prunaai"
					onClick={() => handleReplicateClick("prunaai")}
					precie="0.02"
				/>

				<ReplicateButton
					label="Regenerar con GPT Image 1"
					onClick={() => handleReplicateClick("gpt-image-1")}
					precie="-.--"
				/>
				<ReplicateButton
					label="Generar video 5s con Seedance"
					onClick={() => handleReplicateClick("seedance")}
					precie="0.09"
				/>
			</div>

			<div className={styles.improveTitlecontainer}>
				<span className={styles.improveTitle}>
					Hemos reunido algunas opciones de mejora para ti
				</span>
				<SelectModel
					isDark={false}
					onChange={(e) => {
						setSelectedModel(e.target.value);
					}}
					options={MODEL_OPTIONS}
					value={selectedModel}
				/>
			</div>

			<ImprovePanel context={imageContext} onOptionClick={handleOptionClick} />
		</div>
	);
};

export default MessageImageImprove;

const ImprovePanel = ({ context, onOptionClick }) => {
	const [isLoading, setIsLoading] = useState(false);

	const handleOptionClick = (improveOption) => {
		onOptionClick(improveOption);
		setIsLoading(true);
	};

	if (!context || !Array.isArray(context)) return <Loading />;

	const relevantSections = Object.entries(improvementOptions).filter(([key]) =>
		context.includes(key),
	);

	return !isLoading ? (
		<div className={styles.improvePanelContainer}>
			{relevantSections.length > 0 ? (
				relevantSections.map(([key, section]) => (
					<OptionGroup
						key={key}
						section={section}
						onOptionClick={handleOptionClick}
					/>
				))
			) : (
				<div>No se detectaron categorías de mejora para esta imagen.</div>
			)}
		</div>
	) : (
		<Loading />
	);
};

const OptionGroup = ({ section, onOptionClick }) => {
	const [isOpen, setIsOpen] = useState(false);
	return (
		<div className={styles.optionGroup}>
			<button
				onClick={() => {
					setIsOpen(true);
				}}
				type="button"
				className={styles.secondaryImageButton}
			>
				<div className={styles.buttonGroupContent}>
					<section.icon />
					<span style={{ flex: 1 }}>{section.label}</span>
					{isOpen && (
						<ExitIcon
							onClick={(e) => {
								e.stopPropagation();
								setIsOpen(false);
							}}
						/>
					)}
				</div>
			</button>
			<div
				style={{ display: isOpen ? "flex" : "none" }}
				className={styles.optionsContainer}
			>
				{section.options.map((option) => (
					<button
						type="button"
						key={option.id}
						className={styles.actionButton}
						onClick={() =>
							onOptionClick({
								mask: section.mask,
								model: section.model,
								option: option.label,
								prompt: option.prompt,
							})
						}
					>
						{option.icon && <option.icon className={styles.optionIcon} />}
						{option.label}
					</button>
				))}
			</div>
		</div>
	);
};

const Loading = () => {
	return (
		<div className={styles.analyzingWrapper}>
			<div className={styles.analyzingText}>Analizando</div>
			<div className={styles.analyzingDots}>
				<span className={styles.dot1}>.</span>
				<span className={styles.dot2}>.</span>
				<span className={styles.dot3}>.</span>
			</div>
		</div>
	);
};

const ReplicateButton = ({ label, onClick, precie }) => {
	return (
		<button onClick={onClick} type="button" className={styles.replicateButton}>
			<ReplicateIcon className={styles.replicateIcon} />
			<span style={{ flex: 1 }}>{label}</span>
			<span className={styles.replicateButtonChip}>$ {precie}</span>
		</button>
	);
};
