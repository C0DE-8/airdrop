import React, { useState, useEffect } from "react";
import axios from "../axiosInstance";
import styles from "../css/AddTask.module.css";

const AddTask = () => {
  const [airdrops, setAirdrops] = useState([]);
  const [selectedAirdropId, setSelectedAirdropId] = useState("");
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    instruction_list: "",
    progress: 0,
    task_cat: "",
    task_type: "",
    time_to_complete: "",
    already_tried: "",
    airdrop_link: "",
  });
  const [message, setMessage] = useState("");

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

  const fetchTasksByAirdropId = async (airdropId) => {
    try {
      const response = await axios.get(`/airdrop/tasks/${airdropId}`);
      setTasks(response.data.tasks || []);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      setMessage("Failed to fetch tasks. Please try again.");
    }
  };

  const handleSelectAirdrop = (e) => {
    const airdropId = e.target.value;
    setSelectedAirdropId(airdropId);
    if (airdropId) {
      fetchTasksByAirdropId(airdropId);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedAirdropId) {
      setMessage("Please select an airdrop before adding a task.");
      return;
    }

    try {
      const response = await axios.post("/airdrop/add-task", {
        ...formData,
        airdrop_id: selectedAirdropId,
      });
      setMessage(response.data.message || "Task added successfully!");
      fetchTasksByAirdropId(selectedAirdropId);
    } catch (error) {
      console.error("Error adding task:", error);
      setMessage("Failed to add task. Please try again.");
    }
  };

  return (
    <div className={styles.addTaskForm}>
      <h2>Select Airdrop</h2>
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
          <h2>Add Task to Airdrop</h2>
          <form onSubmit={handleSubmit}>
            <label>
              Task Name:
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Instruction List:
              <textarea
                name="instruction_list"
                value={formData.instruction_list}
                onChange={handleChange}
              ></textarea>
            </label>
            <label>
              Progress:
              <input
                type="number"
                name="progress"
                value={formData.progress}
                onChange={handleChange}
              />
            </label>
            <label>
              Task Category:
              <input
                type="text"
                name="task_cat"
                value={formData.task_cat}
                onChange={handleChange}
              />
            </label>
            <label>
              Task Type:
              <input
                type="text"
                name="task_type"
                value={formData.task_type}
                onChange={handleChange}
              />
            </label>
            <label>
              Time to Complete (in minutes):
              <input
                type="number"
                name="time_to_complete"
                value={formData.time_to_complete}
                onChange={handleChange}
              />
            </label>
            <label>
              Already Tried:
              <input
                type="text"
                name="already_tried"
                value={formData.already_tried}
                onChange={handleChange}
              />
            </label>
            <label>
              Airdrop Link:
              <input
                type="text"
                name="airdrop_link"
                value={formData.airdrop_link}
                onChange={handleChange}
              />
            </label>
            <button type="submit">Add Task</button>
          </form>

          <h2>Tasks for Airdrop ID: {selectedAirdropId}</h2>
          {tasks.length > 0 ? (
            <ul>
              {tasks.map((task) => (
                <li key={task.id}>
                  <strong>{task.name}</strong> - {task.task_cat} ({task.task_type})
                  <br />
                  Progress: {task.progress}% | Time to Complete: {task.time_to_complete} mins
                  <br />
                  Instructions: {task.instruction_list}
                  <br />
                  Already Tried: {task.already_tried}
                  <br />
                  Airdrop Link: <a href={task.airdrop_link}>{task.airdrop_link}</a>
                </li>
              ))}
            </ul>
          ) : (
            <p>No tasks found for this airdrop.</p>
          )}
        </>
      )}
    </div>
  );
};

export default AddTask;
