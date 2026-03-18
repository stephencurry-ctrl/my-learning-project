function success(res,data,message='操作成功')
{
    return res.json({
        code:200,
        data,
        message,
    });
}
function fail(res,message='操作失败',statusCode=400)
{
    return res.status(statusCode).json({
        code:statusCode,
        data:null,
        message,
    });
}
module.exports={success,fail};
