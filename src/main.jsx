import { createRoot } from 'react-dom/client';
import './index.css';
import Nav_Bar from '../src/components/Nav_Bar'; 
import Home from './components/Home';
import Our_Services from './components/Services';
import Featured_worker from './components/Featured_worker';
import How_it_work from './components/How_it_work';
import Get_Started from './components/Get_Started';
import Footer from './components/Footer';
import { RouterProvider, Outlet, createBrowserRouter } from 'react-router-dom';
import Contact from './components/Contact';
import Profile from './components/Profile';
import Join_worker from './components/Join_worker';
import System from '../src/components/System'
import Dashboard_Layout from './components/Worker dashboard/Dashboard_Layout';
import Dashboard_Nav_Bar from './components/Worker dashboard/Dashboard_Nav_Bar';
import Dashboard from './components/Worker dashboard/Dashboard';
import Setting from './components/Worker dashboard/Setting';
import Worker from './components/Worker dashboard/Worker';
import Customers from './components/Worker dashboard/Customer';
import Worker_order from './components/Worker dashboard/Worker_order';
import Worker_product from './components/Worker dashboard/Worker_product';
import User_Dashboard_Layout from './components/User Dashboard/User_Dashboard_Layout';
import Userdashboard_Navbar from './components/User Dashboard/Userdashboard_Navbar';
import Userdashboard_Customers from './components/User Dashboard/Userdashboard_Customers';
import Userdashboard_Order from './components/User Dashboard/Userdashboard_Order';
import Userdashboard_Settinig from './components/User Dashboard/Userdashboard_Settinig';
import Userdashboard_Products from './components/User Dashboard/Userdashboard_Products';
import User_Dashboard from '../src/components/User Dashboard/User_Dashboard';
import Users from './components/User Dashboard/Users';




const App_Layout = () => {
  return (
    <div className='app'>
      <Nav_Bar />
      <Outlet />
      <Footer />

    </div>
  );
};

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <App_Layout />,
    errorElement:<Error/>,
    children: [
      { path: '/',
        element: <Home /> 
      },
      { path: '/our_service',
        element: <Our_Services />
      },
      { path: '/contact', 
        element: <Contact /> 
      },
      { path: '/profile', 
        element: <Profile /> 
      },
      { path: '/join as worker', 
        element: <Join_worker /> 
      },
      { path: '/how it work', 
        element: <How_it_work /> 
      },
      { path: '/featured worker', 
        element: <Featured_worker /> 
      },
      { path: '/get started', 
        element: <Get_Started /> 
      },
      {
        path:'/system',
        element:<System/>
      },
      
    ],

  },
  {
    path: '/dashboard',
    element: <Dashboard_Layout />,
   children: 
   [
      { path: '',
      element: <Dashboard /> 
      },
      { path: 'dashboard_nav_bar', 
      element: <Dashboard_Nav_Bar /> 
      },
      { path: 'workers', 
      element: <Worker /> 
      },
      { path: 'work_customer', 
      element: <Customers /> 
      },
      { path: 'dashboard-woker-setting', 
      element: <Setting /> 

      },
      { path: 'worker_order', 
      element: <Worker_order /> 

      },
      { path: 'worker_product', 
      element: <Worker_product /> 

      },
      
    ] 
  },
  {
    path:'user-dashboard',
    element:<User_Dashboard_Layout/>,
    children:[
      {
        path:'user-dashboard',
        element:<User_Dashboard/>
      },
      {
        path:'userdashboard-navbar',
        element:<Userdashboard_Navbar/>
      },
      {
        path:'userdahboard-order',
        element:<Userdashboard_Order/>
      },
      {
        path:'userdahboard-products',
        element:<Userdashboard_Products/>
      },
      {
        path:'userdahboard-Users',
        element:<Users/>
      },
      {
        path:'userdashboard-setting',
        element:<Userdashboard_Settinig/>
      },
      {
        path:'userdashboard-customers',
        element:<Userdashboard_Customers/>
      },
 
   
    ]
    
  }
  

]);

createRoot(document.getElementById('root')).render(
  <RouterProvider router={appRouter} />
);