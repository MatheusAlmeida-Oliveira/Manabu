const sessionService = require('../services/sessionsService');

async function getActiveStudySession(req, res) {

    const userId = req.user.userId;

    try {

        const activeSession = await sessionService.getActiveStudySession(userId);
        return res.status(200).json({message: activeSession ? "Sessão ativa do usuário: " : "Nenhuma sessão ativa do usuário.", activeSession});
    }

    catch (error) {

        console.error("Erro ao obter sessão ativa: ", error);
        return res.status(500).json({message: "Erro interno ao obter sessão ativa do usuário."});
    }
    
}

async function getSessionsHistory(req, res) {
    
    const userId = req.user.userId;

    try {

        const sessions = await sessionService.getSessionsHistory(userId);
        if (sessions.length > 0) return res.status(200).json({message: "Histórico de sessões obtidos com sucesso!", sessions});
        return res.status(200).json({message: "Nenhuma sessão cadastrada encontrada.", sessions});
    }

    catch (error) {

        console.error("Erro interno ao obter histórico de sessões: ", error);
        return res.status(500).json({message: "Erro interno ao obter histórico de sessões do usuário."});
    }
}

async function getTotalStudiedTime(req, res) {
    
    const userId = req.user.userId;

    try {

        const totaltime = await sessionService.getTotalStudiedTime(userId);
        if (totaltime > 0) return res.status(200).json({message: "Tempo total estudado obtido com sucesso!", totaltime});
        return res.status(200).json({message: "Usuário não possui nenhum tempo de estudo.", totaltime});
    }

    catch (error) {

        console.error("Erro interno ao obter tempo total estudado: ", error);
        return res.status(500).json({message: "Erro interno ao obter o tempo total estudado."});
    }
}

async function getTotalSessions(req, res) {
    
    const userId = req.user.userId;

    try {

        const totalsessions = await sessionService.getTotalSessions(userId);
        if (totalsessions > 0) return res.status(200).json({message: "Total de sessões do usuário obtidas com sucesso!", totalsessions});
        return res.status(200).json({message: "Usuário não possui nenhuma sessão cadastrada,", totalsessions});
    }

    catch (error) {

        console.error("Erro interno ao obter o número de sessões: ", error);
        return res.status(500).json({message: "Erro interno ao obter sessões."});
    }
}

async function getAverageStudiedTime(req, res) {
    
    const userId = req.user.userId;

    try {

        const media = await sessionService.getAverageStudiedTime(userId);
        if (media > 0) return res.status(200).json({message: "Tempo médio de estudo do usuário obtido com sucesso!", media});
        return res.status(200).json({message: "O usuário não estudou nenhuma vez durante a semana.", media});
    }

    catch (error) {

        console.error("Erro interno ao obter a média de estudos: ", error);
        return res.status(500).json({message: "Erro interno ao obter média de estudos."});
    }
}


async function getAverageStudiedTimePerDay(req, res) {
    
    const userId = req.user.userId;

    try {

        const mediaPDia = await sessionService.getAverageStudiedTimePerDay(userId);
        if (mediaPDia > 0) return res.status(200).json({message: "Tempo médio de estudo do usuário na semana obtido com sucesso!", mediaPDia});
        return res.status(200).json({message: "O usuário não estudou nenhuma vez durante a semana.", mediaPDia});
    }

    catch (error) {

        console.error("Erro interno ao obter a média de estudos: ", error);
        return res.status(500).json({message: "Erro interno ao obter média de estudos."});
    }
}



async function getStatistics(req, res) {
    
    const userId = req.user.userId;

    try {

        const statistics = await sessionService.getStatistics(userId);
        if (statistics.length > 0) return res.status(200).json({message: "Estatísticas das sessões de estudo obtidas com sucesso!", statistics});
        return res.status(200).json({message: "Nenhuma estatística de estudo encontrada.", statistics});
    
    }

    catch (error) {

        console.error("Erro interno ao obter estatísticas de estudo do usuário: ", error);
        return res.status(500).json({message: "Erro interno ao obter estatísticas de estudos do usuário."});
    }
}

async function startSession(req, res) {
    
    const userId = req.user.userId;
    const {activityId} = req.body;

    if (!activityId) {
        return res.status(400).json({message: "Informações não preenchidas corretamente."});
    }

    try {

        const session = await sessionService.startSession(activityId, userId);
        return res.status(201).json({message: "Sessão iniciada com sucesso.", session});
    }

    catch (error) {

        console.error("Erro ao iniciar sessão: ", error);
        return res.status(500).json({message: "Erro interno ao iniciar sessão."});
    }

}

async function endSession(req, res) {
    
    const userId = req.user.userId;
    const {sessionId} = req.body;

    if (!sessionId) {
        return res.status(400).json({message: "Informações não preenchidas corretamente."});
    }

    try {

        const ending = await sessionService.endSession(sessionId, userId);
        return res.status(200).json({message: "Sessão encerrada com sucesso.", ending});
    }

    catch (error) {

        console.error("Erro ao terminar sessão: ", error);
        return res.status(500).json({message: "Erro interno ao encerrar sessão."});
    }
}

module.exports = { getActiveStudySession, getSessionsHistory, getTotalStudiedTime, getTotalSessions, getStatistics,
    getAverageStudiedTime, getAverageStudiedTimePerDay, startSession, endSession };