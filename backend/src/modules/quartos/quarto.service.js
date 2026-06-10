const db = require('../../config/db');

function listarPorHotel(hotel_id, callback) {
  db.query('SELECT * FROM quartos WHERE hotel_id = ?', [hotel_id], callback);
}

function buscarPorId(id, callback) {
  db.query('SELECT * FROM quartos WHERE id = ?', [id], (erro, resultado) => {
    if (erro) return callback(erro);
    callback(null, resultado[0]);
  });
}

function criar(dados, callback) {
  const { hotel_id, nome, descricao, preco, numero_pessoas, foto_url, foto_url_2, foto_url_3, foto_url_4 } = dados;
  db.query(
    'INSERT INTO quartos (hotel_id, nome, descricao, preco, numero_pessoas, foto_url, foto_url_2, foto_url_3, foto_url_4) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [hotel_id, nome, descricao, preco, numero_pessoas, foto_url, foto_url_2, foto_url_3, foto_url_4],
    (erro, resultado) => {
      if (erro) return callback(erro);
      callback(null, { id: resultado.insertId, nome });
    }
  );
}

function atualizar(id, dados, callback) {
  const { nome, descricao, preco, numero_pessoas, foto_url, foto_url_2, foto_url_3, foto_url_4 } = dados;
  db.query(
    'UPDATE quartos SET nome=?, descricao=?, preco=?, numero_pessoas=?, foto_url=?, foto_url_2=?, foto_url_3=?, foto_url_4=? WHERE id=?',
    [nome, descricao, preco, numero_pessoas, foto_url, foto_url_2, foto_url_3, foto_url_4, id],
    callback
  );
}
function eliminar(id, callback) {
  db.query('DELETE FROM quartos WHERE id = ?', [id], callback);
}

module.exports = { listarPorHotel, buscarPorId, criar, atualizar, eliminar };