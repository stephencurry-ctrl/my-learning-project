const {encryptPassword,comparePassword}=require('../utils/password');
const {readUsers,writeUsers}=require('../05-db');

const password1=encryptPassword("123456");
const password2=encryptPassword("345678");
const users=readUsers();
users[0].password=password1;
users[1].password=password2;
writeUsers(users);
console.log('用户列表',users);
console.log('验证密码1',comparePassword("123456",users[0].password));
console.log('验证密码2',comparePassword("345678",users[1].password));

