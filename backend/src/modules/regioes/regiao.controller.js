const service = require('./regiao.service');

function listarTodas(req, res) {
  service.listarTodas((erro, regioes) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.json(regioes);
  });
}

function buscarPorId(req, res) {
  service.buscarPorId(req.params.id, (erro, regiao) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    if (!regiao) return res.status(404).json({ erro: 'Região não encontrada' });
    res.json(regiao);
  });
}

function criar(req, res) {
  const { nome, descricao, provincia } = req.body;
  if (!nome) return res.status(400).json({ erro: 'O nome é obrigatório' });
  service.criar({ nome, descricao, provincia }, (erro, regiao) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.status(201).json(regiao);
  });
}

function atualizar(req, res) {
  service.atualizar(req.params.id, req.body, (erro) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.json({ mensagem: 'Região actualizada' });
  });
}

function eliminar(req, res) {
  service.eliminar(req.params.id, (erro) => {
    if (erro) return res.status(500).json({ erro: 'Erro no servidor' });
    res.json({ mensagem: 'Região eliminada' });
  });
}

module.exports = { listarTodas, buscarPorId, criar, atualizar, eliminar };