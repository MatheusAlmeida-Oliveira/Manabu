const express = require('express');
const sessionController = require('../controllers/sessionsController');
const autenticacaoMiddleware = require('../middlewares/autenticacaoMiddleware')
const router = express.Router();

router.get('/active', autenticacaoMiddleware, sessionController.getActiveStudySession);
router.get('/history', autenticacaoMiddleware, sessionController.getSessionsHistory);
router.get('/statistics', autenticacaoMiddleware, sessionController.getStatistics);
router.get('/totaltime', autenticacaoMiddleware, sessionController.getTotalStudiedTime);
router.get('/totalsessions', autenticacaoMiddleware, sessionController.getTotalSessions);
router.get('/average', autenticacaoMiddleware, sessionController.getAverageStudiedTime);
router.get('/average-per-day', autenticacaoMiddleware, sessionController.getAverageStudiedTimePerDay);
router.post('/start', autenticacaoMiddleware, sessionController.startSession);
router.put('/end', autenticacaoMiddleware, sessionController.endSession);

module.exports = router;