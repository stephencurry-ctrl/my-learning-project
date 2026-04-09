const jwt=require('jsonwebtoken');//jwt:header
//  payload
//  signature
const redis=require('../redis/db.js');
const {success,fail}=require('../05-respond.js');
require('dotenv').config();

const secret=process.env.JWT_SECRET || 'dev-secret';//jwt密钥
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
        const decoded=jwt.verify(token,secret);
        const storeToken=await redis.get(`token:${decoded.id}`);
        if(!storeToken||storeToken!==token){
            return res.status(401).json({
                code:401,
                data:null,
                message:'token无效或者已经过期',
            });
        }
        req.user=decoded;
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