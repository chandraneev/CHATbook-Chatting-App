import React from "react";
import { useEffect } from "react";
import { FaSearchPlus } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { Chattingstore } from "../Store/Chatting-store.jsx";
import { useRef, useContext } from "react";
import { MdAccountCircle } from "react-icons/md";
import { IoIosSend } from "react-icons/io";
import { TiTickOutline } from "react-icons/ti";
import { TiTick } from "react-icons/ti";
import Photo2 from "../assets/Photo2.jpg";

function Search (){
    let {searchuser,Searchusers,setreciverid,userdetail,userdetails,Sendmessage,messages,userdata,onlineUsers} = useContext(Chattingstore);
    const messageRef = useRef();
    const searchRef =useRef();
    const chatEndRef = useRef(null);

    useEffect(() => {
    chatEndRef.current?.scrollIntoView({
        behavior: "smooth"
    });
    }, [messages]);


    const formatDate = (createdAt) => {
    const date = new Date(createdAt);

    const time = date.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    });
    const formattedDate = date.toLocaleDateString("en-GB", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    }).replaceAll("/", "-");

    return `${time}  ${formattedDate}`;
    };


     async function handlesendmsg() {
        const formdata= messageRef.current.value;
        await Sendmessage(formdata);
        messageRef.current.value="";
    }

  const clickfeature=(id)=>{
    setreciverid(id);
    userdetail(id);
  }

  const handlesearch = (e)=>{
    e.preventDefault();
    const search=searchRef.current.value;
    Searchusers(search);
  }

    return<>
    <div className="navcon1">
        <div className="navname">
        <h6 className="navbar-brand"><i><b>CHAT</b>book</i></h6>
        </div>
        <form className="navsearch" onSubmit={handlesearch}>
          <input className="search" type="search" placeholder="Search Here" ref={searchRef} required/>
          <button className="button" type="submit"><FaSearchPlus />Search</button>
        </form>
        </div>


        <div className="homecard">
                <div className="homecard1">
                    {searchuser.map((user)=>(
                        <div className="userdiv" key={user._id} onClick={()=>clickfeature(user._id)}>
                        <div className="userprofilepic">
                            {user.profileimg?.url ? (
                                <img src={user.profileimg.url} alt="Profile" className="reciverpic"/>) : 
                                (<MdAccountCircle className="icon2" />)}
                        </div>
                        <div className="usernamests">
                            <p className="username">{user.firstname} {user.lastname}</p>
                            {onlineUsers[String(user._id)]
                            ? <pre className="usersts">Online</pre>
                            : <pre className="usersts2">Offline</pre>}
                        </div>
                        </div>
                ))}
                </div>
        
                <div className="homecard2">    
                   <div className="chatstsbox">
                    {userdetails.map((user)=>( 
                                    <React.Fragment key={user._id}>
                                    <div className="chatprofilepic">
                                        {user.profileimg?.url ? (
                                        <img src={user.profileimg.url} alt="Profile" className="reciverpic"/>) : 
                                        (<MdAccountCircle className="icon2" />)}
                                    </div>
                                <div className="usernamechat">
                                        <p className="username">{user.firstname} {user.lastname}</p>
                                    </div>
                                    {onlineUsers[String(user._id)]
                                    ? <div className="status"></div>
                                    : <div className="status2"></div>}
                                    </React.Fragment>
                                    ))}
                    </div>
                    <hr className="line"/>
                    
                    <div className="msgbox">
                        {messages.map((msg) => {
                            if (String(msg.senderid) !== String(userdata._id)) {
                                return(<div key={msg._id}>
                                <div className="recivermsg">
                                    <p>{msg.message}</p>
                                </div>
                                <pre className="recivetime">{formatDate(msg.createdAt)}</pre>
                                </div>);
                                } else {
                                    return (<div key={msg._id}>                       
                                    <div className="sendermsg">
                                    <p>{msg.message}</p>
                                    </div>
                                    <pre className="sendtime">{msg.isRead ? (<TiTick className="bluetick"/>) : (<TiTickOutline/>)} {formatDate(msg.createdAt)}</pre>
                                    </div>);
                                }
                        })}              
                    <div ref={chatEndRef}></div>
                    </div>
                        
                    <div className="massagediv">
                        {userdetails.map((user)=>( 
                            <React.Fragment key={user._id}>  
                        <div className="messageinput">
                            <textarea className="form-control" id="inputEmail3" placeholder="Type Message" ref={messageRef} required/>
                        </div>
                        <div className="sendbtnout"><div className="sendbtnin" onClick={()=>handlesendmsg()}><IoIosSend className='icon4'/></div></div>
                        </React.Fragment>  
                        ))}
                    </div> 
                </div>
        
        
                <div className="homecard3">
                    {userdetails.map((user)=>( 
                        <React.Fragment key={user._id}>
                        <div className="myprofilepic">
                            {user.profileimg?.url ? (
                                <img src={user.profileimg.url} alt="Profile" className="reciverpic"/>) : 
                                (<MdAccountCircle className="icon3" />)}
                        </div>
                    <div className="mybio">
                        <pre className="welmsg1"><b>{user.bio}</b></pre>
                    </div>
                    <div className="myinfo">
                        <pre className="welmsg1"><b className="highlt">Name:</b>        {user.firstname} {user.lastname}</pre>
                        <pre className="welmsg1"><b className="highlt">Email:</b>       {user.email}</pre>
                        <pre className="welmsg1"><b className="highlt">City, State:</b> {user.citystate}</pre>
                        <pre className="welmsg1"><b className="highlt">Gender:</b>      {user.gender}</pre>
                        <pre className="welmsg1"><b className="highlt">D.O.B:</b>       {user.dob}</pre>
                    </div>
                    </React.Fragment>
                ))}
                </div>  
            </div>
    </>
}

export default Search;

/*
 <div className="chatstsbox">
                    {userdetails.map((user)=>( 
                    <React.Fragment key={user._id}>  
                            <div className="chatprofilepic"><MdAccountCircle className='icon2'/></div>
                    <div className="usernamechat">
                            <p className="username">{user.firstname} {user.lastname}</p>
                        </div>
                        <div className="status"></div>
                        </React.Fragment>
                    ))}
                        </div>
*/