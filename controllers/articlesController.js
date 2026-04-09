const articleService=require('../services/articlesService.js');
const {success,fail}=require('../05-respond.js');
const redis=require('../redis/db.js');
//redis 以key value的形式存储数据
//json.stringify()和JSON.parse()是将对象转换为字符串和将字符串转换为对象的函数，常用于缓存数据时将对象存储为字符串格式，取出时再转换回对象格式。
async function createArticles(req,res){
    const {title,content}=req.body;
    const userId=req.user.id;
    if(!title||!content)return fail(res,'题目或者内容不能为空');
    const article=await articleService.createArticles(title,content,userId);
    // 清除文章列表缓存，避免新建文章后列表仍返回旧数据
    const keys=await redis.keys('articles:*');
    if(keys.length>0) await redis.del(...keys);

    return success(res,article,'创建成功');
}
async function getArticle(req,res)
{
    const {id}=req.params;

    //查询缓存，本应该放在service层中
    const cacheKey=`article:${id}`;
    const cacheData=await redis.get(cacheKey);
    if(cacheData)
    {
        return success(res,JSON.parse(cacheData),'查询成功(缓存)');
    }
    //缓存
    const article=await articleService.getArticleById(id);
    if(!article)return fail(res,'文章不存在');
    await redis.set(cacheKey,JSON.stringify(article),'EX',600);//将文章存入缓存10分钟
    return success(res,article);
}
async function getArticles(req,res)
{
    const page = Number(req.query.page) || 1;
    const pageSize = Number(req.query.pageSize) || 10;
    const keyword = req.query.keyword || '';// 修复 keyword 未传时缓存 key 变成 undefined 的问题
    const cacheKey=`articles:${page}:${pageSize}:${keyword}`;
    const cacheData=await redis.get(cacheKey);
    if(cacheData)
    {
        return success(res,JSON.parse(cacheData),'查询成功(缓存)');
    }
    const data=await articleService.getArticles({page,pageSize,keyword});
    await redis.set(cacheKey,JSON.stringify(data),'EX',600);// 将文章列表存入缓存10分钟，仅针对 article 列表数据
    return success(res,data);
}
async function updateArticle(req,res)
{
    const {id}=req.params;
    const {title,content}=req.body;
    const userId=req.user.id;
    const ok=await articleService.updateArticles(id,title,content,userId);
    if(!ok)return fail(res,'修改失败或者无权限');

    // 清除当前文章缓存和文章列表缓存，保证 article 相关数据一致
    await redis.del(`article:${id}`);
    const listKeys=await redis.keys('articles:*');
    if(listKeys.length>0) await redis.del(...listKeys);
    return success(res,null,'修改成功');
}
async function deleteArticle(req,res)
{
    const {id}=req.params;
    const userId=req.user.id;
    const ok=await articleService.deleteArticles(id,userId);
    if(!ok)return fail(res,'删除失败或者无权限');
    // 清除当前文章缓存和文章列表缓存，避免删除后列表仍返回已删除文章
    await redis.del(`article:${id}`);
    const listKeys=await redis.keys('articles:*');
    if(listKeys.length>0) await redis.del(...listKeys);
    return success(res,null,'删除成功');
}
module.exports={
    createArticles,
    getArticle,
    getArticles,
    updateArticle,
    deleteArticle,
};
