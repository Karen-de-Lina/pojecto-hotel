const express    = require('express');
const router     = express.Router();
const controller = require('./sala_conferencias.controller');
const auth       = require('../../middleware/auth');
const isAdmin    = require('../../middleware/isAdmin');

router.get('/hotel/:hotel_id', controller.buscarPorHotel);
router.post('/',               auth, isAdmin, controller.criar);
router.put('/:id',             auth, isAdmin, controller.atualizar);
router.delete('/:id',          auth, isAdmin, controller.eliminar);

module.exports = router;