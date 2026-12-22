const atividadeModel = require("../models/atividadeModel");


async function createActivity(userId, name) {

    if (!name || !name.trim()) {
        throw new Error("Nome da atividade não informado.");
    }

    const activityId = await atividadeModel.createActivity(userId, name);
    return activityId;
}

async function getAllActivities(userId) {
    
    const activities = await atividadeModel.getAllActivities(userId);
    return activities;
}

async function updateActivity(activityId, userId, name) {
    
    if (!name || !name.trim()) {
        throw new Error("Nome da atividade não informado.");
    }

    const updated = await atividadeModel.updateActivity(activityId, userId, name);

    if (updated === 0) {
        throw new Error("Nenhuma linha foi atualizada, confira os dados novamente.");
    }

    return updated;

}

async function deleteActivity(activityId, userId) {
    
    if (!activityId) {
        throw new Error("Id da atividade não informado.");
    }

    const deleted = await atividadeModel.deleteActivity(activityId, userId);

    if (deleted === 0) {
        throw new Error("Nenhuma linha foi excluída, confira os dados novamente");
    }

    return deleted;
}

module.exports = { createActivity, getAllActivities, updateActivity, deleteActivity };