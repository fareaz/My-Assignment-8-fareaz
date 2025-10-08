import React from 'react';
import { FaStar } from 'react-icons/fa';
import { IoMdDownload } from 'react-icons/io';
import { Link } from 'react-router';

const App = ({ app }) => {
    return (
        <Link to={`/app/${app.id}`}>
        <div
            className="card bg-base-100  shadow-sm hover:scale-105 transition ease-in-out  p-4 flex flex-col"
          >
            <img
              src={app.image}
              alt={app.title}
              className="mx-auto mb-4 bg-gray-100 w-2/3 p-5 rounded-lg"
            />
            <h2 className="text-xl font-bold text-gray-800 text-center">
              {app.title}
            </h2>
            

            <div className="mt-4 flex justify-between text-sm text-gray-600">
                <div className="badge badge-outline bg-[#F1F5E8] text-[#00D390]"><IoMdDownload />{app.downloads}M</div>
                <div className="badge badge-outline bg-[#FFF0E1] text-[#FF8811]"><FaStar />{app.ratingAvg} </div>
            </div>
          </div>
          </Link>
    );
};

export default App;