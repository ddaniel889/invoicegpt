import styles from "./MessageVideo.module.css";

const MessageVideo = ({ videoUrl }) => {
	return (
		<div className={styles.videoWrapper}>
			{/** biome-ignore lint/a11y/useMediaCaption: <explanation> */}
			<video controls>
				<source src={videoUrl} type="video/mp4" />
				Your browser does not support the video tag.
			</video>
		</div>
	);
};

export default MessageVideo;
