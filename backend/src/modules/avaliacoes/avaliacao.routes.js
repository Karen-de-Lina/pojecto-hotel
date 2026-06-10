const express    = require('express');
const router     = express.Router();
const controller = require('./avaliacao.controller');
const auth       = require('../../middleware/auth');
const isAdmin    = require('../../middleware/isAdmin');

router.get('/hotel/:hotel_id', controller.listarPorHotel);
router.get('/pendentes',       auth, isAdmin, controller.todasPendentes);
router.post('/',               controller.criar); // Rota pública para utilizadores
router.patch('/:id/aprovar',   auth, isAdmin, controller.aprovar);
router.delete('/:id',          auth, isAdmin, controller.eliminar);

module.exports = router;
