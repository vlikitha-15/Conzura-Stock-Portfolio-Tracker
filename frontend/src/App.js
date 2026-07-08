import "./App.css";

import React from "react";
import { Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import AddStock from "./pages/AddStock";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Portfolio from "./pages/Portfolio";
import Market from "./pages/Market";
import Watchlist from "./pages/Watchlist";
import Predictions from "./pages/Predictions";
import Reports from "./pages/Reports";

import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import ChangePassword from "./pages/ChangePassword";
import Settings from "./pages/Settings";
function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={<Login />}
      />

      <Route
  path="/register"
  element={<Register />}
/>

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
  path="/portfolio"
  element={<Portfolio />}
/>
<Route
  path="/addstock"
  element={<AddStock />}
/>
      <Route path="/market" element={<Market />} />


      <Route
  path="/watchlist"
  element={<Watchlist />}
/>
<Route
  path="/market"
  element={<Market />}
/>

      <Route
  path="/predictions"
  element={<Predictions />}
/>
      <Route
 path="/reports"
 element={<Reports />}
/>
<Route
path="/profile"
element={<Profile />}
/>
       
<Route
  path="/edit-profile"
  element={<EditProfile />}
/>

<Route
  path="/change-password"
  element={<ChangePassword />}
/>
      

<Route
  path="/settings"
  element={<Settings />}
/>

      <Route
        path="/settings"
        element={<Settings />}
      />

    </Routes>
  );
}

export default App;