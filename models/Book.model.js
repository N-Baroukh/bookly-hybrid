const pool = require('../config/db.postgres');

const BookModel=  {
    async findAll() {
        const res = await pool.query('SELECT * FROM "books"');
        return res.rows;
    },

    async findById(id) {
        const res = await pool.query('SELECT * FROM "books" WHERE id = $1', [id]);
        return res.rows[0];
    },

    async createOne({ title, author, available }) {
        const res = await pool.query(
            'INSERT INTO "books" (title, author,available) VALUES ($1, $2, $3) RETURNING *',
            [title, author, available],
        );
        return res.rows[0];
    }
}

module.exports = BookModel;
