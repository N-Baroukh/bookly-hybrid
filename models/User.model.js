// Importation à la base PostgreSQL
const pool = require('../config/db.postgres');

// Définition de l'objet UserModel
const UserModel = {

    // Méthode pour récupérer tous les utilisateurs
    async findAll() {
        // Exécution de la requête SQL pour sélectionner tous les utilisateurs
        const res = await pool.query('SELECT * FROM "users"');
        // Retourne uniquement les lignes de résultat
        return res.rows;
    },

    // Méthode pour récupérer un utilisateur par son id
    async findById(id) {
        // Exécution de la requête SQL avec paramètre pour éviter les injections SQL
        const res = await pool.query('SELECT * FROM "users" WHERE id = $1', [id]);
        // Retourne le premier utilisateur trouvé (ou undefined si aucun)
        return res.rows[0];
    },

    // Méthode pour créer un nouvel utilisateur
    async createOne({ name, email }) {
        // Exécution de la requête SQL pour insérer un nouvel utilisateur avec les valeurs fournies
        // RETURNING * permet de récupérer les informations de l'utilisateur créé
        const res = await pool.query(
            'INSERT INTO "users" (name, email) VALUES ($1, $2) RETURNING *',
            [name, email]
        );
        // Retourne l'utilisateur nouvellement créé
        return res.rows[0];
    }
}

// Exportation de l'objet UserModel pour pouvoir l'utiliser dans d'autres fichiers
module.exports = UserModel;
