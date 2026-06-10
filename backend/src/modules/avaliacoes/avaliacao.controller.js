const service = require('./avaliacao.service');

function listarPorHotel(req, res) {
  service.listarPorHotel(req.params.hotel_id, (erro, avaliacoes) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.json(avaliacoes);
  });
}

function todasPendentes(req, res) {
  service.todasPendentes((erro, avaliacoes) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.json(avaliacoes);
  });
}

function criar(req, res) {
  const { hotel_id, nome, nota, comentario } = req.body;
  if (!hotel_id || !nome || !nota) return res.status(400).json({ erro: 'Hotel, nome e nota são obrigatórios' });
  if (nota < 1 || nota > 5) return res.status(400).json({ erro: 'A nota deve ser entre 1 e 5' });
  service.criar({ hotel_id, nome, nota, comentario }, (erro, resultado) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.status(201).json(resultado);
  });
}

function aprovar(req, res) {
  service.aprovar(req.params.id, (erro) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.json({ mensagem: 'Avaliação aprovada' });
  });
}

function eliminar(req, res) {
  service.eliminar(req.params.id, (erro) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.json({ mensagem: 'Avaliação eliminada' });
  });
}

module.exports = { listarPorHotel, todasPendentes, criar, aprovar, eliminar };