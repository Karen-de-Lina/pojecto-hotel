const service = require('./spa.service');

async function buscarPorHotel(req, res) {
  try {
    const spa = await service.buscarPorHotel(req.params.hotel_id);
    if (!spa) return res.status(404).json({ erro: 'Spa não encontrado' });
    res.json(spa);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function criar(req, res) {
  try {
    const { hotel_id } = req.body;
    if (!hotel_id) return res.status(400).json({ erro: 'Hotel é obrigatório' });
    const spa = await service.criar(req.body);
    res.status(201).json(spa);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function atualizar(req, res) {
  try {
    await service.atualizar(req.params.id, req.body);
    res.json({ mensagem: 'Spa actualizado' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function eliminar(req, res) {
  try {
    await service.eliminar(req.params.id);
    res.json({ mensagem: 'Spa eliminado' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

module.exports = { buscarPorHotel, criar, atualizar, eliminar };