import React from "react";
import Banner from "../../Components/Banner";
import bannerImg from "../../assets/hero.png";
import BannerInfo from "../../Components/BannerInfo";
import HomeApps from "./HomeApps";
import useApps from "../../Hooks/useApps";
import Loader from "../../Components/Loader";

const Home = () => {
    const{loading}=useApps()
    if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/90 backdrop-blur-sm">
        <Loader />
      </div>
    );
  }
  return (
    <div>
      <Banner></Banner>
      <img className="mx-auto mt-2" src={bannerImg} alt="Banner" />
      <BannerInfo></BannerInfo>
      <HomeApps></HomeApps>
    </div>
  );
};

export default Home;
