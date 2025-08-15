const mongoose=require("mongoose");
const connect=async()=>{
    try{
         const db=await mongoose.connect("mongodb://127.0.0.1:27017/contact");
         console.log("hello database");
    }
    catch(err){
        console.log("error is there",err)
    }
}
 module.exports = connect;
