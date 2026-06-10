const express = require('express');
const cors    = require('cors');
const jwt     = require('jsonwebtoken');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('../../frontend'));

const SECRET = process.env.JWT_SECRET || 'chave-secreta-guia-hoteis';

//  Rota de Login 
app.post('/utilizadores/login', (req, res) => {
  const { email, password } = req.body;
  // Credenciais padrão do admin
  if (email === 'admin@hotel.com' && password === 'admin123') {
    const token = jwt.sign({ id: 1, role: 'admin' }, SECRET, { expiresIn: '24h' });
    return res.json({ token });
  }
  return res.status(401).json({ erro: 'Credenciais inválidas' });
});

// Rotas da API
app.use('/regioes',      require('./modules/regioes/regiao.routes'));
app.use('/hoteis',       require('./modules/hoteis/hotel.routes'));
app.use('/quartos',      require('./modules/quartos/quarto.routes'));
app.use('/avaliacoes',   require('./modules/avaliacoes/avaliacao.routes'));

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ erro: 'Erro interno do servidor' });
});

module.exports = app;
