//const { readUsers, writeUsers } = require('../05-db');
const {readUsers,writeUsers}=require('../05-db');
function listUsers({ username } = {}) {
  const users = readUsers();
  if (!username) return users;
  return users.filter(item => item.username === username);//如果传了username就过滤出对应的用户，否则返回所有用户
}

function getUserById(id) {
  const users = readUsers();
  return users.find(item => item.id === id);//根据id查找用户，找不到返回undefined
}

function updateUserById(id, { username, password }) {
  const users = readUsers();
  const index = users.findIndex(item => item.id === id);
  if (index === -1) return null;
  if (username) users[index].username = username;
  if (password) users[index].password = password;

  writeUsers(users);
  return users[index];
}

function deleteUserById(id) {
  const users = readUsers();
  const index=users.findIndex(item=>item.id==id);

  if (index === -1) return null;

  const [removed]=users.splice(index,1);
  
  writeUsers(users);
  return removed;
}

function login(username, password) {
  const users = readUsers();
  return users.find(user => user.username === username && user.password === password);
}

module.exports = {
  listUsers,
  getUserById,
  updateUserById,
  deleteUserById,
  login,
};