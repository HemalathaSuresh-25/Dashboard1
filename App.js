import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./routes/ProtectedRoute";
import { AuthProvider } from "./routes/AuthContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";       // ✅ import
import About from "./pages/About";     // ✅ import
import Profile from "./pages/Profile"; // ✅ import

// ✅ Layout wrapper for Navbar control
const Layout = () => {
  const location = useLocation();

  // Hide Navbar on Login & Signup pages
  const hideNavbar =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ✅ Protected Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          {/* ✅ Nested pages inside Dashboard */}
          <Route index element={<Home />} />  {/* /dashboard */}
          <Route path="about" element={<About />} />  {/* /dashboard/about */}
          <Route path="profile" element={<Profile />} />  {/* /dashboard/profile */}
        </Route>
      </Routes>
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout />
      </Router>
    </AuthProvider>
  );
}

export default App;
