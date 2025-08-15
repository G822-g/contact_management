const mongoose=require("mongoose");
const userschema=mongoose.Schema({
    name:{
        type:String,
        required:[true,"enter user name"]
    },
    email:{
        type:String,
       required:[true,"enter email"]
    },
    password:{
        type:String,
        required:[true,"enter user password"]
    }
});
module.exports=mongoose.model("uschema",userschema);