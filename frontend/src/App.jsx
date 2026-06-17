import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";

// Pages
import ProfileSelect from "./pages/ProfileSelect";
import Home from "./pages/Home";
import Browse from "./pages/Browse";
import MovieDetail from "./pages/MovieDetail";
import MyList from "./pages/MyList";
import Admin from "./pages/Admin";
import SearchResults from "./pages/SearchResults";

// Components
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";

// Protected route – must have a currentUser
function Protected({ children }) {
  const { currentUser } = useApp();
  if (!currentUser) return <Navigate to="/" replace />;
  return children;
}

function AppRoutes() {
  const { currentUser } = useApp();

  return (
    <>
      {currentUser && <Navbar />}
      <Toast />
      <Routes>
        <Route path="/" element={<ProfileSelect />} />
        <Route path="/home" element={<Protected><Home /></Protected>} />
        <Route path="/browse" element={<Protected><Browse /></Protected>} />
        <Route path="/content/:id" element={<Protected><MovieDetail /></Protected>} />
        <Route path="/mylist" element={<Protected><MyList /></Protected>} />
        <Route path="/search" element={<Protected><SearchResults /></Protected>} />
        <Route path="/admin" element={<Protected><Admin /></Protected>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}
