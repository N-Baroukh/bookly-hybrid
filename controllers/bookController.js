const BookModel = require('../models/Book.model');

const BookController = {
    // Récupérer tous les livres
    async listBook(req, res) {
        try {
            const books = await BookModel.findAll();
            res.json(books);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Erreur serveur' });
        }
    },

    // Récupérer un livre par id
    async getBook(req, res) {
        try {
            const { id } = req.params;
            const book = await BookModel.findById(id);
            if (!book) {
                return res.status(404).json({ message: 'Livre non trouvé' });
            }
            res.json(book);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Erreur serveur' });
        }
    },

    // Créer un nouvel livre
    async createBook(req, res) {
        try {
            const { title, author, available } = req.body;
            if (!title || !author || !available) {
                return res.status(400).json({ message: 'Title, author et available sont requis' });
            }
            const newUser = await BookModel.createOne({ title, author, available });
            res.status(201).json(newUser);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Erreur serveur' });
        }
    }
};

module.exports = BookController;
