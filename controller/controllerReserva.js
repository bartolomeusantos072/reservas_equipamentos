const { Participante, Espaco, Reserva } = require('../model/modelos.js');
const Equipamento = require('../model/equipamento.js');

const STATUS_VALIDOS = ['PENDENTE', 'CONFIRMADA', 'CANCELADA'];

function formatarDataBR(dataValor) {
  if (!dataValor) {
    return '';
  }
  if (dataValor instanceof Date) {
    return dataValor.toLocaleDateString('pt-BR');
  }
  const texto = String(dataValor);
  const apenasData = texto.split('T')[0];
  const partes = apenasData.split('-');
  if (partes.length === 3) {
    return new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2])).toLocaleDateString('pt-BR');
  }
  return texto;
}

exports.gerenciamento = async function (req, res) {
  // reservas da mais recente para a mais antiga (id desempata reservas criadas no mesmo instante)
  const reservasDb = await Reserva.findAll({
    order: [['criada_em', 'DESC'], ['id', 'DESC']]
  });

  const reservasFormatadas = [];
  for (let i = 0; i < reservasDb.length; i++) {
    const r = reservasDb[i];
    // métodos gerados pelos relacionamentos Sequelize
    const participante = await r.getParticipante();
    const espaco = await r.getEspaco();
    // equipamento no MongoDB, a partir do identificador armazenado
    const equipamento = await Equipamento.findById(r.equipamento_mongodb_id, 'nome');

    reservasFormatadas.push({
      id: r.id,
      dataReservaFormatada: formatarDataBR(r.criada_em),
      participanteNome: participante.nome,
      espacoNome: espaco.nome,
      equipamentoNome: equipamento ? equipamento.nome : r.equipamento_mongodb_id,
      dataUsoFormatada: formatarDataBR(r.data_uso),
      periodo: r.periodo,
      quantidade: r.quantidade,
      status: r.status,
      ultimaAtualizacaoFormatada: formatarDataBR(r.atualizada_em)
    });
  }

  const espacosDb = await Espaco.findAll({
    order: [['id', 'ASC']]
  });

  const contagemPorEspaco = [];
  for (let i = 0; i < espacosDb.length; i++) {
    const espaco = espacosDb[i];
    contagemPorEspaco.push({
      nome: espaco.nome,
      totalReservas: await espaco.countReservas() // conta todos os status
    });
  }

  const contexto = {
    titulo_pagina: 'Gerenciamento de Reservas',
    reservas: reservasFormatadas,
    semReservas: reservasFormatadas.length === 0,
    contagemPorEspaco: contagemPorEspaco
  };
  res.render('gerenciamentoReservas', contexto);
};

exports.altera_status = async function (req, res) {
  const reservaId = Number(req.body.reserva_id);
  const novoStatus = req.body.status;

  if (STATUS_VALIDOS.includes(novoStatus)) {
    await Reserva.update(
      { status: novoStatus },
      { where: { id: reservaId } }
    );
  }

  res.redirect('/reserva');
};