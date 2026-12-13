exports.detalhes = async function (req, res) {
  const contexto = {
    titulo_pagina: 'Detalhes do Equipamento'
  };
  res.render('detalhesEquipamento', contexto);
};

exports.altera_quantidade_get = async function (req, res) {
  const contexto = {
    titulo_pagina: 'Alteração de Quantidade Disponível'
  };
  res.render('alteraQuantidade', contexto);
};

exports.altera_quantidade_post = async function (req, res) {
  res.redirect('/');
};

exports.reservar_get = async function (req, res) {
  const contexto = {
    titulo_pagina: 'Realização de Reserva'
  };
  res.render('realizaReserva', contexto);
};

exports.reservar_post = async function (req, res) {
  const contexto = {
    titulo_pagina: 'Reserva Realizada'
  };
  res.render('confirmacaoReserva', contexto);
};