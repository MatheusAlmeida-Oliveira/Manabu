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
        return res.status(500).json({message: 'Erro interno ao cadastrar usuário.'});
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

module.exports = { createActivity, getAllActivities };

