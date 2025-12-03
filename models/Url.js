const db = require("../config/db");

module.exports = {
    create: async (longUrl, shortId) => {
        const sql = "INSERT INTO urls (longUrl, shortId) VALUES (?, ?)";
        return await db.query(sql, [longUrl, shortId]);
    },

    findByShortId: async (shortId) => {
        const sql = "SELECT * FROM urls WHERE shortId = ? LIMIT 1";
        const [rows] = await db.query(sql, [shortId]);
        return rows;
    }
};
