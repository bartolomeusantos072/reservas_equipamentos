const { DataTypes } = require('sequelize');
const sequelize = require('./server.js');

const Participante = sequelize.define('Participante', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  telefone: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  freezeTableName: true,
  timestamps: true,
  createdAt: 'criado_em',
  updatedAt: 'atualizado_em'
});

const Espaco = sequelize.define('Espaco', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  localizacao: {
    type: DataTypes.STRING,
    allowNull: false
  },
  capacidade_pessoas: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  freezeTableName: true,
  timestamps: true,
  createdAt: 'criado_em',
  updatedAt: 'atualizado_em'
});

const Reserva = sequelize.define('Reserva', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  data_uso: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  periodo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  quantidade: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'PENDENTE'
  },
  equipamento_mongodb_id: {
    type: DataTypes.STRING,
    allowNull: false
  },
  participante_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Participante,
      key: 'id'
    }
  },
  espaco_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Espaco,
      key: 'id'
    }
  }
}, {
  freezeTableName: true,
  timestamps: true,
  createdAt: 'criada_em',
  updatedAt: 'atualizada_em'
});

Participante.hasMany(Reserva, {
  foreignKey: 'participante_id'
});
Reserva.belongsTo(Participante, {
  foreignKey: 'participante_id'
});

Espaco.hasMany(Reserva, {
  foreignKey: 'espaco_id'
});
Reserva.belongsTo(Espaco, {
  foreignKey: 'espaco_id'
});

module.exports = { Participante, Espaco, Reserva, sequelize };