const db = require('../../config/db');

async function listarPorHotel(hotel_id) {
  const [rows] = await db.promise().query(
    'SELECT * FROM avaliacoes WHERE hotel_id = ? AND aprovado = TRUE ORDER BY criado_em DESC',
    [hotel_id]
  );
  return rows;
}

async function todasPendentes() {
  const [rows] = await db.promise().query(
    'SELECT a.*, h.nome AS hotel_nome FROM avaliacoes a JOIN hoteis h ON a.hotel_id = h.id WHERE a.aprovado = FALSE ORDER BY a.criado_em DESC'
  );
  return rows;
}

async function criar(dados) {
  const { hotel_id, nome, nota, comentario } = dados;
  const [resultado] = await db.promise().query(
    'INSERT INTO avaliacoes (hotel_id, nome, nota, comentario) VALUES (?, ?, ?, ?)',
    [hotel_id, nome, nota, comentario]
  );
  return { id: resultado.insertId, mensagem: 'Avaliação submetida, aguarda aprovação' };
}

async function aprovar(id) {
  await db.promise().query('UPDATE avaliacoes SET aprovado = TRUE WHERE id = ?', [id]);
}

async function eliminar(id) {
  await db.promise().query('DELETE FROM avaliacoes WHERE id = ?', [id]);
}

module.exports = { listarPorHotel, todasPendentes, criar, aprovar, eliminar };