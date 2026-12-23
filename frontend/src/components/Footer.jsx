import React from "react";
import { FaTwitter, FaDiscord, FaXing } from "react-icons/fa";
import styles from "../css/Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.left}>
          {/* <img src="/logo.svg" alt="One Click Labs Logo" className={styles.logo} /> */}
          <p>Sphinverse.io</p>
          <div className={styles.links}>
            <a href="/terms" className={styles.link}>Terms of Service</a>
            <a href="/privacy" className={styles.link}>Privacy Policy</a>
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.socialIcons}>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.iconLink}>
              <FaTwitter />
            </a>
            <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className={styles.iconLink}>
              <FaDiscord />
            </a>
            <a href="https://xing.com" target="_blank" rel="noopener noreferrer" className={styles.iconLink}>
              <FaXing />
            </a>
          </div>
          <p className={styles.copyright}>© 2025 ALL RIGHTS RESERVED</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
