import React, { useState } from "react";
import useApps from "../Hooks/useApps";
import App from "./App";
import { IoIosSearch } from "react-icons/io";

const Apps = () => {
  const { apps, loading } = useApps();
  
  const [search, setSearch] = useState("");
  const trim = search.trim().toLocaleLowerCase()
  const searchedApps = trim
    ? apps.filter(product =>
        product.title.toLocaleLowerCase().includes(trim)
      )
    : apps
  return (
    <div className="px-6 py-10">
        <div className="flex flex-col items-center justify-center mb-6">
        <h1 className=" text-3xl font-semibold text-gray-800 text-center">Our All Applications</h1>
        <p className="text-gray-600">Explore All Apps on the Market developed by us. We code for Millions</p>
        </div>
      <div className="flex justify-between py-5 items-center">
        <h1 className="text-xl font-semibold">
            ({searchedApps.length}) Apps Found.
          
        </h1>
        <label className="input">
            <IoIosSearch></IoIosSearch>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            placeholder="Search Products"
          />
        </label>
      </div>
      {loading ? (
        <div className="flex justify-center items-center min-h-[50vh]">
          <progress className="progress w-56"></progress>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {searchedApps.map((app) => (
            <App key={app.id} app={app} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Apps;
