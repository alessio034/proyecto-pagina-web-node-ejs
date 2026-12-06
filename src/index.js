const express = require('express');
const path = require('path');
const routes = require('./routes/index');

const app = express();

// Vistas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Ruta principal
app.get('/', function (req, res) {
  return res.render('index', { titulo: 'Proyecto página web' });
});

// Resto de rutas
app.use('/', routes);

// Levantar servidor
app.listen(3000, function () {
  console.log('Servidor iniciado en http://127.0.0.1:3000');
});