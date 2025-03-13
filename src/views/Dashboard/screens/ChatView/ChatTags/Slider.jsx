import React, { useEffect, useState } from "react";
import styles from "./ChatTags.module.css";
const Slider = ({ id, images, direction }) => {
  const [slides, setSlides] = useState([]);

  useEffect(() => {
    setSlides([...images, ...images]);
  }, [images]);

  return (
    <div className={styles.slider} id={id}>
      <div
        className={`${styles.slider_track} ${direction == "right" ? styles.scrollRight : styles.scrollLeft}`}
      >
        {slides.map((text, index) => (
          <div className={styles.slide}>
            <div className={styles.text}>{text}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Slider;
