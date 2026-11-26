const express=require ('express');
const Router=express.Router();
const messageController=require("../Controller/MessageController");
const {isLogin}=require("../Middleware/Auth");
const {checkauth}=require("../Middleware/Auth");

Router.get("/search",messageController.Searchuser);
Router.get("/user-detail/:id",messageController.getuserdetail);
//Router.post("/message",messageController.sendmessage);
Router.get("/message/:receiverid", messageController.getmessage);
Router.get("/conversation", messageController.getconversation);

module.exports=Router;