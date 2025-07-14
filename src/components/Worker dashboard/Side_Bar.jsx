import React, { useState, useEffect } from "react";
import {
  RefreshCcw,
  NotebookIcon,
  ThumbsUpIcon,
  BarChart2Icon,
  LayoutDashboardIcon,
  Share2Icon,
  LogOutIcon,
  MoonIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

const Side_Bar = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-gray-200 w-[20rem] border-r border-gray-400">
      {/* Header */}
      <Link to="/dashboard">
        <div className="p-10 flex items-center space-x-4 cursor-pointer">
          <RefreshCcw size={50} color="blue" />
          <h1 className="text-4xl font-sans">Worker</h1>
        </div>
      </Link>

      {/* Navigation */}
      <ul className="ml-12 space-y-9 mt-6 text-2xl">
        <li>
          <Link
            to="/dashboard"
            className="flex items-center gap-3 transition-transform duration-600 hover:translate-x-2"
          >
            <LayoutDashboardIcon size={30} color="blue" />
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            to="/dashboard/content"
            className="flex items-center gap-3 transition-transform duration-600 hover:translate-x-2"
          >
            <NotebookIcon size={30} color="blue" />
            Content
          </Link>
        </li>
        <li>
          <Link
            to="/dashboard/analytics"
            className="flex items-center gap-3 transition-transform duration-600 hover:translate-x-2"
          >
            <BarChart2Icon size={30} color="blue" />
            Analytics
          </Link>
        </li>
        <li>
          <Link
            to="/dashboard/likes"
            className="flex items-center gap-3 transition-transform duration-600 hover:translate-x-2"
          >
            <ThumbsUpIcon size={30} color="blue" />
            Likes
          </Link>
        </li>
        <li>
          <Link
            to="/dashboard/share"
            className="flex items-center gap-3 transition-transform duration-1000 hover:translate-x-2"
          >
            <Share2Icon size={30} color="blue" />
            Share
          </Link>

          <div className="border-b border-gray-400  mt-20"></div>
        </li>
        <li className="mt-15">
          <div className="flex items-center gap-3 cursor-pointer transition-transform duration-600 hover:translate-x-2">
            <button className="flex items-center gap-7 cursor-pointer"><LogOutIcon size={30} color="red" />LogOut</button>
          
          </div>

          {/* Dark Mode Toggle Switch */}
          <div className="flex items-center gap-3 mt-6">
            <span className="text-2xl  flex items-center gap-5 ">
              <MoonIcon size={35} color="black"/>Dark Mode
            </span>
            <button
              onClick={() => setIsDark(!isDark)}
              className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${isDark ?
                 "bg-gray-800" : "bg-gray-300"}`}>
              <div
                className={`w-6 h-6 bg-white rounded-full shadow-md transform duration-300 ${
                  isDark ? "translate-x-6" : "translate-x-0"
                }`}
              ></div>
            </button>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default Side_Bar;
