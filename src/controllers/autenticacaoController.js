const autenticacao = require('../services/autenticacao');
const jwt = require('jsonwebtoken');

async function register(req, res) {
  
    const {name, email, password} = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({message: "Informações não preenchidas corretamente."});
    };

    try {
        const userId = await autenticacao.register(name, email, password);
        return res.status(201).json({message: "Usuário criado com sucesso!", userId});
    }
    catch (error) {
        if (error.message === 'Este e-mail já está cadastrado.' || error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({message: 'Este e-mail já está cadastrado.'});
        }

        console.error('Erro ao cadastrar usuário:', error);
        return res.status(500).json({message: 'Erro interno ao cadastrar usuário.'});
    }
};

async function login(req, res) {
    
    const {email, password} = req.body;

    if (!email || !password) {
        return res.status(400).json({message: "Informações não preenchidas corretamente"});
    };

    try {
        const userId = await autenticacao.login(email, password);
        console.log('JWT_SECRET no controller:', !!process.env.JWT_SECRET);
    console.log('JWT_EXPIRES_IN:', process.env.JWT_EXPIRES_IN);
        const token = jwt.sign({userId}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN});

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.status(200).json({message: "Login realizado com sucesso!", userId});
    }

    catch (error) {

        if (error.message === 'Informações inválidas. Por favor, insira os dados corretamente.') {
            return res.status(401).json({message: "Acesso não autorizado. Por favor, insira os dados corretamente."});
        }

        console.error('Erro ao fazer login do usuário:', error);
        return res.status(500).json({message: 'Erro interno ao tentar realizar login.'});
    }
}

module.exports = {register, login};