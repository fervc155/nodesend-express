const Usuario = require('./../models/usuario'); 
const bcrypt = require('bcrypt'); 
const jwt = require('jsonwebtoken'); 
const validationResult = require('express-validator');

exports.autenticarUsuario = async (req,res,next)=>{

  const errores = validationResult(req);
  if(!errores.isEmpty()){
    return res.status(400).json({errores:errores.array()})
  }
  
  const {email,password} = req.body;
  const usuario = await Usuario.findOne({email});

  if(!usuario){
    res.status(401).json({msg:'No existe ese usuario'});
    return next();
  }


  if(!bcrypt.compareSync(password,usuario.password)){

    
    res.status(401).json({msg:'password incorrecta'});
    return next();
  }

  const jwt = jwt.sign({
    id:usuario._id,
    nombre:usuario.nombre
  },'SECRET',{
    expiresIn:'8h',
  });


}


exports.usuarioAutenticado = (req,res,next)=>{
  res.json({usuario:req.usuario});
}

