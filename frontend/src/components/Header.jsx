import React, { useState, useEffect } from "react";
import { FaBars, FaDiscord, FaXing } from "react-icons/fa"; // Added FaTwitter
import { AiFillCloseCircle } from "react-icons/ai";
import { BsBoxArrowInRight } from "react-icons/bs";
import { usePrivy } from "@privy-io/react-auth";
import axios from "../../axiosInstanceLocal";
import styles from "../css/Header.module.css";
import downImg from "../assets/icon/down.png";
import ballonImg from "../assets/icon/balloon.png";
import userImg from "../assets/icon/user.png";
import logoImg from "../assets/icon/sphin.png"

const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDiscoverOpen, setIsDiscoverOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const { ready, authenticated, user, login, logout } = usePrivy();

  // Function to store the user.email or user.wallet as the token in localStorage after login
  const storeTokenInLocalStorage = () => {
    try {
      if (authenticated && user) {
        const token = user.email?.address || user.wallet; // Use email.address or wallet address as token
        if (token) {
          console.log("Storing token for user:", token);
          // Store the token in localStorage under the token key
          localStorage.setItem("token", token);
        }
      }
    } catch (error) {
      console.error("Error storing token in localStorage:", error.response?.data || error.message);
    }
  };

  // Function to send the token to the backend
  const sendTokenToBackend = async () => {
    try {
      const token = localStorage.getItem("token"); // Get the token from localStorage

      if (token) {
        console.log("Sending token to backend:", token);

        // Ensure the token is sent as a Bearer token
        const response = await axios.post(
          "/airdrop/store-token", // Replace with your backend URL
          {token},
          {
            headers: {
              Authorization: `Bearer ${token}`,  // Correct token format
            }
          }
        );

        console.log("Token sent to backend:", response.data);
      }
    } catch (error) {
      console.error("Error sending token to backend:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    if (authenticated && user) {
      // Ensure the token is stored and sent only if user is authenticated
      storeTokenInLocalStorage();
      sendTokenToBackend();
    }
  }, [authenticated, user]); // Run this effect when 'authenticated' or 'user' changes

  // Toggle Modal
  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  // Toggle Dropdown
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const toggleDiscoverMenu = () => {
    setIsDiscoverOpen(!isDiscoverOpen);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  if (!ready) {
    // Show loader until Privy is ready
    return (
      <div className={styles.loader}>
        <div className={styles.spinner}></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <>
      <header className={styles.header}>
        {/* Left Side Menu Toggle (existing) */}
        <div className={styles.bz}>
          <div className={styles.logoSection}>
          {/* <img style={{width:"90px"}} src={logoImg} alt="" /> */}
          <p>Sphinverse.io</p>
          </div>

          {/* Navigation Links */}
          <nav className={styles.navLinks}>
            <div className={styles.navItem} onClick={toggleDropdown}>
              <span className={styles.dropdownTitle}>
                <p>Airdrop Tracker</p>
                <img src={downImg} alt="" />
              </span>
              {isDropdownOpen && (
                <div className={`${styles.dropdownMenu} ${styles.show}`}>
                  <a href="#link1">
                    <h2>Airdrop Tracker</h2>
                    <p>simplify your airdrop hunt </p>
                  </a>                
                </div>
              )}
            </div>
            <div className={styles.discoverDropdown}>
              <span className={styles.discoverTrigger} onClick={toggleDiscoverMenu}>
                <p>Discover</p>
                <img src={downImg} alt="" />
              </span>
              {isDiscoverOpen && (
                <div className={styles.discoverMenu}>
                  <a href="#option1" className={styles.menuItem}>
                    My Airdrop
                  </a>
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Right Side (Desktop view - User Actions and Social Links) */}
        <div className={styles.userActionsDesktop}>
        <div className={styles.socialLinks}>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <FaXing />
            </a>
            <a href="https://discord.com" target="_blank" rel="noopener noreferrer">
              <FaDiscord />
            </a>
          </div>
          {authenticated ? (
            <button className={styles.signIn} onClick={logout}>
              <BsBoxArrowInRight />
              Log Out
            </button>
          ) : (
            <button className={styles.signIn} onClick={login}>
              <BsBoxArrowInRight />
              Sign In
            </button>
          )}
          {/* Social Links */}
          
        </div>

        {/* Right Side Sidebar Toggle (Only on Mobile) */}
        <div className={styles.sidebarToggleRight}>
          <button className={styles.menuToggleRight} onClick={toggleSidebar}>
            <FaBars />
          </button>
        </div>
      </header>


            {/* Sidebar (Only on Mobile) */}
<div className={`${styles.sidebar} ${isSidebarOpen ? styles.open : ""}`}>
  <div className={styles.sidebarContent}>
    {/* Close Button */}
    <AiFillCloseCircle className={styles.closeSidebar} onClick={toggleSidebar} />
    
    {/* Top Section (Authenticated and Submit Button) */}
    <div className={styles.authSection}>
    <p>My Airdrops</p>
      {authenticated ? (
        <button className={styles.signIn} onClick={logout}>
          <BsBoxArrowInRight />
          Log Out
        </button>
      ) : (
        <button className={styles.signIn} onClick={login}>
          <BsBoxArrowInRight />
          Sign In
        </button>
      )}
     
      <button className={styles.submitButton} onClick={toggleModal}>
        Submit Airdrop
      </button>
    </div>

    {/* Bottom Section (Social Links) */}
    <div className={styles.socialLinksSection}>
      <div className={styles.socialLinks}>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
        <FaXing />
        </a>
        <a href="https://discord.com" target="_blank" rel="noopener noreferrer">
          <FaDiscord />
        </a>
      </div>
    </div>
  </div>
</div>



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
                  I have a project and want to list my airdrop/giveaway on Airdrop Tracker.
                </span>
                <p className={styles.dura}>
                  Get a response in &lt;1 hour during business days.
                </p>
              </div>
              <div className={styles.modalOption}>
                <img src={userImg} alt="Community Member" />
                <p className={styles.meTit}>I'm a Community Member</p>
                <span>
                  I want to submit an airdrop as a community member.
                </span>
                <p className={styles.dura}>
                  3-7 days due diligence process.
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
