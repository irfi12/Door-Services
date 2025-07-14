import React from 'react';
import Side_Bar from './Side_Bar';
import { Outlet } from 'react-router-dom';
import Dashboard_Nav_Bar from './Dashboard_Nav_Bar';

const Dashboard_Layout = () => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar with right border for vertical separation */}
      <Side_Bar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <div className=" p-9 text-center ">
          <Dashboard_Nav_Bar />
        </div>

        {/* Changing content area (Outlet) */}
        <div className="flex-1 p-11">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard_Layout;
