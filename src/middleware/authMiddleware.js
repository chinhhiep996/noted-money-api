const { verifyAccessToken } = require('../utils/jwt');
const { User } = require('../models');

async function authMiddleware(req, res, next) {
    try {
        const auth = req.headers.authorization;
        if (!auth) { 
            return res.status(401).json({ message: 'Missing authorization' });
        }

        const parts = auth.split(' ');
        if (parts.length !== 2 || parts[0] !== 'Bearer') {
            return res.status(401).json({ message: 'Invalid authorization format' });
        }

        const token = parts[1];
        const payload = verifyAccessToken(token);
        const user = await User.findByPk(payload.id);
        if (!user) { 
            return res.status(401).json({ message: 'User not found' });
        }
        
        req.user = user;
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Unauthorized', error: err.message });
    }
}

module.exports = authMiddleware;
