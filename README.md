# TecnoFix — Página web monolítica con Node + Express + EJS

Sitio web de una tienda de **reparación de computadoras**, hecho como proyecto de la **Clase 3** del curso Fullstack.
Todo vive en un solo proyecto (monolito): servidor, rutas, controladores y vistas.

![Página de inicio](docs/img/inicio.png)

**Tecnologías:** Node.js · Express 5 · EJS · Tailwind CSS v4 (CDN)

---

## Índice

1. [Requisitos](#requisitos)
2. [Clonar y ejecutar este proyecto](#clonar-y-ejecutar-este-proyecto)
3. [Crear el proyecto desde cero (paso a paso)](#crear-el-proyecto-desde-cero-paso-a-paso)
4. [Estructura y flujo MVC](#estructura-y-flujo-mvc)
5. [Páginas](#páginas)
6. [Compartir el enlace desde VS Code](#compartir-el-enlace-desde-vs-code)
7. [Subir a GitHub](#subir-a-github)
8. [Teoría: monolito vs. microservicios](#teoría-monolito-vs-microservicios)

---

## Requisitos

- [Node.js](https://nodejs.org/) 18 o superior (incluye `npm`)
- [Git](https://git-scm.com/)
- Un editor, por ejemplo [VS Code](https://code.visualstudio.com/)

Comprueba que los tienes:

```bash
node -v
npm -v
git --version
```

---

## Clonar y ejecutar este proyecto

![Clonar y ejecutar](docs/img/clonar.svg)

```bash
git clone https://github.com/alessio034/proyecto-pagina-web-node-ejs.git
cd proyecto-pagina-web-node-ejs
npm install      # descarga node_modules (no se sube a GitHub)
npm run dev
```

Abre **http://127.0.0.1:3000** en el navegador. Para detener el servidor: **Ctrl + C**.

| Ruta | Vista |
|---|---|
| `/` | `views/index.ejs` |
| `/productos` | `views/productos.ejs` |
| `/contactos` | `views/miscontactos.ejs` |
| `/login` | `views/login.ejs` |

---

## Crear el proyecto desde cero (paso a paso)

Resumen visual de todos los comandos:

![Instalación paso a paso](docs/img/instalacion.svg)

### 1. Crear la carpeta y `package.json`

```bash
mkdir pagina-web
cd pagina-web
npm init --yes        # crea package.json aceptando todo por defecto
code .                # abre VS Code en la carpeta
```

### 2. Instalar Express y levantar el servidor

```bash
npm install express   # crea node_modules/ y package-lock.json
```

Crea la carpeta `src/` y dentro `src/index.js`:

```js
const express = require('express');
const app = express();

app.listen(3000, function () {
  console.log('Servidor iniciado en http://127.0.0.1:3000');
});
```

```bash
node src/index.js
```

Si abres http://127.0.0.1:3000 verás **"Cannot GET /"**: es normal, todavía no hay rutas.

### 3. Script `npm run dev`

En `package.json`, dentro de `"scripts"`, reemplaza `"test"` por:

```json
"scripts": {
  "dev": "node src/index.js"
}
```

Ahora basta con:

```bash
npm run dev
```

> **Datos útiles**
> - Puedes agregar más scripts (`"start"`, o uno con tu nombre: `"cisco": "npm run dev"` → `npm run cisco`). Ojo con las **comas** entre scripts.
> - `npm run` (sin nada más) lista todos los scripts.
> - Si la terminal queda ocupada por el servidor, abre **otra terminal** para seguir trabajando.

### 4. Configurar EJS (vistas)

```bash
npm install ejs
```

Crea las carpetas `src/views/` y `src/routes/`, y en `src/index.js` agrega debajo de `const app = express();`:

```js
const path = require('path');                       // viene incluido en Node

app.set('view engine', 'ejs');                      // motor de plantillas
app.set('views', path.join(__dirname, 'views'));    // dónde están las vistas

app.get('/', function (req, res) {
  return res.render('index');                       // busca views/index.ejs
});
```

Crea `src/views/index.ejs` (en VS Code escribe `html:5` + Enter para generar el esqueleto):

```html
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>Inicio</title></head>
<body>
  <h1>Página inicial</h1>
  <p>Bienvenidos a Node</p>
</body>
</html>
```

### 5. Enviar datos a la vista

El segundo parámetro de `render` es un objeto con los datos:

```js
return res.render('index', { titulo: 'Proyecto página web' });
```

En la vista se imprimen con `<%= %>`:

```html
<h1><%= titulo %></h1>
```

> ⚠️ **Reinicia el servidor** (Ctrl + C y `npm run dev`) después de cambiar código JavaScript.
> Truco: con `"dev": "node --watch src/index.js"` Node se reinicia solo al guardar.

### 6. Controlador — `src/controllers/pagina.controller.js`

```js
function vistaProductos(req, res) {
  return res.render('productos');
}

function vistaContacto(req, res) {
  return res.render('miscontactos');
}

function vistaLogin(req, res) {
  return res.render('login');
}

module.exports = { vistaProductos, vistaContacto, vistaLogin };
```

En `render` va solo el nombre de la vista, **sin** `.ejs`.

### 7. Rutas — `src/routes/index.js`

```js
const express = require('express');
const route = express.Router();

const paginaController = require('../controllers/pagina.controller');

route.get('/productos', paginaController.vistaProductos);
route.get('/contactos', paginaController.vistaContacto);
route.get('/login', paginaController.vistaLogin);

module.exports = route;
```

(`../` sale de `routes/` para entrar a `controllers/`.)

### 8. Habilitar las rutas — `src/index.js` completo

```js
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
```

Reinicia y prueba `/`, `/productos`, `/contactos` y `/login`.

---

## Estructura y flujo MVC

```
pagina-web/
├── package.json
├── docs/img/                        ← imágenes de este README
└── src/
    ├── index.js                     ← punto de partida
    ├── routes/
    │   └── index.js                 ← URLs
    ├── controllers/
    │   └── pagina.controller.js     ← lógica: qué vista mostrar
    └── views/
        ├── partials/                ← piezas reutilizables
        │   ├── head.ejs             ← <head> + Tailwind
        │   ├── navbar.ejs           ← menú superior
        │   └── footer.ejs           ← pie de página
        ├── index.ejs
        ├── productos.ejs
        ├── miscontactos.ejs
        └── login.ejs
```

![Flujo MVC](docs/img/flujo-mvc.svg)

Cada vista reutiliza los partials con `include`:

```ejs
<%- include('partials/head', { titulo: 'Productos' }) %>
<%- include('partials/navbar', { activo: 'productos' }) %>
  ... contenido ...
<%- include('partials/footer') %>
```

---

## Páginas

| Productos | Contacto |
|---|---|
| ![Productos](docs/img/productos.png) | ![Contacto](docs/img/contactos.png) |

| Login |
|---|
| ![Login](docs/img/login.png) |

- **Productos:** usa una lista de ejemplo. Si el controlador envía `res.render('productos', { productos: [...] })`, se muestra esa lista en su lugar.
- **Contacto y Login:** los formularios envían `POST /contactos` y `POST /login`, que **todavía no están implementados** (darán 404). Para recibir los datos hay que crear esas rutas y agregar `app.use(express.urlencoded({ extended: true }))` en `src/index.js`.

---

## Compartir el enlace desde VS Code

Con el servidor encendido (`npm run dev`):

![Compartir puerto](docs/img/compartir-puerto.svg)

1. Panel inferior → pestaña **Puertos (Ports)** → **Reenviar un puerto** → `3000`.
2. Clic derecho sobre el puerto → **Visibilidad del puerto** → **Público**.
3. Copia la URL y compártela.

---

## Subir a GitHub

Crea un archivo `.gitignore` con:

```
node_modules
```

```bash
git init
git add .
git commit -m "Proyecto página web con Node"
git branch -M main
git remote add origin https://github.com/alessio034/proyecto-pagina-web-node-ejs.git
git push -u origin main
```

Quien clone el repositorio solo necesita `npm install` y `npm run dev` (ver [Clonar y ejecutar](#clonar-y-ejecutar-este-proyecto)).

---

## Teoría: monolito vs. microservicios

**Monolito:** todo en un solo proyecto (rutas, modelos, vistas y controladores).
✅ Más simple y rápido de desarrollar · ❌ escala peor si el proyecto crece (aunque hay monolitos grandes que funcionan bien, como WordPress).

**Microservicios:** el backend se divide en servicios pequeños (APIs REST), cada uno con su propia base de datos si hace falta, y pueden atender a varios frontends. Más complejo, pero escala mejor.

| Capa | Opciones | Usado aquí |
|---|---|---|
| Vistas (motor de plantillas) | EJS, Pug, Handlebars | **EJS** |
| Backend (framework sobre Node) | Express, Nest, Fastify, AdonisJS, LoopBack | **Express** |
| Base de datos | Postgres, MySQL, SQL Server, SQLite, MongoDB… | — (aún no) |

La organización rutas → controladores → vistas sigue el patrón **MVC** (Modelo-Vista-Controlador). Express no impone una estructura; más adelante, **NestJS** trae una ya armada.

---

## Licencia

ISC
