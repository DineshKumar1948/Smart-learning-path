import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import AIContent from "./components/AIContent";
import StudyGroups from "./components/StudyGroups";
import TestApi from "./TestApi";

function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <nav>
        <Link to="/">AI Content</Link> |{" "}
        <Link to="/study-groups">Study Groups</Link> |{" "}
        <Link to="/login">Login</Link> |{" "}
        <Link to="/register">Register</Link> |{" "}
        <Link to="/test-api">Test API</Link>
      </nav>
      <Routes>
        <Route path="/" element={<AIContent />} />
        <Route path="/study-groups" element={<StudyGroups />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* keep path same as link to avoid confusion */}
        <Route path="/test-api" element={<TestApi />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
