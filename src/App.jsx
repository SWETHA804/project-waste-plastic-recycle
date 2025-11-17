import React from "react";
import { Route, Routes } from "react-router";
import Home from "./pages/Home/Home";
import Navbar from "./components/Navbar/Navbar";
import "./App.css"
import Footer from "./pages/Footer/Footer";
import AboutUS from "./pages/AboutUS/AboutUS";
import ContactUS from "./pages/ContactUS/ContactUS";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/about-us" element={<AboutUS/>}/>
        <Route path="/contact-us" element={<ContactUS/>}/>
      </Routes>
      <Footer/>
    </>
  );
};

export default App;
