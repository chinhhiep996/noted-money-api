const Sequelize = require('sequelize');
const sequelize = require('../config/database');


const User = require('./user');
const Note = require('./note');
const RefreshToken = require('./refreshToken');


User.initModel(sequelize);
Note.initModel(sequelize);
RefreshToken.initModel(sequelize);


// Associations
User.hasMany(Note, { foreignKey: 'userId', as: 'notes', onDelete: 'CASCADE' });
Note.belongsTo(User, { foreignKey: 'userId', as: 'owner' });


User.hasMany(RefreshToken, { foreignKey: 'userId', as: 'refreshTokens', onDelete: 'CASCADE' });
RefreshToken.belongsTo(User, { foreignKey: 'userId' });


module.exports = {
    sequelize,
    User,
    Note,
    RefreshToken,
};
