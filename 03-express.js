const express=require('express');
const cores=require('cors');
const App=express();
App.use(cors());

App.use(express.json());//添加中间件
// 自定义日志中间件：所有请求都会先经过这里
App.use((req, res, next) => {
  // 打印请求时间、方法、URL（方便调试）
  console.log(`[${new Date().toLocaleString()}] ${req.method} ${req.url}`);
  next(); // 必须调用next，否则请求到这就停了，到不了接口
});
App.get('/api/err',(req,res)=>{
    try{
        nofunction();
    }
    catch{
        next(err);
    }
})

App.get('/api/get',(req,res)=>{
    res.send({
        code:200,
        message:'Request successful',
        data:'i m the database of interface',
    })
});

App.get('/api/user',(req,res)=>{
    const {name,age}=req.query;
    res.send({
        code:200,
        message:'Parameter retrieval successful',
        name,
        age
    })
});
App.get('/api/user/:id',(req,res)=>{
    const {id}=req.params;
    res.send({
        code:200,
        message:'successfully obtained the params parameter',
        userId:id,
    })
})
App.post('/api/login',(req,res)=>{
    const {username,password}=req.body;
    res.send({
        code:200,
        message:'Post login successfully',
        username,
        password,
    })
});
App.listen(3001,()=>{
    console.log("The port service has been started http://localhost:3000");
})
App.use((req,res)=>{
    res.status(404).send({
        code:404,
        message:'接口不存在',
    });
});
App.use((err,req,res,next)=>{
    res.status(500).json({
        code:500,
        msg:"服务器错误",
        err:err.message,
        stack:err.stack,
    })
});
