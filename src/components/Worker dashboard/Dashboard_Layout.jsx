import React from 'react';
import Side_Bar from './Side_Bar';
import { Outlet } from 'react-router-dom';
import Dashboard_Nav_Bar from './Dashboard_Nav_Bar';

const Dashboard_Layout = ({ topNav }) => {
  return (
    <div className="flex min-h-screen">
      <Side_Bar />
      <div className="flex-1 flex flex-col">
        <div className="w-full bg-gray-100 p-9 text-center">
          <Dashboard_Nav_Bar/>
        </div>
        <div className="flex-1 p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard_Layout;
