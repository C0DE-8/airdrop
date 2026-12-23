import React from 'react'
import styles from "../css/MyCard.module.css";
import exampleImage from "../assets/icon/win.png";
function MyCard() {
  return (
    <div>
        <div className={styles.cardz}>
                <div className={styles.cardTop}>
                <div className={styles.con}>
                <img className={styles.cardImg} src={exampleImage} alt="" />
                    <div className={styles.cardSub}>
                        <p className={styles.cardName}>Brillion</p>
                        <p className={styles.cardCat}>Points</p>
                    </div>
                </div>
               
                   <div className={styles.cardTier}>A</div>
                </div>
                <div className={styles.cardMid}>
                    <div className={styles.cardPro}>
                            <p>1 out of 4 completed</p>
                            <progress value={50} />
                        </div>
                </div>
                <div className={styles.cardBtm}>
                    <div className={styles.cardBorder}>
                        <div className={styles.cardFund}>
                            <p>Funding</p>
                            <p>$20m</p>
                        </div>
                        <div className={styles.cardWen}>
                            <p>Wen</p>
                            <p>Q4 2024</p>
                        </div>
                        <div className={styles.cardDesc}>
                            <p>Category</p>
                            <button>Activity</button>
                        </div>
                    </div>
                    <div className={styles.cardOther}>
                        <div className={styles.cardDn}>
                                <p>Protocols</p>
                                <p>Brillion</p>
                            </div>
                            <div className={styles.cardDn}>
                                <p>Chains</p>
                                <p>Base</p>
                            </div>
                            <div className={styles.cardDn}>
                                <p>Updated</p>
                                <p>1 week ago</p>
                            </div>
                    </div>
                </div>
        </div>
    </div>
  )
}

export default MyCard