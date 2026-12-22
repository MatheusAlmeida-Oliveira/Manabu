const express = require('express');
const atividadeController = require('../controllers/atividadeController');
const autenticacaoMiddleware = require('../middlewares/autenticacaoMiddleware')
const router = express.Router();

router.post('/create', autenticacaoMiddleware, atividadeController.createActivity);
router.get('/', autenticacaoMiddleware, atividadeController.getAllActivities);
router.put('/update', autenticacaoMiddleware, atividadeController.updateActivity);
router.delete('/delete', autenticacaoMiddleware, atividadeController.deleteActivity);

module.exports = router;