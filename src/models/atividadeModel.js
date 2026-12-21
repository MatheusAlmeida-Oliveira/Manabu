const db = require('../config/database');

async function getAllActivities(userId) {

    const [rows] = await db.execute("SELECT id, name, created_at FROM activities WHERE user_id= ? ORDER BY created_at DESC", [userId]);
    return rows;
}

async function createActivity(userId, name) {
    const [result] = await db.execute("INSERT INTO activities (user_id, name) VALUES (?, ?)", [userId, name]);
    return result.insertId;
}

module.exports = { createActivity, getAllActivities };