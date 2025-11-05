const Profile = require('../models/profile.model');
const ProfileController = {
    async getProfile(req, res) {
        try {
            const profile = await Profile.findOne({ userId: req.params.userId });
            if (!profile) return res.status(404).json({ message: 'Profil non trouvé' });
            res.json(profile);
        } catch (err) {
            console.error('Erreur serveur:', err);
            res.status(500).json({ message: 'Erreur serveur' });
        }
    },
    async createProfile(req, res) {
        try {
            const { userId, preferences = {}, history = [] } = req.body;
            if (!userId) return res.status(400).json({ message: 'userId requis' });
            // Vérifie si le profil existe déjà
            const existing = await Profile.findOne({ userId });
            if (existing) return res.status(400).json({ message: 'Profil déjà existant' });
            const profile = new Profile({ userId, preferences, history });
            await profile.save();
            res.status(201).json(profile);
        } catch (err) {
            console.error('Erreur serveur:', err);
            res.status(500).json({ message: 'Erreur serveur' });
        }
    },
    async updateProfile(req, res) {
        try {
            const { preferences, history } = req.body;
            const profile = await Profile.findOneAndUpdate(
                { userId: req.params.userId },
                { preferences, history },
                { new: true } // retourne le document mis à jour
            );
            if (!profile) return res.status(404).json({ message: 'Profil non trouvé' });
            res.json(profile);
        } catch (err) {
            console.error('Erreur serveur:', err);
            res.status(500).json({ message: 'Erreur serveur' });
        }
    }
};
module.exports = ProfileController;
