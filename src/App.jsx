import React from "react";
import Home from "./pages/Home";
import VoteWithInstagram from "./pages/VoteWithInstagram";
import VoteWithGmail from "./pages/VoteWithGmail";
import VoteNotification from "./components/VoteNotification";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import AdminSettings from "./pages/AdminSettings";
import ProtectedRoute from "./components/ProtectedRoute";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import ChangePassword from "./pages/ChangePassword";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/vote-with-instagram" element={<VoteWithInstagram />} />

        <Route path="/vote-with-gmail" element={<VoteWithGmail />} />

        <Route path="/admin-login" element={<AdminLogin />} />

        {/* Protected Admin Pages */}
        <Route element={<ProtectedRoute />}>
          <Route path="/adminbnhsy" element={<Admin />} />
          <Route path="/admin-settings" element={<AdminSettings />} />
          <Route path="/change-password" element={<ChangePassword />} />
        </Route>
      </Routes>

      <VoteNotification />
    </BrowserRouter>
  );
}

export default App;
