import React, { useEffect, useState } from "react";
import { getStoredApp, removeFromInstalled } from "../Utility/getStoreData";
import useApps from "../Hooks/useApps";

const Installation = () => {
  const { apps, loading } = useApps();
  const [installedApps, setInstalledApps] = useState([]);
  const [sortOrder, setSortOrder] = useState("downloads-desc"); // default: High → Low

  // লোকালস্টোরেজ থেকে ইনস্টল করা অ্যাপগুলো লোড করা
  useEffect(() => {
    if (loading) return;
    const storedIds = getStoredApp().map(Number);
    const matched = apps.filter((app) => storedIds.includes(app.id));
    setInstalledApps(matched);
  }, [apps, loading]);

  // ✅ downloads অনুযায়ী সাজানো
  let visibleApps = [...installedApps];

  if (sortOrder === "downloads-asc") {
    visibleApps.sort((a, b) => (a.downloads ?? 0) - (b.downloads ?? 0));
  } else if (sortOrder === "downloads-desc") {
    visibleApps.sort((a, b) => (b.downloads ?? 0) - (a.downloads ?? 0));
  }

  // ✅ Uninstall Function
  const handleRemove = (id) => {
    removeFromInstalled(Number(id)); // localStorage থেকে মুছে ফেলা
    setInstalledApps((prev) => prev.filter((p) => p.id !== Number(id))); // UI থেকেও মুছে ফেলা
  };

  if (loading) return <p className="px-6 py-8">Loading...</p>;

  return (
    <div className="px-6 py-8">
      {/* Header */}
      <div className="flex flex-col items-center justify-center mb-6">
        <h1 className="text-3xl font-semibold text-gray-800 text-center">
          Your Installed Apps
        </h1>
        <p className="text-gray-600">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      {/* Top Bar */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">
          Installed Apps ({visibleApps.length})
        </h1>

        <label className='form-control'>
  <select
    className='select select-bordered'
    value={sortOrder}
    onChange={e => setSortOrder(e.target.value)}
  >
    <option value='none'>Sort by downloads</option>
    <option value='downloads-asc'>Low → High</option>
    <option value='downloads-desc'>High → Low</option>
  </select>
</label>
      </div>
      {visibleApps.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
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
              <p className="text-sm text-gray-500 text-center">{app.companyName}</p>
              <p className="text-center mt-1 text-gray-700 font-medium">
                Downloads: {app.downloads?.toLocaleString() ?? 0}
              </p>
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
      ) : (
        <div className="text-center py-10">
          <h2 className="text-2xl font-semibold text-gray-700">
            No Installed Apps Found
          </h2>
          <p className="text-gray-500">
            You haven't installed any applications yet.
          </p>
        </div>
      )}
    </div>
  );
};

export default Installation;


