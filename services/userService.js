//const { readUsers, writeUsers } = require('../05-db');
const {readUsers,writeUsers}=require('../05-db');
const {encryptPassword,comparePassword}=require('../utils/password');
const pool=require('../mysql/db');

async function listUsers({ username } = {}) {
/*  const users = readUsers();
  if (!username) return users;
  return users.filter(item => item.username === username);//如果传了username就过滤出对应的用户，否则返回所有用户*/
  let sql='SELECT * FROM users ';
  let params=[];
  if(username){
    sql+='where username=?';
    params.push(username);
  }
  const [rows]=await pool.query(sql,params);
  return rows;
}

async function getUserById(id) {
  /*const users = readUsers();
  return users.find(item => item.id === id);//根据id查找用户，找不到返回undefined*/
  const [rows]=await pool.query('SELECT * FROM users WHERE id = ?', [id]);
  return rows[0]||null;//如果找不到用户，返回null而不是undefined，更明确地表示没有找到
}

async function getUserByUsername(username)
{
  /*const users=readUsers();
  return users.find(item=>item.username===username);
}*/
  const [rows]=await pool.query('SELECT * FROM users WHERE username = ?', [username]);
  return rows[0]||null;
}
async function updateUserById(id, { username, password }) {
 /* const users = readUsers();
  const index = users.findIndex(item => item.id === id);
  if (index === -1) return null;
  if (username) users[index].username = username;
  if (password) users[index].password = encryptPassword(password);

  writeUsers(users);
  return users[index];*/
  const user=await getUserById(id);
  if(!user)return null;
  let sql='UPDATE users SET';
  let params=[];
  let fields=[];
  if(username)
  {
    fields.push('username=?');
    params.push(username);
  }
  if(password)
  {
    fields.push('password=?');
    params.push(encryptPassword(password));
  }
  if(fields.length===0)return user;
  sql+=' '+fields.join(',')+' WHERE id=?';//UPDATE users SET username=?,password=? WHERE id=?
  params.push(id);
  await pool.query(sql,params);
  return getUserById(id);
}

async function deleteUserById(id) {
  /*const users = readUsers();
  const index=users.findIndex(item=>item.id==id);

  if (index === -1) return null;

  const [removed]=users.splice(index,1);
  
  writeUsers(users);
  return removed;//修改，在controll层返回状态码*/
  const user=await getUserById(id);
  if(!user)return null;
  let sql='DELETE FROM users WHERE id=?';
  await pool.query(sql,[id]);
return user;
}


async function login(username, password) {
  const user = await getUserByUsername(username);
  if (!user || !comparePassword(password, user.password)) {
    return null;
  }
  return user;
}
async function registerUser(username,password)
{
  /*const users=readUsers();
  const id=users.length?users[users.length-1].id+1:1;
  const newUser={id,username,password:HashPassword};//只存加密密码，不存储明文密码
  users.push(newUser);
  writeUsers(users);
  return newUser;*/
  const existingUser=await getUserByUsername(username);
  if(existingUser)throw new Error('用户名已经存在');
  if(password.length<6)throw new Error('密码长度不能小于6');
  
  const HashPassword=encryptPassword(password);
  const sql='INSERT INTO users (username,password) VALUES (?,?)';
  const [result]=await pool.query(sql,[username,HashPassword]);
  return {id:result.insertId,username};
}
/*async function uploadAvatar(req,res,next)
{
  try{  
    const userId=req.user.id;
    const file=req.file;
    if(!file)return fail(res,'请上传文件',400); 
    const user=userService.getUserById(userId);
    if(!user)return fail(res,'用户不存在',404);
    user.avatar=file.path;//保存文件路径到用户信息中，实际项目中应该保存到数据库里
    return success(res,{avatar:file.path},'上传头像成功');
  }
  catch(err)
  {
    next(err);
  }
}*/
module.exports = {
  listUsers,
  getUserById,
  getUserByUsername,
  updateUserById,
  deleteUserById,
  login,
  registerUser,
};