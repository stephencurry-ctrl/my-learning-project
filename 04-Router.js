const express = require('express');
const {auth}=require('./middlewares/auth');
const {roleAuth}=require('./middlewares/roleAuth');

const router = express.Router();
const {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  login,
  profile,
  register,
} = require('./controllers/userController');
const { validateUserParams } = require('./middlewares/validateUser');

router.post('/user/login', validateUserParams, login);//登录接口加上参数校验中间件
router.get('/user/profile',auth,profile);//获取用户信息接口加上auth中间件，验证token
router.get('/user/admin',auth,roleAuth,getUsers);
router.post('/user/register', validateUserParams, register);//注册接口加上参数校验中间件
router.get('/user', getUsers);
router.get('/user/:id', getUser);
router.put('/user/:id',auth,roleAuth,updateUser);
router.delete('/user/:id',auth,roleAuth,deleteUser);//只有管理员才能删除用

module.exports = router;                                                                                                                                                                                                                                                                                                                                                                              
