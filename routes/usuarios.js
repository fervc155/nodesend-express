const express = require('express');
const usuarios =express.Router(); 
const usuarioController = require('../controllers/usuarioController');
const {check} = require('express-validator');

usuarios.post('/',[ 

  check('nombre','El nombr es obligatorio').not().isEmpty(),
  check('email','El email es obligatorio').isEmail(),
  check('password','El password es obligatorio').not().isEmpty(),
  check('password','El password es de 6 caracteres').isLength({min:6}),


], usuarioController.nuevoUsuario);


module.exports = ()=>  usuarios;