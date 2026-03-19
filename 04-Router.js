const express = require('express');
const {auth}=require('./middlewares/auth');
const router = express.Router();
const {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  login,
  profile,
} = require('./controllers/userController');
const { validateUserParams } = require('./middlewares/validateUser');

router.post('/user/login', validateUserParams, login);//登录接口加上参数校验中间件
router.get('/user/profile',auth,profile);
router.get('/user', getUsers);
router.get('/user/:id', getUser);
router.put('/user/:id', updateUser);
router.delete('/user/:id', deleteUser);

module.exports = router;                                                                                                                                                                                                                                                                                                                                                                              
