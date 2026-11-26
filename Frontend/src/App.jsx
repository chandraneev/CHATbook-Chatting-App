import { useState } from 'react';
import './App.css';
import Navbar from './Components/Navbar.jsx';
import Homecard from './Components/Homecard.jsx';
import Footer from './Components/Footer.jsx';
import Photo1 from "./assets/Photo1.jpg";

function App() {

  return<>
      <Navbar/>
      <Homecard/>
      <div className='imgbox'>
        <img src={Photo1} alt="" className="innerpic"/>
      </div>
      <Footer/>
    </>
}

export default App;
