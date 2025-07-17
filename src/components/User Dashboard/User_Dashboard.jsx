import React from 'react'
import User_card from './User_Cards'
import { FaBox, FaCog, FaShoppingCart, FaUsers } from 'react-icons/fa'
import { dataline, databar } from '../../../src/assets/chartData'
import {Line, Bar} from 'react-chartjs-2'
import {Chart as ChartJS, LineElement, BarElement, CategoryScale, LinearScale, PointElement} from 'chart.js'
ChartJS.register(LineElement, BarElement, CategoryScale, LinearScale, PointElement)
import { Fade } from "react-awesome-reveal";


const User_Dashboard = () => {
  return (
      <Fade direction="up" triggerOnce className="flex-1 mb-10 lg:mb-0">
       <div className='grow p-8'>
           <h2 className='text-2xl mb-4 text-white'>Dashboard</h2>
           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6'>
               <User_card icon={<FaShoppingCart />} title="Orders" value="140"/>
               <User_card icon={<FaBox />} title="Products" value="120"/>
               <User_card icon={<FaUsers />} title="Users" value="30"/>
               <User_card icon={<FaCog />} title="Settings" value="11"/>
           </div>
           <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
               <div className='bg-white p-4 dark:bg-gray-800 rounded-lg shadow-md'>
                   <h3 className='text-lg font-semibold text-white mb-4'>Hours Data</h3>
                   <Line data={dataline} />
               </div>
               <div className='bg-white p-4 dark:bg-gray-800 rounded-lg shadow-md'>
                   <h3 className='text-lg font-semibold text-white mb-4'>Woker Data</h3>
                   <Bar data={databar} />
               </div>
           </div>
       </div>
       </Fade>
  )
}

export default User_Dashboard;
