import { useState } from "react";
import styles from "./MessageImage.module.css";
import { ReactComponent as ExitIcon } from "./assets/exit.svg";
import improvementOptions from "./improvementOptions.js";

const MessageImageImprove = ({ imageContext, onOptionClick }) => {
	const handleOptionClick = (mask, option) => {
		onOptionClick(mask, option);
	};

	if (!imageContext) {
		return (
			<div style={{ color: "red" }}>
				Valla, parece que no hay contexto de imagen disponible, por favor,
				verifica tu conexión, si el problema persiste, contacta al soporte.
			</div>
		);
	}

	return (
		<ImprovePanel context={imageContext} onOptionClick={handleOptionClick} />
	);
};

export default MessageImageImprove;

const ImprovePanel = ({ context, onOptionClick }) => {
	const [isLoading, setIsLoading] = useState(false);
	

	const handleOptionClick = (mask, option) => {
		console.log("Option clicked:", option);
		onOptionClick(mask, option);
		setIsLoading(true);
	};

	if (!context || !Array.isArray(context))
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

	const relevantSections = Object.entries(improvementOptions).filter(([key]) =>
		context.includes(key),
	);

	return (
		!isLoading ? (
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
			<div className={styles.analyzingWrapper}>
				<div className={styles.analyzingText}>Analizando</div>
				<div className={styles.analyzingDots}>
					<span className={styles.dot1}>.</span>
					<span className={styles.dot2}>.</span>
					<span className={styles.dot3}>.</span>
				</div>
			</div>
		)
	);
};

const OptionGroup = ({ section, onOptionClick }) => {
	const [isOpen, setIsOpen] = useState(false);
	console.log(section);
	return (
		<div className={styles.buttonGroup}>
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
						onClick={() => onOptionClick(section.mask, option.label)}
					>
						{option.icon && <option.icon className={styles.optionIcon} />}
						{option.label}
					</button>
				))}
			</div>
		</div>
	);
};
