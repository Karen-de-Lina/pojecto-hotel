const db = require('../../config/db');

async function listarTodas() {
  const [rows] = await db.promise().query('SELECT * FROM regioes ORDER BY nome');
  return rows;
}

async function buscarPorId(id) {
  const [rows] = await db.promise().query('SELECT * FROM regioes WHERE id = ?', [id]);
  return rows[0];
}

async function criar(dados) {
  const { nome, descricao, cidade } = dados;
  const [resultado] = await db.promise().query(
    'INSERT INTO regioes (nome, descricao, cidade) VALUES (?, ?, ?)',
    [nome, descricao, cidade]
  );
  return { id: resultado.insertId, nome };
}

async function atualizar(id, dados) {
  const { nome, descricao, cidade } = dados;
  await db.promise().query(
    'UPDATE regioes SET nome = ?, descricao = ?, cidade = ? WHERE id = ?',
    [nome, descricao, cidade, id]
  );
}

async function eliminar(id) {
  await db.promise().query('DELETE FROM regioes WHERE id = ?', [id]);
}

module.exports = { listarTodas, buscarPorId, criar, atualizar, eliminar };