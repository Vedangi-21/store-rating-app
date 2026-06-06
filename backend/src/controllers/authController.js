const AuthService = require('../services/authService');
const { sendSuccess, sendError } = require('../utils/response');

const AuthController = {
  async signup(req, res) {
    try {
      const id = await AuthService.signup(req.body);
      return sendSuccess(res, { id }, 'Account created successfully.', 201);
    } catch (err) {
      return sendError(res, err.message, err.statusCode || 500);
    }
  },

  async login(req, res) {
    try {
      const data = await AuthService.login(req.body);
      return sendSuccess(res, data, 'Login successful.');
    } catch (err) {
      return sendError(res, err.message, err.statusCode || 500);
    }
  },

  async changePassword(req, res) {
    try {
      await AuthService.changePassword(req.user.id, req.body);
      return sendSuccess(res, {}, 'Password changed successfully.');
    } catch (err) {
      return sendError(res, err.message, err.statusCode || 500);
    }
  },
};

module.exports = AuthController;