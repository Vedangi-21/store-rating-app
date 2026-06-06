const { body } = require('express-validator');

const createStoreValidator = [
  body('name')
    .trim()
    .isLength({ min: 20, max: 60 })
    .withMessage('Store name must be between 20 and 60 characters.'),

  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .normalizeEmail(),

  body('address')
    .trim()
    .notEmpty()
    .withMessage('Address is required.')
    .isLength({ max: 400 })
    .withMessage('Address must not exceed 400 characters.'),

  body('owner_id')
    .optional({ nullable: true })
    .isInt({ min: 1 })
    .withMessage('owner_id must be a valid integer.'),
];

module.exports = { createStoreValidator };