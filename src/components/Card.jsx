import React from "react";
import styles from "./card.module.css";

export default function Card() {
  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <img src="pics/heart.png" alt="heart" className={styles.heart} />
        <img src="pics/shoes.png" alt="Shoe" className={styles.shoe} />
      </div>

      <div className={styles.cardBody}>
        <h1 className={styles.title}>Nike Running Shoe</h1>

        <div className={styles.tags}>
          <div className={styles.tag}>EU38</div>
          <div className={styles.tag}>BLACK/WHITE</div>
        </div>

        <p className={styles.description}>
          Crossing hardwood comfort with off-court flair. '80s-inspired construction,
          bold details and nothin'-but-net style.
        </p>

        <div className={styles.footer}>
          <div>
            <div className={styles.priceLabel}>PRICE</div>
            <h2 className={styles.price}>$69.99</h2>
          </div>
          <div className={styles.button}>Add to cart</div>
        </div>
      </div>
    </div>
  );
}