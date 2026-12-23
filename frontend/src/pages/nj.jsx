import React, { useState } from "react";
import styles from "../css/AirdropsPage.module.css";

const AirdropsPage = () => {
  const [activeFilter, setActiveFilter] = useState(""); // Tracks the active button

  const handleFilterClick = (filterId) => {
    setActiveFilter(filterId);

    // Scroll to the section with the corresponding ID
    const section = document.getElementById(filterId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className={styles.filters}>
        <button
          className={activeFilter === "featured" ? styles.activeButton : ""}
          onClick={() => handleFilterClick("featured")}
        >
          Featured
        </button>
        <button
          className={activeFilter === "newlyAdded" ? styles.activeButton : ""}
          onClick={() => handleFilterClick("newlyAdded")}
        >
          Newly Added
        </button>
        <button
          className={activeFilter === "topTier" ? styles.activeButton : ""}
          onClick={() => handleFilterClick("topTier")}
        >
          Top Tier
        </button>
        <button
          className={activeFilter === "allAirdrops" ? styles.activeButton : ""}
          onClick={() => handleFilterClick("allAirdrops")}
        >
          All Airdrops
        </button>
      </div>

      {/* Example Sections */}
      <div id="featured" className={styles.section}>
        <h2>Featured Airdrops</h2>
        {/* Content */}
      </div>
      <div id="newlyAdded" className={styles.section}>
        <h2>Newly Added Airdrops</h2>
        {/* Content */}
      </div>
      <div id="topTier" className={styles.section}>
        <h2>Top Tier Airdrops</h2>
        {/* Content */}
      </div>
      <div id="allAirdrops" className={styles.section}>
        <h2>All Airdrops</h2>
        {/* Content */}
      </div>
    </>
  );
};

export default AirdropsPage;
