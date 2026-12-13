const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/reservas_equipamentos')
  .then(() => {
    console.log('Conexão com o banco de dados Mongo estabelecida com sucesso.');
  })
  .catch((error) => {
    console.error('Erro ao se conectar ao banco de dados:', error);
  });

module.exports = mongoose;