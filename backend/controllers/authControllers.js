const userModel = require("../models/userModel");
const bcrypt = require('bcrypt');
const JWT = require('jsonwebtoken');
//register controller
const registerController = async(req, res) =>{
  try{
      const {userName,email,password,phone,address} = req.body
      //validation
     if(!userName || !email || !password || !phone || !address){
      return res.status(500).send({
        success:false,
        message:"please provide all fields"
      })
     }
     //check user 
     const existing = await userModel.findOne({email})
      if(existing){
      return res.status(500).send({
        success:false,
        message:"Email already exist please login"
      })
    }
    //hashing password
    const saltRounds = 10;
    const hashedpassword = await bcrypt.hash(password,saltRounds)
     //create user
    const user = await userModel.create({
      userName,email,password:hashedpassword,address,phone,
    });
    res.status(201).send({
      success: true,
      message: "sucessfullly registered",
      user
    })
  }catch(error){
    res.status(500).send({
      success:false,
      message:"error in register API"
    })
  }

};
//login controller
const loginController =async (req, res) =>{
   try{
     const {email,password} = req.body
   //validaation
     if(!email || !password){
      return res.status(500).send({
        success:false,
        message:"provide email or password"
      })
     }
     //check user
      const user = await userModel.findOne({email});
     if(!user){
      return res.status(404).send({
        success:false,
        message:"user not found"
      })
     }
     //check password
    const isMatch = await bcrypt.compare(password,user.password);
       if(!isMatch){
      return res.status(500).send({
        success:false,
        message:"Invalid credentials"
      });
     }
     const token = JWT.sign({id:user._id},process.env.JWT_SECRET,{
      expiresIn:'7d',
     })
      res.status(200).send({
      success:true,
      message:"login sucessfully",
      token,
      user,
     })
   }catch(error){
    console.log(error)
    res.status(500).send({
      success:false,
      message:"error in login API"
    })
   }
};
module.exports = {registerController,loginController};