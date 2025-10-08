import React from 'react';

const Loader = () => {
    return (
        <div className="flex flex-col items-center justify-center space-y-6 py-10">
      {/* 🔄 Loading spinner and text */}
      <div className="flex items-center space-x-3">
        <div className="w-6 h-6 border-4 border-[#632EE3] border-t-transparent rounded-full animate-spin"></div>
        <h2 className="text-lg font-semibold text-gray-700">Loading Apps...</h2>
      </div>

      {/* 💠 Skeleton Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full px-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-4">
            <div className="skeleton h-48 w-full rounded-xl"></div>
            <div className="skeleton h-4 w-28 rounded"></div>
            <div className="skeleton h-4 w-full rounded"></div>
            <div className="skeleton h-4 w-full rounded"></div>
            <div className="skeleton h-4 w-full rounded"></div>
          </div>
        ))}
      </div>
    </div>
    );
};

export default Loader;