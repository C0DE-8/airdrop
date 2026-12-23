import React, { useRef } from "react";
import styles from "../css/FlowCon.module.css";

const FlowCon = () => {
  const scrollRef = useRef(null); // Reference for the scrollable container

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: -300, // Scroll 300px to the left
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: 300, // Scroll 300px to the right
        behavior: "smooth",
      });
    }
  };

  return (
    <section className={styles.flowCon}>
      <div className={styles.sepTop}>
        <div className={styles.name}>
          <p>Featured</p>
        </div>
        <div className={styles.scroll}>
          <button className={styles.scrollLeft} onClick={scrollLeft}>
            Left
          </button>
          <button className={styles.scrollRight} onClick={scrollRight}>
            Right
          </button>
        </div>
      </div>
      <div className={styles.cardsWrapper} ref={scrollRef}>
        <div className={styles.gridView}>
          {/* Add cards manually */}
          <div className={styles.cardz}>
            <h3>Card 1</h3>
            <p>This is card 1</p>
          </div>
          <div className={styles.cardz}>
            <h3>Card 2</h3>
            <p>This is card 2</p>
          </div>
          <div className={styles.cardz}>
            <h3>Card 3</h3>
            <p>This is card 3</p>
          </div>
          <div className={styles.cardz}>
            <h3>Card 4</h3>
            <p>This is card 4</p>
          </div>
          <div className={styles.cardz}>
            <h3>Card 5</h3>
            <p>This is card 5</p>
          </div>
          <div className={styles.cardz}>
            <h3>Card 6</h3>
            <p>This is card 6</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlowCon;
