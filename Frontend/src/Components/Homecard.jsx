import React from "react";
import { MdAccountCircle } from "react-icons/md";
import { IoIosSend } from "react-icons/io";
import { TiTickOutline } from "react-icons/ti";
import { TiTick } from "react-icons/ti";
import { Chattingstore } from "../Store/Chatting-store.jsx";
import { useRef, useContext, useEffect } from "react";
import Photo2 from "../assets/Photo2.jpg";

function Homecard(){
    let {userdata,conversations,setreciverid,userdetail,userdetails,messages,Sendmessage,onlineUsers} = useContext(Chattingstore);
    const messageRef = useRef();
    const chatEndRef = useRef(null);
    
        useEffect(() => {
            if (chatEndRef.current) {
            chatEndRef.current.scrollTop =
            chatEndRef.current.scrollHeight;
        }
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

    return<>
    <div className="homecard">
        <div className="homecard1">
            {conversations.map((conversation) =>(
            <div className="userdiv" key={conversation.conversationid} onClick={()=>clickfeature(conversation.otheruser._id)}>
                <div className="userprofilepic">
                    {conversation.otheruser.profileimg?.url ? (
                    <img src={conversation.otheruser.profileimg?.url} alt="Profile" className="reciverpic"/>) : 
                    (<MdAccountCircle className="icon2" />)}
                </div>
                <div className="usernamests">
                    <p className="username">{conversation.otheruser.firstname} {conversation.otheruser.lastname}</p>
                    {onlineUsers[String(conversation.otheruser._id)]
                    ? <pre className="usersts">Online</pre>
                    : <pre className="usersts2">Offline</pre>}
                    
                </div>
                {conversation.unreadCount > 0 && (
                <div className="msgcount">{conversation.unreadCount}</div>
                )}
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

            <div className="msgbox" ref={chatEndRef}>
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

export default Homecard;

/*
<MdAccountCircle className='icon2'/>
<MdAccountCircle className='icon3'/>










<div className="userdiv">
                <div className="userprofilepic"><MdAccountCircle className='icon2'/></div>
                <div className="usernamests">
                    <p className="username">Shivam Banarjee</p>
                    <pre className="usersts">Online</pre>
                </div>
            </div>

            <div className="userdiv">
                <div className="userprofilepic"><MdAccountCircle className='icon2'/></div>
                <div className="usernamests">
                    <p className="username">Sagnik Mitra</p>
                    <pre className="usersts">Online</pre>
                </div>
            </div>








            <div >
                    <div className="recivermsg">
                        <p>Hello how are you? Hello how are you? Hello how are you? Hello how are you? Hello how are you? Hello how are you? Hello how are you? Hello how are you?</p>
                    </div>
                    <pre className="recivetime">12:28  20-11-2026</pre>
                </div>
                <div>
                <div className="sendermsg"><p>Hello i am fine. Hello i am fine. Hello i am fine. Hello i am fine. Hello i am fine. Hello i am fine. Hello i am fine. Hello i am fine.</p>
                </div>
                 <pre className="sendtime">12:32  20-11-2026</pre>
                </div>


<div >
                    <div className="recivermsg">
                        <p>Hello how are you? Hello how are you? Hello how are you? Hello how are you? Hello how are you? Hello how are you? Hello how are you? Hello how are you?</p>
                    </div>
                    <pre className="recivetime">12:28  20-11-2026</pre>
                </div>
                <div>
                <div className="sendermsg"><p>Hello i am fine. Hello i am fine. Hello i am fine. Hello i am fine. Hello i am fine. Hello i am fine. Hello i am fine. Hello i am fine.</p>
                </div>
                 <pre className="sendtime">12:32  20-11-2026</pre>
                </div>


*/