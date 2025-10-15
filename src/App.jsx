
import Navbar from "./Components/Navbar"
import AOS from 'aos';
import React, { useEffect } from 'react';


import ESICFooter from "./ESICFooter";
import { Route, Routes} from "react-router-dom";
import HomeMain from "./Components/HomeMain";
import ContactUs from "./Pages/ContactUs";
import AboutHeader from "./Pages/AboutHeader";
import Abouty from "./Pages/Abouty";
import BlogDetailHeader from "./Pages/BlogDetailHeader";
import BlogHeader from "./Pages/BlogHeader";
import ServiceSection from "./Pages/ServiceSection";
import ServiceHeader from "./Pages/ServiceHeader";


function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);



  return (
    <div className="overflow-hidden">
      <Navbar />

      <Routes>
        <Route path="/" element={<HomeMain />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/about" element={<Abouty />} />
        <Route path="/service" element={<ServiceHeader/>} />

        <Route path="/blogs" element={<BlogHeader />} />
        <Route path="/blog/:id" element={<BlogDetailHeader />} />
      </Routes>
      <ESICFooter />
    </div>
  );
}



  export default App;


  