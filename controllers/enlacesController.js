const Enlace = require('./../models/enlace'); 
const shortid = require('shortid'); 
const bcrypt = require('bcrypt'); 
const validationResult = require('express-validator');


exports.nuevoEnlace = async (req,res,next)=>{

  const errores = validationResult(req);
  if(!errores.isEmpty()){
    return res.status(400).json({errores:errores.array()})
  }

  const {nombre_original} = req.body;
  const enlace = new Enlace();
  
  if(req.usuario)
  {
    const {password,descargas}= req.body;
    if(descargas){
      enlace.descargas=descargas;

    }
    else
      enlace.descargas=1;


    if(password){
      enlace.password = await bcrypt.hash(bcrypt.genSalt(10), password);

    }
  } else
    enlace.descargas=1;

  
  enlace.url = shortid.generate();
  enlace.nokmbre = shortid.generate();
  enlace.nombre_original= nombre_original;
  enlace.descargas =1; 


  try{
    await enlace.save();
    res.status(201).json({msg:enlace.url});
  }catch(error){
    console.log(error);
  }


}

exports.obtenerEnlace = async (req,res,next)=>{
  const enlace = await Enlace.findOne(req.params.url);

  if(!enlace){
    res.status(404).json({msg:'Ese enlace no existe'});
    return next();
  }

  res.json({archivo:enlace.nombre});


  if(enlace.descargas<2){
    await enlace.delete();
    // await Enlace.findOneAndRemove(req.params.url);
    req.archivo= enlace.nombre;
    next();
    
  } else{
    enlace.descargas--;
    await enlace.save();
  }

}