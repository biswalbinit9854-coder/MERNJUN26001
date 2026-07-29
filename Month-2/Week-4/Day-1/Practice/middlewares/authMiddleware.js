const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

exports.protect = async(req,res ,next)=>{
    try {
        const token = req.headers.authorization;

        if(!token){
            return res.status(500)
            .json({success:"false",message:"KINDLY SEND THE TOKEN"});
        }
        const {userId}=await jwt.verify (token,process.env.SECRET_KEY);

        const existingUser = await User.findById(userId).select("-password");

        if(!existingUser){
            return res .status(404).json({success:false,message:"INVALID TOKEN"});
        }
        req.user = existingUser._id; 
        next()


    } catch (error) {
         console.log(error);
        return res .status(500).json ({success:false,message:"FAILED TO VERIFY TOKEN"})
    }
};