import { useState, useContext } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { MdAccountCircle } from "react-icons/md";
import { FaSearchPlus } from "react-icons/fa";
import { FaHome } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { FaCircleInfo } from "react-icons/fa6";
import { Chattingstore } from "../Store/Chatting-store.jsx";

function Navbar(){

  const {isloggedin} = useContext(Chattingstore);

    return<>
    <div className="navcon1">
        <div className="navname">
        <h6 className="navbar-brand"><i><b>CHAT</b>book</i></h6>
        </div>
        <div className="navsearch">
          <Link to="/search" className="search"><input className="searchbox" type="search" placeholder="Click Here For Search"/></Link>
          <button className="button" type="submit"><FaSearchPlus className='icon'/>Search</button>
        </div>
        <div className="navitem">
          <Link className="nav-link" to="/about"><FaCircleInfo className='icon'/>About</Link>
          {isloggedin === true && (<Link className="nav-link" to="/contact"><FaPhoneAlt className='icon'/>Contact</Link>)}
          <Link className="nav-link" to="/home"><FaHome className='icon'/>Home</Link>
          {isloggedin ? (<Link className="nav-link" to="/account"><MdAccountCircle className='icon'/>Account</Link>) : 
          (<Link to="/registration">Register/Login</Link>)}
        </div>
    </div>
    </>
}

export default Navbar;

/*
const navigate =useNavigate();
    let {isloggedin,carts} = useContext(Ecommercestore);
    const cartquantity=carts.length;


          

          <div className='count'></div>

          

  import Registration from './pages/Registration';
  import Login from './pages/Login';
  //import Wishlist from './Components/Wishlist';
import Men from './pages/Men';
import Women from './pages/Women';
import Kids from './pages/Kids';
import Ethnics from './pages/Ethnics';
import OtherAccessories from './pages/Other-Accessories';
import Productdetails from './pages/Productdetails';
import Payment from './pages/Payment';
import Editform from './pages/Editform';
import Forgotpass from './pages/Forgotpass';
import Resetpass from './pages/Resetpass';


  {
    path:"/registration",
    element:<Registration/>,
  },
  {
    path:"/login",
    element:<Login/>,
  },
  {
      path:"/men",
      element:<Men/>,
    },
    {
      path:"/women",
      element:<Women/>,
    },
    {
      path:"/kids",
      element:<Kids/>,
    },
    {
      path:"/ethnics",
      element:<Ethnics/>,
    },
    {
      path:"/other-accessories",
      element:<OtherAccessories/>,
    },
    {
    path:"/productdetails/:id",
    element:<Productdetails/>,
  },
  {
    path:"/payment",
    element:<Payment/>,
  },
  {
    path:"/edit-user-info",
    element:<Editform/>,
  },
  {
    path:"/forgot-password",
    element:<Forgotpass/>,
  },
  {
    path:"/reset-password",
    element:<Resetpass/>,
  },
*/
