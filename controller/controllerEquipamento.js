const createError = require('http-errors');
const Equipamento = require('../model/equipamento.js');
const { Participante, Espaco, Reserva } = require('../model/modelos.js');

// dashboard de equipamentos: contagens obtidas por consultas ao MongoDB
exports.dashboard = async function (req, res, next) {
  try {
    const totalEquipamentos = await Equipamento.countDocuments({});
    const indisponiveis = await Equipamento.countDocuments({ quantidade_disponivel: 0 });
    const baixaDisponibilidade = await Equipamento.countDocuments({
      quantidade_disponivel: { $gt: 0, $lt: 3 }
    });
    const altaDisponibilidade = await Equipamento.countDocuments({
      quantidade_disponivel: { $gte: 3 }
    });

    const qtdAudio = await Equipamento.countDocuments({ categoria: 'AUDIO' });
    const qtdVideo = await Equipamento.countDocuments({ categoria: 'VIDEO' });
    const qtdInformatica = await Equipamento.countDocuments({ categoria: 'INFORMATICA' });

    const contexto = {
      titulo_pagina: 'Dashboard de Equipamentos',
      totalEquipamentos: totalEquipamentos,
      indisponiveis: indisponiveis,
      baixaDisponibilidade: baixaDisponibilidade,
      altaDisponibilidade: altaDisponibilidade,
      qtdAudio: qtdAudio,
      qtdVideo: qtdVideo,
      qtdInformatica: qtdInformatica
    };
    res.render('dashboard', contexto);
  } catch (err) {
    next(err);
  }
};

exports.detalhes = async function (req, res, next) {
  try {
    const equipamento = await Equipamento.findById(req.params.id);
    if (!equipamento) {
      return next(createError(404, 'Equipamento não encontrado.'));
    }

    // transforma o objeto "detalhes" em uma lista de pares chave/valor para a view
    const listaDetalhes = [];
    const detalhes = equipamento.detalhes || {};
    Object.keys(detalhes).forEach(function (chave) {
      listaDetalhes.push({ chave: chave, valor: detalhes[chave] });
    });

    const contexto = {
      titulo_pagina: 'Detalhes do Equipamento',
      equipamento: equipamento,
      listaDetalhes: listaDetalhes
    };
    res.render('detalhesEquipamento', contexto);
  } catch (err) {
    next(err);
  }
};

exports.altera_quantidade_get = async function (req, res, next) {
  try {
    const equipamento = await Equipamento.findById(req.params.id, 'nome quantidade_disponivel');
    if (!equipamento) {
      return next(createError(404, 'Equipamento não encontrado.'));
    }

    const contexto = {
      titulo_pagina: 'Alteração de Quantidade Disponível',
      equipamento: equipamento
    };
    res.render('alteraQuantidade', contexto);
  } catch (err) {
    next(err);
  }
};

exports.altera_quantidade_post = async function (req, res, next) {
  try {
    const id = req.body.id;

    // atualiza apenas o campo quantidade_disponivel (runValidators aplica o mínimo 0 do modelo)
    await Equipamento.updateOne(
      { _id: id },
      { quantidade_disponivel: Number(req.body.quantidade_disponivel) },
      { runValidators: true }
    );

    res.redirect('/equipamento/detalhes/' + id);
  } catch (err) {
    next(err);
  }
};

exports.reservar_get = async function (req, res, next) {
  try {
    const equipamento = await Equipamento.findById(req.params.id, 'nome categoria quantidade_disponivel');
    if (!equipamento) {
      return next(createError(404, 'Equipamento não encontrado.'));
    }
    const espacos = await Espaco.findAll({ order: [['id', 'ASC']] });

    const contexto = {
      titulo_pagina: 'Realização de Reserva',
      equipamento: equipamento,
      espacos: espacos,
      indisponivel: equipamento.quantidade_disponivel <= 0
    };
    res.render('realizaReserva', contexto);
  } catch (err) {
    next(err);
  }
};

exports.reservar_post = async function (req, res, next) {
  try {
    const equipamento = await Equipamento.findById(req.body.equipamento_id, 'nome');
    const espaco = await Espaco.findByPk(Number(req.body.espaco_id));
    // simula o usuário autenticado: participante localizado pelo e-mail usado no povoamento
    const participante = await Participante.findOne({
      where: { email: 'ana.martins@centro.edu.br' }
    });

    if (!equipamento || !espaco || !participante) {
      return next(createError(404, 'Equipamento, espaço ou participante não encontrado.'));
    }

    const reserva = await Reserva.create({
      data_uso: req.body.data_uso,
      periodo: req.body.periodo,
      quantidade: Number(req.body.quantidade),
      status: 'PENDENTE',
      equipamento_mongodb_id: String(equipamento._id),
      participante_id: participante.id,
      espaco_id: espaco.id
    });

    const contexto = {
      titulo_pagina: 'Reserva Realizada',
      participanteNome: participante.nome,
      equipamentoNome: equipamento.nome,
      espacoNome: espaco.nome,
      dataUsoFormatada: new Date(reserva.data_uso + 'T00:00:00').toLocaleDateString('pt-BR'),
      periodo: reserva.periodo,
      quantidade: reserva.quantidade,
      status: reserva.status
    };
    res.render('confirmacaoReserva', contexto);
  } catch (err) {
    next(err);
  }
};
