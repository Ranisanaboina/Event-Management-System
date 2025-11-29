import React from "react";
import { Routes, Route } from "react-router-dom";

// Components
import HeadingPage from "./components/HeadingPage";
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import Dashboard from "./components/Dashboard";
import Events from "./components/Events";
import Organizers from "./components/Organizers";
import Tickets from "./components/Tickets";
import Users from "./components/Users";
import Feedbacks from "./components/Feedbacks";
import Registrations from "./components/Registrations";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HeadingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/events" element={<Events />} />
      <Route path="/organizers" element={<Organizers />} />
      <Route path="/tickets" element={<Tickets />} />
      <Route path="/users" element={<Users />} />
      <Route path="/feedbacks" element={<Feedbacks />} />
      <Route path="/registrations" element={<Registrations />} />
      <Route path="/sidebar" element={<Sidebar />} />
    </Routes>
  );
}

export default App;
