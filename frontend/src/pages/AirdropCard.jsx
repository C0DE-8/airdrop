import React from "react";
import styles from "../css/AirdropCard.module.css";
import exampleImage from "../assets/icon/win.png";

const AirdropCard = () => {
  return (
    <a href="/airdrops/brillion" className={styles.airdropCard}>
      {/* Logo */}
      <div className={styles.logo}>
        <img
          className={styles.logoImg}
          src={exampleImage}
          alt="Brillion"
          width="72"
          height="72"
          loading="lazy"
        />
      </div>

      {/* Promo Label */}
      <div className={styles.labelNew}>NEW</div>
      <div className={styles.tierPromo}>
        <span className={styles.promoIcon}>🔔</span> PROMO
      </div>

      {/* Header */}
      <div className={styles.header}>
        <h3 className={styles.title}>Brillion</h3>
        <div className={styles.statusConfirmed}>Confirmed</div>
      </div>

      {/* Progress */}
      <div className={styles.progress}>
        <div className={styles.progressInfo}>
          <span className={styles.greenColor}>1</span> out of 1{" "}
          <span className={styles.greenColor}>completed</span>
        </div>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: "100%" }}
            role="progressbar"
            aria-valuenow="100"
            aria-valuemin="0"
            aria-valuemax="100"
          ></div>
          <div className={styles.progressValue}>100%</div>
        </div>
      </div>

      {/* Card Body */}
      <div className={styles.body}>
        <div className={styles.column}>
          <ul>
            <li>
              <h4>Funding</h4>
              <div className={styles.unknown}>Unknown</div>
            </li>
            <li>
              <h4>Wen</h4>
              <div>Q4 2024</div>
            </li>
            <li>
              <h4>Category</h4>
              <div className={styles.statusGrey}>Activity</div>
            </li>
          </ul>
        </div>
        <div className={styles.column}>
          <ul>
            <li>
              <h4>Protocols</h4>
              <div className={styles.chain}>
                <span>🔗</span> Brillion
              </div>
            </li>
            <li>
              <h4>Chains</h4>
              <div className={styles.chain}>
                <span>🔗</span> Base
              </div>
            </li>
            <li>
              <h4>Updated</h4>
              <div>1 week ago</div>
            </li>
          </ul>
        </div>
      </div>
    </a>
  );
};

export default AirdropCard;
