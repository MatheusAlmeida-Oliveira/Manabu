const atividadeModel = require("../models/atividadeModel");


async function createActivity(userId, name) {

    if (!name) {
        throw new Error("Nome da atividade não informado.");
    }

    const activityId = await atividadeModel.createActivity(userId, name);
    return activityId;
}

async function getAllActivities(userId) {
    
    const activities = await atividadeModel.getAllActivities(userId);
    return activities;
}

module.exports = { createActivity, getAllActivities };