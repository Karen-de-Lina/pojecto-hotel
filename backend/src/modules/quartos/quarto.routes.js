const express    = require('express');
const router     = express.Router();
const controller = require('./quarto.controller');
const auth       = require('../../middleware/auth');
const isAdmin    = require('../../middleware/isAdmin');

router.get('/hotel/:hotel_id', controller.listarPorHotel);
router.get('/:id',             controller.buscarPorId);
router.post('/',               auth, isAdmin, controller.criar);
router.put('/:id',             auth, isAdmin, controller.atualizar);
router.delete('/:id',          auth, isAdmin, controller.eliminar);

module.exports = router;
