require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');

const PORT = process.env.PORT || 4000;

(async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected');
        await sequelize.sync({ alter: true }); // For dev: use migrations for prod
        app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
    } catch (err) {
        console.error('Unable to start server', err);
        process.exit(1);
    }
})();
