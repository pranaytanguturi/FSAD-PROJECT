import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Services from "./pages/Services";
import Profile from "./pages/Profile";
import ProfessionalDashboard from "./pages/ProfessionalDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Support from "./pages/Support";
import Hire from "./pages/Hire";

import "./App.css";

const App = () => {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/services" element={<Services />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/professional" element={<ProfessionalDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/support" element={<Support />} />
        <Route path="/hire" element={<Hire />} />
      </Routes>

      <Footer />
    </Router>
  );
};

export default App;