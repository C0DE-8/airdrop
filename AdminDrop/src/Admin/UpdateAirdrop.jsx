import React, { useState, useEffect } from "react";
import axios from "../axiosInstance";
import styles from "../css/UpdateAirdrop.module.css"; // CSS Module

const UpdateAirdrop = () => {
  const [airdrops, setAirdrops] = useState([]);
  const [selectedAirdropId, setSelectedAirdropId] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    listed_date: "",
    tier: "",
    type: "",
    bakers_number: "",
    bakers_list: "",
    chains: "",
    difficulty_level: "",
    linked_protocol: "",
    category: "",
    timeline: "",
    funding: "",
    description: "",
    how_to_farm: "",
    cost_to_farm: "",
    vcs_investors: "",
    timeline_list: "",
  });
  const [image, setImage] = useState(null);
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

  // Handle selecting an airdrop
  const handleSelectAirdrop = async (e) => {
    const airdropId = e.target.value;
    setSelectedAirdropId(airdropId);

    if (airdropId) {
      try {
        const response = await axios.get(`/airdrop/airdrops/${airdropId}`);
        const airdrop = response.data.airdrop;
        setFormData({
          name: airdrop.name || "",
          listed_date: airdrop.listed_date || "",
          tier: airdrop.tier || "",
          type: airdrop.type || "",
          bakers_number: airdrop.bakers_number || "",
          bakers_list: airdrop.bakers_list || "",
          chains: airdrop.chains || "",
          difficulty_level: airdrop.difficulty_level || "",
          linked_protocol: airdrop.linked_protocol || "",
          category: airdrop.category || "",
          timeline: airdrop.timeline || "",
          funding: airdrop.funding || "",
          description: airdrop.description || "",
          how_to_farm: airdrop.how_to_farm || "",
          cost_to_farm: airdrop.cost_to_farm || "",
          vcs_investors: airdrop.vcs_investors || "",
          timeline_list: JSON.stringify(airdrop.timeline_list) || "",
        });
      } catch (error) {
        console.error("Error fetching airdrop details:", error);
        setMessage("Failed to fetch airdrop details. Please try again.");
      }
    } else {
      setFormData({});
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle image selection
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedAirdropId) {
      setMessage("Please select an airdrop to update.");
      return;
    }

    const formDataToSubmit = new FormData();
    Object.keys(formData).forEach((key) => {
      formDataToSubmit.append(key, formData[key]);
    });

    if (image) {
      formDataToSubmit.append("image_url", image);
    }

    try {
      const response = await axios.put(
        `/airdrop/update-airdrop/${selectedAirdropId}`,
        formDataToSubmit,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setMessage(response.data.message || "Airdrop updated successfully!");
    } catch (error) {
      console.error("Error updating airdrop:", error);
      setMessage("Failed to update airdrop. Please try again.");
    }
  };

  return (
    <div className={styles.updateAirdropForm}>
      <h2>Select Airdrop to Update</h2>
      {message && <p>{message}</p>}
      <select value={selectedAirdropId} onChange={handleSelectAirdrop}>
        <option value="">-- Select Airdrop --</option>
        {airdrops.map((airdrop) => (
          <option key={airdrop.id} value={airdrop.id}>
            {airdrop.name} (ID: {airdrop.id})
          </option>
        ))}
      </select>

      {selectedAirdropId && (
        <>
          <h2>Update Airdrop</h2>
          <form onSubmit={handleSubmit}>
            <label>
              Name:
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Listed Date:
              <input
                type="date"
                name="listed_date"
                value={formData.listed_date}
                onChange={handleChange}
              />
            </label>
            <label>
              Tier:
              <input
                type="text"
                name="tier"
                value={formData.tier}
                onChange={handleChange}
              />
            </label>
            <label>
              Type:
              <input
                type="text"
                name="type"
                value={formData.type}
                onChange={handleChange}
              />
            </label>
            <label>
              Bakers Number:
              <input
                type="number"
                name="bakers_number"
                value={formData.bakers_number}
                onChange={handleChange}
              />
            </label>
            <label>
              Bakers List:
              <textarea
                name="bakers_list"
                value={formData.bakers_list}
                onChange={handleChange}
              ></textarea>
            </label>
            <label>
              Chains:
              <input
                type="text"
                name="chains"
                value={formData.chains}
                onChange={handleChange}
              />
            </label>
            <label>
              Difficulty Level:
              <input
                type="text"
                name="difficulty_level"
                value={formData.difficulty_level}
                onChange={handleChange}
              />
            </label>
            <label>
              Linked Protocol:
              <input
                type="text"
                name="linked_protocol"
                value={formData.linked_protocol}
                onChange={handleChange}
              />
            </label>
            <label>
              Category:
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
              />
            </label>
            <label>
              Timeline:
              <input
                type="date"
                name="timeline"
                value={formData.timeline}
                onChange={handleChange}
              />
            </label>
            <label>
              Funding:
              <input
                type="number"
                name="funding"
                value={formData.funding}
                onChange={handleChange}
              />
            </label>
            <label>
              Description:
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
              ></textarea>
            </label>
            <label>
              How to Farm:
              <textarea
                name="how_to_farm"
                value={formData.how_to_farm}
                onChange={handleChange}
              ></textarea>
            </label>
            <label>
              Cost to Farm:
              <input
                type="text"  // Change the type from "number" to "text"
                name="cost_to_farm"
                value={formData.cost_to_farm}
                onChange={handleChange}
              />
            </label>

            <label>
              VCs Investors:
              <textarea
                name="vcs_investors"
                value={formData.vcs_investors}
                onChange={handleChange}
              ></textarea>
            </label>
            <label>
              Timeline List (JSON):
              <textarea
                name="timeline_list"
                value={formData.timeline_list}
                onChange={handleChange}
              ></textarea>
            </label>
            <label>
              Image:
              <input type="file" name="image_url" onChange={handleImageChange} />
            </label>
            <button type="submit">Update Airdrop</button>
          </form>
        </>
      )}
    </div>
  );
};

export default UpdateAirdrop;
