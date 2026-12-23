import { Link } from "react-router-dom";
import styles from "../css/AdminDashboard.module.css";

const AdminDashboard = () => {
  const routes = [
    { path: "/cra", name: "Airdrop Form", description: "Add/Submit a airdrop campaigns." },
    { path: "/add", name: "Add Task", description: "Create a new task for the an airdrop system." },
    { path: "/task-update", name: "Update Task", description: "Modify existing tasks and update details." },
    { path: "/air-update", name: "Update Airdrop", description: "Edit airdrop campaign details." },
    { path: "/task-delete", name: "Delete Task", description: "Remove tasks from the system." },
    { path: "/air-delete", name: "Delete Airdrop", description: "Cancel or delete an airdrop campaign." },
    { path: "/doc", name: "Doc", description: "how to use the admin." },
  ];

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.title}>Admin Dashboard</h1>
      <div className={styles.cardContainer}>
        {routes.map((route, index) => (
          <Link key={index} to={route.path} className={styles.card}>
            <h2 className={styles.cardTitle}>{route.name}</h2>
            <p className={styles.cardDescription}>{route.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
