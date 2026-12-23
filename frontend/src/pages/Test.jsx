import { useState, useEffect } from "react";
import styles from '../css/AirdropHome.module.css'; // Make sure to import your CSS
import leftImg from "../assets/icon/left.png"
import rightImg from "../assets/icon/right.png"

const Test = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredAirdrops, setFilteredAirdrops] = useState([]);

  // Fetch airdrops based on the search term
  const fetchAirdrops = async (searchTerm) => {
    try {
      const response = await fetch(`http://localhost:5000/api/airdrop/airdrops/search?name=${searchTerm}`);
      const data = await response.json();
      setFilteredAirdrops(data.airdrops || []); // Ensure the value is always an array
    } catch (error) {
      console.error("Error fetching airdrops:", error);
      setFilteredAirdrops([]); // Fallback to an empty array on error
    }
  };

  // Fetch all airdrops when the component mounts
  useEffect(() => {
    fetchAirdrops('');
  }, []);

  // Handle search input change
  const handleSearch = (e) => {
    const searchValue = e.target.value;
    setSearchTerm(searchValue);
    fetchAirdrops(searchValue); // Fetch filtered airdrops based on the search term
  };

  return (
    <section className={styles.flowCon}>
      <div className={styles.sepTop}>
        <div className={styles.name}>
          <p>All Airdrops</p>
        </div>
      </div>

      <div className={styles.sepBtmx}>
        <div className={styles.gridView}>
          {filteredAirdrops?.length > 0 ? (
            filteredAirdrops.map((airdrop) => (
              <div className={styles.cardz} key={airdrop.id}>
                <div className={styles.cardTop}>
                  <div className={styles.con}>
                    <img
                      className={styles.cardImg}
                      src={`http://localhost:5000/${airdrop.image_url}`}
                      alt={airdrop.name}
                    />
                    <div className={styles.cardSub}>
                      <p className={styles.cardName}>{airdrop.name}</p>
                      <p className={styles.cardCat}>{airdrop.category}</p>
                    </div>
                  </div>
                  <div className={styles.cardTier}>{airdrop.tier}</div>
                </div>
                <div className={styles.cardMid}>
                  <div className={styles.cardPro}>
                    <p>
                      {airdrop.tasks.length} out of {airdrop.totalTasks} completed
                    </p>
                    <progress
                      value={(airdrop.tasks.length / airdrop.totalTasks) * 100}
                      max="100"
                    />
                  </div>
                </div>
                <div className={styles.cardBtm}>
                  <div className={styles.cardBorder}>
                    <div className={styles.cardFund}>
                      <p>Funding</p>
                      <p>{airdrop.funding}</p>
                    </div>
                    <div className={styles.cardWen}>
                      <p>Wen</p>
                      <p>{airdrop.wen}</p>
                    </div>
                    <div className={styles.cardDesc}>
                      <p>Category</p>
                      <button>Activity</button>
                    </div>
                  </div>
                  <div className={styles.cardOther}>
                    <div className={styles.cardDn}>
                      <p>Protocols</p>
                      <p>{airdrop.protocols}</p>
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
            <p>No airdrops found.</p>
          )}
        </div>
      </div>

      <div className={styles.exploreBtnWrap}>
        <button className={styles.exploreBtn}>Explore more</button>
      </div>

      {/* Search Bar */}
      <div className={styles.searchBar}>
        <input
          type="text"
          placeholder="Search airdrops"
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>
    </section>
  );
};

export default Test;
