const express = require('express');
const {auth}=require('./middlewares/auth');
const {roleAuth}=require('./middlewares/roleAuth');
const articleController=require('./controllers/articlesController');
const codeController=require('./controllers/codeController');
const commentController=require('./controllers/commentController');
const {rateLimit}=require('./middlewares/rateLimit');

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

// ======================
// 用户相关接口（你原来的，完全不动）
// ======================
router.post('/user/login', validateUserParams, login);
router.get('/user/profile',auth,profile);
router.get('/user/admin',auth,roleAuth,getUsers);
router.post('/user/register', validateUserParams, register);
router.get('/user', getUsers);
router.get('/user/:id', getUser);
router.put('/user/:id',auth,roleAuth,updateUser);
router.delete('/user/:id',auth,roleAuth,deleteUser);

// ======================
// 文章相关接口（我帮你插在这里，最规范、最合理）
// ======================

// 公开接口（不需要登录）
router.get('/article/:id', articleController.getArticle);
router.get('/articles', articleController.getArticles);

// 需要登录的接口
router.post('/article', auth, articleController.createArticles);
router.put('/article/:id', auth, articleController.updateArticle);
router.delete('/article/:id', auth, articleController.deleteArticle);
router.post('/code/send',rateLimit(600000,10),codeController.SendCode);
router.post('/code/verify',codeController.verifyCode);
router.post('/comment',auth,commentController.createComment);
router.get('/comments/:articleId',commentController.getComments);
router.delete('/comment/:id',auth,commentController.deleteComment);
module.exports = router;                                                                                                                                                                                                                                                                                                                                                                              
