const service = require('./regiao.service');

async function listarTodas(req, res) {
  try {
    const regioes = await service.listarTodas();
    res.json(regioes);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function buscarPorId(req, res) {
  try {
    const regiao = await service.buscarPorId(req.params.id);
    if (!regiao) return res.status(404).json({ erro: 'Região não encontrada' });
    res.json(regiao);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function criar(req, res) {
  try {
    const { nome } = req.body;
    if (!nome) return res.status(400).json({ erro: 'O nome é obrigatório' });
    const regiao = await service.criar(req.body);
    res.status(201).json(regiao);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function atualizar(req, res) {
  try {
    await service.atualizar(req.params.id, req.body);
    res.json({ mensagem: 'Região actualizada' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function eliminar(req, res) {
  try {
    await service.eliminar(req.params.id);
    res.json({ mensagem: 'Região eliminada' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

module.exports = { listarTodas, buscarPorId, criar, atualizar, eliminar };