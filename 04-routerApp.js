require('dotenv').config();
const express = require('express');
const morgan=require('morgan');//日志中间件
const cors = require('cors');//允许跨域
const userRouter = require('./04-Router.js'); // 导入用户路由
const rateLimit =require('express-rate-limit');//引入速率限制中间件
const {roleAuth}=require('./middlewares/roleAuth');
const app = express();

//使用环境变量
const PORT=process.env.PORT || 4000;
const JWT_SECRET=process.env.JWT_SECRET;
if(process.env.NODE_ENV==='development')
{
    app.use(morgan('dev'));//开发环境使用简洁日志格式
}


// 1. 手写日志中间件（优化时间格式）
const loggermid = (req, res, next) => {
    // toLocaleString() 包含日期+时分秒，日志更精准
    const time = new Date().toLocaleString(); 
    const method = req.method;
    const url = req.url;
    console.log(`[${time}] ${method} ${url}`);
    next(); // 必须调用，放行请求
};
const apiLimiter=rateLimit({
    windowMs:15*60*1000,//15分钟
    max:100,//每个IP 15分钟内最多100次请求
    message:"请求过于频繁，请稍后再试",
    standardHeaders:true,//返回速率限制信息到响应头
    legacyHeaders:false,// 禁用旧版速率限制头（X-RateLimit-*）
});
const loginLimiter=rateLimit({
    windowMs:15*60*1000,
    max:5,
    message:"登录请求过于频繁，请稍后再试",
});


// 2. 注册基础中间件（顺序合理）
app.use(loggermid); // 日志中间件（最先执行，记录所有请求）
app.use(cors()); // 跨域中间件
app.use(express.json()); // 解析JSON请求体
app.use(express.static('public')); // 静态资源托管 public文件夹下可以直接访问

app.use('/api',apiLimiter);//速率限制中间件，所有/api接口都受限
app.use('/api/user/login',loginLimiter);//登录接口单独限制
// 3. 挂载路由（所有/api接口）
app.use('/api', userRouter);

// 4. 404 中间件（必须放在接口之后，500之前）
app.use((req, res) => {
    res.status(404).json({
        code: 404,
        message: '接口不存在',
        data: null
    });
});

//全局错误异常
// 5. 500 错误处理中间件（最后一个use，4个参数不能少）
const mistake = (err, req, res, next) => {
    // 打印错误堆栈（开发环境调试用，关键！）
    console.error('服务器报错：', err.stack);
  return  res.status(500).json({
        code: 500,
        message: '服务器内部错误，请稍后重试', // 语义清晰
        error: err.message // 开发环境返回错误原因，生产环境可删除
    });
};

app.use(mistake);

// 启动服务（永远在最后）
const server = app.listen(PORT, () => {
    console.log(`服务启动：http://localhost:${PORT}`);
});
server.on('error', (err) => {
    console.error('服务器启动失败：', err);
});