const express=require ('express');
const Router=express.Router();
const messageController=require("../Controller/MessageController");
const {isLogin}=require("../Middleware/Auth");

Router.get("/search", isLogin, messageController.Searchuser);
Router.get("/user-detail/:id", isLogin, messageController.getuserdetail);
//Router.post("/message",messageController.sendmessage);
Router.get("/message/:receiverid", isLogin, messageController.getmessage);
Router.get("/conversation", isLogin, messageController.getconversation);

module.exports=Router;