var express = require('express');
var router = express.Router();
var controllerEquipamento = require('../controller/controllerEquipamento.js');

router.get('/dashboard', controllerEquipamento.dashboard);

router.get('/detalhes/:id', controllerEquipamento.detalhes);

router.get('/quantidade/:id', controllerEquipamento.altera_quantidade_get);
router.post('/quantidade', controllerEquipamento.altera_quantidade_post);

router.get('/reservar/:id', controllerEquipamento.reservar_get);
router.post('/reservar', controllerEquipamento.reservar_post);

module.exports = router;