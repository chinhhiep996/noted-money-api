const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const AppleStrategy = require('passport-apple');
const { User } = require('../models');

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/api/auth/google/callback',
}, async (accessToken, refreshToken, profile, done) => {
    try {
        const email = profile.emails && profile.emails[0] && profile.emails[0].value;
        let user = await User.findOne({ where: { email } });
        if (!user) {
            user = await User.create({ email, name: profile.displayName, provider: 'google', isVerified: true });
        }
        return done(null, user);
    } catch (err) { return done(err); }
}));

// Simple Apple strategy placeholder - real Apple Sign in requires private key file & Apple credentials
passport.use(new AppleStrategy({
    clientID: process.env.APPLE_CLIENT_ID,
    teamID: process.env.APPLE_TEAM_ID,
    keyID: process.env.APPLE_KEY_ID,
    privateKeyLocation: process.env.APPLE_PRIVATE_KEY_PATH,
    callbackURL: '/api/auth/apple/callback',
}, async (accessToken, refreshToken, idToken, profile, done) => {
    try {
        const email = (profile && profile.email) || (idToken && idToken.email);
        let user = await User.findOne({ where: { email } });
        if (!user) {
            user = await User.create({ email, name: profile && profile.name ? profile.name : 'Apple user', provider: 'apple', isVerified: true });
        }
        return done(null, user);
    } catch (err) { return done(err); }
}));

module.exports = passport;
