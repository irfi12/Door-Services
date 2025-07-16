import React, { useState } from 'react';
import Side_Bar from './Side_Bar';
import { Outlet } from 'react-router-dom';
import Dashboard_Nav_Bar from './Dashboard_Nav_Bar';

const Dashboard_Layout = () => {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={`flex min-h-screen ${isDark ? "dark" : ""}`}>
      <Side_Bar isDark={isDark} setIsDark={setIsDark} />

      {/* Main content area */}
      <div className="flex-1 flex flex-col bg-white dark:bg-gray-900">
        {/* Top Navbar */}
        <div className="p-9 text-center">
          <Dashboard_Nav_Bar />
        </div>

        {/* Changing content area (Outlet) */}
        <div className="flex-1 p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard_Layout;
