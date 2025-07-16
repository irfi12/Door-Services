import React from "react";
import { SearchIcon } from "lucide-react";
import { Fade } from "react-awesome-reveal";

const Dashboard_Nav_Bar = () => {
  return (
    <div className="flex items-center gap-20 px-4 py-4">
      {/* Hamburger + Search wrapped in Fade */}
      <Fade direction="up" triggerOnce>
        <div className="flex items-center gap-4">
          {/* Hamburger Icon */}
          <div className="flex flex-col justify-center items-center w-8 h-8 space-y-1.5 cursor-pointer">
            <span className="w-6 h-0.5 bg-gray-400 dark:bg-white"></span>
            <span className="w-6 h-0.5 bg-gray-400 dark:bg-white"></span>
            <span className="w-6 h-0.5 bg-gray-400 dark:bg-white"></span>
          </div>

          {/* Search Bar */}
          <div className="flex items-center gap-3 border border-gray-300 rounded-full px-4 py-2 w-[20rem] sm:w-[30rem] lg:w-[45rem] bg-white dark:bg-gray-800">
            <SearchIcon className="text-gray-500 dark:text-white" />
            <input
              className="w-full bg-transparent focus:outline-none text-gray-700 dark:text-white"
              type="text"
              placeholder="Search here..."
            />
          </div>
        </div>
      </Fade>
    </div>
  );
};

export default Dashboard_Nav_Bar;
