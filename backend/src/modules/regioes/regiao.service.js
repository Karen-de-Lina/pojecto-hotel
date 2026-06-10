const db = require('../../config/db');

function listarTodas(callback) {
  db.query('SELECT * FROM regioes ORDER BY nome', callback);
}

function buscarPorId(id, callback) {
  db.query('SELECT * FROM regioes WHERE id = ?', [id], (erro, resultado) => {
    if (erro) return callback(erro);
    callback(null, resultado[0]);
  });
}

function criar(dados, callback) {
  const { nome, descricao, cidade } = dados;
  db.query(
    'INSERT INTO regioes (nome, descricao, cidade) VALUES (?, ?, ?)',
    [nome, descricao, cidade],
    (erro, resultado) => {
      if (erro) return callback(erro);
      callback(null, { id: resultado.insertId, nome });
    }
  );
}

function atualizar(id, dados, callback) {
  const { nome, descricao, cidade } = dados;
  db.query(
    'UPDATE regioes SET nome = ?, descricao = ?, cidade = ? WHERE id = ?',
    [nome, descricao, cidade, id],
    callback
  );
}

function eliminar(id, callback) {
  db.query('DELETE FROM regioes WHERE id = ?', [id], callback);
}

module.exports = { listarTodas, buscarPorId, criar, atualizar, eliminar };