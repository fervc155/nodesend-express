const express = require('express');
const router =express.Router(); 
const archivosController = require('../controllers/archivosController');
const {check} = require('express-validator');
const auth = require('../middleware/auth'); 
const multer = require('multer'); 
const upload = multer({dest:'./uploads/'});


router.post('/',auth,upload.single('archivo'),archivosController.subirArchivo);


module.exports=router;
