exports.get_tela_principal = async function (req, res) {
  const contexto = {
    titulo_pagina: 'Centro de Atividades',
    equipamentos: []
  };
  res.render('index', contexto);
};

exports.post_tela_principal = async function (req, res) {
  res.redirect('/');
};

exports.povoamento = async function (req, res) {
  res.redirect('/');
};

exports.dashboard = async function (req, res) {
  const contexto = {
    titulo_pagina: 'Dashboard de Equipamentos'
  };
  res.render('dashboard', contexto);
};