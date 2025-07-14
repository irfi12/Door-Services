import React from "react";
import {
  RefreshCcw,
  NotebookIcon,
  ThumbsUpIcon,
  BarChart2Icon,
  LayoutDashboardIcon,
  Share2Icon,
  LogOutIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

const Side_Bar = () => {
  return (
    <div className="min-h-screen bg-gray-300 w-[20rem]">
      <div className="p-10 flex items-center space-x-4">
        <RefreshCcw size={50} color="blue" />
        <h1 className="text-4xl font-sans">Worker</h1>
      </div>
      <ul className="ml-12 space-y-9 mt-6 text-3xl">
        <li>
          <Link
            to="/dashboard"
            className="flex items-center gap-3 transition-transform duration-300 hover:translate-x-2"
          >
            <LayoutDashboardIcon size={35} color="blue" />
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            to="/dashboard/content"
            className="flex items-center gap-3 transition-transform duration-300 hover:translate-x-2"
          >
            <NotebookIcon size={35} color="blue" />
            Content
          </Link>
        </li>
        <li>
          <Link
            to="/dashboard/analytics"
            className="flex items-center gap-3 transition-transform duration-300 hover:translate-x-2"
          >
            <BarChart2Icon size={35} color="blue" />
            Analytics
          </Link>
        </li>
        <li>
          <Link
            to="/dashboard/likes"
            className="flex items-center gap-3 transition-transform duration-300 hover:translate-x-2"
          >
            <ThumbsUpIcon size={35} color="blue" />
            Likes
          </Link>
        </li>
        <li>
          <Link
            to="/dashboard/share"
            className="flex items-center gap-3 transition-transform duration-300 hover:translate-x-2"
          >
            <Share2Icon size={35} color="blue" />
            Share
          </Link>
        </li>
        <li className="mt-48">
          <div className="flex items-center gap-3 cursor-pointer transition-transform duration-300 hover:translate-x-2">
            <LogOutIcon size={35} color="blue" />
            LogOut
          </div>
        </li>
      </ul>
    </div>
  );
};

export default Side_Bar;
