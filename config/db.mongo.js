const mongoose = require('mongoose');
require('dotenv').config();
const { MONGO_HOST, MONGO_PORT, MONGO_DB } = process.env;

// Pas d'user ni password dans l'URI
const uri = `mongodb://${MONGO_HOST}:${MONGO_PORT}/${MONGO_DB}`;

mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});
const db = mongoose.connection;
db.on('connected', () => {
    console.log('Connecté à la base de données MongoDB');
});
db.on('error', (err) => {
    console.error('Erreur de connexion à MongoDB', err);
});
module.exports = db;
