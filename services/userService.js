//const { readUsers, writeUsers } = require('../05-db');
const {readUsers,writeUsers}=require('../05-db');
const {encryptPassword,comparePassword}=require('../utils/password');
function listUsers({ username } = {}) {
  const users = readUsers();
  if (!username) return users;
  return users.filter(item => item.username === username);//如果传了username就过滤出对应的用户，否则返回所有用户
}

function getUserById(id) {
  const users = readUsers();
  return users.find(item => item.id === id);//根据id查找用户，找不到返回undefined
}
function getUserByUsername(username)
{
  const users=readUsers();
  return users.find(item=>item.username===username);
}
function updateUserById(id, { username, password }) {
  const users = readUsers();
  const index = users.findIndex(item => item.id === id);
  if (index === -1) return null;
  if (username) users[index].username = username;
  if (password) users[index].password = encryptPassword(password);

  writeUsers(users);
  return users[index];
}

function deleteUserById(id) {
  const users = readUsers();
  const index=users.findIndex(item=>item.id==id);

  if (index === -1) return null;

  const [removed]=users.splice(index,1);
  
  writeUsers(users);
  return removed;//修改，在controll层返回状态码
}


function login(username, password) {
  const users = readUsers();
  const user=users.find(item=>item.username===username);
  if(!user||!comparePassword(password,user.password))
  {
    return null;
  }
  else{
    return user;
  }
}
function registerUser(username,HashPassword)
{
  const users=readUsers();
  const id=users.length?users[users.length-1].id+1:1;
  const newUser={id,username,password:HashPassword};//只存加密密码，不存储明文密码
  users.push(newUser);
  writeUsers(users);
  return newUser;
}

module.exports = {
  listUsers,
  getUserById,
  getUserByUsername,
  updateUserById,
  deleteUserById,
  login,
  registerUser,
};