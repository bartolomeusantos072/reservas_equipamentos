const Equipamento = require('../model/equipamento.js');
const { Participante, Espaco, Reserva } = require('../model/modelos.js');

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
  const id = req.params.id;
  const equipamento = await Equipamento.findById(id, 'nome categoria quantidade_disponivel');
  const espacos = await Espaco.findAll();
  const indisponivel = !equipamento || equipamento.quantidade_disponivel <= 0;

  const contexto = {
    titulo_pagina: 'Realização de Reserva',
    equipamento: equipamento,
    espacos: espacos,
    indisponivel: indisponivel
  };
  res.render('realizaReserva', contexto);
};

exports.reservar_post = async function (req, res) {
  const equipamentoId = req.body.equipamento_id;
  const dataUso = req.body.data_uso;
  const periodo = req.body.periodo;
  const quantidade = Number(req.body.quantidade);
  const espacoId = Number(req.body.espaco_id);

  const equipamento = await Equipamento.findById(equipamentoId, 'nome categoria quantidade_disponivel');
  const espaco = await Espaco.findByPk(espacoId);
  const participante = await Participante.findOne({
    where: { email: 'ana.martins@centro.edu.br' }
  });

  const reservaCriada = await Reserva.create({
    data_uso: dataUso,
    periodo: periodo,
    quantidade: quantidade,
    status: 'PENDENTE',
    equipamento_mongodb_id: String(equipamento._id),
    participante_id: participante.id,
    espaco_id: espaco.id
  });

  const partesData = dataUso.split('-');
  const dataFormatada = partesData.length === 3
    ? new Date(Number(partesData[0]), Number(partesData[1]) - 1, Number(partesData[2])).toLocaleDateString('pt-BR')
    : dataUso;

  const contexto = {
    titulo_pagina: 'Reserva Realizada',
    participanteNome: participante.nome,
    equipamentoNome: equipamento.nome,
    espacoNome: espaco.nome,
    dataUsoFormatada: dataFormatada,
    periodo: periodo,
    quantidade: reservaCriada.quantidade,
    status: reservaCriada.status
  };
  res.render('confirmacaoReserva', contexto);
};