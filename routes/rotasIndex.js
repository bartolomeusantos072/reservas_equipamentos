var express = require('express');
var router = express.Router();
var controllerIndex = require('../controller/controllerIndex.js');

router.get('/', controllerIndex.get_tela_principal);
router.post('/', controllerIndex.post_tela_principal);
router.get('/povoamento', controllerIndex.povoamento);

module.exports = router;