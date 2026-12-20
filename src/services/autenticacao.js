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

async function login(email, senha) {
    const user = await userModel.findByEmail(email);

    if(!user) {
        throw new Error('Informações inválidas. Por favor, insira os dados corretamente.');
    }

    const passwordMatch = await bcrypt.compare(senha, user.password_hash);

    if (!passwordMatch) {
        throw new Error('Informações inválidas. Por favor, insira os dados corretamente.');
    }

    return user.id;
}

module.exports = {register, login};