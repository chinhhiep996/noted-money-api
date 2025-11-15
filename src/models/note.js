const { DataTypes, Model } = require('sequelize');
const { v4: uuidv4 } = require('uuid');


class Note extends Model {
    static initModel(sequelize) {
        Note.init({
            id: { type: DataTypes.UUID, defaultValue: () => uuidv4(), primaryKey: true },
            title: { type: DataTypes.STRING, allowNull: false },
            content: { type: DataTypes.TEXT },
            tags: { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: [] },
            visibility: { type: DataTypes.ENUM('private', 'shared', 'public'), defaultValue: 'private' },
            userId: { type: DataTypes.UUID, allowNull: false },
        }, {
            sequelize,
            tableName: 'notes',
            timestamps: true,
        });


        return Note;
    }
}


module.exports = Note;