var express = require('express');
var router = express.Router();
var controllerReserva = require('../controller/controllerReserva.js');

router.get('/', controllerReserva.gerenciamento);
router.post('/status', controllerReserva.altera_status);

module.exports = router;