module.exports = (req, res, next) => {
  if (!req.utilizador || req.utilizador.role !== 'admin') {
    return res.status(403).json({ erro: 'Não tens permissão para aceder aqui.' });
  }
  next();
};
