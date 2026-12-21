const express = require('express');
const atividadeController = require('../controllers/atividadeController');
const autenticacaoMiddleware = require('../middlewares/autenticacaoMiddleware')
const router = express.Router();

router.post('/create', autenticacaoMiddleware, atividadeController.createActivity);

module.exports = router;