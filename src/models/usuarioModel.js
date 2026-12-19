const db = require('../config/database');

async function findByEmail(email) {
     const [rows] = await db.execute('SELECT * FROM user WHERE email = ?', [email]);
     return rows[0] || null;
};

async function createUser(nome, email, senha) {
    const [result] = await db.execute(`INSERT INTO user (name, email, password_hash) VALUES (?, ?, ?)`, [nome, email, senha]);
    return result.insertId;
};

module.exports = {
    findByEmail,
    createUser
};