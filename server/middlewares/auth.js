import jwt from 'jsonwebtoken'

const userAuth =async(req,res,next)=>{
    const {token}=req.headers;
    if(!token){
        return res.json({success:false,message:'Not Authorized'})


    }
try{
    const tokenDecode=jwt.verify(token,process.env.JWT_SECRET);
    if(tokenDecode.id){
        req.userId=tokenDecode.id;
        return next(); 
    }else{
        return res.json({success:false,message:'Not Authorized'})

    }
}
    catch(error){
        res.json({sucess:false,message:error.message});


    }




}
export default userAuth;
