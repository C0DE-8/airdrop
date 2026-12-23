import React, { useState, useEffect } from "react";
import axios from "../axiosInstance";
import styles from "../css/DeleteAirdrop.module.css"; // CSS Module

const DeleteAirdrop = () => {
  const [airdrops, setAirdrops] = useState([]);
  const [selectedAirdropId, setSelectedAirdropId] = useState("");
  const [airdropDetails, setAirdropDetails] = useState(null);
  const [message, setMessage] = useState("");

  // Fetch all airdrops on component mount
  useEffect(() => {
    const fetchAirdrops = async () => {
      try {
        const response = await axios.get("/airdrop/airdrops");
        setAirdrops(response.data.airdrops || []);
      } catch (error) {
        console.error("Error fetching airdrops:", error);
        setMessage("Failed to fetch airdrops. Please try again.");
      }
    };

    fetchAirdrops();
  }, []);

  // Fetch details for the selected airdrop
  const fetchAirdropDetails = async (airdropId) => {
    try {
      const response = await axios.get(`/airdrop/airdrops/${airdropId}`);
      setAirdropDetails(response.data.airdrop);
    } catch (error) {
      console.error("Error fetching airdrop details:", error);
      setMessage("Failed to fetch airdrop details. Please try again.");
    }
  };

  // Handle selecting an airdrop
  const handleSelectAirdrop = (e) => {
    const airdropId = e.target.value;
    setSelectedAirdropId(airdropId);

    if (airdropId) {
      fetchAirdropDetails(airdropId);
    } else {
      setAirdropDetails(null);
    }
  };

  // Handle deleting the selected airdrop
  const handleDelete = async () => {
    if (!selectedAirdropId) {
      setMessage("Please select an airdrop to delete.");
      return;
    }

    try {
      const response = await axios.delete(`/airdrop/delete-airdrop/${selectedAirdropId}`);
      setMessage(response.data.message || "Airdrop deleted successfully!");

      // Remove the deleted airdrop from the list
      setAirdrops((prev) => prev.filter((airdrop) => airdrop.id !== selectedAirdropId));
      setSelectedAirdropId("");
      setAirdropDetails(null);
    } catch (error) {
      console.error("Error deleting airdrop:", error);
      setMessage("Failed to delete airdrop. Please try again.");
    }
  };

  return (
    <div className={styles.deleteAirdropContainer}>
      <h2>Delete Airdrop</h2>
      {message && <p className={styles.message}>{message}</p>}
      
      <select value={selectedAirdropId} onChange={handleSelectAirdrop}>
        <option value="">-- Select Airdrop --</option>
        {airdrops.map((airdrop) => (
          <option key={airdrop.id} value={airdrop.id}>
            {airdrop.name} (ID: {airdrop.id})
          </option>
        ))}
      </select>

      {airdropDetails && (
        <div className={styles.airdropDetails}>
          <h3>Airdrop Details</h3>
          <p><strong>Name:</strong> {airdropDetails.name}</p>
          <p><strong>Listed Date:</strong> {airdropDetails.listed_date}</p>
          <p><strong>Tier:</strong> {airdropDetails.tier}</p>
          <p><strong>Type:</strong> {airdropDetails.type}</p>
          <p><strong>Bakers Number:</strong> {airdropDetails.bakers_number}</p>
          <p><strong>Bakers List:</strong> {airdropDetails.bakers_list}</p>
          <p><strong>Chains:</strong> {airdropDetails.chains}</p>
          <p><strong>Difficulty Level:</strong> {airdropDetails.difficulty_level}</p>
          <p><strong>Linked Protocol:</strong> {airdropDetails.linked_protocol}</p>
          <p><strong>Category:</strong> {airdropDetails.category}</p>
          <p><strong>Timeline:</strong> {airdropDetails.timeline}</p>
          <p><strong>Funding:</strong> {airdropDetails.funding}</p>
          <p><strong>Description:</strong> {airdropDetails.description}</p>
        </div>
      )}

      {selectedAirdropId && (
        <button className={styles.deleteButton} onClick={handleDelete}>
          Delete Airdrop
        </button>
      )}
    </div>
  );
};

export default DeleteAirdrop;
