import React, { useState } from 'react';
import { Link, NavLink } from 'react-router';
import Logo from "../assets/logo.png"
import { FaGithub } from 'react-icons/fa';



const Navbar = () => {{
    const [active, setActive] = useState("");
const links = 
    <>
      <NavLink to="/" onClick={() => setActive("home")}>
        <li className={`m-2 cursor-pointer ${active === "home" ? "text-[#9F62F2] font-bold underline" : "text-black font-semibold"}`}>
          Home
        </li>
      </NavLink>

      <NavLink to="/apps" onClick={() => setActive("apps")}>
        <li className={`m-2 cursor-pointer ${active === "apps" ? "text-[#9F62F2] font-bold underline" : "text-black font-semibold"}`}>
          Apps
        </li>
      </NavLink>

      <NavLink to="/installation" onClick={() => setActive("installation")}>
        <li className={`m-2 cursor-pointer ${active === "installation" ? "text-[#9F62F2] font-bold underline" : "text-black font-semibold"}`}>
          Installation
        </li>
      </NavLink>
    </>
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <img className='h-9 w-9' src={Logo} alt="" />
        <Link to="/" onClick={() => setActive("home")} className=" bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-transparent bg-clip-text text-2xl font-bold"> HERO.IO</Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
        {links}
        </ul>
      </div>
      <div className="navbar-end">
        <a
         href="https://github.com/yourusername"
         target="_blank"
         className="btn hover:text-black bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white font-bold"> <FaGithub /> Contribute</a>
      </div>
    </div>
  );
};
}


export default Navbar;