const db = require('../../config/db');

async function listarTodos(filtros) {
  let sql = `
    SELECT h.*, r.nome AS regiao_nome, r.cidade
    FROM hoteis h
    LEFT JOIN regioes r ON h.regiao_id = r.id
    WHERE h.ativo = TRUE
  `;
  const valores = [];

  if (filtros.regiao_id) {
    sql += ' AND h.regiao_id = ?';
    valores.push(filtros.regiao_id);
  }
  if (filtros.estrelas) {
    sql += ' AND h.estrelas = ?';
    valores.push(filtros.estrelas);
  }
  if (filtros.nome) {
    sql += ' AND h.nome LIKE ?';
    valores.push(`%${filtros.nome}%`);
  }

  sql += ' ORDER BY h.estrelas DESC, h.nome';
  const [rows] = await db.promise().query(sql, valores);
  return rows;
}

async function buscarPorId(id) {
  const [rows] = await db.promise().query(`
    SELECT h.*, r.nome AS regiao_nome, r.cidade
    FROM hoteis h
    LEFT JOIN regioes r ON h.regiao_id = r.id
    WHERE h.id = ? AND h.ativo = TRUE
  `, [id]);
  return rows[0];
}

async function criar(dados) {
  const {
    regiao_id, nome, descricao, endereco, telefone, email,
    estrelas, preco_noite, foto_principal, foto_url_2, foto_url_3,
    wifi_gratuito, estacionamento, lavandaria, servico_quarto
  } = dados;

  const [resultado] = await db.promise().query(
    `INSERT INTO hoteis 
      (regiao_id, nome, descricao, endereco, telefone, email, estrelas, preco_noite,
       foto_principal, foto_url_2, foto_url_3, wifi_gratuito, estacionamento, lavandaria, servico_quarto)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [regiao_id, nome, descricao, endereco, telefone, email, estrelas, preco_noite,
     foto_principal, foto_url_2, foto_url_3, wifi_gratuito, estacionamento, lavandaria, servico_quarto]
  );
  return { id: resultado.insertId, nome };
}

async function atualizar(id, dados) {
  const {
    regiao_id, nome, descricao, endereco, telefone, email,
    estrelas, preco_noite, foto_principal, foto_url_2, foto_url_3,
    wifi_gratuito, estacionamento, lavandaria, servico_quarto
  } = dados;

  await db.promise().query(
    `UPDATE hoteis SET
      regiao_id=?, nome=?, descricao=?, endereco=?, telefone=?, email=?,
      estrelas=?, preco_noite=?, foto_principal=?, foto_url_2=?, foto_url_3=?,
      wifi_gratuito=?, estacionamento=?, lavandaria=?, servico_quarto=?
     WHERE id=?`,
    [regiao_id, nome, descricao, endereco, telefone, email, estrelas, preco_noite,
     foto_principal, foto_url_2, foto_url_3, wifi_gratuito, estacionamento, lavandaria, servico_quarto, id]
  );
}

async function eliminar(id) {
  await db.promise().query('UPDATE hoteis SET ativo = FALSE WHERE id = ?', [id]);
}

module.exports = { listarTodos, buscarPorId, criar, atualizar, eliminar };