import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Nav_Bar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="font-sans flex justify-between items-center p-4 md:p-10">
      <div className="icon-name">
        <Link to="/">
          <h1 className="text-2xl font-bold">DoorServices</h1>
          <span className="text-red-500">Professional Workers</span>
        </Link>
      </div>

      <div className="hidden md:flex space-x-10">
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

      <div className="hidden md:flex items-center space-x-8">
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

      <div className="md:hidden flex items-center">
        <button onClick={toggleMenu}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-24 left-0 w-full bg-white shadow-md z-10">
          <ul className="flex flex-col items-center space-y-4 p-4">
            <li className="text-gray-500 cursor-pointer">
              <Link to="/our_service" onClick={toggleMenu}>Services</Link>
            </li>
            <li className="text-gray-500 cursor-pointer">
              <Link to="/featured worker" onClick={toggleMenu}>Find Workers</Link>
            </li>
            <li className="cursor-pointer">
              <Link to="/how it work" onClick={toggleMenu}>How It Works</Link>
            </li>
            <li className="cursor-pointer">
              <Link to="/get started" onClick={toggleMenu}>Contact</Link>
            </li>
            <li className="cursor-pointer">
              <Link to="/profile" onClick={toggleMenu}>Profile</Link>
            </li>
            <li className="cursor-pointer">
              <Link to="/system" onClick={toggleMenu}>System</Link>
            </li>
            <li>
              <button className="bg-red-500 text-white py-2 px-4 hover:bg-red-600 rounded cursor-pointer">
                <Link to="/join as worker" onClick={toggleMenu}>Join as Worker</Link>
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Nav_Bar;
