import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AirdropForm from "./Admin/AirdropForm";
import AddTask from "./Admin/AddTask";
import UpdateTask from "./Admin/UpdateTask";
import UpdateAirdrop from "./Admin/UpdateAirdrop";
import DeleteTask from "./Admin/DeleteTask";
import DeleteAirdrop from "./Admin/DeleteAirdrop";
import AdminDashboard from "./Admin/AdminDashboard";
import Documentation from "./Admin/Documentation";

function App() {
  return (
    <Router>
      <Routes>
        {/*admin */}
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/cra" element={<AirdropForm />} />
        <Route path="/add" element={<AddTask />} />
        <Route path="/task-update" element={<UpdateTask />} />
        <Route path="/air-update" element={<UpdateAirdrop />} />
        <Route path="/task-delete" element={<DeleteTask />} />
        <Route path="/air-delete" element={<DeleteAirdrop />} />
        <Route path="/doc" element={<Documentation />} />

      </Routes>
    </Router>
  );
}


export default App;
