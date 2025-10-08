import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import useApps from "../Hooks/useApps";
import DownLoad from "../assets/icon-downloads.png";
import Reviews from "../assets/icon-review.png";
import Ratings from "../assets/icon-ratings.png";
import { ToastContainer } from 'react-toastify';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {isAppInstalled, addToStoredDB} from "../Utility/getStoreData";
import Loader from "../Components/Loader";

const AppDetails = () => {
  const { id } = useParams();
   const numId = Number(id);
  const { apps, loading } = useApps();
  const app = apps.find((a) => a.id === numId);
  const [installed, setInstalled] = useState(false);
  useEffect(() => {
    setInstalled(isAppInstalled(numId));
  }, [numId]);
  if (loading) return <Loader></Loader>;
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

const handleInstall = (id) => {
  id?.preventDefault?.(); 
  
  addToStoredDB(numId);      
  setInstalled(true); 
        
};

  return (
    <div className="px-6 py-10 bg-gray-100 ">
      <div className="mb-6">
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
                    <p className="text-xl font-extrabold text-gray-900">
                      {downloads} M
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div>
                    <img src={Ratings} alt="Ratings" />
                    <br />
                    <p className="text-[11px] text-gray-500 ">Average Ratings</p>
                    <p className="text-xl font-extrabold text-gray-900">
                      {ratingAvg}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div>
                    <img src={Reviews} alt="Reviews" />
                    <br />
                    <p className="text-[11px] text-gray-500">Total Reviews</p>
                    <p className="text-xl font-extrabold text-gray-900">
                      {reviews}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <ToastContainer  />
          <button
  type="button"
  onClick={handleInstall}
  disabled={installed}
  className={`mt-4 rounded-md px-4 py-2 text-white font-semibold transition
    ${installed ? "bg-[#9F62F2] cursor-not-allowed" : "bg-emerald-500 hover:bg-emerald-600"}`}
>
  {installed ? "Installed" : <>Install Now <span className="ml-2 text-white/90">({size} MB)</span></>}
</button>
          </div>
        </div>
        <div className="h-px w-full bg-gray-200"></div>
      </div>
      <div className="w-full h-70  p-4 rounded-xl my-3 ">
        <h3 className="text-sm font-semibold text-gray-800 mb-2">Ratings</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={ratings}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" />
            <Tooltip />
            <Bar
              dataKey="count"
              fill="orange"
              barSize={20}
              radius={[4, 4, 4, 4]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 p-5 ">
        <h2 className="text-lg font-semibold text-gray-900">Description:</h2>
        <p className="text-gray-600 text-sm ">{description}</p>
      </div>
    </div>
  );
};

export default AppDetails;
