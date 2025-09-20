import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import FIRForm from "./components/FIRForm";
import Report from "./components/Report";

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>FIR Management (React Frontend)</h1>
        <nav>
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
          <Link to="/fir">FIR Form</Link>
          <Link to="/report">Report</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/fir" element={<FIRForm />} />
          <Route path="/report" element={<Report />} />
        </Routes>
      </main>
    </div>
  );
}
