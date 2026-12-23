import React, { useState, useEffect } from "react";
import axios from "../axiosInstance";
import styles from "../css/UpdateTask.module.css";

const UpdateTask = () => {
  const [airdrops, setAirdrops] = useState([]);
  const [selectedAirdropId, setSelectedAirdropId] = useState("");
  const [tasks, setTasks] = useState([]);
  const [selectedTaskId, setSelectedTaskId] = useState("");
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
    setSelectedTaskId("");
    setFormData({
      name: "",
      instruction_list: "",
      progress: 0,
      task_cat: "",
      task_type: "",
      time_to_complete: "",
      already_tried: "",
      airdrop_link: "",
    });
    if (airdropId) fetchTasksByAirdropId(airdropId);
  };

  const handleSelectTask = (e) => {
    const taskId = e.target.value;
    setSelectedTaskId(taskId);
    const task = tasks.find((task) => task.id === taskId);
    if (task) {
      setFormData({
        name: task.name,
        instruction_list: task.instruction_list,
        progress: task.progress,
        task_cat: task.task_cat,
        task_type: task.task_type,
        time_to_complete: task.time_to_complete,
        already_tried: task.already_tried || "",
        airdrop_link: task.airdrop_link || "",
      });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedTaskId) {
      setMessage("Please select a task to update.");
      return;
    }

    try {
      const response = await axios.put(
        `/airdrop/update-task/${selectedTaskId}`,
        formData
      );
      setMessage(response.data.message || "Task updated successfully!");
      fetchTasksByAirdropId(selectedAirdropId);
    } catch (error) {
      console.error("Error updating task:", error);
      setMessage("Failed to update task. Please try again.");
    }
  };

  return (
    <div className={styles.updateTaskForm}>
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
          <h2>Select Task</h2>
          <select value={selectedTaskId} onChange={handleSelectTask}>
            <option value="">-- Select Task --</option>
            {tasks.map((task) => (
              <option key={task.id} value={task.id}>
                {task.name} (ID: {task.id})
              </option>
            ))}
          </select>

          {selectedTaskId && (
            <>
              <h2>Update Task</h2>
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
                <button type="submit">Update Task</button>
              </form>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default UpdateTask;
