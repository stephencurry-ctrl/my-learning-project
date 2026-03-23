const  validateUserParams=(req,res,next)=>{
    const {username,password}=req.body;
    if(!username)
    {
        return res.status(400).json({
            code:400,
            message:'用户名不能为空',
            data:null,
        });
    }
    if(!password||password.length<6)
    {
        return res.status(400).json({
            code:400,
            message:'密码不能为空或者小于6位',
            data:null,
        });
    }
    next();
    
};
module.exports={validateUserParams};