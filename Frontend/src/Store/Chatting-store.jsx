import { createContext, useState, useEffect, useCallback } from "react";
import { io } from "socket.io-client";

export let Chattingstore = createContext([]);

const API_URL = import.meta.env.VITE_API_URL;

export function Chattingprovider({children}){

    const [isloggedin,setisloggedin] = useState(false);
    const [userdata,setuserdata] = useState(null);
    const [searchuser, setsearchuser] = useState([]);
    const [reciverid, setreciverid] = useState("");
    const [userdetails, setuserdetails] = useState([]);
    const [messages, setmessages] = useState([]);
    const [conversations, setconversations] = useState([]);
    const [onlineUsers, setonlineUsers] = useState({});
    const [socket, setsocket] = useState(null);

    useEffect(() => {
    if (!isloggedin) return;

    const newSocket = io(API_URL, {
        withCredentials: true,
        autoConnect: true
    });
    setsocket(newSocket);

    return () => {
        newSocket.disconnect();
        setsocket(null);
    };
}, [isloggedin]);


    useEffect(() => {
    if (!socket) return;

    const checkStatus = () => {
        if (!socket.connected) return;

        const userids = conversations.map(
            conversation => String(conversation.otheruser._id)
        );
        if (reciverid) {
            userids.push(String(reciverid));
        }
        const uniqueUserIds = [...new Set(userids)];

        if (!uniqueUserIds.length) return;

        socket.emit("get_users_status", uniqueUserIds, (status) => {
            setonlineUsers(prev => ({
                ...prev,
                ...status
            }));
        });
    };
    socket.on("connect", checkStatus);

    if (socket.connected) {
        checkStatus();
    }
    const interval = setInterval(checkStatus, 5000);

    return () => {
        socket.off("connect", checkStatus);
        clearInterval(interval);
    };
}, [socket, conversations, reciverid]);


    const Searchusers=async (search)=>{
      const response=await fetch (`${API_URL}/search?search=${encodeURIComponent(search)}`,
      {credentials: "include",});
      const data= await response.json();
      setsearchuser(data);
    }

    const userdetail=async (id)=>{
      const response=await fetch(`${API_URL}/user-detail/${id}`,
          {credentials: "include",});
        const data=await response.json();
        setuserdetails(data);
    }


    const Sendmessage = async (formdata) => {
    if (!socket || !socket.connected) {
        return {success: false,message: "Socket is not connected"};
    }
    if (!reciverid) {
        return {success: false,message: "Please select a user"};
    }
    if (!formdata?.trim()) {
        return {success: false,message: "Please enter a message"};
    }
    return new Promise((resolve) => {

        socket.emit("send_message", {
            receiverid: reciverid,
            message: formdata.trim()
        }, (response) => {

            if (response?.success) {
                resolve({
                    success: true,
                    message: "Message sent successfully"
                });
            } else {
                resolve({
                    success: false,
                    message: response?.message || "Message sending failed"
                });
            }
        });
    });
};



    useEffect(() => {
    if (!socket) return;

    const receiveMessage = (newMessage) => {

        const senderid = String(newMessage.senderid);
        const receiverid = String(newMessage.receiverid);

        const currentUserId = String(userdata?._id);
        const selectedUserId = String(reciverid);

        const isCurrentConversation =
            (senderid === currentUserId &&
                receiverid === selectedUserId) ||

            (senderid === selectedUserId &&
                receiverid === currentUserId);

        if (isCurrentConversation) {
            setmessages((prev) => {
                const alreadyExists = prev.some(
                    (msg) => String(msg._id) === String(newMessage._id)
                );
                if (alreadyExists) return prev;
                return [...prev, newMessage];
            });
        }
        if (senderid === selectedUserId &&
            receiverid === currentUserId) {

            socket.emit("markMessagesRead",{
                    senderid: senderid
                },
                (response) => {}
            );
        }
        getconversation();
    };
    socket.on("new_message", receiveMessage);

    return () => {
        socket.off("new_message", receiveMessage);
    };
}, [socket, reciverid, userdata?._id]);



useEffect(() => {
    if (!socket) return;

    const handleMessagesRead = ({ senderid, readerid }) => {
        setmessages((prevMessages) => {
            return prevMessages.map((msg) => {
                if (
                    String(msg.senderid) === String(senderid) &&
                    String(msg.receiverid) === String(readerid)
                ) {
                    return {
                        ...msg,
                        isRead: true
                    };
                }
                return msg;
            });
        });
    };
    socket.on("messagesRead", handleMessagesRead);

    return () => {
        socket.off("messagesRead", handleMessagesRead);
    };
}, [socket]);


useEffect(() => {
    if (!socket || !reciverid || !userdata?._id) return;

    const markRead = () => {
        socket.emit("markMessagesRead",
            {
                senderid: reciverid
            },
        );
    };
    if (socket.connected) {
        markRead();
    } else {
        socket.on("connect", markRead);
    }
    return () => {
        socket.off("connect", markRead);
    };
}, [socket, reciverid, userdata?._id]);



const getmessage = async () => {
  if (!reciverid) return;

    const response = await fetch(`${API_URL}/message/${reciverid}`,
        {credentials: "include"}
    );
    const data = await response.json();
    if (response.ok) {
        setmessages(data);
    }
    };
    useEffect(() => {
    if (reciverid) {
        getmessage();
    }
    }, [reciverid]);

  

const getconversation = async () => {
    const response = await fetch(`${API_URL}/conversation`,
        {credentials: "include"}
    );
    const data = await response.json();
    if (response.ok) {
        setconversations(data);
    }
};

useEffect(() => {
    if (isloggedin) {
        getconversation();
    }
}, [isloggedin]);


const Contactus=async(formdata)=>{
      const response=await fetch(`${API_URL}/contactus`,{
            method:"POST",
            headers:{ "Content-Type":"application/json"},
            credentials: "include",
            body: JSON.stringify(formdata),
        });
        const data = await response.json();
        if(response.ok){
        return{
        success:true,
        message:data.message,
     }
      }
    }

    useEffect(()=>{
     const Checkauth = async()=>{
        const response=await
      fetch(`${API_URL}/check-auth`, {credentials: "include"});
      if(response.ok){
        const data = await response.json();
        setisloggedin(data.isloggedin);
        setuserdata(data.user);
      }
        else{
          setisloggedin(false);
        }
      }
    Checkauth();
  },[]); 


    async function Registeruser(formdata) {
        const res = await fetch(`${API_URL}/registration`,
          {
            method:"POST",
            headers:{ "Content-Type":"application/json"},
            body: JSON.stringify(formdata),
        });
        const data = await res.json();
        if(!res.ok){
        return{
         success:false,
         message:data.errors.map(err=>err.msg).join("\n"),
      };
    }
     return{
        success:true,
        message:data.message,
     }
    };


     async function Loginuser(formdata){
         const res = await fetch(`${API_URL}/login`,{
            method:"POST",
            credentials: "include",
            headers:{ "Content-Type":"application/json"},
            body: JSON.stringify(formdata),
        });
        const data = await res.json();
        if(res.ok){
          setisloggedin(true);
          setuserdata(data.user);
          return {
            success:true,
            message:data.message,
          }
        }else{
          return{
            success:false,
            message:data.message,
     };
        }
    }

    async function Updateuser(formdata) {
        const res = await fetch(`${API_URL}/edit-user-info`,
          {
            method:"PUT",
            credentials: "include",
            headers:{ "Content-Type":"application/json"},
            body: JSON.stringify(formdata),
        });
        const data = await res.json();
        if(!res.ok){
        return{
         success:false,
         message:data.errors.map(err=>err.msg).join("\n"),
      };
    }
    setuserdata(data.user);
     return{
        success:true,
        message:data.message,
     }
    }

    async function Bioedit(formdata) {
        const res = await fetch(`${API_URL}/edit-bio`,
          {
            method:"PUT",
            credentials: "include",
            headers:{ "Content-Type":"application/json"},
            body: JSON.stringify(formdata),
        });
        const data = await res.json();
        if(!res.ok){
        return{
         success:false,
         message:data.errors.map(err=>err.msg).join("\n"),
      };
    }
    setuserdata(data.user);
     return{
        success:true,
        message:data.message,
     }
    }

    async function imgedit(formdata) {
        const res = await fetch(`${API_URL}/edit-img`,
          {
            method:"PUT",
            credentials: "include",
            body: formdata,
        });
        const data = await res.json();
        if(!res.ok){
        return{
         success:false,
        message:data.message,
      };
    }
    setuserdata(data.user);
     return{
        success:true,
        message:data.message,
     }
    }

    async function imgdelete() {
        const res = await fetch(`${API_URL}/edit-img`,
          {
            method: "DELETE",
            credentials: "include"
        });
        const data = await res.json();
        if (res.ok) {
            alert(data.message);
            setuserdata(data.user);
        } else {
            alert(data.message);
        }
    }

    async function handlelogout() {
         const res = await fetch(`${API_URL}/logout`,{
            method:"POST",
            credentials: "include",
        });
        const data = await res.json();
        if(res.ok){
            setisloggedin(false);
            return{
                success:true,
                message:data.message,
            };
        }
            return{
                success:true,
                message:data.message,
            }
    }

    return <Chattingstore.Provider value={{Registeruser,Loginuser,handlelogout,Updateuser,Bioedit,Searchusers,setreciverid,userdetail,Sendmessage,Contactus,imgedit,imgdelete,isloggedin,userdata,searchuser,userdetails,messages,conversations, onlineUsers}}>{children}</Chattingstore.Provider>
}

/*
 

    










    useEffect(() => {

    if (!reciverid) {
        setmessages([]);
        return;
    }

    let isActive = true;

    const fetchMessages = async () => {

        try {
            const response = await fetch(
                `${API_URL}/message/${reciverid}`,
                { credentials: "include" }
            );

            const data = await response.json();

            if (response.ok && isActive) {
                setmessages(data);
            }

        } catch (error) {
            console.log("Get messages error:", error);
        }
    };

    fetchMessages();

    return () => {
        isActive = false;
    };

}, [reciverid]);
*/