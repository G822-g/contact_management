const exp=require("express")
const contact=require("../models/contactschema");
const allgetroute=async(req,res)=>{
    const data=await contact.find({user_id:req.user.id});
    if(!data){
        res.status(400);
        throw new Error("data not find");
    }
    res.status(201).json(data);
}
const getroute=async(req,res)=>{
    const contacts=await contact.findById(req.params.id)
    if(!contacts)
    {
        console.log("there is no such data")
    }
    res.status(200).json(contacts);
}
const putroute=async(req,res)=>{
    const upcontacts=await contact.findById(req.params.id)
    {
        if(!upcontacts)
        {
            res.status(400);
           throw new Error("contact not found");
        }
        if(upcontacts.user_id.toString()!==req.user.id)
        {
            res.status(403);
            throw new Error("another user can't make changes in another's contact");
        }
    }
    const updatedcontacts=await contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    )
    res.status(201).json(updatedcontacts);
}
const postroute=async(req,res)=>{
    console.log("body is",req.body);
    const{name,email,phone}=req.body;
    if(!name||!email||!phone)
    {
        res.status(400);
        throw new Error("all fields are mandatory");
    }
    const contacts=await contact.create({
        name,
        email,
        phone,
        user_id:req.user.id
    }
    )
    res.status(201).json(contacts);
}
const delroute=async (req,res)=>{
    const dcontacts=await contact.findById(req.params.id)
    if(!dcontacts)
    {
        res.status(400);
        throw new Error("contact not found");
    }
     if(dcontacts.user_id.toString()!==req.user.id)
        {
            res.status(403);
            throw new Error("another user can't make changes in another's contact");
        }
   await contact.findByIdAndDelete(req.params.id);
    res.status(201).json(dcontacts);
}
module.exports={
    getroute,delroute,postroute,putroute,allgetroute
}
