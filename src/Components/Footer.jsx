import React from 'react';
import { BiLogoLinkedinSquare } from 'react-icons/bi';
import { FaFacebook, FaGithub } from 'react-icons/fa';
import Logo from "../assets/logo.png"

const Footer = () => {
    return (
        <footer className="text-center p-10 bg-[#000000c7] text-white ">
            <div className='flex flex-col md:flex-row items-center justify-between'>
                <div className='flex items-center'>
                    <img src={Logo} alt="HERO.IO Logo" className="w-12 h-12" />
                    <p className="font-bold">HERO.IO </p>
                </div>
                <div >
                    <h2 className="font-bold mb-2">Social Links</h2>
                    <p className='flex justify-center gap-2'><FaGithub /> <FaFacebook /> <BiLogoLinkedinSquare /></p>
                </div>
            </div>
            <h2 className='mt-2 text-white/70'>Copyright © 2025 - All right reserved</h2>
        </footer>   
    );
};

export default Footer;