const { DataTypes, Model } = require('sequelize');
const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');


class User extends Model {
    static initModel(sequelize) {
        User.init({
            id: {
                type: DataTypes.UUID,
                defaultValue: () => uuidv4(),
                primaryKey: true,
            },
            email: { type: DataTypes.STRING, unique: true, allowNull: false },
            passwordHash: { type: DataTypes.STRING },
            name: { type: DataTypes.STRING },
            provider: { type: DataTypes.STRING, defaultValue: 'local' },
            role: { type: DataTypes.ENUM('user', 'admin'), defaultValue: 'user' },
            isVerified: { type: DataTypes.BOOLEAN, defaultValue: false },
        }, {
            sequelize,
            tableName: 'users',
            timestamps: true,
        });


        // Instance helpers
        User.prototype.validatePassword = async function (password) {
            if (!this.passwordHash) return false;
            return bcrypt.compare(password, this.passwordHash);
        };


        User.beforeCreate(async (user) => {
            if (user.passwordHash && user.passwordHash.length < 60) {
                user.passwordHash = await bcrypt.hash(user.passwordHash, 10);
            }
        });


        User.beforeUpdate(async (user) => {
            if (user.changed('passwordHash') && user.passwordHash.length < 60) {
                user.passwordHash = await bcrypt.hash(user.passwordHash, 10);
            }
        });


        return User;
    }
}


module.exports = User;