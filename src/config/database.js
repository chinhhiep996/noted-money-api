const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
dotenv.config();


const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    dialectOptions: {
        // Add ssl when deployed to platforms like Heroku
        ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
    },
});


module.exports = sequelize;
