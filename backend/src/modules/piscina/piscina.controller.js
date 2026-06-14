const service = require('./piscina.service');

async function buscarPorHotel(req, res) {
  try {
    const piscina = await service.buscarPorHotel(req.params.hotel_id);
    if (!piscina) return res.status(404).json({ erro: 'Piscina não encontrada' });
    res.json(piscina);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function criar(req, res) {
  try {
    const { hotel_id } = req.body;
    if (!hotel_id) return res.status(400).json({ erro: 'Hotel é obrigatório' });
    const piscina = await service.criar(req.body);
    res.status(201).json(piscina);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function atualizar(req, res) {
  try {
    await service.atualizar(req.params.id, req.body);
    res.json({ mensagem: 'Piscina actualizada' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function eliminar(req, res) {
  try {
    await service.eliminar(req.params.id);
    res.json({ mensagem: 'Piscina eliminada' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

module.exports = { buscarPorHotel, criar, atualizar, eliminar };