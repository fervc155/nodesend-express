const jwt = require('jsonwebtoken'); 


module.exports = (req,res,next)=>{
  const authHeader =req.get('Authorization');

  if(!authHeader){
    return;
  }

  const token = authHeader.split(' ')[1];


  try{

    const usuario = jwt.verify(token,'SECRET');
    req.usuario = usuario;

    return next();
  }catch(error){
    


  res.status(400).json({mgs:'JWT No valido'});
    return;

  }
}