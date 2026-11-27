const bycrypt = require("bcrypt");
const User = require("../Model/UserModel");
const {validationResult} = require("express-validator");
const uploadimagetocloud = require("../Utils/Uploadimageincloud");
const cloudinary = require("../Config/Cloudinary");

exports.Register = async(req, res)=>{
    const errors= validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }
    const {firstname,lastname,phoneno,email,password,address,pincode,citystate,gender,dob}=req.body;
    const hashpassword=await bycrypt.hash(password,10);
    const user = await User.create({firstname,lastname,phoneno,email,password:hashpassword,address,pincode,citystate,gender,dob});
    res.status(200).json({message:"Registration successful",user});
};

exports.Login = async(req, res)=>{
    const {email,password}=req.body;
    const user = await User.findOne({email});

    if(!user){
        return res.status(404).json({message:"user not found"});
    }
    const ismatch=await bycrypt.compare(password, user.password);

    if(!ismatch){
        return res.status(401).json({message:"user not valid"});
    }
    req.session.userid= user._id;
    res.status(200).json({message:"Login successful", user});
};

exports.Updateuser = async(req, res)=>{
    const errors= validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }
    const {firstname,lastname,phoneno,email,address,landmark,pincode,citystate,gender}=req.body;
    const user = await User.findByIdAndUpdate(req.session.userid,{firstname,lastname,phoneno,email,address,landmark,pincode,citystate,gender},{returnDocument:"after"});
    res.status(200).json({message:"Update successful",user});
};

exports.Updatebio = async(req, res)=>{
    const {bio}=req.body;
    const user = await User.findByIdAndUpdate(req.session.userid,{bio: bio.trim() || "Hey! I am available"},{returnDocument:"after"});
    res.status(200).json({message:"Update successful",user});
};

exports.Updateimg = async(req, res)=>{
        const userId = req.session.userid;

        if (!req.file) {
            return res.status(400).json({
                message: "Please select an image"
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const result = await uploadimagetocloud(req.file);

        const oldPublicId = user.profileimg?.public_id;

        user.profileimg = {
            url: result.secure_url,
            public_id: result.public_id
        };
        await user.save();

        if (oldPublicId) {
                await cloudinary.uploader.destroy(oldPublicId);
        }

        res.status(200).json({message: "Profile picture updated successfully",user});
};

    exports.deleteimg = async (req, res) => {
        const user = await User.findById(req.session.userid);

        if (!user) {
            return res.status(404).json({message: "User not found"});
        }
        if (!user.profileimg?.public_id) {
            return res.status(400).json({message: "No profile picture found"});
        }

        await cloudinary.uploader.destroy(
            user.profileimg.public_id
        );

        user.profileimg = {
            url: "",
            public_id: ""
        };

        await user.save();

        res.status(200).json({message: "Profile picture deleted successfully",user});
    }


exports.Logout = async(req, res)=>{
   req.session.destroy((err)=>{
    if(err){
        return res.status(500).json({
            message:"Logout failed",
        });
    }
    res.clearCookie("connect.sid");

    res.status(200).json({
        message:"Logout successful"
    });
   });
   };




/*


exports.Updateuser = async(req, res)=>{
    const errors= validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }
    const {firstname,lastname,phoneno,email,address,landmark,pincode,citystate,gender}=req.body;
    const user = await User.findByIdAndUpdate(req.session.userid,{firstname,lastname,phoneno,email,address,landmark,pincode,citystate,gender},{returnDocument:"after"});
    res.status(200).json({message:"Update successful",user});
}



*/