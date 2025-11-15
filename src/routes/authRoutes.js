const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authCtrl = require('../controllers/authController');
const passport = require('passport');

router.post('/register', [
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
    body('name').optional().isString(),
], authCtrl.register);

router.post('/login', authCtrl.login);
router.post('/logout', authCtrl.logout);
router.post('/refresh', authCtrl.refresh);

// OAuth: Google
router.get('/google', passport.authenticate('google', { scope: ['email', 'profile'] }));
router.get('/google/callback', passport.authenticate('google', { session: false }), authCtrl.oauthSuccess);

// OAuth: Apple (requires server side setup & key)
router.get('/apple', passport.authenticate('apple'));
router.post('/apple/callback', passport.authenticate('apple', { session: false }), authCtrl.oauthSuccess);

module.exports = router;
