const {fail}=require('../05-respond');
function roleAuth(req,res,next){
    const user=req.user;
    if(!user)    {
        return fail(res,'请先登录',401);
    }   
    if(user.username!=='admin')
    {
        return fail(res,'权限不足',403);
    }

    next();
}
module.exports={roleAuth};
