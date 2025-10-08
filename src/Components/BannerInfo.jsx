import React from "react";

const BannerInfo = () => {
  return (
    <section class="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] shadow-2xl overflow-hidden">
      <div class="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(255,255,255,0.35),transparent_60%)] pointer-events-none"></div>

      <h2 class="text-center text-xl sm:text-2xl font-semibold text-white tracking-tight pt-10">
        Trusted By Millions, Built For You
      </h2>

      <div class="mt-4 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15 text-center">
        <div class="flex flex-col items-center gap-2 py-8 px-6">
          <p class="text-xs uppercase tracking-wide text-white/70">
            Total Downloads
          </p>
          <p class="text-4xl font-extrabold text-white">29.6M</p>
          <p class="text-[11px] text-white/60">21% More Than Last Month</p>
        </div>

        <div class="flex flex-col items-center gap-2 py-8 px-6">
          <p class="text-xs uppercase tracking-wide text-white/70">
            Total Reviews
          </p>
          <p class="text-4xl font-extrabold text-white">906K</p>
          <p class="text-[11px] text-white/60">4851 More Than Last Month</p>
        </div>

        <div class="flex flex-col items-center gap-2 py-8 px-6">
          <p class="text-xs uppercase tracking-wide text-white/70">
            Active Apps
          </p>
          <p class="text-4xl font-extrabold text-white">132+</p>
          <p class="text-[11px] text-white/60">31 More Will Launch</p>
        </div>
      </div>
    </section>
  );
};

export default BannerInfo;
