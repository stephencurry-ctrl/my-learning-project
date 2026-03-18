const express = require('express');
const app = express();
const cors=require('cors');
app.use(cors());

// 1. 修正：解析JSON必须加()，否则是传函数引用，不是执行函数
app.use(express.json()); 

// 2. 补充：日志中间件（练习要求）
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleString()}] ${req.method} ${req.url}`);
  next(); // 必须调用next，否则请求卡住
});

// 模拟用户数据
const users = [
  { id: 1, name: '张三', age: 20, username: 'zhangsan', password: '123456' },
  { id: 2, name: '李四', age: 22, username: 'lisi', password: '654321' }
];

// 3. 接口1：查询所有用户（修正路径：/api/user，不是/api/use）
app.get('/api/user', (req, res) => {
  // 先判断是否有query参数name，有则过滤，无则返回所有
  const { name } = req.query;
  let result = users;
  if (name) {
    result = users.filter(item => item.name === name);
  }
  res.json({
    code: 200,
    message: name ? `查询${name}成功` : '查询所有用户成功',
    data: result
  });
});

// 4. 接口2：根据id查询用户（修正路径：加/，且补充逻辑）
/*app.get('/api/user/:id', (req, res) => {
  const id = Number(req.params.id); // 转数字（params默认是字符串）
  const user = users.find(item => item.id === id);
  if (user) {
    res.json({
      code: 200,
      message: '查询单个用户成功',
      data: user
    });
  } else {
    res.json({
      code: 400,
      message: '用户不存在',
      data: null
    });
  }
});*/
app.get('/api/user/:id',(req,res)=>{
    const id=Number(req.params.id);
    const user=users.find(item=>item.id==id);
    if(user)
    {
        res.json({
            code:200,
            message:'查询用户成功',
            data:user
        });
    }else{
        res.json({
            code:200,
            message:'用户不存在',
            data:null,
        });
    }
});

// 5. 接口3：用户登录（修正路径+body引用，补充登录逻辑）
app.post('/api/user/login', (req, res) => {
  // 修正：必须加req.，否则body未定义
  const { username, password } = req.body; 
  const user = users.find(item => item.username === username && item.password === password);
  if (user) {
    // 登录成功：隐藏密码，返回用户信息
    const { password, ...userInfo } = user;
    res.json({
      code: 200,
      message: '登录成功',
      data: userInfo
    });
  } else {
    res.status(400).json({
      code: 400,
      message: '用户名或密码错误',
      data: null
    });
  }
});

// 6. 修正：404中间件必须放在所有接口后面，参数顺序req在前
app.use((req, res) => {
  res.status(404).json({
    code: 404,
    message: '接口不存在',
    data: null
  });
});

// 7. 修正：500错误中间件必须放在最后，参数顺序err, req, res, next
app.use((err, req, res, next) => {
  console.error('服务器错误：', err.stack);
  res.status(500).json({
    code: 500,
    message: '服务器出现故障',
    error: err.message,
    data: null
  });
});

// 启动服务
app.listen(3000, () => {
  console.log('服务启动：http://localhost:3000');
});