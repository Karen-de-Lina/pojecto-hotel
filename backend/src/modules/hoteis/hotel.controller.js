const service = require('./hotel.service');

async function listarTodos(req, res) {
  try {
    const filtros = {
      regiao_id: req.query.regiao_id,
      estrelas:  req.query.estrelas,
      nome:      req.query.nome
    };
    const hoteis = await service.listarTodos(filtros);
    res.json(hoteis);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function buscarPorId(req, res) {
  try {
    const hotel = await service.buscarPorId(req.params.id);
    if (!hotel) return res.status(404).json({ erro: 'Hotel não encontrado' });
    res.json(hotel);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function criar(req, res) {
  try {
    const { regiao_id, nome } = req.body;
    if (!regiao_id || !nome) return res.status(400).json({ erro: 'Região e nome são obrigatórios' });
    const hotel = await service.criar(req.body);
    res.status(201).json(hotel);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function atualizar(req, res) {
  try {
    await service.atualizar(req.params.id, req.body);
    res.json({ mensagem: 'Hotel actualizado' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function eliminar(req, res) {
  try {
    await service.eliminar(req.params.id);
    res.json({ mensagem: 'Hotel removido' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

module.exports = { listarTodos, buscarPorId, criar, atualizar, eliminar };