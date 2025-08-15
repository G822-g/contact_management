const express=require("express")
const bcrypt=require("bcrypt");
const user=require("../models/usermodel")
const jwt=require("jsonwebtoken");
const register=async(req,res)=>{
    const{name,email,password}=req.body;
    if(!name||!email||!password)
    {
        res.status(400)
        throw new Error("All fields are mandatory");
    }
    const userexist=await user.findOne({email});
    if(userexist)
    {
        res.status(400);
        throw new Error("user already exist");
    }
    const hashedpass=await bcrypt.hash(password,10);
    const createuser=await user.create({
        name,
        email,
        password:hashedpass
    })
    console.log(createuser);
    console.log(`user created ${createuser}`);
    if(createuser)
    {
        res.status(201).json({_id:createuser.id,email:createuser.email});
    }
    else{
        return res.status(500).json({ message: "User creation failed" });
    }
};
const login=async(req,res)=>{
    const{password,email}=req.body;
    if(!password||!email)
    {
        res.status(400);
        throw new Error("all fields are mandatory");
    }
    const users=await user.findOne({email});
    console.log("User found:", users);

    if(users&&(await bcrypt.compare(password,users.password)))
    {
        const accesstoken=jwt.sign(
         {
            User:{
            username:users.name,
            email:users.email,
            id:users._id
          },
        },
       "gayatri123",
          {expiresIn:"1h"}
      );
      res.status(200).json({accesstoken:accesstoken});
    }else{
        res.status(401);
        throw new Error("email or password is not valid");
    }
};
const current=async(req,res)=>{
        res.json(req.user);
    };
    module.exports={
        register,login,current
    }