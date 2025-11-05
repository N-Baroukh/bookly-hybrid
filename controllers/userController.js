const UserModel = require('../models/User.model');

const UserController = {
    // Récupérer tous les users
    async listUsers(req, res) {
        try {
            const users = await UserModel.findAll();
            res.json(users);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Erreur serveur' });
        }
    },

    // Récupérer un user par id
    async getUser(req, res) {
        try {
            const { id } = req.params;
            const user = await UserModel.findById(id);
            if (!user) {
                return res.status(404).json({ message: 'Utilisateur non trouvé' });
            }
            res.json(user);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Erreur serveur' });
        }
    },

    // Créer un nouvel utilisateur
    async createUser(req, res) {
        try {
            const { name, email } = req.body;
            if (!name || !email) {
                return res.status(400).json({ message: 'Name et email sont requis' });
            }
            const newUser = await UserModel.createOne({ name, email });
            res.status(201).json(newUser);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Erreur serveur' });
        }
    }
};

module.exports = UserController;
