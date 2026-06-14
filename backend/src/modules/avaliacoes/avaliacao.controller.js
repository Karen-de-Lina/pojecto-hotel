const service = require('./avaliacao.service');

async function listarPorHotel(req, res) {
  try {
    const avaliacoes = await service.listarPorHotel(req.params.hotel_id);
    res.json(avaliacoes);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function todasPendentes(req, res) {
  try {
    const avaliacoes = await service.todasPendentes();
    res.json(avaliacoes);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function criar(req, res) {
  try {
    const { hotel_id, nome, nota, comentario } = req.body;
    if (!hotel_id || !nome || !nota) return res.status(400).json({ erro: 'Hotel, nome e nota são obrigatórios' });
    if (nota < 1 || nota > 5) return res.status(400).json({ erro: 'A nota deve ser entre 1 e 5' });
    const resultado = await service.criar({ hotel_id, nome, nota, comentario });
    res.status(201).json(resultado);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function aprovar(req, res) {
  try {
    await service.aprovar(req.params.id);
    res.json({ mensagem: 'Avaliação aprovada' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

async function eliminar(req, res) {
  try {
    await service.eliminar(req.params.id);
    res.json({ mensagem: 'Avaliação eliminada' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro no servidor' });
  }
}

module.exports = { listarPorHotel, todasPendentes, criar, aprovar, eliminar };