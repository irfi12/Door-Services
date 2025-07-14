import React from "react";
import { SearchIcon } from "lucide-react";

const Dashboard_Nav_Bar = () => {
  return (
    <div className="flex items-center gap-20">
      <div className="flex flex-col justify-center items-center  w-8 h-8 space-y-1.5 cursor-pointer">
        <span className="w-6 h-0.5 bg-gray-400"></span>
        <span className="w-6 h-0.5 bg-gray-400"></span>
        <span className="w-6 h-0.5 bg-gray-400"></span>
      </div>
      <div className="flex items-center gap-4 border-1 border-gray-300 rounded-full py-2 m-2 w-[45rem]">
        <SearchIcon className="ml-3"/>
        <input className="border-none focus:outline-none" type="text" placeholder="search here..." />
      </div>
    </div>
  );
};

export default Dashboard_Nav_Bar;
