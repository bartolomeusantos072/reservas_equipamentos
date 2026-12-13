exports.gerenciamento = async function (req, res) {
  const contexto = {
    titulo_pagina: 'Gerenciamento de Reservas'
  };
  res.render('gerenciamentoReservas', contexto);
};

exports.altera_status = async function (req, res) {
  res.redirect('/reserva');
};