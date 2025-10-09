import React from "react";

const BannerInfo = () => {
  return (
    <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] ">
      <h2 className="text-center text-xl sm:text-2xl font-semibold text-white pt-10">
        Trusted By Millions, Built For You
      </h2>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 text-center">
        <div className="flex flex-col items-center gap-2 py-8 px-6">
          <p className="text-sm text-white/70">
            Total Downloads
          </p>
          <p className="text-4xl font-extrabold text-white">29.6M</p>
          <p className="text-[11px] text-white/60">21% More Than Last Month</p>
        </div>

        <div className="flex flex-col items-center gap-2 py-8 px-6">
          <p className="text-sm text-white/70">
            Total Reviews
          </p>
          <p className="text-4xl font-extrabold text-white">906K</p>
          <p className="text-[11px] text-white/60">4851 More Than Last Month</p>
        </div>

        <div className="flex flex-col items-center gap-2 py-8 px-6">
          <p className="text-sm  text-white/70">
            Active Apps
          </p>
          <p className="text-4xl font-extrabold text-white">132+</p>
          <p className="text-[11px] text-white/60">31 More Will Launch</p>
        </div>
      </div>
    </div>
  );
};

export default BannerInfo;
