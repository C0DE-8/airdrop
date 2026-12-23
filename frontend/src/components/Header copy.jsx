import React, { useState } from "react";
import { FaBars, FaDiscord } from "react-icons/fa";
import { AiFillCloseCircle } from "react-icons/ai";
import { BsBoxArrowInRight } from "react-icons/bs";
import styles from "../css/Header.module.css";
import downImg from "../assets/icon/down.png"
import ballonImg from "../assets/icon/balloon.png"
import userImg from "../assets/icon/user.png"
import exampleImage from "../assets/icon/win.png"; // Import the modal image

const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);


  // Toggle Modal
  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  // Toggle Dropdown
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const [isDiscoverOpen, setIsDiscoverOpen] = useState(false); // State for "Discover" dropdown visibility

  const toggleDiscoverMenu = () => {
    setIsDiscoverOpen(!isDiscoverOpen);
  };
  return (
    <>
      <header className={styles.header}>

        {/* Logo Section */}
        <div className={styles.bz}>
        <div className={styles.logoSection}>
          <button className={styles.menuToggle}>
            <FaBars />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className={styles.navLinks}>
          <div className={styles.navItem} onClick={toggleDropdown}>
            <span className={styles.dropdownTitle}>
            <p>
            Airdrop Tracker
            </p> 
            <img src={downImg} alt="" />
            </span>
            {isDropdownOpen && (
              <div className={`${styles.dropdownMenu} ${styles.show}`}>
                <a href="#link1">Tracker 1</a>
                <a href="#link2">Tracker 2</a>
                <a href="#link3">Tracker 3</a>
              </div>
            )}
          </div>
          <div className={styles.discoverDropdown}>
          <span
            className={styles.discoverTrigger}
            onClick={toggleDiscoverMenu}
          >
          
           <p>Discover</p> 
           <img src={downImg} alt="" />
          </span>
          {isDiscoverOpen && (
            <div className={styles.discoverMenu}>
              <a href="#option1" className={styles.menuItem}>
                Option 1
              </a>
              <a href="#option2" className={styles.menuItem}>
                Option 2
              </a>
              <a href="#option3" className={styles.menuItem}>
                Option 3
              </a>
            </div>
          )}
        </div>
          
          <button className={styles.submitButton} onClick={toggleModal}>
            Submit Airdrop
          </button>
        </nav>

        </div>
   
        {/* Icons and User Section */}
        <div className={styles.userActions}>
          <AiFillCloseCircle className={styles.icon} />
          <FaDiscord className={styles.icon} />
          <button className={styles.signIn}>
            <BsBoxArrowInRight />
            Sign In
          </button>
        </div>
      </header>

      {/* Modal */}
      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <button className={styles.modalCloseButton} onClick={toggleModal}>
              &times;
            </button>
            <h2>Submit Airdrop</h2>
            <div className={styles.options}>
              <div className={styles.modalOption}>
                <img src={ballonImg} alt="Project Representative" />
                <p className={styles.meTit}>I'm a Project Representative</p>
                <span>
                  I have a project and want to list my airdrop/giveaway on
                  Airdrop Tracker. 
                </span>
                <p className={styles.dura}>
                Get a response in &lt;1 hour during business
                days.
                </p>
              </div>
              <div className={styles.modalOption}>
                <img src={userImg} alt="Community Member" />
                <p className={styles.meTit}>I'm a Community Member</p>
                <span>
                  I want to submit an airdrop as a community member.
                </span>
                <p className={styles.dura}>
                3-7 days
                due diligence process.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
