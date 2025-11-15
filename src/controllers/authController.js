const { validationResult } = require('express-validator');
const ms = require('ms');

const { User, RefreshToken } = require('../models');
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../utils/jwt');

exports.register = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) { 
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password, name } = req.body;
        const existing = await User.findOne({ where: { email } });
        if (existing) { 
            return res.status(409).json({ message: 'Email already in use' });
        }

        const user = await User.create({ email, passwordHash: password, name });
        const access = signAccessToken({ id: user.id, role: user.role });
        const refresh = signRefreshToken({ id: user.id });
        const expiresAt = new Date(Date.now() + ms(process.env.REFRESH_TOKEN_EXPIRES_IN || '7d'));
        await RefreshToken.create({ token: refresh, userId: user.id, expiresAt });

        res.json({ 
            accessToken: access,
            refreshToken: refresh,
            user: {
                id: user.id,
                email: user.email,
                name: user.name
            }
        });
    } catch (err) {
        next(err);
    }
};

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const ok = await user.validatePassword(password);
        if (!ok) { 
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const access = signAccessToken({ id: user.id, role: user.role });
        const refresh = signRefreshToken({ id: user.id });
        const expiresAt = new Date(Date.now() + ms(process.env.REFRESH_TOKEN_EXPIRES_IN || '7d'));
        await RefreshToken.create({ token: refresh, userId: user.id, expiresAt });

        res.json({ 
            accessToken: access,
            refreshToken: refresh,
            user: {
                id: user.id,
                email: user.email,
                name: user.name
            }
        });
    } catch (err) {
        next(err);
    }
};

exports.logout = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;
        if (!refreshToken) { 
            return res.status(400).json({ message: 'Missing refresh token' });
        }

        const record = await RefreshToken.findOne({ where: { token: refreshToken } });
        if (record) {
            record.revoked = true;
            await record.save();
        }

        res.json({ message: 'Logged out' });
    } catch (err) {
        next(err);
    }
};

exports.refresh = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;
        if (!refreshToken) { 
            return res.status(400).json({ message: 'Missing refresh token' });
        }
        const record = await RefreshToken.findOne({ where: { token: refreshToken, revoked: false } });
        if (!record) { 
            return res.status(401).json({ message: 'Invalid refresh token' });
        }

        const payload = verifyRefreshToken(refreshToken);
        const user = await User.findByPk(payload.id);
        if (!user) { 
            return res.status(401).json({ message: 'User not found' });
        }
        const access = signAccessToken({ id: user.id, role: user.role });

        res.json({ 
            accessToken: access
        });

    } catch (err) {
        next(err);
    }
};

// OAuth callbacks are configured in passport config - below are helpers
exports.oauthSuccess = (req, res) => {
    // If using sessionless JWT flow, issue tokens here and redirect
    const user = req.user;
    const access = signAccessToken({ id: user.id, role: user.role });
    const refresh = signRefreshToken({ id: user.id });

    res.json({
        accessToken: access,
        refreshToken: refresh,
        user: {
            id: user.id,
            email: user.email,
            name: user.name
        }
    });
};
