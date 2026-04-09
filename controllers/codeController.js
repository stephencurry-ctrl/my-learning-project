const redis=require('../redis/db.js');
const {success,fail}=require('../05-respond.js');
//发送验证码 5分钟内有效
async function SendCode(req,res) 
{
    const {phone}=req.body;
    if(!phone)return fail(res,'手机号不能为空');
    const code=Math.floor(100000+Math.random()*900000).toString();
    await redis.set(`code:${phone}`,code,'EX',300);
    console.log(`发送验证码到:${phone},验证码:${code}`);
    return success(res,{code},'验证码发送成功');
}

//验证验证码
async function verifyCode(req,res)
{
    const {phone,code}=req.body;
    if(!phone||!code)return fail(res,'参数不足！');
    const storeCode=await redis.get(`code:${phone}`);
if(!storeCode||storeCode!==code)return fail(res,'验证码错误或者过期');
await redis.del(`code:${phone}`);
return success(res,null,'验证码验证成功');
}
module.exports={
    SendCode,
    verifyCode,
};