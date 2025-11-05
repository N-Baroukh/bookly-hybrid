const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.json());

// Routes
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);
app.get("/api/status", (req, res) => {
    res.json({ status: "ok", time: new Date().toISOString() });
});
const productRoutes = require("./routes/bookRoutes");
app.use("/api/books", productRoutes);

const profilesRoutes = require("./routes/profileRoutes");
app.use("/api/profiles", profilesRoutes);
// 404
app.use((req, res) => res.status(404).json({ error: "Route inconnue" }));
// Error handler
app.use((err, req, res, next) => {
    console.error(" Erreur serveur:", err.message);
    res.status(500).json({ error: "Erreur interne serveur" });
});
app.listen(PORT, () => console.log(` API prête sur http://localhost:${PORT}`));