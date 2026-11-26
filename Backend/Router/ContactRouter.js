const express=require ('express');
const Router=express.Router();
const ContactController=require("../Controller/ContactController");
const {isLogin}=require("../Middleware/Auth");

Router.post("/contactus",ContactController.UsercontactUs, isLogin);

module.exports=Router;