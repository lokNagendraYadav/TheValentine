import { Routes, Route } from "react-router-dom";
import Hearts from "./components/Hearts";
import CreateInvite from "./pages/CreateInvite";
import Invite from "./pages/Invite";
import ValentineCard from "./components/ValentineCard";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <Hearts />

      <Routes>
        <Route path="/" element={<CreateInvite />} />
        <Route path="/invite/:token" element={<Invite />} />
        <Route path="/valentine" element={<ValentineCard />} />
      </Routes>
    </div>
  );
}
