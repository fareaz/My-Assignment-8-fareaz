import React from "react";
import Banner from "../../Components/Banner";
import bannerImg from "../../assets/hero.png";
import BannerInfo from "../../Components/BannerInfo";
import HomeApps from "./HomeApps";
import Loader from "../../Components/Loader";
import useApps from "../../Hooks/useApps";
const Home = () => {
 const{loading}=useApps();
  if (loading) {
    return <Loader></Loader>;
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
