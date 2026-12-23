import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './css/GlobalStyles.css';
import AirdropHome from "./pages/AirdropHome";
import AirdropCard from "./pages/AirdropCard";
import DetailedPage from "./pages/DetailedPage";
import AirdropsPage from "./pages/AirdropsPage";
import MyCard from "./pages/MyCard";
import FlowCon from "./pages/FlowCon";
import Test from "./pages/test";
import AirdropDetail from "./pages/AirdropDetail";


function App() {
  return (
    <Router>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<AirdropHome />} />

        {/* Airdrop Page */}
        {/* <Route path="/airdrops" element={<AirdropHome />} /> */}
        <Route path="/flow" element={<FlowCon />} />
        <Route path="/airdrop/:id" element={<DetailedPage />} />
        <Route path="/explore" element={<AirdropsPage />} />
        <Route path="/view/:id" element={<AirdropDetail />} />
        <Route path="/test" element={<Test />} />
      </Routes>
    </Router>
  );
}

// Home Component (Landing Page)
function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "2rem", color: "white" }}>
      <h1>Welcome to the Airdrop Explorer</h1>
      <p>Navigate to view airdrops.</p>
      <a href="/airdrops" style={{ textDecoration: "none", color: "lightblue" }}>
        Go to Featured Airdrops
      </a>

    </div>
  );
}

export default App;
