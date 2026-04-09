const pool=require('../mysql/db.js');
//做文章增删改查的接口 目前是service层
async function createArticles(title,content,authorId)
{
    let sql='insert into articles(title,content,author_Id) values(?,?,?)';
    const [data]=await pool.query(sql,[title,content,authorId]);
    return {id:data.insertId,title,content,author_id:authorId};
}
async function getArticleById(id)
{
    let sql='select * from articles where id=?';
    const [result]=await pool.query(sql,[id]);
    return result[0];
}
async function getArticles({page=1,pageSize=10,keyword=''})
{
    const offset=(page-1)*pageSize;
    let sql='select * from articles where title like ? order by created_at desc limit ? offset ? ';
    const [rows]=await pool.query(sql,[`%${keyword}%`,pageSize,offset]);
    const [CountRows]=await pool.query('select count(*) as total from articles where title like ?',[`%${keyword}%`]
    );
    return {
        list:rows,
        total:CountRows[0].total,
        page,
        pageSize,
    };
}
async function updateArticles(id,title,content,authorId)
{
    let sql='update articles set title=?,content=? where id=? and author_Id=?';
    const [result]=await pool.query(sql,[title,content,id,authorId]);
    return result.affectedRows>0;

}
async function deleteArticles(id,authorId)
{
    let sql='delete from articles where id=? and author_Id=?';
    const [result]=await pool.query(sql,[id,authorId]);
    return result.affectedRows>0;
}
module.exports={
    createArticles,
    getArticleById,
    getArticles,
    updateArticles,
    deleteArticles,
};