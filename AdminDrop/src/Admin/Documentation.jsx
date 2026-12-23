import styles from "../css/Documentation.module.css";

const Documentation = () => {
  const routes = [
    {
      path: "/cra",
      name: "Airdrop Form",
      description:
        "Allows admins to create and submit new airdrop campaigns. Requires form data and an image upload.",
      example: `axios.post("/airdrop/add-airdrop", formDataToSend, { headers: { "Content-Type": "multipart/form-data" } });`,
    },
    {
      path: "/add",
      name: "Add Task",
      description:
        "Creates a task linked to a specific airdrop. Requires selecting an airdrop and filling out task details.",
      example: `axios.post("/airdrop/add-task", { ...formData, airdrop_id: selectedAirdropId });`,
    },
    {
      path: "/task-update",
      name: "Update Task",
      description:
        "Allows admins to modify an existing task's details, such as instructions, progress, or time to complete.",
      example: `axios.put("/airdrop/update-task", updatedTaskData);`,
    },
    {
      path: "/air-update",
      name: "Update Airdrop",
      description:
        "Allows admins to edit an airdrop campaign, updating fields like funding, description, or linked protocol.",
      example: `axios.put("/airdrop/update-airdrop", updatedAirdropData);`,
    },
    {
      path: "/task-delete",
      name: "Delete Task",
      description: "Removes a specific task from the system based on its ID.",
      example: `axios.delete("/airdrop/delete-task", { data: { task_id: taskId } });`,
    },
    {
      path: "/air-delete",
      name: "Delete Airdrop",
      description:
        "Deletes an entire airdrop campaign from the system. Use with caution!",
      example: `axios.delete("/airdrop/delete-airdrop", { data: { airdrop_id: airdropId } });`,
    },
  ];

  return (
    <div className={styles.documentation}>
      <h1 className={styles.title}>Admin Dashboard Documentation</h1>
      <p className={styles.intro}>
        Below is a detailed guide on how to use the admin routes for managing airdrops and tasks.
      </p>
      <div className={styles.tableContainer}>
        <table className={styles.docTable}>
          <thead>
            <tr>
              <th>Route</th>
              <th>Name</th>
              <th>Description</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((route, index) => (
              <tr key={index}>
                <td>{route.path}</td>
                <td>{route.name}</td>
                <td>{route.description}</td>
                <td>
                  <code className={styles.code}>{route.example}</code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Documentation;
