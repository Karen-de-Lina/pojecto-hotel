const service = require('./restaurante.service');

async function buscarPorHotel(req, res) {
  try {
    const restaurante = await service.buscarPorHotel(req.params.hotel_id);
    if (!restaurante) return res.status(404).json({ erro: 'Restaurante não encontrado' });
    res.json(restaurante);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function criar(req, res) {
  try {
    const { hotel_id, nome } = req.body;
    if (!hotel_id || !nome) return res.status(400).json({ erro: 'Hotel e nome são obrigatórios' });
    const restaurante = await service.criar(req.body);
    res.status(201).json(restaurante);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function atualizar(req, res) {
  try {
    await service.atualizar(req.params.id, req.body);
    res.json({ mensagem: 'Restaurante actualizado' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function eliminar(req, res) {
  try {
    await service.eliminar(req.params.id);
    res.json({ mensagem: 'Restaurante eliminado' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

module.exports = { buscarPorHotel, criar, atualizar, eliminar };