const db = require('../../config/db');

function listarTodos(filtros, callback) {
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
  db.query(sql, valores, callback);
}

function buscarPorId(id, callback) {
  const sql = `
    SELECT h.*, r.nome AS regiao_nome, r.cidade
    FROM hoteis h
    LEFT JOIN regioes r ON h.regiao_id = r.id
    WHERE h.id = ? AND h.ativo = TRUE
  `;
  db.query(sql, [id], (erro, resultado) => {
    if (erro) return callback(erro);
    callback(null, resultado[0]);
  });
}

function criar(dados, callback) {
  const { regiao_id, nome, descricao, endereco, telefone, email, estrelas, preco_noite, foto_principal } = dados;
  db.query(
    'INSERT INTO hoteis (regiao_id, nome, descricao, endereco, telefone, email, estrelas, preco_noite, foto_principal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [regiao_id, nome, descricao, endereco, telefone, email, estrelas, preco_noite, foto_principal],
    (erro, resultado) => {
      if (erro) {
        console.error('Erro ao criar hotel:', erro);
        return callback(erro);
      }
      callback(null, { id: resultado.insertId, nome });
    }
  );
}

function atualizar(id, dados, callback) {
  const { regiao_id, nome, descricao, endereco, telefone, email, estrelas, preco_noite, foto_principal } = dados;
  db.query(
    'UPDATE hoteis SET regiao_id=?, nome=?, descricao=?, endereco=?, telefone=?, email=?, estrelas=?, preco_noite=?, foto_principal=? WHERE id=?',
    [regiao_id, nome, descricao, endereco, telefone, email, estrelas, preco_noite, foto_principal, id],
    (erro, resultado) => {
      if (erro) {
        console.error('Erro ao atualizar hotel:', erro);
        return callback(erro);
      }
      callback(null, resultado);
    }
  );
}

function eliminar(id, callback) {
  db.query('UPDATE hoteis SET ativo = FALSE WHERE id = ?', [id], callback);
}

module.exports = { listarTodos, buscarPorId, criar, atualizar, eliminar };
