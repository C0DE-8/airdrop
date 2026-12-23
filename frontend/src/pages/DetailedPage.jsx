import React, { useState , useRef, useEffect,useMemo} from "react";
import { useParams } from "react-router-dom";
import axios from "../../axiosInstance";
import styles from "../css/DetailedPage.module.css";
import { Link } from "react-router-dom";
import exampleImage from "../assets/icon/win.png";
import gas from "../assets/icon/gas.png"
import pyramid from "../assets/icon/pyramid.png"
import report from "../assets/icon/report.png"
import save from "../assets/icon/save.png"
import leftImg from "../assets/icon/left.png"
import rightImg from "../assets/icon/right.png"
import Header from "../components/Header";
import Footer from "../components/Footer";

function DetailedPage() {
  const [activeTab, setActiveTab] = useState("timeline");
  const [activeTabs, setActiveTabs] = useState("todo"); 
  const [activeTab3, setActiveTab3] = useState("fund"); 
  const [isOpen, setIsOpen] = useState(false);
  const [isOpens, setIsOpens] = useState(false);
  const [progressData, setProgressData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [reportModalVisible, setReportModalVisible] = useState(false);
  const modalRef = useRef(null);
  const [featuredAirdrops, setFeaturedAirdrops] = useState([]);
  const reportModalRef = useRef();
  const [completeModalVisible, setCompleteModalVisible] = useState(false);
  const completeModalRef = useRef(null);
  const [userTasks, setUserTasks] = useState(null);
  const scrollRef = useRef(null);
 

// Example Output: "October 1, 2023"

  const { id } = useParams(); // Get the airdrop ID from the URL params
    const [airdrop, setAirdrop] = useState(null);


    useEffect(() => {
        const fetchAirdropDetails = async () => {
            try {
                const response = await axios.get(`/airdrop/airdrops/${id}`); // Call API with the ID
                setAirdrop(response.data.airdrop); // Set the fetched data
            } catch (err) {
                console.error("Error fetching airdrop details:", err);
                setError("Failed to fetch airdrop details.");
            } finally {
               
            }
        };

        fetchAirdropDetails();
    }, [id]); // Rerun the effect if the `id` changes

    useEffect(() => {
    const fetchProgress = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        console.log("User not authenticated.");
        return;
      }

      try {
        const response = await axios.get(`/airdrop/user/progress/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setProgressData(response.data);
      } catch (err) {
        console.error("Error fetching progress:", err);
      
      }
    };

    fetchProgress();
  }, [id]);

  const handleCompleteTask = async (taskId, airdropId) => {
        const token = localStorage.getItem("token");

        if (!token) {
            alert("You need to log in to complete tasks!");
            return;
        }

  
        try {
            const response = await axios.put(
                `/airdrop/tasks/${taskId}/complete`,
                { airdrop_id: airdropId },
                {
                    headers: {
                        Authorization: `Bearer ${token}`, // Pass token for authentication
                    },
                }
            );

            alert(response.data.message);

          
        } catch (err) {
            console.error("Error completing task:", err);
            alert(err.response?.data?.message || "An error occurred. Please try again.");
        } finally {
           
        }
    };
   // Ensure airdrop is valid before accessing properties
const bakersList = airdrop?.bakers_list
  ? airdrop.bakers_list.split(",").map((baker) => baker.trim()) // Split by comma and trim spaces
  : [];

const timelineList = airdrop?.timeline_list
  ? airdrop.timeline_list.split(",").map((item) => {
      const [date, event] = item.split(":");
      return { date: date.trim(), event: event ? event.trim() : "" };
    })
  : [];

const vcsInvestors = airdrop?.vcs_investors
  ? airdrop.vcs_investors.split(",").map((investor) => investor.trim()) // Split by comma and trim spaces
  : [];

  const formattedDate = airdrop?.listed_date
  ? new Date(airdrop?.listed_date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  : "Date not available";


  const funding = parseFloat(airdrop?.funding);
const formattedFunding = funding
  ? `$${Intl.NumberFormat("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(funding)}m`
  : "Funding not available";



  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: -300, // Adjust scroll distance
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: 300, // Adjust scroll distance
        behavior: "smooth",
      });
    }
  };

  const toggleModal = () => {
    setModalVisible((prevVisible) => !prevVisible);
  };


  const toggleReportModal = () => {
    setReportModalVisible(!reportModalVisible);
  };

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setModalVisible(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const toggleArrow = () => {
    setIsOpen((prev) => !prev);
  };

  const toggleArrows = () => {
    setIsOpens((prev) => !prev);
  };

  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
  };

  const handleTabClicks = (tabNames) => {
    setActiveTabs(tabNames);
  };

  const handleTabClick3 = (tabNames) => {
    setActiveTab3(tabNames);
  };
 

  const toggleCompleteModal = () => {
    setCompleteModalVisible(!completeModalVisible);
  };

  const handleClickOutside = (event) => {
    if (
      completeModalRef.current &&
      !completeModalRef.current.contains(event.target)
    ) {
      setCompleteModalVisible(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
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

      // Utility function to split and trim lists
      const parseList = (list) => {
        return list ? list.split(",").map((item) => item.trim()) : [];
    };

  const renderTask = (task) => {
        const instructions = parseList(task.instruction_list);
        return (
            <div className={styles.todoCon} key={task.id}>
                <div className={styles.box}>
                    <div className={styles.top}>
                        <p>{task?.task_cat}</p>
                        <p>{task?.task_type}</p>
                    </div>
                    <div className={styles.mid}>
                        <div className={styles.left}>
                            <div className={styles.head}>
                                <p>{task?.name}</p>
                                <button
                                    onClick={toggleArrow}
                                    style={{
                                        padding: "10px 20px",
                                        border: "none",
                                        borderRadius: "5px",
                                        backgroundColor: "transparent",
                                        cursor: "pointer",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        gap: "10px",
                                    }}
                                >
                                    <span
                                        style={{
                                            display: "inline-block",
                                            transform: isOpen
                                                ? "rotate(180deg)"
                                                : "rotate(0deg)",
                                            transition: "transform 0.3s ease",
                                            color: "white", // Set the color to white
                                            fontSize: "16px", // Adjust size as needed
                                        }}
                                    >
                                        ▼
                                    </span>
                                </button>
                            </div>
                            {isOpen && (
                                <div className={styles.taskInfo}>
                                    {instructions.length > 0 ? (
                                        <ol style={{marginLeft:"0.3rem"}} className={styles.taskInfo}>
                                            {instructions.map((instruction, index) => (
                                                <li key={index}>{instruction}</li>
                                            ))}
                                        </ol>
                                    ) : (
                                        <p>No instructions available.</p>
                                    )}
                                </div>
                            )}
                        </div>
                        <div className={styles.right}>
                            <div className={styles.flexCon}>
                                <div className={styles.wrap}>
                                    <button
                                        className={styles.completeBtn}
                                        onClick={toggleCompleteModal}
                                    >
                                        Complete this step
                                    </button>
                                    {completeModalVisible && (
                                        <div
                                            className={`${styles.completeModalOverlay}`}
                                        >
                                            <div
                                                className={`${styles.completeModal}`}
                                            >
                                                <button
                                                    className={styles.closeButton}
                                                    onClick={toggleCompleteModal}
                                                >
                                                    ×
                                                </button>
                                                <h2>
                                                    Warning: You are about to
                                                    leave the site.
                                                </h2>
                                                <p>
                                                DISCLAIMER: Watch out! This link is about to open an external app or a website. Although this database was curated using reputable sources, there is no 100% guarantee that this link is risk-free. Always verify the URLs and apps you are using. Be careful when signing transactions, downloading files, and providing personal data. Assume wallet drainers, potential exploits, and beware of scammers. Don't be a dummy!






                                                </p>
                                                <label>
                                                    <input type="checkbox" />
                                                    Don’t show this window for the
                                                    next 7 days
                                                </label>
                                                <div
                                                    className={styles.buttonGroup}
                                                >
                                                    <button
                                                        className={
                                                            styles.goBackButton
                                                        }
                                                    >
                                                        Go back
                                                    </button>
                                                    <button
                              className={styles.continueButton}
                              onClick={() => window.location.href = task?.airdrop_link} // Redirect to the link
                          >
                              Continue
                          </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <button
                            className={styles.verify}
                            onClick={() => handleCompleteTask(task?.id, task?.airdrop_id)}
                          
                        >
                            {task?.completed ? "Task Completed" : "Mark as completed"}
                        </button>
                            </div>
                        </div>
                    </div>
                    <div className={styles.btm}>
                        <p className={styles.time}>
                            {task?.time_to_complete} minutes to complete
                        </p>
                        <p className={styles.users}>
                        {task?.already_tried} users already tried
                        </p>
                    </div>
                </div>
            </div>
        );
    };

      // Fetch user tasks if token is present
      useEffect(() => {
        const fetchUserTasks = async () => {
            const token = localStorage.getItem("token"); // Get token from localStorage (or another method)

            if (token) {
                try {
                    const response = await axios.get(`/airdrop/user/completed-tasks/${id}`, {
                        headers: {
                            Authorization: `Bearer ${token}`, // Pass token in the Authorization header
                        },
                    });
                    setUserTasks(response.data.tasks); // Set the user tasks
                } catch (err) {
                    console.error("Error fetching user tasks:", err);
                  
                }
            }
        };

        fetchUserTasks();
    }, []);



  return (
    <>
   <Header></Header>
  <div className={styles.container}>
      <div className={styles.subNav}>
        <Link to="/" style={{ textDecoration: "none", color: "white" , fontSize:"17px"}}>
          Airdrop
        </Link>
        /
        <Link to="/explore" style={{ textDecoration: "none", color: "white" , fontSize:"17px"}}>
          Explore
        </Link>
        /
        <p style={{ textTransform: "capitalize", color: "#e9be5c" }}>
          {airdrop?.name}
        </p>
      </div>

      <section className={styles.split}>
        <div className={styles.left}>
          <div className={styles.flex}>
            <img src={`https://api.sphinxverse.anmut.pro/${airdrop?.image_url}`} alt="airdrop-img" />
            <div className={styles.con}>
              <p>Listed: {formattedDate}</p>
              <div className={styles.sep}>
                <div className={styles.name}>{airdrop?.name}</div>
                <div className={styles.cat}>{airdrop?.category}</div>
                <div className="tier">Tier: {airdrop?.type}</div>
              </div>
              <div className={styles.las}>
                <p>chains {airdrop?.chains}</p>
                <p>linked protocol {airdrop?.linked_protocol}</p>
              </div>
            </div>

            <div className={styles.reportCont}>
      <div className={styles.reportClick} onClick={toggleModal}>
        <p>...</p>
      </div>
      {modalVisible && (
        <div className={styles.reportBoxCon} ref={modalRef}>
          <div>
            <img src={save} alt="save" />
            <p>Save to watchlist</p>
          </div>
          <div className={styles.reportNow} onClick={toggleReportModal}>
            <img src={report} alt="issue" />
            <p>Report issues with data</p>
          </div>
        </div>
      )}
      {reportModalVisible && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal} ref={reportModalRef}>
            <div className={styles.modalHeader}>
              <h2>Report Issue</h2>
              <button className={styles.closeButton} onClick={toggleReportModal}>
                ✕
              </button>
            </div>
            <div className={styles.modalContent}>
              <div className={styles.radioGroup}>
                <label>
                  <input type="radio" name="issue" value="expired" />
                  <span>Airdrop is expired</span>
                </label>
                <label>
                  <input type="radio" name="issue" value="links" />
                  <span>Links are broken</span>
                </label>
                <label>
                  <input type="radio" name="issue" value="other" />
                  <span>Other issue</span>
                </label>
              </div>
            
              <textarea
                className={styles.textarea}
                placeholder="Describe issue"
              ></textarea>
                <p>Additional information(optional)</p>
              <div className={styles.optionalFields}>
                <input
                  type="email"
                  placeholder="Enter email"
                  className={styles.input}
                />
                <input
                  type="text"
                  placeholder="Enter your wallet address"
                  className={styles.input}
                />
              </div>
              <button className={styles.reportButton}>Report</button>
            </div>
          </div>
        </div>
      )}
    </div>

          </div>

          <div className={styles.miniBox}>
            <div className={styles.box}>
              <p>Difficulty Level</p>
              <div className={styles.flex}>
                <p style={{color:"#e9be5c"}}>{airdrop?.difficulty_level}</p>
                <img src={pyramid} alt="save" />
              </div>
            </div>
            <div className={styles.box}>
              <p>Cost to Farm</p>
              <div className={styles.flex}>
                <p style={{color:"red"}}>${airdrop?.cost_to_farm}</p>
                <img src={gas} alt="farm" />
              </div>
            </div>
            <div className={styles.box}>
              <p>Type</p>
              <div className={styles.flex}>
                <p>{airdrop?.type}</p>
              
              </div>
            </div>
            <div className={styles.box}>
      <div className={styles.conv}>
      <div className={styles.cop}>
      <p>Bakers</p>
        <p className={styles.view} onClick={openModal}>
            View
          </p>
      </div>
      
        <div className={styles.boxWrap}>
         
          {isModalOpen && (
            <div className={styles.boxWrapModal}>
              <div className={styles.close} onClick={closeModal}>
                &times;
              </div>
              {bakersList.length > 0 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    {bakersList.map((baker, index) => (
                        <div key={index}>
                            <strong>{baker}</strong>
                        </div>
                    ))}
                </div>
            ) : (
                <p>No bakers available for this airdrop.</p>
            )}
            </div>
          )}
        </div>
      </div>
      <div className={styles.flex}>
        <p>{airdrop?.bakers_number}</p>
      </div>
    </div>
          </div>

          <div className={styles.tabFlex}>
            <div
              className={`${styles.tab1} ${
                activeTab === "timeline" ? styles.activeTab : ""
              }`}
              onClick={() => handleTabClick("timeline")}
            >
              Timeline
            </div>
            <div
              className={`${styles.tab3} ${
                activeTab3 === "about" ? styles.activeTab3 : ""
              }`}
              onClick={() => handleTabClick("fund")}
            >
              Funding
            </div>
            <div
              className={`${styles.tab2} ${
                activeTabs === "about" ? styles.activeTabs : ""
              }`}
              onClick={() => handleTabClick("about")}
            >
              About
            </div>
          </div>

          {/* Conditional Rendering for Tabs */}
          {activeTab === "timeline" && (
            <div className={styles.tabCon1}>
              <div className={styles.title}>Timeline</div>
              <div className={styles.conInfo}>
                <div className={styles.info}>
                {timelineList.length > 0 ? (
                <div style={{ display: "flex", flexDirection: "row", gap: "20px" }}>
                    {timelineList.map((item, index) => (
                        <div key={index}>
                            <strong>{item.date}:</strong> {item.event}
                        </div>
                    ))}
                </div>
            ) : (
                <p>No timeline details available.</p>
            )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "about" && (
            <div className={styles.tabCon2}>
              <div className={styles.title}>Project description</div>
              <p>About {airdrop?.name} Airdrop</p>
              <p>
              {airdrop?.description}
              </p>
              <p>How To Farm {airdrop?.name} Airdrop</p>
              
              <p> {airdrop?.how_to_farm}</p>
            </div>
          )}

          {activeTab === "fund" && (
            <div className={styles.tabCon3}>
            <div className={styles.topm}>
            <div className={styles.title}>Funding</div>
            <div className={styles.mon}>
            <p>{formattedFunding}</p>
            <p>Total Raised</p>
            </div>
            </div>
            <div className={styles.contain}>
            <div className={styles.desc}>VCs and Investors</div>
            <div className={styles.invest}>
            {vcsInvestors.length > 0 ? (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
                    {vcsInvestors.map((investor, index) => (
                        <div key={index}>
                            <strong>{investor}</strong>
                        </div>
                    ))}
                </div>
            ) : (
                <p>No VC investors available for this airdrop.</p>
            )}
            </div>          
            </div>
                     
            </div>
          )}
        </div>
 
        <div className={styles.rightSection}>
              <div className={styles.title}>
              Airdrop Checklist
              </div>
              <div className={styles.progBox}>
      <div className={styles.con}>
        <p>My Progress</p>
        <p>
          {progressData?.completed_tasks} out of {progressData?.total_tasks} completed
        </p>
      </div>
      <div className={styles.progInfo}>
        <progress value={progressData?.completed_tasks} max={progressData?.total_tasks} />
      </div>
    </div>

              <div className={styles.tabFlex}>
              
                <div 
                className={`${styles.tab1s} ${
                activeTabs === "todo" ? styles.activeTabs : ""
              }`}
              onClick={() => handleTabClicks("todo")}
                >To Do</div>
                <div 
                 className={`${styles.tab2s} ${
                activeTabs === "completed" ? styles.activeTabs : ""
              }`}
              onClick={() => handleTabClicks("completed")}
                >Completed</div>
              </div>
              
      
              {activeTabs === "todo" && (
    <>
        {airdrop?.tasks && airdrop?.tasks.length > 0 ? (
            airdrop?.tasks.map((task) => renderTask(task))
        ) : (
            <p>No tasks available for this airdrop.</p>
        )}
    </>
)}

{activeTabs === "completed" && (
  <>
   
    {userTasks && userTasks.length > 0 ? (
      userTasks.map((task) => (
        <div key={task.id} className={styles.completedCon}>
          <div className={styles.box}>
            <div className={styles.top}>
            <p>{task?.task_cat}</p>
            <p>{task?.task_type}</p>
            </div>
            <div className={styles.mid}>
              <div className={styles.left}>
                <div className={styles.head}>
                  <p>{task?.name}</p>
                  <button
                    onClick={toggleArrows}
                    style={{
                      padding: "10px 20px",
                      border: "none",
                      borderRadius: "5px",
                      backgroundColor: "transparent",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                    }}
                  >
                    <span
                       style={{
                                            display: "inline-block",
                                            transform: isOpen
                                                ? "rotate(180deg)"
                                                : "rotate(0deg)",
                                            transition: "transform 0.3s ease",
                                            color: "white", // Set the color to white
                                            fontSize: "16px", // Adjust size as needed
                                        }}
                    >
                      ▼
                    </span>
                  </button>
                </div>
                {isOpens && (
    <div className={styles.taskInfo}>
        {task?.instructions?.length > 0 ? (
            <ol style={{ marginLeft: "0.3rem" }} className={styles.taskInfo}>
                {task?.instructions.map((instruction, index) => (
                    <li key={index}>{instruction}</li>
                ))}
            </ol>
        ) : (
            <p>No instructions available.</p>
        )}
    </div>
)}
              </div>
              <div className={styles.right}>
                <div className={styles.flexCon}>
                  <div className={styles.wrap}>
                    <button className={styles.verified}>
                      {task?.completed_at
                        ? new Date(task?.completed_at).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : "N/A"}
                    </button>
                    <div className={styles.reportCon}>
                      <div className={styles.report}>...</div>
                      <div className={styles.reportBox}>
                        <div>
                          <img src={exampleImage} alt="issue" />
                          <p>Report issues with data</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.btm}>
              <p className={styles.time}>{task?.time_to_complete} minutes to complete</p>
              <p className={styles.users}>
                {task?.already_tried || 0} users already tried
              </p>
            </div>
          </div>
        </div>
      ))
    ) : (
      <p>No completed tasks found for this user.</p>
    )}
  </>
)}


                  <button className={styles.issueBut}>
                    <div className={styles.add}>+</div>
                    <p>
                      something is missing? Submit a task
                    </p>
                  </button>
            </div>
      </section>
      <section className={styles.flowCon}>
      <div className={styles.sepTop}>
        <div className={styles.name}>
          <p>Featured</p>
        </div>
        <div className={styles.scroll}>
          <div className={styles.scrollLeft} onClick={scrollLeft}>
            <img src={leftImg} alt="Scroll Left" />
          </div>
          <div className={styles.scrollRight} onClick={scrollRight}>
            <img src={rightImg} style={{ width: "16px" }} alt="Scroll Right" />
          </div>
        </div>
      </div>
      <div className={styles.sepBtmx} ref={scrollRef}>
        <div className={styles.gridView}>
          {featuredAirdrops.map((airdrop) => (
            <div className={styles.cardz} key={airdrop.id}>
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
                <div className={styles.cardBorder}   style={{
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
        <button className={styles.exploreBtn}>Explore More</button>
      </div>
    </section>
    </div>
    <Footer></Footer>
    </>
  );
}

export default DetailedPage;
