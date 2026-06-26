import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Public pages
import Home from "./components/pages/Home";
import About from "./components/pages/About";

import ContactUs from "./components/pages/ContactUs";
import StudentDashboard from "./components/pages/StudentDashboard";
import StudentProfile from "./components/pages/StudentProfile";

import SearchInternships from "./components/pages/SearchInternships";
import ApplicationStatus from "./components/pages/ApplicationStatus";
import OfferLetters from "./components/pages/OfferLetters";


// Auth pages
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";

function App() {
  return (
    <Router>
      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/profile" element={<StudentProfile />} />
        
        <Route path="/student/search" element={<SearchInternships />} />
        <Route path="/student/status" element={<ApplicationStatus />} />
        <Route path="/student/offers" element={<OfferLetters />} />
        
        

        {/* Authentication */}
        
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      

        {/* Redirect unknown URLs to Home */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </Router>
  );
}

export default App;