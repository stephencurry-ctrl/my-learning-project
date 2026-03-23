const bcryptjs=require('bcryptjs');
function encryptPassword(password)
{
const salt=bcryptjs.genSaltSync(10);//生成盐，参数10表示生成的盐的复杂度，数值越大越安全但也越慢
return bcryptjs.hashSync(password,salt);//对密码进行加密，返回加密后的密码字符串
}

function comparePassword(PlainPassword,HashPassword)
{
    return bcryptjs.compareSync(PlainPassword,HashPassword);//比较明文密码和加密后的密码是否匹配，返回true或false
}
module.exports={encryptPassword,comparePassword};
 