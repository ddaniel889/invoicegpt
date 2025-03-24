import React, { useEffect, useRef } from "react";
import styles from "./Scroller.module.css";
import { ReactComponent as Arrow } from "../../../assets/BlackDiagonalArrow.svg";

const Scroller = ({
  handleChat,
  direction = "left",
  speed = "fast",
  content = []
}) => {
  const listRef = useRef(null); // Referencia al contenedor de las listas de `li`

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      addAnimation();
    }

    function addAnimation() {
      const scrollers = document.querySelectorAll(`.${styles.scroller}`);
      scrollers.forEach((scroller) => {
        scroller.setAttribute("data-animated", true);

        const scrollerInner = scroller.querySelector(
          `.${styles.scrollerInner}`
        );
        const scrollerContent = Array.from(scrollerInner.children);

        scrollerContent.forEach((item) => {
          const duplicatedItem = item.cloneNode(true);
          duplicatedItem.setAttribute("aria-hidden", true);
          scrollerInner.appendChild(duplicatedItem);
        });
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove(styles.hidden);
          } else {
            entry.target.classList.add(styles.hidden);
          }
        });
      },
      {
        threshold: 1, 
      }
    );

    const observeItems = () => {
      if (listRef.current) {
        const items = listRef.current.querySelectorAll("li");
        items.forEach((item) => observer.observe(item));
      }
    };

    setTimeout(() => {
      observeItems();
    }, 0);

    return () => {
      if (listRef.current) {
        const items = listRef.current.querySelectorAll("li");
        items.forEach((item) => observer.unobserve(item));
      }
    };
  }, []);

  return (
    <div>
      <div
        className={`${styles.scroller}`}
        data-speed={speed}
        data-direction={direction}
      >
        <ul
          ref={listRef}
          className={`${styles.tagList} ${styles.scrollerInner}`}
        >
          {content.map((tag, index) => (
            <li
              key={index}
              onClick={() => {
                alert(1)
                console.log('tag', tag)
                handleChat({
                  text: tag
                })
              }
              }
            >
              {tag}
              <Arrow />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Scroller;
