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
import Likes from './components/Worker dashboard/Likes';
import Comments from './components/Worker dashboard/Comments';
import Analytics from './components/Worker dashboard/Analytics';
import Content from './components/Worker dashboard/Content';
import Share from './components/Worker dashboard/Share';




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
  children: [
    { path: '',
      element: <Dashboard /> 
    },
    { path: 'dashboard_nav_bar', 
      element: <Dashboard_Nav_Bar /> 
    },
    { path: 'likes', 
      element: <Likes /> },
    { path: 'comments', element: <Comments /> 

    },
    { path: 'analytics', 
      element: <Analytics /> 
    },
    { path: 'content', 
      element: <Content /> 
    },
    { path: 'share', 
      element: <Share /> 

    },
  ],
}
]);

createRoot(document.getElementById('root')).render(
  <RouterProvider router={appRouter} />
);