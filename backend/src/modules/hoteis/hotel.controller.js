const service = require('./hotel.service');

function listarTodos(req, res) {
  const filtros = {
    regiao_id: req.query.regiao_id,
    estrelas:  req.query.estrelas,
    nome:      req.query.nome
  };
  service.listarTodos(filtros, (erro, hoteis) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.json(hoteis);
  });
}

function buscarPorId(req, res) {
  service.buscarPorId(req.params.id, (erro, hotel) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    if (!hotel) return res.status(404).json({ erro: 'Hotel não encontrado' });
    res.json(hotel);
  });
}

function criar(req, res) {
  const { regiao_id, nome } = req.body;
  if (!regiao_id || !nome) return res.status(400).json({ erro: 'Região e nome são obrigatórios' });
  service.criar(req.body, (erro, hotel) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.status(201).json(hotel);
  });
}

function atualizar(req, res) {
  service.atualizar(req.params.id, req.body, (erro) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.json({ mensagem: 'Hotel actualizado' });
  });
}

function eliminar(req, res) {
  service.eliminar(req.params.id, (erro) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.json({ mensagem: 'Hotel removido' });
  });
}

module.exports = { listarTodos, buscarPorId, criar, atualizar, eliminar };