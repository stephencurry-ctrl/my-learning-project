const Redis=require('ioredis');
require('dotenv').config();
const redis=new Redis({
    host:process.env.REDIS_HOST,
    port:process.env.REDIS_PORT,
});
redis.on('error',(err)=>{
    console.error('Redis连接错误:',err);
});
redis.on('connect',()=>{
    console.log('Redis连接成功');
});
module.exports=redis;
