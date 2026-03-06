const express = require('express');
const conectarDB = require('./config/db');
const usuariosRouter = require('./routes/usuarios');
const bodyParser = require('body-parser');
const app = express();
const cors = require('cors'); 





conectarDB();

const opsCors = {
  origin:'http://localhost:3000/'
}

app.use(cors(opsCors));

const port = process.env.PORT || 4000;

// Habilitar leer los valores de un body

// configure the app to use bodyParser()
app.use(express.json());
//sapp.use(bodyParser.urlencoded({extended:true}));

app.use('/api/usuarios',usuariosRouter());
app.use('/api/auth',require('./routes/auth'));
app.use('/api/auth',require('./routes/enlaces'));
app.use('/api/auth',require('./routes/archivos'));
 
 
app.listen(port,'0.0.0.0',()=>{
  console.log("SERVER IS RUNING");
})