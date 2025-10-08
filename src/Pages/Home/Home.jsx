import React from "react";
import Banner from "../../Components/Banner";
import bannerImg from "../../assets/hero.png";
import BannerInfo from "../../Components/BannerInfo";
import HomeApps from "./HomeApps";

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <img className="mx-auto" src={bannerImg} alt="Banner" />
      <BannerInfo></BannerInfo>
      <HomeApps></HomeApps>
    </div>
  );
};

export default Home;
