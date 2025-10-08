import React from 'react';
import NotFoundImg from  "../assets/App-Error.png";
import { Link } from 'react-router';


const NotFound = () => {
  

    return (
        <div className='flex flex-col justify-center items-center text-center p-5'>
            <img src={NotFoundImg} alt="404 Error" />
            <div className='text-center space-y-4'>
                <h1 className='text-2xl font-bold'>OPPS!! APP NOT FOUND</h1>
                <p className='text-gray-600'>The App you are requesting is not found on our system.  please try another apps</p>
                <Link
                            to="/apps"
                         className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white font-bold">GO Back</Link>
            </div>

        </div>
    );
};

export default NotFound;