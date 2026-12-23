import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../../axiosInstance"; // Your custom Axios instance

const AirdropDetail = () => {
    const { id } = useParams(); // Get the airdrop ID from the URL params
    const [airdrop, setAirdrop] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [userTasks, setUserTasks] = useState(null);
    const [userTasksError, setUserTasksError] = useState(null);

    // Fetch airdrop details
    useEffect(() => {
        const fetchAirdropDetails = async () => {
            try {
                const response = await axios.get(`/airdrop/airdrops/${id}`);
                setAirdrop(response.data.airdrop);
            } catch (err) {
                console.error("Error fetching airdrop details:", err);
                setError("Failed to fetch airdrop details.");
            } finally {
                setLoading(false);
            }
        };

        fetchAirdropDetails();
    }, [id]);

    // Fetch user tasks if token is present
    useEffect(() => {
        const fetchUserTasks = async () => {
            const token = localStorage.getItem("token"); // Get token from localStorage (or another method)

            if (token) {
                try {
                    const response = await axios.get("/airdrop/user/tasks", {
                        headers: {
                            Authorization: `Bearer ${token}`, // Pass token in the Authorization header
                        },
                    });
                    setUserTasks(response.data.tasks); // Set the user tasks
                } catch (err) {
                    console.error("Error fetching user tasks:", err);
                    setUserTasksError("Failed to fetch user tasks.");
                }
            }
        };

        fetchUserTasks();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    // Utility function to split and trim lists
    const parseList = (list) => {
        return list ? list.split(",").map((item) => item.trim()) : [];
    };

    // Convert bakers_list, timeline_list, and vcs_investors to arrays
    const bakersList = parseList(airdrop.bakers_list);
    const timelineList = parseList(airdrop.timeline_list).map((item) => {
        const [date, event] = item.split(":");
        return { date: date.trim(), event: event?.trim() || "" };
    });
    const vcsInvestors = parseList(airdrop.vcs_investors);

    // Render a list of instructions
    const renderInstructions = (instructionList) => {
        const instructions = parseList(instructionList);
        return instructions.length > 0 ? (
            <ol>
                {instructions.map((instruction, index) => (
                    <li key={index}>{instruction}</li>
                ))}
            </ol>
        ) : (
            <p>No instructions available.</p>
        );
    };

    // Render a list of tasks
    const renderTasks = (tasks) => {
        return tasks.map((task) => (
            <li key={task.id}>
                <h3>{task.name}</h3>
                <p><strong>Task Category:</strong> {task.task_cat}</p>
                <p><strong>Task Type:</strong> {task.task_type}</p>
                <p><strong>Time to Complete:</strong> {task.time_to_complete} minutes</p>
                <h4>Instructions</h4>
                {renderInstructions(task.instruction_list)}
            </li>
        ));
    };

    // Render completed user tasks
    const renderUserCompletedTasks = (userTasks) => {
        return userTasks.map((task) => (
            <li key={task.id}>
                <h3>{task.name}</h3>
                <p><strong>Completed At:</strong> {new Date(task.completed_at).toLocaleString()}</p>
                <h4>Instructions</h4>
                {renderInstructions(task.instruction_list)}
            </li>
        ));
    };

    return (
        <div>
            <h1>{airdrop.name}</h1>
            <p><strong>Funding:</strong> ${airdrop.funding}m</p>
            <p><strong>Type:</strong> {airdrop.type}</p>
            <p><strong>Timeline:</strong> Q1 {new Date(airdrop.timeline).getFullYear()}</p>
            <p><strong>Difficulty Level:</strong> {airdrop.difficulty_level}</p>
            <p><strong>Protocols:</strong> {airdrop.linked_protocol}</p>
            <p><strong>Chains:</strong> {airdrop.chains}</p>
            <p><strong>Category:</strong> {airdrop.category}</p>
            <p><strong>Description:</strong> {airdrop.description}</p>
            <p><strong>Bakers Number:</strong> {airdrop.bakers_number}</p>
            <p><strong>How to Farm:</strong> {airdrop.how_to_farm}</p>
            <p><strong>Cost to Farm:</strong> ${airdrop.cost_to_farm}</p>

            <h2>Bakers List</h2>
            


            <h2>Tasks</h2>
            {airdrop.tasks && airdrop.tasks.length > 0 ? (
                <ul>{renderTasks(airdrop.tasks)}</ul>
            ) : (
                <p>No tasks available for this airdrop.</p>
            )}

            {/* Display User's Completed Tasks */}
            <h2>User Completed Tasks</h2>
            {userTasksError && <p>{userTasksError}</p>}
            {userTasks && userTasks.length > 0 ? (
                <ul>{renderUserCompletedTasks(userTasks)}</ul>
            ) : (
                <p>No completed tasks found for this user.</p>
            )}
        </div>
    );
};

export default AirdropDetail;
