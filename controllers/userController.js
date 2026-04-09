const { success, fail } = require('../05-respond');
const {encryptPassword,comparePassword}=require('../utils/password');
const {validateUserParams}=require('../middlewares/validateUser');
const jwt=require('jsonwebtoken');
const secret=process.env.JWT_SECRET || 'dev-secret';
const userService = require('../services/userService');
const multer=require('multer');
const redis=require('../redis/db.js');
const pool=require('../mysql/db');
const upload=multer({dest:'test/'});//配置上传文件的存储路径，上传的文件会被保存在test文件夹下，文件名会被自动生成一个随机字符串，原始文件扩展名会被保留  
/*async function getUsers(req, res, next) {
  try {
    const { username } = req.query;
    const users = userService.listUsers({ username });
    return success(res, users, username ? `查询${username}成功` : '查询所有用户成功');
  } catch (err) {
    next(err);
  }
}*/
async function getUsers(req,res,next)
{
    try{
        const {username}=req.query;
        const users=await userService.listUsers({username});//如果没有username就返回所有用户，有就返回对应的用户数组
        return success(res,users,username?`查询${username}成功`:'查询所有用户成功');
    }catch(err)
    {
        next(err);
    }
}
async function getUser(req, res, next) {
  try {
    const id = Number(req.params.id);
    const user =await userService.getUserById(id);
    if (!user) return fail(res, '查询失败，不存在该用户', 400);
    return success(res, user, '查询单个用户成功');
  } catch (err) {
    next(err);
  }
}

async function updateUser(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { username, password } = req.body;
    if (!username && !password) return fail(res, '请传入需要修改的字段', 400);
    if (password && password.length < 6) return fail(res, '密码长度不能小于6', 400);
    const user =await userService.updateUserById(id, { username, password });//用service层的函数进行跟更新，返fai
    if (!user) return fail(res, '未找到该用户，修改失败', 404);
    return success(res, user, '修改成功');
  } catch (err) {
    next(err);
  }
}

async function deleteUser(req, res, next) {
  try {
    const id = Number(req.params.id);
    const user =await userService.deleteUserById(id);
    if (!user) return fail(res, '未找到该用户', 404)
        
    return success(res, user, '删除成功');
  } catch (err) {
    next(err);
  }
}
//登录接口，验证用户名和密码，成功返回token，失败返回错误信息
async function login(req, res, next) {
  try {
    const { username, password } = req.body;
    if (!username || !password) return fail(res, '用户名或者密码不能为空', 400);

    const user = await userService.login(username, password);
    if (!user) return fail(res, '用户名或密码错误', 401);

    const token = jwt.sign({ id: user.id, username: user.username }, secret, { expiresIn: '1h' });
    await redis.set(`token:${user.id}`,token,'EX',3600);//将token存储在redis中，设置过期时间为1小时，key为token:id，value为token
    return success(res, { token }, '登录成功');
  } catch (err) {
    next(err);
  }
}
async function logout(req,res,next)
{
  try{
    //前端只需要删除token就可以了，后端不需要做什么操作，如果需要做操作可以在这里实现
    await redis.del(`token:${req.user.id}`);
    return success(res,null,'退出登录成功');
  }
  catch(err)
  {
    next(err);
  }
}

//只有登录成功后才能访问这个接口，所以需要验证token，验证通过后就可以获取用户信息
async function profile(req,res,next)
{
try{
    const userId=req.user.id;
    const user=await userService.getUserById(userId);
    if(!user)return fail(res,'用户不存在',404);
    return success(res,user,'获取用户信息成功');
}
catch(err)
{
    next(err);
}
}
async function register(req,res,next)
{
 /* try{
    const {username,password}=req.body; 

    if(!username||!password)return fail(res,'用户名或者密码不能为空',400);
    if(password.length<6)return fail(res,'密码长度不能小于6',400);
    const existingUser=await userService.getUserByUsername(username);
    if(existingUser)return fail(res,'用户名已经存在',400); 
    //const hashPassword= encryptPassword(password); 在service层再加密

    const newUser=await userService.registerUser(username,password);
    return success(res,{id:newUser.id,username:newUser.username},'注册成功');
  }
  catch(err){
    next(err);
  }*/
 try{
  const {username,password}=req.body;
  if(!username||!password) return fail(res,'用户名或者密码不能为空',400);
  const newUser=await userService.registerUser(username,password);
  return success(res,{id:newUser.id,username:newUser.username},'注册成功');
 }
 catch(err)
 {
  next(err);
 }
}

module.exports = {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  login,
  profile,
  register,
};