const autenticacao = require('../services/autenticacao');

async function register(req, res) {
  
    const {name, email, password} = req.body;

    if (!name | !email | !password) {
        res.status(400).json({message: "Informações não preenchidas corretamente."});
    };

    try {
        const userId = await autenticacao.register(name, email, password);
        return res.status(201).json({message: "Usuário criado com sucesso!", userId});
    }
    catch (error) {
        if (error.message === 'Este e-mail já está cadastrado.' || error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({messsage: 'Este e-mail já está cadastrado.'});
        }

        console.error('Erro ao cadastrar usuário:', error);
        return res.status(500).json({message: 'Erro interno ao cadastrar usuário.'});
    }
};

module.exports = {register};