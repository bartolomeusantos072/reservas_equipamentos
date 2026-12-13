const { Participante, Espaco, Reserva, sequelize } = require('../model/modelos.js');
const Equipamento = require('../model/equipamento.js');

exports.get_tela_principal = async function (req, res) {
  try {
    const equipamentos = await Equipamento.find(
      {},
      'nome categoria quantidade_disponivel',
      { sort: { nome: 1 }, limit: 6 }
    );

    const contexto = {
      titulo_pagina: 'Centro de Atividades',
      equipamentos: equipamentos,
      termo_pesquisa: '',
      sem_equipamentos: equipamentos.length === 0,
      sem_resultados: false
    };
    res.render('index', contexto);
  } catch (err) {
    console.error('Erro ao carregar tela principal:', err);
    res.status(500).render('error', {
      message: 'Erro ao carregar a tela principal.',
      error: err
    });
  }
};

exports.post_tela_principal = async function (req, res) {
  try {
    const termo = req.body.pesquisa ? req.body.pesquisa.trim() : '';

    if (termo === '') {
      res.redirect('/');
      return;
    }

    const equipamentos = await Equipamento.find(
      { $text: { $search: termo } },
      'nome categoria quantidade_disponivel',
      { sort: { nome: 1 }, limit: 6 }
    );

    const contexto = {
      titulo_pagina: 'Resultados para "' + termo + '"',
      equipamentos: equipamentos,
      termo_pesquisa: termo,
      sem_equipamentos: false,
      sem_resultados: equipamentos.length === 0
    };
    res.render('index', contexto);
  } catch (err) {
    console.error('Erro ao pesquisar equipamentos:', err);
    res.status(500).render('error', {
      message: 'Erro ao realizar a pesquisa de equipamentos.',
      error: err
    });
  }
};

exports.povoamento = async function (req, res) {
  try {
    await sequelize.sync({ alter: true });

    // Evita erro de e-mail duplicado se /povoamento for chamado novamente
    const jaExiste = await Participante.findOne({
      where: { email: 'ana.martins@centro.edu.br' }
    });
    if (jaExiste) {
      res.redirect('/');
      return;
    }

    const p1 = await Participante.create({
      nome: 'Ana Martins',
      email: 'ana.martins@centro.edu.br',
      telefone: '31999990001'
    });
    const p2 = await Participante.create({
      nome: 'Bruno Silva',
      email: 'bruno.silva@centro.edu.br'
    });
    const p3 = await Participante.create({
      nome: 'Carla Souza',
      email: 'carla.souza@centro.edu.br',
      telefone: '31999990003'
    });

    const e1 = await Espaco.create({
      nome: 'Auditório',
      localizacao: 'Térreo',
      capacidade_pessoas: 120
    });
    const e2 = await Espaco.create({
      nome: 'Laboratório',
      localizacao: 'Bloco A - Sala 102',
      capacidade_pessoas: 30
    });
    const e3 = await Espaco.create({
      nome: 'Sala de Reuniões',
      localizacao: '1º Andar',
      capacidade_pessoas: 16
    });

    const eqCaixaSom = await Equipamento.create({
      nome: 'Caixa de Som Portátil',
      categoria: 'AUDIO',
      quantidade_disponivel: 0,
      detalhes: {
        potencia: '200W RMS',
        conexao: 'Bluetooth e P2'
      }
    });

    const eqMesaSom = await Equipamento.create({
      nome: 'Mesa de Som',
      categoria: 'AUDIO',
      quantidade_disponivel: 2,
      detalhes: {
        canais: 12,
        phantom_power: '48V'
      }
    });

    const eqMicrofone = await Equipamento.create({
      nome: 'Microfone sem Fio',
      categoria: 'AUDIO',
      quantidade_disponivel: 1,
      detalhes: {
        frequencia: 'UHF',
        alcance: '50 metros'
      }
    });

    const eqFone = await Equipamento.create({
      nome: 'Fone de Ouvido Monitor',
      categoria: 'AUDIO',
      quantidade_disponivel: 5,
      detalhes: {
        impedancia: '32 Ohms',
        tipo: 'Over-ear'
      }
    });

    const eqCamera = await Equipamento.create({
      nome: 'Câmera de Vídeo',
      categoria: 'VIDEO',
      quantidade_disponivel: 0,
      detalhes: {
        resolucao: '4K',
        zoom_optico: '20x'
      }
    });

    const eqProjetor = await Equipamento.create({
      nome: 'Projetor Multimídia',
      categoria: 'VIDEO',
      quantidade_disponivel: 2,
      detalhes: {
        lumens: 4000,
        entradas: 'HDMI e VGA'
      }
    });

    const eqTripe = await Equipamento.create({
      nome: 'Tripé de Iluminação',
      categoria: 'VIDEO',
      quantidade_disponivel: 4,
      detalhes: {
        altura_maxima: '2.8m',
        material: 'Alumínio'
      }
    });

    const eqDesktop = await Equipamento.create({
      nome: 'Computador Desktop',
      categoria: 'INFORMATICA',
      quantidade_disponivel: 3,
      detalhes: {
        processador: 'Intel Core i5',
        memoria_ram: '16GB',
        armazenamento: 'SSD 512GB'
      }
    });

    const eqMonitor = await Equipamento.create({
      nome: 'Monitor',
      categoria: 'INFORMATICA',
      quantidade_disponivel: 6,
      detalhes: {
        tela: '24 polegadas',
        conexao: 'HDMI'
      }
    });

    const eqNotebook = await Equipamento.create({
      nome: 'Notebook Didático',
      categoria: 'INFORMATICA',
      quantidade_disponivel: 1,
      detalhes: {
        processador: 'Ryzen 5',
        memoria_ram: '8GB'
      }
    });

    await Reserva.create({
      data_uso: '2026-12-10',
      periodo: 'MANHA',
      quantidade: 1,
      status: 'PENDENTE',
      equipamento_mongodb_id: String(eqMicrofone._id),
      participante_id: p1.id,
      espaco_id: e1.id
    });

    await Reserva.create({
      data_uso: '2026-12-11',
      periodo: 'TARDE',
      quantidade: 2,
      status: 'CONFIRMADA',
      equipamento_mongodb_id: String(eqMesaSom._id),
      participante_id: p2.id,
      espaco_id: e2.id
    });

    await Reserva.create({
      data_uso: '2026-12-12',
      periodo: 'NOITE',
      quantidade: 1,
      status: 'CANCELADA',
      equipamento_mongodb_id: String(eqProjetor._id),
      participante_id: p3.id,
      espaco_id: e3.id
    });

    res.redirect('/');
  } catch (err) {
    console.error('Erro no povoamento:', err);
    res.status(500).render('error', {
      message: 'Erro ao popular o banco de dados.',
      error: err
    });
  }
};

exports.dashboard = async function (req, res) {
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
    console.error('Erro ao carregar dashboard:', err);
    res.status(500).render('error', {
      message: 'Erro ao carregar o dashboard.',
      error: err
    });
  }
};