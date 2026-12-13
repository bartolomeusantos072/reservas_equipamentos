const Equipamento = require('../model/equipamento.js');

exports.detalhes = async function (req, res) {
  const id = req.params.id;
  const equipamento = await Equipamento.findById(id);

  const listaDetalhes = [];
  if (equipamento && equipamento.detalhes) {
    const chaves = Object.keys(equipamento.detalhes);
    for (let i = 0; i < chaves.length; i++) {
      const chave = chaves[i];
      listaDetalhes.push({
        chave: chave,
        valor: equipamento.detalhes[chave]
      });
    }
  }

  const contexto = {
    titulo_pagina: 'Detalhes do Equipamento',
    equipamento: equipamento,
    listaDetalhes: listaDetalhes
  };
  res.render('detalhesEquipamento', contexto);
};

exports.altera_quantidade_get = async function (req, res) {
  const id = req.params.id;
  const equipamento = await Equipamento.findById(id);

  const contexto = {
    titulo_pagina: 'Alteração de Quantidade Disponível',
    equipamento: equipamento
  };
  res.render('alteraQuantidade', contexto);
};

exports.altera_quantidade_post = async function (req, res) {
  const id = req.body.id;
  const novaQuantidade = Number(req.body.quantidade_disponivel);

  await Equipamento.updateOne(
    { _id: id },
    { quantidade_disponivel: novaQuantidade }
  );

  res.redirect('/equipamento/detalhes/' + id);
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