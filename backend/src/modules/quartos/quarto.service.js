const db = require('../../config/db');

async function listarPorHotel(hotel_id) {
  const [rows] = await db.promise().query('SELECT * FROM quartos WHERE hotel_id = ?', [hotel_id]);
  return rows;
}

async function buscarPorId(id) {
  const [rows] = await db.promise().query('SELECT * FROM quartos WHERE id = ?', [id]);
  return rows[0];
}

async function criar(dados) {
  const { hotel_id, nome, descricao, preco, numero_pessoas, foto_url, foto_url_2, foto_url_3, foto_url_4 } = dados;
  const [resultado] = await db.promise().query(
    'INSERT INTO quartos (hotel_id, nome, descricao, preco, numero_pessoas, foto_url, foto_url_2, foto_url_3, foto_url_4) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [hotel_id, nome, descricao, preco, numero_pessoas, foto_url, foto_url_2, foto_url_3, foto_url_4]
  );
  return { id: resultado.insertId, nome };
}

async function atualizar(id, dados) {
  const { nome, descricao, preco, numero_pessoas, foto_url, foto_url_2, foto_url_3, foto_url_4 } = dados;
  await db.promise().query(
    'UPDATE quartos SET nome=?, descricao=?, preco=?, numero_pessoas=?, foto_url=?, foto_url_2=?, foto_url_3=?, foto_url_4=? WHERE id=?',
    [nome, descricao, preco, numero_pessoas, foto_url, foto_url_2, foto_url_3, foto_url_4, id]
  );
}

async function eliminar(id) {
  await db.promise().query('DELETE FROM quartos WHERE id = ?', [id]);
}

module.exports = { listarPorHotel, buscarPorId, criar, atualizar, eliminar };