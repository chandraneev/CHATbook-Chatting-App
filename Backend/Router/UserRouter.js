const express=require ('express');
const Router=express.Router();
const userController=require("../Controller/UserController");
const {Registervalidator} = require ("../Validator/UserValidation");
const {Editvalidator} = require ("../Validator/EditValidation");
const {isLogin}=require("../Middleware/Auth");
const {checkauth}=require("../Middleware/Auth");
const upload =require("../Config/Multer");

Router.post("/registration", Registervalidator, userController.Register);
Router.post("/login",userController.Login);
Router.get("/check-auth",checkauth,isLogin);
Router.put("/edit-user-info", isLogin, Editvalidator, userController.Updateuser);
Router.put("/edit-bio", isLogin, userController.Updatebio);
Router.put("/edit-img", isLogin, upload.single("img"), userController.Updateimg);
Router.delete("/edit-img", isLogin, userController.deleteimg);
Router.post("/logout",userController.Logout);

module.exports=Router;


/*
Registervalidator,
Router.put("/edit-user-info", userController.Updateuser,isLogin);



*/