const express = require('express');
const cors = require('cors');//允许跨域
const userRouter = require('./04-Router.js'); // 导入用户路由


const app = express();

// 1. 手写日志中间件（优化时间格式）
const loggermid = (req, res, next) => {
    // toLocaleString() 包含日期+时分秒，日志更精准
    const time = new Date().toLocaleString(); 
    const method = req.method;
    const url = req.url;
    console.log(`[${time}] ${method} ${url}`);
    next(); // 必须调用，放行请求
};

// 2. 注册基础中间件（顺序合理）
app.use(loggermid); // 日志中间件（最先执行，记录所有请求）
app.use(cors()); // 跨域中间件
app.use(express.json()); // 解析JSON请求体
app.use(express.static('public')); // 静态资源托管 public文件夹下可以直接访问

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
app.listen(4000, () => {
    console.log('服务启动：http://localhost:4000');
});