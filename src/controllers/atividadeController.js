const atividadeService = require("../services/atividadeService");

async function createActivity(req, res) {
    
    const { name } = req.body;
    const userId = req.user.userId;

    if (!name || !name.trim()) {
       return res.status(400).json({message: "Informações não preenchidas corretamente"});
    }

    try {
        const activityId = await atividadeService.createActivity(userId, name);
        return res.status(201).json({message: "Atividade criada com sucesso!", activityId});
    }

    catch (error) {
        console.error('Erro ao cadastrar atividade:', error);
        return res.status(500).json({message: 'Erro interno ao cadastrar atividade.'});
    }

}

async function getAllActivities(req, res) {
    const userId = req.user.userId;

    try {
        const activities = await atividadeService.getAllActivities(userId);
        return res.status(200).json({message: "Listagem de atividades feitas com sucesso!", activities});
    }

    catch (error) {
        console.error("Erro ao listar as atividades: ", error);
        return res.status(500).json({message: 'Erro interno ao listar atividades.'});
    }
}

async function updateActivity(req, res) {

    const { name, activityId } = req.body;
    const userId = req.user.userId;

    if (!activityId || !name || !name.trim()) {
        return res.status(400).json({message: "Informações não preenchidas corretamente."});
    }

    try {
        const updated = await atividadeService.updateActivity(activityId, userId, name);
        return res.status(200).json({message: "Atividade atualizada com sucesso! Número de linhas atualizadas: ", updated});
    }

    catch (error) {
        console.error("Erro ao atualizar atividade: ", error);
        return res.status(500).json({message: 'Erro interno ao atualizar atividade'});
    }
}

async function deleteActivity(req, res) {
    
    const { activityId } = req.body;
    const userId = req.user.userId;

    if (!activityId) {
        return res.status(400).json({message: "Informações não preenchidas corretamente."});
    }

    try {
        const deleted = await atividadeService.deleteActivity(activityId, userId);
        return res.status(200).json({message: "Atividade excluída com sucesso! Número de linhas excluídas: ", deleted});
    }

    catch (error) {
        console.error("Erro ao deletar atividade: ", error);
        return res.status(500).json({message: "Erro interno ao deletar atividade."});
    }
}

module.exports = { createActivity, getAllActivities, updateActivity, deleteActivity };

