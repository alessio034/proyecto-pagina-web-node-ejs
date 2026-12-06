const express = require('express');
const route = express.Router();

const paginaController = require('../controllers/pagina.controller');

route.get('/productos', paginaController.vistaProductos);
route.get('/contactos', paginaController.vistaContacto);
route.get('/login', paginaController.vistaLogin);

module.exports = route;