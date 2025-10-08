import React from "react";
import Banner from "../../Components/Banner";
import bannerImg from "../../assets/hero.png";
import BannerInfo from "../../Components/BannerInfo";

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <img className="mx-auto" src={bannerImg} alt="Banner" />
      <BannerInfo></BannerInfo>
    </div>
  );
};

export default Home;
