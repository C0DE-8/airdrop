import React from "react";
import styles from "../css/AirdropProgress.module.css";

const AirdropProgress = ({ current, total, progress }) => {
  return (
    <div className={styles.airdropProgress}>
      <div className={styles.airdropProgressInfo}>
        <span className={styles.greenColor}>{current}</span> out of {total}
        <span className={styles.greenColor}> completed</span>
      </div>
      <div
        className={styles.airdropProgressBar}
        style={{ "--progress": `${progress}%` }}
      >
        <div
          className={styles.airdropProgressBarLine}
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin="0"
          aria-valuemax="100"
        ></div>
        <div className={styles.airdropProgressBarInner}>
          <div className={styles.airdropProgressBarValue}>{progress}%</div>
        </div>
      </div>
    </div>
  );
};

export default AirdropProgress;
