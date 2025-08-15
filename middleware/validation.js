require('dotenv').config();
const jwt=require("jsonwebtoken");
const validation=((req,res,next)=>{
let token;
let authheadear=req.headers.authorization||req.headers.Authorization;
if(authheadear&&authheadear.startsWith("Bearer "))
{
token=authheadear.split(' ')[1];
if(!token)
{
    res.status(401);
    throw new Error("user not valid or user has no token");
}
else{
    jwt.verify(token,"gayatri123",(err,decode)=>{
if(err)
{
    res.status(400)
    throw new Error("user is not authorized");
}
else{
    req.user=decode.User;
    next();
}
})
}
}
else{
     res.status(401);
    throw new Error("user not valid or user has no token");
}
})

module.exports=validation;