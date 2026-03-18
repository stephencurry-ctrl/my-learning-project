const express=require('express');
const fs=require('fs');
const path=require('path');
const filepath=path.join(__dirname,'./users.json');
function readUsers()
{
    try{
        const data=fs.readFileSync(filepath,'utf-8');
        return JSON.parse(data);
    }
    catch(error){
        console.error('读入用户失败', error);
        return [];
    }
}
function writeUsers(users)
{
    try{
    fs.writeFileSync(filepath,JSON.stringify(users,null,2),'utf-8');
    return true;}
    catch(error){
        console.error('写入用户失败');
        return false;
    }
}

module.exports={readUsers,writeUsers};
