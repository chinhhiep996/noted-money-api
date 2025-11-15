const { body } = require('express-validator');

exports.registerValidators = [
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
    body('name').optional().isString(),
];

exports.noteValidators = [
    body('title').isString().notEmpty(),
    body('content').optional().isString(),
    body('tags').optional().isArray(),
    body('visibility').optional().isIn(['private', 'shared', 'public'])
];
