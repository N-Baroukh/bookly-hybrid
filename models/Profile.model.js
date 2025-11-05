// Importation de Mongoose
const mongoose = require('mongoose');
// Définition du schéma pour la collection "profiles"
const profileSchema = new mongoose.Schema({
        // _id sera généré automatiquement par MongoDB
        // userId correspond à l'identifiant de l'utilisateur provenant de la base SQL
        // Il est requis et doit être unique pour éviter plusieurs profils pour le même utilisateur
        userId: { type: Number, required: true, unique: true },
        // Objet contenant les préférences de l'utilisateur
        preferences: {
            // Liste des genres favoris de l'utilisateur (ex : "fantasy", "science-fiction")
            // Par défaut, tableau vide si non précisé
            genres: { type: [String], default: [] },

            // Liste des auteurs préférés de l'utilisateur
            // Par défaut, tableau vide si non précisé
            authors: { type: [String], default: [] }
        },
        // Historique des livres consultés ou notés par l'utilisateur
        history: [
            {
                // bookId correspond à l'identifiant du livre dans la base SQL
                bookId: { type: Number },

                // note donnée au livre, entre 0 et 5
                rating: { type: Number, min: 0, max: 5 },

                // commentaire laissé par l'utilisateur
                comment: { type: String }
            }
        ]
    },
    {
        // Options du schéma
        timestamps: true // ajoute automatiquement les champs createdAt et updatedAt
    });

// Exportation du modèle "Profile" basé sur le schéma profileSchema
module.exports = mongoose.model('Profile', profileSchema);
