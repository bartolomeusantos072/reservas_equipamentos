const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('reservas_equipamentos', 'fullstack', 'senha_fullstack', {
  host: 'localhost',
  dialect: 'mysql'
});

sequelize.authenticate()
  .then(() => {
    console.log('Conexão com o banco de dados MySQL estabelecida com sucesso.');
  })
  .catch((error) => {
    console.error('Erro ao conectar ao banco de dados MySQL:', error);
  });

module.exports = sequelize;