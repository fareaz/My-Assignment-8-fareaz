import React from 'react';

const Loader = () => {
    return (
        <div className="flex flex-col items-center justify-center space-y-6 py-10 px-5">
      <div className="flex items-center justify-center space-x-3">
        <div className="w-10 h-10 border-4 border-[#632EE3] border-t-transparent rounded-full animate-spin"></div>
        <h2 className="text-3xl font-semibold text-gray-700">Loading...</h2>
      </div>

     
    </div>
    );
};

export default Loader;