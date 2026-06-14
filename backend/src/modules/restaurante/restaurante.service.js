const db = require('../../config/db');

async function buscarPorHotel(hotel_id) {
  const [rows] = await db.promise().query('SELECT * FROM restaurante WHERE hotel_id = ?', [hotel_id]);
  return rows[0];
}

async function criar(dados) {
  const { hotel_id, nome, descricao, hora_abertura, hora_fecho,
    foto_url_1, foto_url_2, foto_url_3,
    foto_prato_1, foto_prato_2, foto_prato_3 } = dados;

  const [resultado] = await db.promise().query(
    `INSERT INTO restaurante (hotel_id, nome, descricao, hora_abertura, hora_fecho,
      foto_url_1, foto_url_2, foto_url_3, foto_prato_1, foto_prato_2, foto_prato_3)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [hotel_id, nome, descricao, hora_abertura, hora_fecho,
     foto_url_1, foto_url_2, foto_url_3, foto_prato_1, foto_prato_2, foto_prato_3]
  );
  return { id: resultado.insertId, nome };
}

async function atualizar(id, dados) {
  const { nome, descricao, hora_abertura, hora_fecho,
    foto_url_1, foto_url_2, foto_url_3,
    foto_prato_1, foto_prato_2, foto_prato_3 } = dados;

  await db.promise().query(
    `UPDATE restaurante SET nome=?, descricao=?, hora_abertura=?, hora_fecho=?,
      foto_url_1=?, foto_url_2=?, foto_url_3=?,
      foto_prato_1=?, foto_prato_2=?, foto_prato_3=?
     WHERE id=?`,
    [nome, descricao, hora_abertura, hora_fecho,
     foto_url_1, foto_url_2, foto_url_3,
     foto_prato_1, foto_prato_2, foto_prato_3, id]
  );
}

async function eliminar(id) {
  await db.promise().query('DELETE FROM restaurante WHERE id = ?', [id]);
}

module.exports = { buscarPorHotel, criar, atualizar, eliminar };