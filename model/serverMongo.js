const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/reservas_equipamentos')
  .then(() => {
    console.log('Conexão com banco de dados estabelecida com sucesso.');
  })
  .catch((error) => {
    console.error('Erro ao se conectar ao banco de dados:', error);
  });

module.exports = mongoose;