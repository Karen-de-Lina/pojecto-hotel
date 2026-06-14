const db = require('../../config/db');

async function buscarPorHotel(hotel_id) {
  const [rows] = await db.promise().query('SELECT * FROM sala_conferencias WHERE hotel_id = ?', [hotel_id]);
  return rows[0];
}

async function criar(dados) {
  const { hotel_id, nome, descricao, lotacao, foto_url_1, foto_url_2, foto_url_3 } = dados;
  const [resultado] = await db.promise().query(
    'INSERT INTO sala_conferencias (hotel_id, nome, descricao, lotacao, foto_url_1, foto_url_2, foto_url_3) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [hotel_id, nome, descricao, lotacao, foto_url_1, foto_url_2, foto_url_3]
  );
  return { id: resultado.insertId, nome };
}

async function atualizar(id, dados) {
  const { nome, descricao, lotacao, foto_url_1, foto_url_2, foto_url_3 } = dados;
  await db.promise().query(
    'UPDATE sala_conferencias SET nome=?, descricao=?, lotacao=?, foto_url_1=?, foto_url_2=?, foto_url_3=? WHERE id=?',
    [nome, descricao, lotacao, foto_url_1, foto_url_2, foto_url_3, id]
  );
}

async function eliminar(id) {
  await db.promise().query('DELETE FROM sala_conferencias WHERE id = ?', [id]);
}

module.exports = { buscarPorHotel, criar, atualizar, eliminar };