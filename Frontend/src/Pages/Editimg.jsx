import { useState, useContext, useRef } from 'react';
import { Chattingstore } from "../Store/Chatting-store.jsx";
import { Link, useNavigate } from "react-router-dom";
import { GoFileSubmodule } from "react-icons/go";
import { MdDelete } from "react-icons/md";

function Editimg(){
    const navigate =useNavigate();
    let {userdata,imgedit} = useContext(Chattingstore);

    const imgRef=useRef();
    
    async function handleuseredit(e) {
        e.preventDefault();

        const formdata = new FormData();
        formdata.append("img", imgRef.current.files[0]);
        
        const result = await imgedit(formdata);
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
    <label className="col-sm-2 col-form-label">Profile Photo</label>
    <div className="col-sm-8">
      <input type="file" className="form-control img-div" id="inputEmail3" accept="image/*" ref={imgRef}/>
    </div>
    <label className="col-sm-2 col-form-label">< MdDelete className='icon5'/></label>
  </div>
  <button type="submit" className="button"><GoFileSubmodule className='icon'/>Submit</button>
</form>
    </div>
    </div>
    </>
}

export default Editimg;