const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
  signupValidator,
  loginValidator,
  changePasswordValidator,
} = require('../validators/auth.validator');

router.post('/signup',          signupValidator,         validate, AuthController.signup);
router.post('/login',           loginValidator,          validate, AuthController.login);
router.put('/change-password',  authenticate, changePasswordValidator, validate, AuthController.changePassword);

module.exports = router;