const service = require('./bar.service');

async function buscarPorHotel(req, res) {
  try {
    const bar = await service.buscarPorHotel(req.params.hotel_id);
    if (!bar) return res.status(404).json({ erro: 'Bar não encontrado' });
    res.json(bar);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function criar(req, res) {
  try {
    const { hotel_id, nome } = req.body;
    if (!hotel_id || !nome) return res.status(400).json({ erro: 'Hotel e nome são obrigatórios' });
    const bar = await service.criar(req.body);
    res.status(201).json(bar);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function atualizar(req, res) {
  try {
    await service.atualizar(req.params.id, req.body);
    res.json({ mensagem: 'Bar actualizado' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function eliminar(req, res) {
  try {
    await service.eliminar(req.params.id);
    res.json({ mensagem: 'Bar eliminado' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

module.exports = { buscarPorHotel, criar, atualizar, eliminar };