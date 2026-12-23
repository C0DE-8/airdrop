import React, { useState, useEffect } from "react";
import axios from "../../axiosInstance";
import styles from "../css/AirdropsPage.module.css";
import gridImg from "../assets/icon/grid.png";
import listImg from "../assets/icon/list.png";
import filterImg from "../assets/icon/filter.png";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const AirdropsPage = () => {
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [isGridView, setIsGridView] = useState(true);
  const [airdrops, setAirdrops] = useState([]);
  const [searchTitle, setSearchTitle] = useState('');
  const [count, setCount] = useState(0);
  const navigate = useNavigate();
  const itemsPerPage = 9;

  useEffect(() => {
    const fetchAirdrops = async () => {
      try {
        const response = await axios.get("/airdrop/airdrops");
        setAirdrops(response.data.airdrops);
      } catch (error) {
        console.error("Error fetching airdrops:", error);
      }
    };

    fetchAirdrops();
  }, []);

  useEffect(() => {
    const fetchAirdropCount = async () => {
      try {
        const response = await axios.get("/airdrop/airdrops-count");
        setCount(response.data.count);
      } catch (error) {
        console.error("Error fetching airdrop count:", error);
      }
    };

    fetchAirdropCount();
  }, []);

  const toggleSidebar = () => {
    setIsSidebarVisible(!isSidebarVisible);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const toggleView = () => {
    setIsGridView(!isGridView);
  };

  const handleCardClick = (id) => {
    navigate(`/airdrop/${id}`);
  };

  const totalPages = Math.ceil(airdrops.length / itemsPerPage);
  const paginatedAirdrops = airdrops.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const searchAirdrop = async () => {
    try {
      const response = await axios.get('/airdrop/search', {
        params: { name: searchTitle }
      });
      console.log(response.data)
    } catch (error) {
      console.error('Error searching for bets:', error);
    }
  };

  return (
    <>
      <Header />
      <div className={styles.container}>
        <div
          className={`${styles.sidebar} ${
            isSidebarVisible ? styles.visible : styles.hidden
          }`}
        >
          <div className={styles.sidebarHeader}>
            <button onClick={toggleSidebar} style={{ background: "transparent", border: "none" }}>
              <img
                src={filterImg}
                alt={isSidebarVisible ? "Hide Filters" : "Show Filters"}
                className={styles.toggleButtonImage}
              />
            </button>
          </div>

          <div className={styles.filters}>
            <div className={styles.filterGroup}>
              <label>Tier</label>
              <select>
                <option value="A+">A+</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
                <option value="X">X</option>
              </select>
            </div>
            <div className={styles.filterGroup}>
              <label>Status</label>
              <select>
                <option value="active">Active</option>
                <option value="confirmed">Confirmed</option>
                <option value="claimable">Claimable</option>
                <option value="ended">Ended</option>
              </select>
            </div>
            <div className={styles.filterGroup}>
              <label>Chains</label>
              <select>
                <option value="all">All Chains</option>
              </select>
            </div>
            <div className={styles.filterGroup}>
              <label>Funding</label>
              <input type="range" min="0" max="5000000000" step="1000000" />
            </div>
            <div className={styles.filterGroup}>
              <label>Protocols</label>
              <select>
                <option value="all">All Protocols</option>
              </select>
            </div>
            <button className={styles.resetButton}>Reset</button>
          </div>
        </div>

        <div className={styles.mainContent}>
          <div className={styles.header}>
            <h1>Explore {count} Airdrops</h1>
            <div className={styles.searchBar}>
        <input
          type="text"
          placeholder="Search airdrops..."
          value={searchTitle}
          onChange={(e) => setSearchTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') searchAirdrop();
          }}
        />
        <button onClick={searchAirdrop}>Search</button>
        </div>
            
            <div className={styles.wrapBtn}>
              <button onClick={toggleSidebar} style={{ background: "transparent", border: "none" }}>
                <img
                  src={filterImg}
                  alt={isSidebarVisible ? "Hide Filters" : "Show Filters"}
                  className={styles.toggleButtonImage}
                />
              </button>
              <button style={{ background: "transparent", border: "none" }} onClick={toggleView}>
                <img
                  style={{ width: "30px" }}
                  src={isGridView ? listImg : gridImg}
                  alt={isGridView ? "List View" : "Grid View"}
                />
              </button>
            </div>
          </div>


          {searchTitle || paginatedAirdrops.length > 0 ? (
  isGridView ? (
    <div className={styles.gridView}>
      {paginatedAirdrops.length > 0 ? (
        paginatedAirdrops
          .filter((airdrop) =>
            airdrop.name.toLowerCase().includes(searchTitle.toLowerCase()) // Case-insensitive search
          )
          .map((airdrop) => (
            <div
              className={styles.cardz}
              key={airdrop.id}
              onClick={() => handleCardClick(airdrop.id)}
            >
              <div className={styles.cardTop}>
                <div className={styles.con}>
                  <img
                    className={styles.cardImg}
                    src={`https://api.sphinxverse.anmut.pro/${airdrop.image_url}`}
                    alt={airdrop.name}
                  />
                  <div className={styles.cardSub}>
                    <p className={styles.cardName}>{airdrop.name}</p>
                    <p className={styles.cardCat}>{airdrop.type}</p>
                  </div>
                </div>
                <div className={styles.cardTier}>{airdrop.tier}</div>
              </div>
              <div className={styles.cardMid}>
                <div className={styles.cardPro}>
                  <p>{airdrop.bakers_number} bakers involved</p>
                  <progress value={0} max={100} />
                </div>
              </div>
              <div className={styles.cardBtm}>
                <div className={styles.cardBorder} 
                  style={{
                    border: "1px solid transparent", // Transparent base border
                    borderImage: "linear-gradient(90deg, #e9be5c, rgba(132, 101, 255, 0.8)) 1", // Apply gradient to the border
                    borderRadius: "20px", // Add border radius
                  }}>
                  <div className={styles.cardFund}>
                    <p>Funding</p>
                    <p>${airdrop.funding}m</p>
                  </div>
                  <div className={styles.cardWen}>
                    <p>Wen</p>
                    <p>Q1 {new Date(airdrop.timeline).getFullYear()}</p>
                  </div>
                  <div className={styles.cardDesc}>
                    <p>Category</p>
                    <button>{airdrop.type}</button>
                  </div>
                </div>
                <div className={styles.cardOther}>
                  <div className={styles.cardDn}>
                    <p>Protocols</p>
                    <p>{airdrop.linked_protocol}</p>
                  </div>
                  <div className={styles.cardDn}>
                    <p>Chains</p>
                    <p>{airdrop.chains}</p>
                  </div>
                  <div className={styles.cardDn}>
                    <p>Level</p>
                    <p>{airdrop.difficulty_level}</p>
                  </div>
                </div>
              </div>
            </div>
          ))
      ) : (
        <p>No airdrops available.</p>
      )}
    </div>
  ) : (
    <table className={styles.airdropsTable}>
      <thead>
        <tr>
          <th>Project Name</th>
          <th>Tier</th>
          <th>Status</th>
          <th>Funding</th>
          <th>Category</th>
          <th>Listed</th>
          <th>Progress</th>
        </tr>
      </thead>
      <tbody>
        {paginatedAirdrops.length > 0 ? (
          paginatedAirdrops
            .filter((airdrop) =>
              airdrop.name.toLowerCase().includes(searchTitle.toLowerCase()) // Case-insensitive search
            )
            .map((airdrop, index) => (
              <tr key={index}>
                <td>{airdrop.name}</td>
                <td>{airdrop.tier}</td>
                <td>{airdrop.status}</td>
                <td>{airdrop.funding}</td>
                <td>{airdrop.category}</td>
                <td>
                  {new Date(airdrop.listed_date).toLocaleDateString("en-US", {
                    weekday: "short",
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </td>
                <td>{airdrop.tasks.length} / {airdrop.tasks.length}</td>
              </tr>
            ))
        ) : (
          <tr>
            <td colSpan="7">No airdrops available.</td>
          </tr>
        )}
      </tbody>
    </table>
  )
) : (
  <p>Please enter a search query to see airdrops.</p>
)}


          <div className={styles.pagination}>
            {Array.from({ length: totalPages }).map((_, index) => (
                    <button
        key={index}
        onClick={() => handlePageChange(index + 1)}
        className={`${currentPage === index + 1 ? styles.active : styles.button}`}
      >
        {index + 1}
      </button>
            ))}
          </div>
        </div>
      </div>
      <Footer></Footer>
    </>
  );
};

export default AirdropsPage;
