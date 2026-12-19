const userModel = require('../models/usuarioModel');
const bcrypt = require('bcryptjs');

async function register(nome, email, senha) {
    
    const userExistence = await userModel.findByEmail(email);

    if (userExistence) {
        throw new Error('Este e-mail já está cadastrado.');
    };

    const passwordHash = await bcrypt.hash(senha, 10);

    const userId = await userModel.createUser(nome, email, passwordHash);

    return userId;
};

module.exports = {register};