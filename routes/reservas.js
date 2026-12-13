var express = require('express');
var router = express.Router();

const controllerReserva = require('../controllers/controllerReserva');

router.get('/', controllerReserva.gerenciamento);
router.post('/status', controllerReserva.altera_status);

module.exports = router;