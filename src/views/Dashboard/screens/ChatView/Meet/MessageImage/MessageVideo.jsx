import styles from "./MessageVideo.module.css";

const MessageVideo = ({ videoUrl }) => {
	return (
		<div className={styles.videoWrapper}>
			<video controls>
				<source src={videoUrl} type="video/mp4" />
				Your browser does not support the video tag.
			</video>
		</div>
	);
};

export default MessageVideo;
