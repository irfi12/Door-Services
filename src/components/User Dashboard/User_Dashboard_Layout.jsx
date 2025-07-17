import React, { useState } from 'react';
import Userdashboard_Sidebar from './Userdashboard_Sidebar';
import { Outlet } from 'react-router-dom';
import Userdashboard_Navbar from './Userdashboard_Navbar';


const User_Dashboard_Layout = () => {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={`flex min-h-screen ${isDark ? "dark" : ""}`}>
      <Userdashboard_Sidebar isDark={isDark} setIsDark={setIsDark} />

      {/* Main content area */}
      <div className="flex-1 flex flex-col bg-white dark:bg-gray-900">
        {/* Top Navbar */}
        <div className="p-9 text-center">
          <Userdashboard_Navbar />
        </div>

        {/* Changing content area (Outlet) */}
        <div className="flex-1 p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default User_Dashboard_Layout;
