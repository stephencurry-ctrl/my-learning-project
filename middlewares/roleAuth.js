const {fail}=require('../05-respond');
function roleAuth(req,res,next){
    const {username}=req.user;
    if(username!=='admin')
    {
        return fail(res,'权限不足',403);
    }
    next();
}
module.exports={roleAuth};
