import React from 'react';
import { BiLogoLinkedinSquare } from 'react-icons/bi';
import { FaFacebook, FaGithub } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="text-center p-10 bg-base-200 text-base-content rounded">
            <div className='flex flex-col md:flex-row items-center justify-between'>
                <p className="font-bold">
                    HERO.IO 
                </p>
                <div>
                    <h2 className="font-bold mb-2">Social Links</h2>
                    <p className='flex justify-center gap-2'><FaGithub /> <FaFacebook /> <BiLogoLinkedinSquare /></p>
                </div>
            </div>
            <h2>Copyright © 2025 - All right reserved</h2>
        </footer>   
    );
};

export default Footer;