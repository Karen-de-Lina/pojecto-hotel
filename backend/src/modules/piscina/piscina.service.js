const db = require('../../config/db');

async function buscarPorHotel(hotel_id) {
  const [rows] = await db.promise().query('SELECT * FROM piscina WHERE hotel_id = ?', [hotel_id]);
  return rows[0];
}

async function criar(dados) {
  const { hotel_id, descricao, foto_url_1, foto_url_2, foto_url_3 } = dados;
  const [resultado] = await db.promise().query(
    'INSERT INTO piscina (hotel_id, descricao, foto_url_1, foto_url_2, foto_url_3) VALUES (?, ?, ?, ?, ?)',
    [hotel_id, descricao, foto_url_1, foto_url_2, foto_url_3]
  );
  return { id: resultado.insertId };
}

async function atualizar(id, dados) {
  const { descricao, foto_url_1, foto_url_2, foto_url_3 } = dados;
  await db.promise().query(
    'UPDATE piscina SET descricao=?, foto_url_1=?, foto_url_2=?, foto_url_3=? WHERE id=?',
    [descricao, foto_url_1, foto_url_2, foto_url_3, id]
  );
}

async function eliminar(id) {
  await db.promise().query('DELETE FROM piscina WHERE id = ?', [id]);
}

module.exports = { buscarPorHotel, criar, atualizar, eliminar };