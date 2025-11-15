const { DataTypes, Model } = require('sequelize');
const { v4: uuidv4 } = require('uuid');


class RefreshToken extends Model {
    static initModel(sequelize) {
        RefreshToken.init({
            id: { type: DataTypes.UUID, defaultValue: () => uuidv4(), primaryKey: true },
            token: { type: DataTypes.STRING, allowNull: false },
            expiresAt: { type: DataTypes.DATE, allowNull: false },
            revoked: { type: DataTypes.BOOLEAN, defaultValue: false },
            userId: { type: DataTypes.UUID, allowNull: false },
        }, {
            sequelize,
            tableName: 'refresh_tokens',
            timestamps: true,
        });
        return RefreshToken;
    }
}


module.exports = RefreshToken;