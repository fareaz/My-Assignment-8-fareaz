import React, { useEffect, useState } from "react";
import { getStoredApp, removeFromInstalled } from "../Utility/getStoreData";
import useApps from "../Hooks/useApps";
import { IoMdDownload } from "react-icons/io";
import { FaStar } from "react-icons/fa";
import Loader from "../Components/Loader";
import { ToastContainer } from 'react-toastify';



const Installation = () => {
  const { apps, loading } = useApps();
  const [installedApps, setInstalledApps] = useState([]);
  const [sortOrder, setSortOrder] = useState("downloads-desc"); 


  useEffect(() => {
    if (loading) return;
    const storId = getStoredApp().map(Number);
    const matched = apps.filter((app) => storId.includes(app.id));
    setInstalledApps(matched);
  }, [apps, loading]);

  const visibleApps = [...installedApps];

  if (sortOrder === "downloads-asc") {
    visibleApps.sort((a,b) => (a.downloads - b.downloads ));
  } else if (sortOrder === "downloads-desc") {
    visibleApps.sort((a,b) => (b.downloads - a.downloads));
  }


  const handleRemove = (id) => {
    removeFromInstalled(Number(id)); 
    setInstalledApps((prev) => prev.filter((p) => p.id !== Number(id)));

 }

  if (loading) return <Loader></Loader>

  return (
    <div className="px-6 py-8">
        
      <div className="flex flex-col items-center justify-center mb-6">
        <h1 className="text-3xl font-semibold text-gray-800 text-center">
          Your Installed Apps
        </h1>
        <p className="text-gray-600 text-center">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-[15px] md:text-xl font-semibold">
          Installed Apps ({visibleApps.length})
        </h1>

        <label className="form-control">
          <select
            className="select select-bordered"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="none">Sort by downloads</option>
            <option value="downloads-asc">Low - High</option>
            <option value="downloads-desc">High - Low</option>
          </select>
        </label>
      </div>
      {visibleApps.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          <ToastContainer/>
          {visibleApps.map((app) => (
            <div
              key={app.id}
              className=" flex flex-col md:flex-row justify-between items-center p-4 bg-white rounded-xl shadow-sm border border-gray-200"
            >
              <div className="flex">
                <img
                  src={app.image}
                  alt={app.title}
                  className="w-20 h-20 mx-auto object-contain"
                />
                <div className="ml-5">
                  <div className="flex flex-col ">
                    <h2 className="text-xl font-semibold">{app.title}</h2>
                    <div className="flex justify-center items-center text-center gap-3 mt-2">
                      <div className="text-[#00D390] flex items-center gap-1">
                        <IoMdDownload />
                        <p>{app.downloads}M</p>
                      </div>

                      <div className="flex text-[#FF8811] items-center gap-1">
                        <FaStar />
                        <p>{app.ratingAvg}</p>
                      </div>

                      <div className="text-[#FF8811]">{app.size}MB</div>
                    </div>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleRemove(app.id)}
                className="mt-4  rounded-md bg-[#00D390] hover:bg-[#00d390b0] text-white font-semibold px-4 py-2 transition"
              >
                Uninstall
              </button>
            </div>
          ))}
          
        </div>
      ) : (
        <div className="text-center py-10">
          <h2 className="text-2xl font-semibold text-gray-600">
            No Installed Apps Found
          </h2>
          <p className="text-gray-400">
            You haven't installed any applications yet.
          </p>
        </div>
      )}
    </div>
  );
};

export default Installation;
