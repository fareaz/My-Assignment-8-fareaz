import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Outlet } from "react-router";
import { ToastContainer } from 'react-toastify';

const MainLayOut = () => {
  return (
    <div className="max-w-7xl mx-auto flex flex-col">
      <Navbar></Navbar>
      <div className="flex-1 min-h-[70vh]">
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
      <ToastContainer/>
    </div>
  );
};

export default MainLayOut;
