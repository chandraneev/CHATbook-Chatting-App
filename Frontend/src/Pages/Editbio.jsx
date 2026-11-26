import { useState, useContext, useRef } from 'react';
import { Chattingstore } from "../Store/Chatting-store.jsx";
import { Link, useNavigate } from "react-router-dom";
import { GoFileSubmodule } from "react-icons/go";

function Editbio(){
    const navigate =useNavigate();
    let {userdata,Bioedit} = useContext(Chattingstore);

    const bioRef = useRef();
    
    async function handleuseredit(e) {
        e.preventDefault();
        const formdata={
            bio: bioRef.current.value,
        };
        const result = await Bioedit(formdata);
           if(!result.success){
            alert(result.message);
            return;
        } 
            alert(result.message);
            navigate("/account");
        }

    return<>
    <div className="brandname">
      <div><h4><i><b>CHAT</b>book</i></h4></div>
    <div className="logincon">
      <center>EDIT</center>
    <form onSubmit={handleuseredit}>
  <div className="row mb-3">
    <label className="col-sm-2 col-form-label">bio</label>
    <div className="col-sm-9">
      <textarea className="form-control bio-div" id="inputCity" placeholder="Enter Bio . . . ." defaultValue={userdata?.bio} ref={bioRef}/>
    </div>
  </div>
  <button type="submit" className="button"><GoFileSubmodule className='icon'/>Submit</button>
</form>
    </div>
    </div>
    </>
}

export default Editbio;