import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from 'react-router-dom';
import axios from "../../axiosInstance";
import styles from "../css/AirdropHome.module.css";
import exampleImage from "../assets/icon/win.png"; // Replace with real images
import Header from "../components/Header";
import leftImg from "../assets/icon/left.png"
import rightImg from "../assets/icon/right.png"
import Footer from "../components/Footer";

const AirdropHome = () => {
  const scrollContainerRef = useRef(null);
  const scrollRef1= useRef(null);
  const scrollRef2= useRef(null);
  const scrollRef3= useRef(null);
  const scrollRef4= useRef(null);
  const scrollRef5= useRef(null);
  const [airdrops, setAirdrops] = useState([]);
  const [count, setCount] = useState(0);
  const [featuredAirdrops, setFeaturedAirdrops] = useState([]);
  const [allAirdrops, setAllAirdrops] = useState([]);
  const [newAirdrops, setNewAirdrops] = useState([]);
  const [topAirdrops, setTopAirdrops] = useState([]);
  const [activeFilter, setActiveFilter] = useState(""); // Tracks the active button
  const [searchTitle, setSearchTitle] = useState('');
  const [display,setDisplay]=useState([])

const handleFilterClick = (filterId) => {
  setActiveFilter(filterId);

  // Scroll to the section with the corresponding ID
  const section = document.getElementById(filterId);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
};

const navigate = useNavigate();

const handleCardClick = (id) => {
  navigate(`/airdrop/${id}`); // Redirects to the detailed page
};

const scrollLeft1 = () => {
  if (scrollRef1.current) {
    scrollRef1.current.scrollBy({
      left: -300, // Adjust scroll distance
      behavior: "smooth",
    });
  }
};

const scrollRight1 = () => {
  if (scrollRef1.current) {
    scrollRef1.current.scrollBy({
      left: 300, // Adjust scroll distance
      behavior: "smooth",
    });
  }
};

const scrollLeft2 = () => {
  if (scrollRef2.current) {
    scrollRef2.current.scrollBy({
      left: -300, // Adjust scroll distance
      behavior: "smooth",
    });
  }
};

const scrollRight2 = () => {
  if (scrollRef2.current) {
    scrollRef2.current.scrollBy({
      left: 300, // Adjust scroll distance
      behavior: "smooth",
    });
  }
};

const scrollLeft3 = () => {
  if (scrollRef3.current) {
    scrollRef3.current.scrollBy({
      left: -300, // Adjust scroll distance
      behavior: "smooth",
    });
  }
};

const scrollRight3 = () => {
  if (scrollRef3.current) {
    scrollRef3.current.scrollBy({
      left: 300, // Adjust scroll distance
      behavior: "smooth",
    });
  }
};


const scrollLeft4 = () => {
  if (scrollRef4.current) {
    scrollRef4.current.scrollBy({
      left: -300, // Adjust scroll distance
      behavior: "smooth",
    });
  }
};

const scrollRight4 = () => {
  if (scrollRef4.current) {
    scrollRef4.current.scrollBy({
      left: 300, // Adjust scroll distance
      behavior: "smooth",
    });
  }
};

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;

    const scroll = () => {
      if (scrollContainer) {
        scrollContainer.scrollLeft += 1; // Increment scroll position
        if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
          // Reset scroll position when halfway through (because of duplicate content)
          scrollContainer.scrollLeft = 0;
        }
      }
    };

    const interval = setInterval(scroll, 20); // Adjust speed here
    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

   // Fetch airdrops on component mount
   useEffect(() => {
    const fetchAirdrops = async () => {
      try {
        const response = await axios.get("/airdrop/airdrops-ten");
        setAirdrops(response.data.airdrops || []);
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

  useEffect(() => {
    // Fetch airdrops by category (Featured)
    const fetchFeaturedAirdrops = async () => {
      try {
        const response = await  axios.get("/airdrop/airdrops/category/Featured");
        
        setFeaturedAirdrops(response.data.airdrops || []);
      } catch (error) {
        console.error("Error fetching airdrops:", error);
      }
    };

    fetchFeaturedAirdrops();
  }, []);

  useEffect(() => {
    // Fetch airdrops by category (Featured)
    const fetchNewAirdrops = async () => {
      try {
        const response = await  axios.get("/airdrop/airdrops/category/Newly Added");
        
        setNewAirdrops(response.data.airdrops || []);
      } catch (error) {
        console.error("Error fetching airdrops:", error);
      }
    };

    fetchNewAirdrops();
  }, []);

  useEffect(() => {
    // Fetch airdrops by category (Featured)
    const fetchTopAirdrops = async () => {
      try {
        const response = await  axios.get("/airdrop/airdrops/category/Top Tier");
        
        setTopAirdrops(response.data.airdrops || []);
      } catch (error) {
        console.error("Error fetching airdrops:", error);
      }
    };

    fetchTopAirdrops();
  }, []);

  useEffect(() => {
    // Fetch the airdrops data from the API
    const fetchAllAirdrops = async () => {
      try {
        const response = await axios.get('/airdrop/airdrops');
        setAllAirdrops(response.data.airdrops);
      } catch (error) {
        console.error('Error fetching airdrops:', error);
      }
    };
    fetchAllAirdrops();
  }, []);

const handleExploreClick = () => {
  navigate('/explore');
};

const searchAirdrop = async () => {
  try {
    const response = await axios.get('/airdrop/search', {
      params: { name: searchTitle }
    });
    setDisplay(response.data);
  } catch (error) {
    console.error('Error searching for bets:', error);
  }
};

  return (
    <>
         <Header></Header>
    <div className={styles.pageContainer}>
    <div className={styles.flowAirdrop} ref={scrollContainerRef}>
      {/* Duplicate content for seamless scrolling */}
      {[...Array(2)].map((_, loopIndex) =>
        airdrops.map((airdrop, index) => (
          <div className={styles.flowAirCard} key={`${loopIndex}-${index}`}  onClick={() => handleCardClick(airdrop.id)}>
          <img src={`https://api.sphinxverse.anmut.pro/${airdrop.image_url}`} alt={airdrop.name} />
            <div className={styles.wrap}>
              <div className={styles.name}>{airdrop.name}</div>
              <div className={styles.fund}>${airdrop.funding} m</div>
            </div>
            <div className={styles.cat}>{airdrop.category}</div>
          </div>
        ))
      )}
    </div>

      {/* Navigation */}
      <nav className={styles.navbar}>
        <div className={styles.navItems}>
          <h1 className={styles.title}>Explore {count} Airdrops</h1>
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
          All Airdrops {count}
        </button>
      </div>
        </div>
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
      </nav>
    </div>
    <div className={styles.mainWrap}>
    {searchTitle ? (
  <section className={styles.flowCon}>
    <div className={styles.sepTop}>
      <div className={styles.name}>
        <p>Airdrops</p>
      </div>
      <div className={styles.scroll}>
        <div className={styles.scrollLeft} onClick={scrollLeft1}>
          <img src={leftImg} alt="Scroll Left" />
        </div>
        <div className={styles.scrollRight} onClick={scrollRight1}>
          <img src={rightImg} style={{ width: "16px" }} alt="Scroll Right" />
        </div>
      </div>
    </div>
    <div className={styles.sepBtmx} ref={scrollRef1}>
      <div className={styles.gridView}>
        {display.map((airdrop) => (
          <div className={styles.cardz} key={airdrop.id} onClick={() => handleCardClick(airdrop.id)}>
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
              <div
                className={styles.cardBorder}
                style={{
                  border: "1px solid transparent", // Transparent base border
                  borderImage: "linear-gradient(90deg, #e9be5c, rgba(132, 101, 255, 0.8)) 1", // Apply gradient to the border
                  borderRadius: "20px", // Add border radius
                }}
              >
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
        ))}
      </div>
    </div>
    <div className={styles.exploreBtnWrap}>
      <button className={styles.exploreBtn} onClick={handleExploreClick}>
        Explore More
      </button>
    </div>
  </section>
) : null}

    <section className={styles.flowCon}>
      <div className={styles.sepTop}>
        <div className={styles.name}>
          <p id="featured">Featured</p>
        </div>
        <div className={styles.scroll}>
          <div className={styles.scrollLeft} onClick={scrollLeft1}>
            <img src={leftImg} alt="Scroll Left" />
          </div>
          <div className={styles.scrollRight} onClick={scrollRight1}>
            <img src={rightImg} style={{ width: "16px" }} alt="Scroll Right" />
          </div>
        </div>
      </div>
      <div className={styles.sepBtmx} ref={scrollRef1}>
        <div className={styles.gridView}>
          {featuredAirdrops.map((airdrop) => (
            <div className={styles.cardz} key={airdrop.id}  onClick={() => handleCardClick(airdrop.id)}>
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
              <div
  className={styles.cardBorder}
  style={{
    border: "1px solid transparent", // Transparent base border
    borderImage: "linear-gradient(90deg, #e9be5c, rgba(132, 101, 255, 0.8)) 1", // Apply gradient to the border
    borderRadius: "20px", // Add border radius
  }}

>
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
                    <p>level</p>
                    <p>{airdrop.difficulty_level}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.exploreBtnWrap}>
      <button className={styles.exploreBtn} onClick={handleExploreClick}>
      Explore More
    </button>
      </div>
    </section>
      

      <section className={styles.flowCon}>
      <div className={styles.sepTop}>
        <div className={styles.name}>
          <p id="newlyAdded">Newly Added</p>
        </div>
        <div className={styles.scroll}>
          <div className={styles.scrollLeft} onClick={scrollLeft2}>
            <img src={leftImg} alt="Scroll Left" />
          </div>
          <div className={styles.scrollRight} onClick={scrollRight2}>
            <img src={rightImg} style={{ width: "16px" }} alt="Scroll Right" />
          </div>
        </div>
      </div>
      <div className={styles.sepBtmx} ref={scrollRef2}>
        <div className={styles.gridView}>
          {newAirdrops.map((airdrop) => (
            <div className={styles.cardz} key={airdrop.id}  onClick={() => handleCardClick(airdrop.id)}>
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
                    <p>level</p>
                    <p>{airdrop.difficulty_level}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.exploreBtnWrap}>
      <button className={styles.exploreBtn} onClick={handleExploreClick}>
      Explore More
    </button>
      </div>
    </section>

    <section className={styles.flowCon}>
      <div className={styles.sepTop}>
        <div className={styles.name}>
          <p id="topTier">Top Tier</p>
        </div>
        <div className={styles.scroll}>
          <div className={styles.scrollLeft} onClick={scrollLeft3}>
            <img src={leftImg} alt="Scroll Left" />
          </div>
          <div className={styles.scrollRight} onClick={scrollRight3}>
            <img src={rightImg} style={{ width: "16px" }} alt="Scroll Right" />
          </div>
        </div>
      </div>
      <div className={styles.sepBtmx} ref={scrollRef3}>
        <div className={styles.gridView}>
          {topAirdrops.map((airdrop) => (
            <div className={styles.cardz} key={airdrop.id}  onClick={() => handleCardClick(airdrop.id)}>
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
                    <p>level</p>
                    <p>{airdrop.difficulty_level}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.exploreBtnWrap}>
      <button className={styles.exploreBtn} onClick={handleExploreClick}>
      Explore More
    </button>
      </div>
    </section>

    <section className={styles.flowCon}>
      <div className={styles.sepTop}>
        <div className={styles.name}>
          <p id="allAirdrops">All Airdrops</p>
        </div>
        <div className={styles.scroll}>
          <div className={styles.scrollLeft} onClick={scrollLeft4}>
            <img src={leftImg} alt="left arrow" />
          </div>
          <div className={styles.scrollRight} onClick={scrollRight4}>
            <img src={rightImg} alt="right arrow" style={{ width: '16px' }} />
          </div>
        </div>
      </div>
      <div className={styles.sepBtmx} ref={scrollRef4}>
        <div className={styles.gridView}>
          {allAirdrops.map((airdrop) => (
            <div className={styles.cardz} key={airdrop.id}  onClick={() => handleCardClick(airdrop.id)}>
              <div className={styles.cardTop}>
                <div className={styles.con}>
                  <img className={styles.cardImg}  src={`https://api.sphinxverse.anmut.pro/${airdrop.image_url}`} alt={airdrop.name} />
                  <div className={styles.cardSub}>
                    <p className={styles.cardName}>{airdrop.name}</p>
                    <p className={styles.cardCat}>{airdrop.category}</p>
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
                    <p>level</p>
                    <p>{airdrop.difficulty_level}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.exploreBtnWrap}>
      <button className={styles.exploreBtn} onClick={handleExploreClick}>
      Explore More
    </button>
      </div>
    </section>
    </div>
   
   <Footer></Footer>
    </>
    
  );
};

export default AirdropHome;
