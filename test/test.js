/*require('dotenv').config({
  path: require('path').resolve(__dirname, '../.env')
});*/
require('dotenv').config();
const {encryptPassword,comparePassword}=require('../utils/password');
const {readUsers,writeUsers}=require('../05-db.js');
const pool=require('../mysql/db.js');

async function switchPassword()
{
    try{
        const [users]=await pool.query('SELECT id,password FROM users');
        for(let user of users)
        {
            if(user.password.length>=60)continue;
            const hashPassword=encryptPassword(user.password);
            await pool.query('UPDATE users SET password=? where id=?',[hashPassword,user.id]);
            console.log(`User ${user.id} password has been switched to hashPassword`);
        }
        console.log('All user passwords have been switched to hashPassword');
        process.exit(0);
    }
    catch(err)
    {
        console.log('switch password failed',err);
        process.exit(1);
    }
}
switchPassword();
