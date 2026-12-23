import React, { useState } from "react";
import axios from "../axiosInstance";
import styles from "../css/AirdropForm.module.css"; // Import the CSS module

const AddAirdrop = () => {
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
    category: "Featured", // Default to "Featured"
    timeline: "",
    funding: "",
    description: "",
    how_to_farm: "",
    cost_to_farm: "",
    vcs_investors: "",
    timeline_list: "",
});

  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      formDataToSend.append(key, value);
    });
    if (imageFile) {
      formDataToSend.append("image_url", imageFile);
    }

    try {
      const response = await axios.post(
        "/airdrop/add-airdrop",
        formDataToSend,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setMessage(response.data.message || "Airdrop added successfully!");
    } catch (error) {
      console.error("Error adding airdrop:", error);
      setMessage("Failed to add airdrop. Please try again.");
    }
  };

  return (
    <div className={styles.addAirdropForm}>
      <h2 className={styles.formHeader}>Add Airdrop</h2>
      {message && <p className={styles.message}>{message}</p>}
      <form onSubmit={handleSubmit} className={styles.form}>
        {/* General Details */}
        <fieldset className={styles.fieldset}>
          <legend>General Details</legend>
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
              required
            />
          </label>
          <label>
            Tier:
            <input
              type="text"
              name="tier"
              value={formData.tier}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Type:
            <input
              type="text"
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
            />
          </label>
        </fieldset>

        {/* Additional Details */}
        <fieldset className={styles.fieldset}>
          <legend>Additional Details</legend>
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
            <input
              type="text"
              name="bakers_list"
              value={formData.bakers_list}
              onChange={handleChange}
            />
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
        </fieldset>

        {/* Classification */}
        <fieldset className={styles.fieldset}>
          <legend>Classification</legend>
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
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="Featured">Featured</option>
              <option value="Newly Added">Newly Added</option>
              <option value="Top Tier">Top Tier</option>
              <option value="Arbitrum Incentives">Arbitrum Incentives</option>
            </select>
          </label>
        </fieldset>

        {/* Miscellaneous */}
        <fieldset className={styles.fieldset}>
          <legend>Miscellaneous</legend>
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
            Image:
            <input type="file" onChange={handleFileChange} required />
          </label>
        </fieldset>

        <fieldset className={styles.fieldset}>
  <legend>Additional Fields</legend>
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
    VCs / Investors:
    <textarea
      name="vcs_investors"
      value={formData.vcs_investors}
      onChange={handleChange}
    ></textarea>
  </label>
  <label>
    Timeline List:
    <textarea
      name="timeline_list"
      value={formData.timeline_list}
      onChange={handleChange}
    ></textarea>
  </label>
</fieldset>


        <button type="submit" className={styles.submitButton}>
          Add Airdrop
        </button>
      </form>
    </div>
  );
};

export default AddAirdrop;
