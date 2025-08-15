const mongoose=require("mongoose");
const contact=mongoose.Schema({
    user_id:{
      type:mongoose.Schema.Types.ObjectId,
      required:true,
      ref:"user"
    },
    name:{
        type:String,
        required:[true,"please enter your name"]
    },
    email:{
        type:String,
        required:[true,"enter your email"]
    },
    phone:{
        type:Number,
        required:[true,"enter your phone number"]
    }
});
module.exports=mongoose.model("contactschema",contact);