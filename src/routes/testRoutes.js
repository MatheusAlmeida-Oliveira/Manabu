const express = require('express');
const router = express.Router();

const db = require('../config/database');
const authMiddleware = require('../middlewares/autenticacaoMiddleware');

router.get('/db', async (req, res) => {

    try {
        const [rows] = await db.query('SELECT NOW() AS database_time');

        res.json({ message: 'Conexão com o banco de dados funcionando!',
        database_time: rows[0].database_time
        });
    }

    catch (error) {
        console.error('Erro ao consultar o banco: ', error);
        res.status(500).json({message: 'Erro ao conectar ao banco de dados.'});
    }
});


router.get('/protected', authMiddleware, (req, res) => {
    res.json({message: "Você acessou uma rota protegida!", user: req.user});
});

module.exports = router;