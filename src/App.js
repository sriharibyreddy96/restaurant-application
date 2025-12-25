import React from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Locations from './pages/Locations';
import ContactUs from './pages/ContactUs';
import ScrollTop from './components/ScrollToTop';

function App() {
  return (
    <BrowserRouter basename={process.env.PUBLIC_URL}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/contactus" element={<ContactUs />} />
      </Routes>
      <ScrollTop />
      <BottomNav />
    </BrowserRouter>
  );
}

export default App;
