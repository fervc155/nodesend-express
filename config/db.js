const mongoose  = require('mongoose');
require('dotenv').config({path:'variables.env'});

const conectarDB= async()=>{


  try{

    await mongoose.connect(process.env.DB_URL,{
      useNewUrlParser:true,
      useUnifiedTopology:true,
     
    });

    console.log('DB success');

  }catch(error){
    console.log('ERROR DB',error);
    process.exit();
  }
} 

 

module.exports= conectarDB;
