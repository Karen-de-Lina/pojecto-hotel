const service = require('./sala_conferencias.service');

async function buscarPorHotel(req, res) {
  try {
    const sala = await service.buscarPorHotel(req.params.hotel_id);
    if (!sala) return res.status(404).json({ erro: 'Sala de conferências não encontrada' });
    res.json(sala);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function criar(req, res) {
  try {
    const { hotel_id, nome } = req.body;
    if (!hotel_id || !nome) return res.status(400).json({ erro: 'Hotel e nome são obrigatórios' });
    const sala = await service.criar(req.body);
    res.status(201).json(sala);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function atualizar(req, res) {
  try {
    await service.atualizar(req.params.id, req.body);
    res.json({ mensagem: 'Sala de conferências actualizada' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function eliminar(req, res) {
  try {
    await service.eliminar(req.params.id);
    res.json({ mensagem: 'Sala de conferências eliminada' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

module.exports = { buscarPorHotel, criar, atualizar, eliminar };