import { useNavigate, Link } from "react-router-dom";
import { useRef, useContext } from "react";
import { Chattingstore } from "../Store/Chatting-store.jsx";
import { MdOutgoingMail } from "react-icons/md";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";


function Forgotpass(){
    const navigate =useNavigate();

    return<>
        
        </>
}

export default Forgotpass;

/*
<div className="brandname">
          <div><h4><i><b>CHAT</b>book</i></h4></div>
        <div className="logincon">
        <form>
      <div className="row mb-3">
        <label className="col-sm-2 col-form-label">Email</label>
        <div className="col-sm-8">
          <input type="email" className="form-control" id="inputEmail3" placeholder="Enter Email" />
        </div>
        <label className="col-sm-2 col-form-label"><button className="button4">< MdOutgoingMail className='icon'/>Send</button></label>
      </div>
      <div className="row mb-3">
        <label className="col-sm-2 col-form-label">OTP</label>
        <div className="col-sm-8">
          <input type="number" className="form-control" id="inputPassword3" placeholder="Enter 6 Digit OTP"  />
        </div>
      </div>
      <button type="submit" className="button" onClick={() =>navigate("/reset-password")}><IoMdCheckmarkCircleOutline className='icon'/>Verify</button>
    </form>
    </div>
    </div>
*/