const multer = require('multer');
const shortid = require('shortid'); 
const fs = require('fs'); 



exports.subirArchivo = async (req,res)=>{
  
  const configuracionMulter ={
    limits : {fileSize: ((req.usuario)? (10 * 1024 * 1024): (1*1024*1024)) },
    storage : fileStorage =  multer.diskStorage({
      destination:(req,file,cb)=>{
        cb(null,__dirname+"/../uploads");
      },
      filename:(req,file,cb)=>{
        const og = file.originalname;
        const extension = og.substring(og.lastIndexOf(','),og.length);
        cb(null,`${shortid.generate()}${extension}`);
      }
    })
  }

  const upload = multer(configuracionMulter).single('archivo');



  upload(req,res, async (error)=>{
    if (error) {
      res.json({archivo:req.file.filename})
    }
    else{
      return next();
    }
  })
}

exports.delete = async (req,res)=>{
  try{
    fs.unlinkSync(__dirname+`/../uploads/${req.archivo}`)

  }catch(error){
    
  }
}