import React, { useState, useEffect } from "react";
import axios from "../axiosInstance";
import styles from "../css/DeleteTask.module.css"; // Import the CSS module

const DeleteTask = () => {
  const [airdrops, setAirdrops] = useState([]);
  const [selectedAirdropId, setSelectedAirdropId] = useState("");
  const [tasks, setTasks] = useState([]);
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

  // Fetch tasks for the selected airdrop
  const fetchTasksByAirdropId = async (airdropId) => {
    try {
      const response = await axios.get(
        `/airdrop/tasks/${airdropId}`
      );
      setTasks(response.data.tasks || []);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      setMessage("Failed to fetch tasks. Please try again.");
    }
  };

  // Handle selecting an airdrop
  const handleSelectAirdrop = (e) => {
    const airdropId = e.target.value;
    setSelectedAirdropId(airdropId);
    if (airdropId) fetchTasksByAirdropId(airdropId);
  };

  // Handle deleting a task
  const handleDeleteTask = async (taskId) => {
    try {
      const response = await axios.delete(
        `/airdrop/delete-task/${taskId}`
      );
      setMessage(response.data.message || "Task deleted successfully!");
      fetchTasksByAirdropId(selectedAirdropId); // Refresh tasks after deletion
    } catch (error) {
      console.error("Error deleting task:", error);
      setMessage("Failed to delete task. Please try again.");
    }
  };

  return (
    <div className={styles.container}>
      <h2>Select Airdrop</h2>
      {message && <p className={styles.message}>{message}</p>}
      <select
        value={selectedAirdropId}
        onChange={handleSelectAirdrop}
        className={styles.select}
      >
        <option value="">-- Select Airdrop --</option>
        {airdrops.map((airdrop) => (
          <option key={airdrop.id} value={airdrop.id}>
            {airdrop.name} (ID: {airdrop.id})
          </option>
        ))}
      </select>

      {selectedAirdropId && (
        <>
          <h2>Tasks for Airdrop ID: {selectedAirdropId}</h2>
          {tasks.length > 0 ? (
            <ul className={styles.taskList}>
              {tasks.map((task) => (
                <li key={task.id} className={styles.taskItem}>
                  <strong>{task.name}</strong>
                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className={styles.deleteButton}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.noTasks}>No tasks found for this airdrop.</p>
          )}
        </>
      )}
    </div>
  );
};

export default DeleteTask;
