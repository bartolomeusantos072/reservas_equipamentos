var express = require('express');
var router = express.Router();

const controllerIndex = require('../controllers/controllerIndex');

router.get('/', controllerIndex.get_tela_principal);
router.post('/', controllerIndex.post_tela_principal);
router.get('/povoamento', controllerIndex.povoamento);
router.get('/dashboard', controllerIndex.dashboard);

module.exports = router;