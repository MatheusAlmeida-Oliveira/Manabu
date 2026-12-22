const db = require('../config/database');

async function getAllActivities(userId) {

    const [rows] = await db.execute("SELECT id, name, created_at FROM activities WHERE user_id= ? ORDER BY created_at DESC", [userId]);
    return rows;
}

async function createActivity(userId, name) {
    const [result] = await db.execute("INSERT INTO activities (user_id, name) VALUES (?, ?)", [userId, name]);
    return result.insertId;
}

async function updateActivity(activityId, userId, name) {
    
    const [result] = await db.execute("UPDATE activities SET name=? WHERE id=? AND user_id=?", [name, activityId, userId]);
    return result.affectedRows;
}

async function deleteActivity(activityId, userId) {
    
    const [result] = await db.execute("DELETE FROM activities WHERE id=? AND user_id=?", [activityId, userId]);
    return result.affectedRows;
}

module.exports = { createActivity, getAllActivities, updateActivity, deleteActivity };