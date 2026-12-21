const db = require('../config/database');

async function createActivity(userId, name) {
    const [result] = await db.execute("INSERT INTO activities (user_id, name) VALUES (?, ?)", [userId, name]);
    return result.insertId;
}

module.exports = { createActivity };