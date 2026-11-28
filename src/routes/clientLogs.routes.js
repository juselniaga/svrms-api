const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const clientLogsController = require('../controllers/clientLogs.controller');

router.post('/', auth, clientLogsController.saveClientLogs);

module.exports = router;
