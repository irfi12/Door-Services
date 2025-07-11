import React from 'react';
import { Link } from 'react-router-dom'; 

const Nav_Bar = () => {
  return (
    <div className="font-sans flex justify-between items-center p-10">
      <div className="icon-name">
        <Link to="/">
          <h1 className="text-2xl font-bold">DoorServices</h1>
          <span className="text-red-500">Professional Workers</span>
        </Link>
      </div>

      <div className="flex space-x-10">
        <ul className="flex justify-center space-x-8 font-semibold text-xl">
          <li className="text-gray-500 cursor-pointer">
            <Link to="/our_service">Services</Link>
          </li>
          <li className="text-gray-500 cursor-pointer">
            <Link to="/featured worker">Find Workers</Link>
          </li>
          <li className="cursor-pointer">
            <Link to="/how it work">How It Works</Link>
          </li>
          <li className="cursor-pointer">
            <Link to="/get started">Contact</Link>
          </li>
        </ul>
      </div>

      <div className="flex space-x-8">
        <ul className="flex space-x-8 text-xl">
          <li className="cursor-pointer">
            <Link to="/profile">Profile</Link>
          </li>
          <li className="cursor-pointer">
            <Link to="/system">System</Link>
          </li>
        </ul>

        <button className="bg-red-500 text-white py-2 px-4 hover:bg-red-600 rounded cursor-pointer">
          <Link to="/join as worker">Join as Worker</Link>
        </button>
      </div>
    </div>
  );
};

export default Nav_Bar;
