import React from "react";
import { useParams } from "react-router";
import useApps from "../Hooks/useApps";
import DownLoad from "../assets/icon-downloads.png"
import Reviews from "../assets/icon-review.png"
import Ratings from "../assets/icon-ratings.png"

const AppDetails = () => {
  const { id } = useParams();
  const { apps, loading } = useApps();
  const app = apps.find((a) => a.id === Number(id));
  console.log(apps, id);
  if (loading) return <p>Loading.......</p>;
  const {
    image,
    title,
    companyName,
    description,
    size,
    reviews,
    ratingAvg,
    downloads,
    ratings,
  } = app || {};

  return (
    <div className="px-6 py-10">
      <div className="w-full  bg-white border border-gray-200 rounded-xl shadow-sm">
        <div className="md:flex gap-5 p-5">
          <div>
            <img
            src={image}
            alt="App Icon"
            className=" h-60 w-60 rounded-md object-contain border-white  border bg-gray-200 px-2"
          />
          </div>

          <div className="flex-1">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900">
              {title}
            </h2>
            <p className="text-sm text-gray-500">
              Developed by
              <a
                href="#"
                className="text-indigo-600 hover:text-indigo-700 underline"
              >
                {companyName}
              </a>
            </p>

            <div className="mt-3 h-px w-full bg-gray-200"></div>

            <div className="mt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center gap-2">
                  <div>
                    <img src={DownLoad} alt="Downloads" />
                    <br />
                    <p className="text-[11px] uppercase tracking-wide text-gray-500">
                      Downloads
                    </p>
                    <p className="text-xl font-extrabold text-gray-900">{downloads}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div>
                    <img src={Ratings} alt="Ratings"  />
                    <br />
                    <p className="text-[11px] text-gray-500">
                      Average Ratings
                    </p>
                    <p className="text-xl font-extrabold text-gray-900">{ratingAvg}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div>
                    <img src={Reviews} alt="Reviews"/>
                    <br />
                    <p className="text-[11px] text-gray-500">
                      Total Reviews
                    </p>
                    <p className="text-xl font-extrabold text-gray-900">{reviews}</p>
                  </div>
                </div>
              </div>
            </div>
            <button className=" mt-4 rounded-md bg-emerald-500 px-4 py-2 text-white font-semibold  hover:bg-emerald-600 ">
                Install Now <span className="ml-2 text-white/90">({size} MB)</span>
              </button>
          </div>
        </div>

        
      </div>
      
    </div>
  );
};

export default AppDetails;
