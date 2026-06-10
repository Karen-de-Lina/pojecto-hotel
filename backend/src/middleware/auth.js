const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'chave-secreta-guia-hoteis';

module.exports = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ erro: 'Acesso negado. Token não fornecido.' });
  }

  try {
    const dados = jwt.verify(token, SECRET);
    req.utilizador = dados;
    next();
  } catch {
    res.status(401).json({ erro: 'Token inválido ou expirado.' });
  }
};
