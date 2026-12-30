const db = require('../config/database');

async function getActiveStudySession(userId) {
    
    const [rows] = await db.execute("SELECT id, activity_id, started_at FROM study_sessions WHERE user_id=? AND ended_at IS NULL LIMIT 1", [userId]);
    return rows[0] || null;
}

async function getSessionsHistory(userId) {
    
    const [rows] = await db.execute(`SELECT s.id, s.activity_id, s.started_at, s.ended_at, s.duration_seconds, a.name AS activity_name
        FROM study_sessions AS s LEFT JOIN activities AS a ON s.activity_id = a.id 
        WHERE s.user_id=? AND s.ended_at IS NOT NULL ORDER BY s.started_at DESC`, [userId]);
    return rows;
}

async function getTotalStudiedTime(userId) {

    const [rows] = await db.execute(`SELECT SUM(s.duration_seconds) AS total_seconds
        FROM study_sessions AS s WHERE s.user_id=? AND s.ended_at IS NOT NULL`, [userId]);
    return rows[0] || null;
}

async function getTotalSessions(userId) {
    
    const [rows] = await db.execute(`SELECT COUNT(*) AS total_sessions FROM study_sessions AS s
        WHERE s.user_id=? and s.ended_at IS NOT NULL`, [userId]);
    return rows[0];
}

async function get7StudiedDays(userId) {
    
    const [rows] = await db.execute(`SELECT COUNT(DISTINCT DATE(s.started_at)) AS studied_days
        FROM study_sessions AS s WHERE s.user_id=? and s.ended_at IS NOT NULL
        AND s.started_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
        AND s.started_at < CURDATE() + INTERVAL 1 DAY`, [userId]);
    return rows[0];
}

async function get7StudiedTime(userId) {
    
    const [rows] = await db.execute(`SELECT SUM(s.duration_seconds) AS total_seconds
        FROM study_sessions AS s WHERE s.user_id=? AND s.ended_at IS NOT NULL
        AND s.started_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
        AND s.started_at < CURDATE() + INTERVAL 1 DAY`, [userId]);

    return rows[0];
}

async function getStatistics(userId) {
    
    const [rows] = await db.execute(`SELECT a.name, SUM(s.duration_seconds) AS total_seconds
        FROM study_sessions AS s INNER JOIN activities AS a ON s.activity_id = a.id
        WHERE s.user_id=? AND s.ended_at IS NOT NULL
        GROUP BY a.id, a.name`, [userId]);
    return rows;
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




module.exports = { getActiveStudySession, getSessionsHistory, getTotalStudiedTime, getTotalSessions, get7StudiedDays,
     get7StudiedTime, getStatistics, startSession, endSession };