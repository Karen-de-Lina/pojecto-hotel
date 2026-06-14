const db = require('../../config/db');

async function buscarPorHotel(hotel_id) {
  const [rows] = await db.promise().query('SELECT * FROM bar WHERE hotel_id = ?', [hotel_id]);
  return rows[0];
}

async function criar(dados) {
  const { hotel_id, nome, descricao, hora_abertura, hora_fecho,
    foto_url_1, foto_url_2, foto_url_3,
    foto_bebida_1, foto_bebida_2, foto_bebida_3 } = dados;

  const [resultado] = await db.promise().query(
    `INSERT INTO bar (hotel_id, nome, descricao, hora_abertura, hora_fecho,
      foto_url_1, foto_url_2, foto_url_3, foto_bebida_1, foto_bebida_2, foto_bebida_3)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [hotel_id, nome, descricao, hora_abertura, hora_fecho,
     foto_url_1, foto_url_2, foto_url_3, foto_bebida_1, foto_bebida_2, foto_bebida_3]
  );
  return { id: resultado.insertId, nome };
}

async function atualizar(id, dados) {
  const { nome, descricao, hora_abertura, hora_fecho,
    foto_url_1, foto_url_2, foto_url_3,
    foto_bebida_1, foto_bebida_2, foto_bebida_3 } = dados;

  await db.promise().query(
    `UPDATE bar SET nome=?, descricao=?, hora_abertura=?, hora_fecho=?,
      foto_url_1=?, foto_url_2=?, foto_url_3=?,
      foto_bebida_1=?, foto_bebida_2=?, foto_bebida_3=?
     WHERE id=?`,
    [nome, descricao, hora_abertura, hora_fecho,
     foto_url_1, foto_url_2, foto_url_3,
     foto_bebida_1, foto_bebida_2, foto_bebida_3, id]
  );
}

async function eliminar(id) {
  await db.promise().query('DELETE FROM bar WHERE id = ?', [id]);
}

module.exports = { buscarPorHotel, criar, atualizar, eliminar };