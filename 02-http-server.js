const http=require('http');
const server=http.createServer((req,res)=>{
    res.setHeader('Content-Type','application/json');
    console.log(`请求方法：${req.method},请求url：${req.url}`,)
    if(req.url=='/'){
        res.statusCode=200;
        res.end(JSON.stringify({
        code:200,
        message:'首页',
        data:{
            title:"welcome to the core",
            content:"this is the main content",
        }
        }));
    }else if(req.url=='/about')
    {
        res.statusCode=200;
        res.end(JSON.stringify({
            code:200,
            message:"分页",
            data:{
                title:"about us",
                content:"this is a learing type"
            }
        }));
    }
    else 
    {
        res.statusCode=404;
        res.end(JSON.stringify({
            code:404,
            message:"lose", 
        }));
    }
});
server.listen(3000,()=>{
    console.log("端口3000已经启动");
})
/*
// 02-http-server.js
// 1. 导入 Node.js 内置 http 模块
const http = require('http');

// 2. 创建服务器
const server = http.createServer((req, res) => {
  // req: 请求对象（包含浏览器发来的信息：URL、方法等）
  // res: 响应对象（用来给浏览器返回数据）

  // 2.1 设置响应头：告诉浏览器返回的是 JSON 格式
  res.setHeader('Content-Type', 'application/json');
  // 2.2 设置响应状态码：200 表示成功
  res.statusCode = 200;

  // 2.3 准备要返回的 JSON 数据
  const responseData = {
    code: 200,
    message: "请求成功",
    data: {
      name: "Node.js 学习",
      day: 2,
      content: "http 模块接口开发"
    }
  };

  // 2.4 结束响应，并返回 JSON 字符串
  res.end(JSON.stringify(responseData));
});

// 3. 启动服务器，监听 3000 端口
server.listen(3000, () => {
  console.log('服务器已启动：http://localhost:3000');
});
*/ 