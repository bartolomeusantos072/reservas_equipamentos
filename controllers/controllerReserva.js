const { Participante, Espaco, Reserva } = require('../model/modelos.js');
const Equipamento = require('../model/equipamento.js');

function formatarDataBR(dataValor) {
  if (!dataValor) {
    return '';
  }
  const texto = String(dataValor);
  const partes = texto.split('-');
  if (partes.length === 3) {
    return new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2])).toLocaleDateString('pt-BR');
  }
  return texto;
}

exports.gerenciamento = async function (req, res) {
  const reservasDb = await Reserva.findAll({
    include: [Participante, Espaco],
    order: [['id', 'ASC']]
  });

  const reservasFormatadas = [];
  for (let i = 0; i < reservasDb.length; i++) {
    const r = reservasDb[i];
    const equipamento = await Equipamento.findById(r.equipamento_mongodb_id, 'nome');
    reservasFormatadas.push({
      id: r.id,
      participanteNome: r.Participante ? r.Participante.nome : '',
      equipamentoNome: equipamento ? equipamento.nome : r.equipamento_mongodb_id,
      espacoNome: r.Espaco ? r.Espaco.nome : '',
      dataUsoFormatada: formatarDataBR(r.data_uso),
      periodo: r.periodo,
      quantidade: r.quantidade,
      status: r.status
    });
  }

  const espacosDb = await Espaco.findAll({
    order: [['id', 'ASC']]
  });

  const contagemPorEspaco = [];
  for (let i = 0; i < espacosDb.length; i++) {
    const espaco = espacosDb[i];
    const totalReservas = await Reserva.count({
      where: { espaco_id: espaco.id }
    });
    contagemPorEspaco.push({
      nome: espaco.nome,
      totalReservas: totalReservas
    });
  }

  const contexto = {
    titulo_pagina: 'Gerenciamento de Reservas',
    reservas: reservasFormatadas,
    contagemPorEspaco: contagemPorEspaco
  };
  res.render('gerenciamentoReservas', contexto);
};

exports.altera_status = async function (req, res) {
  const reservaId = Number(req.body.reserva_id);
  const novoStatus = req.body.status;

  await Reserva.update(
    { status: novoStatus },
    { where: { id: reservaId } }
  );

  res.redirect('/reserva');
};