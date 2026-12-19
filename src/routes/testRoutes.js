const express = require('express');
const router = express.Router();

const db = require('../config/database');

router.get('/db', async (req, res) => {

    try {
        const [rows] = await db.query('SELECT NOW() AS database_time');

        res.json({ message: 'Conexão com o banco de dados funcionando!',
        database_time: rows[0].current_time
        });
    }

    catch (error) {
        console.error('Erro ao consultar o banco: ', error);
        res.status(500).json({message: 'Erro ao conectar ao banco de dados.'});
    }
});

module.exports = router;