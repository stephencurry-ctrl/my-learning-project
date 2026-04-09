const redis=require('../redis/db.js');
const {fail}=require('../05-respond.js');
function rateLimit(windowMs=60000,max=5)
{
    return async (req,res,next)=>{
        const key=`rate:${req.ip},${req.path}`;
        //用户ip加接口路径作为key 区分不同用户
        try{
            const currentCount=await redis.incr(key);
            if(currentCount==1)
            {
                await redis.pexpire(key,windowMs);
            }
            if(currentCount>max)
            {
                return fail(res,'请求过于频繁',429);
            }
            next();
        }
        catch(err)
        {
            console.log("限流中间件错误");
            next(err);
        }
    }
}
module.exports={rateLimit};