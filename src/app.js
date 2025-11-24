// import des paquets avec require
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const router = require('./routes');
const notFound = require('./middlewares/notFound');


// crée l'application express
const app = express();

// autoriser les requêtes cross-origin
app.use(cors());

// parse le contenu JSON du body de la requête (req.body)
app.use(express.json());

// log les requêtes HTTP
app.use(morgan('dev'));

//  toutes les routes qui sont enfants de la route parent /myapi
app.use('/myapi', router);
//rendre accessible (static) le dossier uploads avec la requéte url



// gestion des routes non trouvées
app.use(notFound);


module.exports = app;
