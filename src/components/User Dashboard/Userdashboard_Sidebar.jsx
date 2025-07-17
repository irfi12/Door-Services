import React from "react";
import { FaTachometerAlt, FaShoppingCart, FaUsers, FaUser, FaBox, FaCog } from "react-icons/fa";
import {  RefreshCcw,LogOutIcon, MoonIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Fade } from "react-awesome-reveal";

const User_Dashboard_Layout = ({ isDark, setIsDark }) => {
  return (
      
    <div className={isDark ? "dark" : ""}>
     
        
      <div className="h-[55rem] bg-white dark:bg-gray-900 text-black dark:text-white w-[20rem] border-r border-gray-300 dark:border-gray-700">
      
        <Link to="user-dashboard">
          <Fade direction="up" triggerOnce className="flex-1 mb-10 lg:mb-0">
       
          <div className="p-10 flex items-center space-x-4 cursor-pointer">
            <RefreshCcw size={50} className="text-blue-500 dark:text-blue-400" />
           
            <h1 className="text-2xl font-sans italic">USER</h1>
            
          </div>
          </Fade>
          
          
         
        </Link>
         <Fade direction="up" triggerOnce className="flex-1 mb-10 lg:mb-0">
        <ul className="ml-12 space-y-9 mt-6 text-2xl">
          <li>
            <Link
              to="user-dashboard"
              className="flex items-center gap-3 transition-transform duration-600 hover:translate-x-2"
            >
              <FaTachometerAlt size={30} className="text-blue-500 dark:text-blue-400" />
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="userdahboard-order"
              className="flex items-center gap-3 transition-transform duration-600 hover:translate-x-2"
            >
              <FaShoppingCart size={30} className="text-blue-500 dark:text-blue-400" />
              Orders
            </Link>
          </li>
          <li>
            <Link
              to="userdashboard-customers"
              className="flex items-center gap-3 transition-transform duration-600 hover:translate-x-2"
            >
              <FaUsers size={30} className="text-blue-500 dark:text-blue-400" />
              Customers
            </Link>
          </li>
          <li>
            <Link
              to="userdahboard-Users"
              className="flex items-center gap-3 transition-transform duration-600 hover:translate-x-2"
            >
              <FaUser size={30} className="text-blue-500 dark:text-blue-400" />
              Users
            </Link>
          </li>
          <li>
            <Link
              to='userdahboard-products'
              className="flex items-center gap-3 transition-transform duration-1000 hover:translate-x-2"
            >
              <FaBox size={30} className="text-blue-500 dark:text-blue-400" />
              Product
            </Link>
            </li>
            <li>
            <Link
              to="userdashboard-setting"
              className="flex items-center gap-3 transition-transform duration-1000 hover:translate-x-2"
            >
              <FaCog size={30} className="text-blue-500 dark:text-blue-400" />
              Setting
            </Link>
            </li>


            <div className="border-b border-gray-300 dark:border-gray-700 mt-20"></div>
          
          <li className="mt-30 ">
            <div className="flex items-center gap-3 cursor-pointer transition-transform duration-600 hover:translate-x-2">
              <button className="flex items-center gap-7 cursor-pointer">
                <LogOutIcon size={30} className="text-red-600" />
                LogOut
              </button>
            </div>

            {/* Dark Mode Toggle Switch */}
            <div className="flex items-center gap-3 mt-6">
              <span className="text-2xl flex items-center gap-5">
                <MoonIcon size={35} className="text-black dark:text-white" />
                Dark Mode
              </span>
              <button
                onClick={() => setIsDark(!isDark)}
                className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
                  isDark ? "bg-gray-800" : "bg-gray-300"
                }`}
              >
                <div
                  className={`w-6 h-6 bg-white rounded-full shadow-md transform duration-300 ${
                    isDark ? "translate-x-6" : "translate-x-0"
                  }`}
                ></div>
              </button>
            </div>
          </li>
        </ul>
        </Fade>
    
      </div>
    </div>

  );
};

export default User_Dashboard_Layout;
