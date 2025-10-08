import React from 'react';
import ErrorImg from '../assets/error-404.png'
import { Link } from 'react-router';
const ErrorPage = () => {
    return (
        <div className='flex flex-col justify-center items-center text-center p-5'>
            <img src={ErrorImg} alt="404 Error" />
            <div className='text-center space-y-4'>
                <h1 className='text-2xl font-bold'>Oops, page not found!</h1>
                <p className='text-gray-600'>The page you are looking for is not available.</p>
                <Link
                         to="/"
                         className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white font-bold">GO Back</Link>
            </div>

        </div>
    );
};

export default ErrorPage;