const StoreService = require('../services/storeService');
const { sendSuccess, sendError } = require('../utils/response');

const StoreController = {
  async getStores(req, res) {
    try {
      const { search = '' } = req.query;
      const stores = await StoreService.getStoresForUser(req.user.id, { search });
      return sendSuccess(res, { stores }, 'Stores fetched successfully.');
    } catch (err) {
      return sendError(res, err.message, err.statusCode || 500);
    }
  },

  async submitRating(req, res) {
    try {
      const id = await StoreService.submitRating(req.user.id, req.body);
      return sendSuccess(res, { id }, 'Rating submitted successfully.', 201);
    } catch (err) {
      return sendError(res, err.message, err.statusCode || 500);
    }
  },

  async updateRating(req, res) {
    try {
      await StoreService.updateRating(req.user.id, req.params.storeId, req.body);
      return sendSuccess(res, {}, 'Rating updated successfully.');
    } catch (err) {
      return sendError(res, err.message, err.statusCode || 500);
    }
  },
};

module.exports = StoreController;