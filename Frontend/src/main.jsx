import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {createBrowserRouter, RouterProvider, Navigate} from 'react-router-dom';
import { Chattingprovider } from './Store/Chatting-store';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Account from './Pages/Account';
import Cart from './Pages/Cart';
import Search from './Pages/Search';
import App from './App';
import Login from './Pages/Login';
import Registration from './Pages/Registration';
import Editform from './Pages/Editform';
import Editbio from './Pages/Editbio';
import Editimg from './Pages/Editimg';
import Forgotpass from './Pages/Forgotpass';
import Resetpass from './Pages/Resetpass';
import 'bootstrap/dist/css/bootstrap.min.css';

const router = createBrowserRouter([
  {
    path: "/",
    element:<Navigate to="/home" replace/>
  },
  {
    path:"/registration",
    element:<Registration/>,
  },
  {
    path:"/login",
    element:<Login/>,
  },
  {
    path:"/edit-info",
    element:<Editform/>,
  },
  {
    path:"/edit-bio",
    element:<Editbio/>,
  },
  {
    path:"/edit-img",
    element:<Editimg/>,
  },
  {
    path:"/home",
    element:<App/>,
  },
  {
    path:"/about",
    element:<About/>,
  },
  {
    path:"/contact",
    element:<Contact/>,
  },
  {
    path:"/account",
    element:<Account/>,
  },
  {
    path:"/cart",
    element:<Cart/>,
  },
  {
    path:"/search",
    element:<Search/>,
  },
  {
    path:"/forgot-password",
    element:<Forgotpass/>,
  },
  {
    path:"/reset-password",
    element:<Resetpass/>,
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Chattingprovider>
    <RouterProvider router={router}/>
    </Chattingprovider>
  </StrictMode>,
)
