const AdminService = require('../services/adminService');
const { sendSuccess, sendError } = require('../utils/response');

const AdminController = {
  async getDashboard(req, res) {
    try {
      const data = await AdminService.getDashboard();
      return sendSuccess(res, data, 'Dashboard data fetched.');
    } catch (err) {
      return sendError(res, err.message, err.statusCode || 500);
    }
  },

  async createUser(req, res) {
    try {
      const id = await AdminService.createUser(req.body);
      return sendSuccess(res, { id }, 'User created successfully.', 201);
    } catch (err) {
      return sendError(res, err.message, err.statusCode || 500);
    }
  },

  async getUsers(req, res) {
    try {
      const { search = '', role = '', sortBy = 'name', sortOrder = 'ASC' } = req.query;
      const users = await AdminService.getUsers({ search, role, sortBy, sortOrder });
      return sendSuccess(res, { users }, 'Users fetched successfully.');
    } catch (err) {
      return sendError(res, err.message, err.statusCode || 500);
    }
  },

  async getUserDetail(req, res) {
    try {
      const user = await AdminService.getUserDetail(req.params.id);
      return sendSuccess(res, { user }, 'User detail fetched.');
    } catch (err) {
      return sendError(res, err.message, err.statusCode || 500);
    }
  },

  async createStore(req, res) {
    try {
      const id = await AdminService.createStore(req.body);
      return sendSuccess(res, { id }, 'Store created successfully.', 201);
    } catch (err) {
      return sendError(res, err.message, err.statusCode || 500);
    }
  },

  async getStores(req, res) {
    try {
      const { search = '', sortBy = 'name', sortOrder = 'ASC' } = req.query;
      const stores = await AdminService.getStores({ search, sortBy, sortOrder });
      return sendSuccess(res, { stores }, 'Stores fetched successfully.');
    } catch (err) {
      return sendError(res, err.message, err.statusCode || 500);
    }
  },
};

module.exports = AdminController;