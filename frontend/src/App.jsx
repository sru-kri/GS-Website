
import React from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import Team from './pages/Team';
import Initiatives from './pages/Initiatives';
import GetInvolved from './pages/GetInvolved';
import Mission from './pages/Mission';
import Vision from './pages/Vision';
import Objectives from './pages/Objectives';
import GalleryAlbum from './pages/GalleryAlbum';

import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/team" element={<Team />} />
          <Route path="/initiatives" element={<Initiatives />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="/objectives" element={<Objectives />} />
          <Route path="/gallery/:albumId" element={<GalleryAlbum />} />
          <Route path="/gallery" element={<Gallery />} />
        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
