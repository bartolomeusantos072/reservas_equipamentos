const { DataTypes, Model } = require('sequelize');
const sequelize = require('./server.js');

class Participante extends Model { }

Participante.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        nome: { type: DataTypes.STRING, allowNull: false },
        email: { type: DataTypes.STRING, allowNull: false, unique: true },
        telefone: { type: DataTypes.STRING }, // opcional
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'criado_em',
        updatedAt: 'atualizado_em',
    },
);

class Espaco extends Model { }

Espaco.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        nome: { type: DataTypes.STRING, allowNull: false },
        localizacao: { type: DataTypes.STRING, allowNull: false },
        capacidade_pessoas: { type: DataTypes.INTEGER, allowNull: false },
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'criado_em',
        updatedAt: 'atualizado_em',
    },
);

class Reserva extends Model { }

Reserva.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        data_uso: { type: DataTypes.DATEONLY, allowNull: false },
        periodo: { type: DataTypes.STRING, allowNull: false }, // MANHA, TARDE ou NOITE
        quantidade: { type: DataTypes.INTEGER, allowNull: false },
        status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'PENDENTE' },
        equipamento_mongodb_id: { type: DataTypes.STRING, allowNull: false },
        // as chaves estrangeiras (participante_id e espaco_id) são criadas pelos relacionamentos abaixo
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'criada_em',
        updatedAt: 'atualizada_em',
    },
);

// Relacionamento 1:N entre Participante e Reserva
Participante.hasMany(Reserva, {
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
    foreignKey: {
        name: 'participante_id',
        allowNull: false,
    },
});
Reserva.belongsTo(Participante, {
    foreignKey: {
        name: 'participante_id',
        allowNull: false,
    },
});

// Relacionamento 1:N entre Espaco e Reserva
Espaco.hasMany(Reserva, {
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
    foreignKey: {
        name: 'espaco_id',
        allowNull: false,
    },
});
Reserva.belongsTo(Espaco, {
    foreignKey: {
        name: 'espaco_id',
        allowNull: false,
    },
});

module.exports = { Participante, Espaco, Reserva, sequelize };