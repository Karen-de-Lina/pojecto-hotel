const service = require('./quarto.service');

async function listarPorHotel(req, res) {
  try {
    const quartos = await service.listarPorHotel(req.params.hotel_id);
    res.json(quartos);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function buscarPorId(req, res) {
  try {
    const quarto = await service.buscarPorId(req.params.id);
    if (!quarto) return res.status(404).json({ erro: 'Quarto não encontrado' });
    res.json(quarto);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function criar(req, res) {
  try {
    const { hotel_id, nome } = req.body;
    if (!hotel_id || !nome) return res.status(400).json({ erro: 'Hotel e nome são obrigatórios' });
    const quarto = await service.criar(req.body);
    res.status(201).json(quarto);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function atualizar(req, res) {
  try {
    await service.atualizar(req.params.id, req.body);
    res.json({ mensagem: 'Quarto actualizado' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function eliminar(req, res) {
  try {
    await service.eliminar(req.params.id);
    res.json({ mensagem: 'Quarto eliminado' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

module.exports = { listarPorHotel, buscarPorId, criar, atualizar, eliminar };