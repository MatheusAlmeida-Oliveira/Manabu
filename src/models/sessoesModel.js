const db = require('../config/database');

async function getActiveStudySession(userId) {
    
    const [rows] = await db.execute("SELECT id, activity_id, started_at FROM study_sessions WHERE user_id=? AND ended_at IS NULL LIMIT 1", [userId]);
    return rows[0] || null;
}

async function startSession(activityId, userId) {
    
    const [result] = await db.execute("INSERT INTO study_sessions (activity_id, user_id, started_at) VALUES (?, ?, NOW())", [activityId, userId]);
    return result.insertId;
}

async function endSession(sessionId, userId) {
    
    const [result] = await db.execute(`UPDATE study_sessions SET ended_at=NOW(), duration_seconds=TIMESTAMPDIFF(SECOND, started_at, NOW())
         WHERE id=? AND user_id=? AND ended_at IS NULL`, [sessionId, userId]);
    return result.affectedRows;
}


module.exports = { getActiveStudySession, startSession, endSession };