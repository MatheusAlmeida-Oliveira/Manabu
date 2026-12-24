const express = require('express');
const sessionController = require('../controllers/sessionsController');
const autenticacaoMiddleware = require('../middlewares/autenticacaoMiddleware')
const router = express.Router();

router.get('/active', autenticacaoMiddleware, sessionController.getActiveStudySession);
router.post('/start', autenticacaoMiddleware, sessionController.startSession);
router.put('/end', autenticacaoMiddleware, sessionController.endSession);

module.exports = router;