const Usuario = require('../models/usuario');
const bcrypt = require('bcrypt');
const {validationResult} = require('express-validator');

exports.nuevoUsuario = async(req,res,next)=>{




  const errores = validationResult(req);


  if(!errores.isEmpty()){
    return res.status(400).json({errores:errores.array()})
  }

    res.send(req.body);
  return;
  
  let usuarioExiste = await Usuario.findOne(req.body.email);

  if(usuarioExiste){
   
    
    return res.status(401).json({msg:'El usuario ya existe'});
  }
  const usuario = await new Usuario(req.body);
  const salt = await bcrypt.genSalt(10);
  usuario.password = await bcrypt.hash(req.body.password,salt);

  try{
    await usuario.save();
    
    
    return res.status(200).json(usuario);
  }
  catch(error){
  
  
  return res.status(500).json({msg:error});
  }

}