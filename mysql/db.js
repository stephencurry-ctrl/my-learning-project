const mysql=require('mysql2/promise');
const pool=mysql.createPool({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
    waitForConnections:true,//当连接池没有可用连接时，是否等待连接释放（默认为true）
    connectionLimit:10,//连接池中最大连接数
});
module.exports=pool;//导出连接池对象，其他模块可以通过require('./db')来使用这个连接池对象进行数据库操作