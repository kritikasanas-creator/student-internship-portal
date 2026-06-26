import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Layout
import CompanyLayout from "./layout/CompanyLayout";

// Pages
import Dashboard from "./pages/Dashboard";
import CompanyProfile from "./pages/CompanyProfile";
import PostInternship from "./pages/PostInternship";
import ManageInternships from "./pages/ManageInternships";
import ViewApplicants from "./pages/ViewApplicants";
import SelectedCandidates from "./pages/SelectedCandidates";
import UploadOfferLetters from "./pages/UploadOfferLetters";
import NotFound from "./pages/NotFound";


function App() {
  return (
    <Routes>
      {/* Redirect root to dashboard */}
      <Route path="/" element={<Navigate to="/dashboard" />} />

      {/* Layout wraps all pages */}
      <Route path="/dashboard" element={<CompanyLayout />}>
  <Route index element={<Dashboard />} />
  <Route path="company-profile" element={<CompanyProfile />} />
  <Route path="post-internship" element={<PostInternship />} />
  <Route path="manage-internships" element={<ManageInternships />} />
  <Route path="applicants" element={<ViewApplicants />} />
  <Route path="selected-candidates" element={<SelectedCandidates />} />
  <Route path="offer-letters" element={<UploadOfferLetters />} />

        {/* Catch-all */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;