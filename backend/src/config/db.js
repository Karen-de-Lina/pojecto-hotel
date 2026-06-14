const mysql = require('mysql2');
require('dotenv').config();

const conexao = mysql.createPool({
  host:     process.env.DB_HOST,
  user:     process.env.DB_USER,
  password: process.env.DB_SENHA,
  database: process.env.DB_NOME,
  port:     process.env.DB_PORT || 3307
});

conexao.getConnection((erro, connection) => {
  if (erro) {
    console.log('Erro ao ligar à base de dados:', erro);
    return;
  }
  console.log('Base de dados ligada com sucesso!');
});

module.exports = conexao;