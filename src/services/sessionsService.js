const sessionModel = require('../models/sessoesModel');
const atividadeModel = require('../models/atividadeModel');

async function getActiveStudySession(userId) {
    
    return await sessionModel.getActiveStudySession(userId);
}

async function getSessionsHistory(userId) {
    
    return await sessionModel.getSessionsHistory(userId);
}

async function getTotalStudiedTime(userId) {

    const time = Number((await sessionModel.getTotalStudiedTime(userId)).total_seconds); 
    return time;
}

async function getTotalSessions(userId) {
    
    const totalsessions = Number((await sessionModel.getTotalSessions(userId)).total_sessions);
    return totalsessions;
}

async function get7DayStudyData(userId) {
    
    const studied_days = Number((await sessionModel.get7StudiedDays(userId)).studied_days);
    const studied_time = Number((await sessionModel.get7StudiedTime(userId)).total_seconds);
    return {studied_days, studied_time};
}

async function getAverageStudiedTime(userId) {
    
    const studied_date = await get7DayStudyData(userId);
    if (studied_date.studied_days === 0) return 0;

    return studied_date.studied_time / studied_date.studied_days;
}

async function getAverageStudiedTimePerDay(userId) {
    
    const studied_date = await get7DayStudyData(userId);

    return studied_date.studied_time / 7;
}

async function getStatistics(userId) {
    
    return await sessionModel.getStatistics(userId);
}

async function startSession(activityId, userId) {
    
    if (!activityId) {
        throw new Error("Insira o id da atividade na qual deseja iniciar a sessão.");
    }

    const id = Number(activityId);
    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("Valor do id da atividade inválido.");
    }

    const activeSession = await sessionModel.getActiveStudySession(userId);
    if (activeSession !== null) {
        throw new Error("Não é possível iniciar uma nova sessão, pois já há uma ativa.");
    }

    const activities = await atividadeModel.getAllActivities(userId);
    const validActivity = activities.some(activity => activity.id === id);

    if (!validActivity) {
        throw new Error("A atividade informada não corresponde ao usuário e, portanto, não foi possivel iniciar a sessão.");
    }

    const session = await sessionModel.startSession(id, userId);
    return session;
}

async function endSession(sessionId, userId) {
    
    if (!sessionId) {
        throw new Error("Insira o id da sessão da qual deseja encerrar.");
    }

    const id = Number(sessionId);
    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("Valor do id da sessão inválido.");
    }

    const end = await sessionModel.endSession(id, userId);

    if (end === 0) {
        throw new Error("Nenhuma sessão ativa foi encontrada. Verifique se informou os dados corretamente.");
    }

    return end;

}

module.exports = { getActiveStudySession, getSessionsHistory, getTotalStudiedTime, getTotalSessions, get7DayStudyData, getAverageStudiedTime
     , getAverageStudiedTimePerDay, getStatistics, startSession, endSession };