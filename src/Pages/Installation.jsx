import React, { useEffect, useState } from "react";
import { getStoredApp, removeFromInstalled } from "../Utility/getStoreData";
import useApps from "../Hooks/useApps";

const Installation = () => {
  const { apps, loading } = useApps();
  const [installedApps, setInstalledApps] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");


  useEffect(() => {
    if (loading) return;
    const storedId = getStoredApp().map(Number);
    const match = apps.filter((app) => storedId.includes(app.id));
    setInstalledApps(match);
  }, [apps, loading]);


  let visibleApps = [...installedApps];
  if (sortOrder === "price-asc") {
    visibleApps.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
  } else if (sortOrder === "price-desc") {
    visibleApps.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
  }


  const handleRemove = (id) => {
    removeFromInstalled(Number(id)); 
    setInstalledApps((prev) => prev.filter((p) => p.id !== Number(id))); // 
  };

  if (loading) return <p>Loading...</p>;
  if (visibleApps.length === 0)
    return <p className="text-gray-500 px-6 py-8">No Data Available</p>;

  return (
    <div className="px-6 py-8">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">
          Installed Apps ({visibleApps.length})
        </h1>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border rounded-md px-3 py-2 text-sm"
        >
          <option value="none">Sort: None</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
        </select>
      </div>

    
      <div >
        {visibleApps.map((app) => (
          <div
            key={app.id}
            className="p-4 bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <img
              src={app.image}
              alt={app.title}
              className="w-20 h-20 mx-auto object-contain"
            />
            <h2 className="text-lg font-bold mt-3 text-center">{app.title}</h2>
            <p className="text-sm text-gray-500 text-center">
              {app.companyName}
            </p>
            {typeof app.price !== "undefined" && (
              <p className="text-center mt-1 text-gray-700 font-medium">
                ৳ {app.price}
              </p>
            )}
            <button
              type="button"
              onClick={() => handleRemove(app.id)}
              className="mt-4 w-full rounded-md bg-rose-500 hover:bg-rose-600 text-white font-semibold px-4 py-2 transition"
            >
              Uninstall
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Installation;
