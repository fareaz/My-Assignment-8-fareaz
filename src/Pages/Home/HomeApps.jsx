import React from "react";

import useApps from "../../Hooks/useApps";
import App from "../App";
import { Link } from "react-router";

const HomeApps = () => {
  const { apps, loading } = useApps();

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <progress className="progress w-56"></progress>
      </div>
    );
  }
   const homeApps = apps.slice(0, 8);
  return (
    <div className="px-6 py-10 bg-gray-100"> 
      <div className="flex flex-col items-center justify-center mb-6">
        <h1 className=" text-3xl font-semibold text-gray-800">Trending Apps</h1>
        <p className="text-sm text-gray-600"> Explore All Trending Apps on the Market developed by us </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {homeApps.map((app) => <App key={app.id} app={app} />)}
      </div>
        <div className="flex justify-center mt-8">
            <Link to="/apps" className=" btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white font-bold">SHOW All </Link>
        </div>
       
    </div>
  );
};

export default HomeApps;