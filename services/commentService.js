const pool=require('../mysql/db.js');
const articleService=require('./articlesService.js');
const userService=require('./userService.js');

async function createComment(articleId,content,userId)
{
    const article=await articleService.getArticleById(articleId);
    if(!article)return null;
    const user=await userService.getUserById(userId);
    if(!user)return null;
    const sql='insert into comments (article_id,content,user_id) values(?,?,?) ';
    const [result]=await pool.query(sql,[articleId,content,userId]);
    return {id:result.insertId,article_id:articleId,content,user_id:userId};
}

async function getCommentsByArticleId(articleId)
{
    const sql='select * from comments where article_id=? order by created_at desc';
    const article=await articleService.getArticleById(articleId);
    if(!article)return null;
    const [result]=await pool.query(sql,[articleId]);
    return result;
}

async function deleteComment(id,userId)
{
    const sql1='select * from comments where id=?';
    const [rows]=await pool.query(sql1,[id]);
    if(rows.length==0)return false;
    const comment=rows[0];
    const article=await articleService.getArticleById(comment.article_id);
    if(!article)return false;
    if(comment.user_id!==userId&&article.author_id!==userId)return false;//只有评论作者或者文章作者可以删除评论
    const sql='delete from comments where id=? and user_id=?';
    const [result]=await pool.query(sql,[id,userId]);
    return result.affectedRows>0;
}

module.exports={
    createComment,
    getCommentsByArticleId,
    deleteComment,
};