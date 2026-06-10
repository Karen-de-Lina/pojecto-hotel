const db = require('../../config/db');

function listarPorHotel(hotel_id, callback) {
  db.query(
    'SELECT * FROM avaliacoes WHERE hotel_id = ? AND aprovado = TRUE ORDER BY criado_em DESC',
    [hotel_id],
    callback
  );
}

function todasPendentes(callback) {
  db.query(
    'SELECT a.*, h.nome AS hotel_nome FROM avaliacoes a JOIN hoteis h ON a.hotel_id = h.id WHERE a.aprovado = FALSE ORDER BY a.criado_em DESC',
    callback
  );
}

function criar(dados, callback) {
  const { hotel_id, nome, nota, comentario } = dados;
  db.query(
    'INSERT INTO avaliacoes (hotel_id, nome, nota, comentario) VALUES (?, ?, ?, ?)',
    [hotel_id, nome, nota, comentario],
    (erro, resultado) => {
      if (erro) return callback(erro);
      callback(null, { id: resultado.insertId, mensagem: 'Avaliação submetida, aguarda aprovação' });
    }
  );
}

function aprovar(id, callback) {
  db.query('UPDATE avaliacoes SET aprovado = TRUE WHERE id = ?', [id], callback);
}

function eliminar(id, callback) {
  db.query('DELETE FROM avaliacoes WHERE id = ?', [id], callback);
}

module.exports = { listarPorHotel, todasPendentes, criar, aprovar, eliminar };