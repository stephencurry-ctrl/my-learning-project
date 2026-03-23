const jwt=require('jsonwebtoken');//jwt:header
//  payload
//  signature
const secret=process.env.JWT_SECRET;//jwt密钥，实际项目中应该使用更复杂的字符串，并且保存在安全的地方
async function auth(req,res,next)
{
    const header=req.headers.authorization;
    if(!header)
    {
        return res.status(401).json({
            code:401,
            data:null,
            message:'请提供token',
        });
    }
    if(!header.startsWith('Bearer'))
    {
        return res.status(401).json({
            code:401,
            data:null,
            message:'请提供正确的token',
        })
    }

    const token=header.split(' ')[1];
    try{
        const payload=jwt.verify(token,secret);
        req.user=payload;
        next();
    }
    catch(err)
    {
        return res.status(401).json({
            code:401,
            data:null,
            message:'无效的token',
        });
    }
}
/*async function auth(req,res,next)
{
    const header=req.headers.authorization;
    if(!header||!header.startsWith('Bearer'))
    {
        return res.status(401).json({
            code:401,
            data:null,
            message:'请提供token',
        });
    }
    const token=header.split(' ')[1];
    try{
        const payload=jwt.verify(token,secret);
        req.user=payload;
        next();
    }
    catch(err)
    {
        return res.status(401).json({
            code:401,
            data:null,
            message:'无效的token',
        });
    }
}*/
module.exports={auth};
/*app.get('/api/user/:id',(req,res)=>{
    const id=Number(req.params.id);
    const user=users.find(item=>item.id==id);*/