import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './component/Home';
import About from './component/About';
import Products from './component/Products';
import Reg from './component/Reg';
import Login from './component/Login';
import Navbar from './component/Navbar';
import Error from './component/Error';
import Productdetails from './component/Productdetails';
import Contact from './component/Contact';
import ThemeProvider from './context/Themecontext';
import App12 from './err/App12';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navbar />,
    errorElement:<Error />,
    children: [
      {
       index:true,
       element: <Home />
      },
      {
        path: "/home",
        element: <Home />
      },
      {
        path: "/about",
        element: <About />
      },
      {
        path: "/products",
        element: <Products />
      },
      {
        path: "/reg",
        element: <Reg />
      },
      {
        path: "/login",
        element: <Login />
      },
      {
        path:"/prod/:pid",
        element:<Productdetails />
      },
       {
        path:"/contact",
        element:<Contact />
      },
      {
        path:"/app12",
        element:<App12 />
      }
    ]
  }

])
createRoot(document.getElementById('root')).render(
  <>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </>
)
