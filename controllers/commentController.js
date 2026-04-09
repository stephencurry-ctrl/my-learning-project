require('dotenv').config();
const {success,fail}=require('../05-respond.js');
const redis=require('../redis/db.js');
const commentService=require('../services/commentService.js');

async function createComment(req,res)
{
    const {articleId,content}=req.body;
    const userId=req.user.id;
    if(!articleId||!content)return fail(res,'文章id或者评论内容不能为空');
    try {
        const comment=await commentService.createComment(articleId,content,userId);
        if(!comment)return fail(res,'文章不存在或者用户不存在');
        return success(res,comment,'评论创建成功');
    } catch (error) {
        console.error(error);
        return fail(res,'创建评论失败，请稍后重试',500);
    }
}

async function getComments(req,res)
{
    const {articleId}=req.params;
    try {
        const comments=await commentService.getCommentsByArticleId(articleId);
        if(!comments)return fail(res,'文章不存在');
        return success(res,comments,'查询评论成功');
    } catch (error) {
        console.error(error);
        return fail(res,'查询评论失败，请稍后重试',500);
    }
}

async function deleteComment(req,res)
{
    const {id}=req.params;
    const userId=req.user.id;
    try {
        const ok=await commentService.deleteComment(id,userId);
        if(!ok)return fail(res,'删除失败，可能是评论不存在或者没有权限');
        return success(res,null,'删除成功');
    } catch (error) {
        console.error(error);
        return fail(res,'删除评论失败，请稍后重试',500);
    }
}

module.exports={
    createComment,
    getComments,
    deleteComment,
};