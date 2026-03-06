const express = require('express');
const router =express.Router(); 
const enlacesController = require('../controllers/enlacesController');
const {check} = require('express-validator');
const auth = require('../middleware/auth'); 
const archivosController = require('../controllers/archivosController'); 



router.post('',[
  check('nombre','sube un archivo').not().isEmpty(),
  check('nombre_original','sube un archivo').not().isEmpty(),

  ],enlacesController.nuevoEnlace);

router.get('/:url',enlacesController.obtenerEnlace,archivosController.delete);

module.exports=router;
