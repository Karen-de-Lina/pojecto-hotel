const service = require('./quarto.service');

function listarPorHotel(req, res) {
  service.listarPorHotel(req.params.hotel_id, (erro, quartos) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.json(quartos);
  });
}

function buscarPorId(req, res) {
  service.buscarPorId(req.params.id, (erro, quarto) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    if (!quarto) return res.status(404).json({ erro: 'Quarto não encontrado' });
    res.json(quarto);
  });
}

function criar(req, res) {
  const { hotel_id, nome } = req.body;
  if (!hotel_id || !nome) return res.status(400).json({ erro: 'Hotel e nome são obrigatórios' });
  service.criar(req.body, (erro, quarto) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.status(201).json(quarto);
  });
}

function atualizar(req, res) {
  service.atualizar(req.params.id, req.body, (erro) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.json({ mensagem: 'Quarto actualizado' });
  });
}

function eliminar(req, res) {
  service.eliminar(req.params.id, (erro) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.json({ mensagem: 'Quarto eliminado' });
  });
}

module.exports = { listarPorHotel, buscarPorId, criar, atualizar, eliminar };