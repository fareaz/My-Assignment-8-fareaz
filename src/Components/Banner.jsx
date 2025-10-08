import React from "react";
import { FaAppStoreIos, FaGooglePlay } from "react-icons/fa";
import PlayStore from "../assets/PlayStore.png"
import AppStore from "../assets/AppStore.png"

const Banner = () => {
  return (
    <div className="hero p-5 bg-gray-50">
      <div className="hero-content text-center ">
        <div className="max-w-md">
          <h1 className="mb-5 text-3xl md:text-5xl font-bold">
            We Build <br /> <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-transparent bg-clip-text t font-bold ">Productive</span> Apps
          </h1>
          <p className="mb-5 text-gray-400 ">
            At HERO.IO , we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting.Our goal is to turn your ideas
            into digital experiences that truly make an impact.
          </p>
          <div>
            <a
                href="https://play.google.com/store/apps"
                target="_blank"
             className="btn mr-2"> <img className="h-5 w-5" src={PlayStore} alt="" />
             Google Play</a>
            <a
                href="https://www.apple.com/app-store/"
                target="_blank"
                className="btn"> <img className="h-5 w-5" src={AppStore} alt="" /> App Store</a>
          </div>
        
        </div>
      </div>
      
    </div>
  );
};

export default Banner;
