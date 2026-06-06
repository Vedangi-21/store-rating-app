const OwnerService = require('../services/ownerService');
const { sendSuccess, sendError } = require('../utils/response');

const OwnerController = {
  async getDashboard(req, res) {
    try {
      const data = await OwnerService.getDashboard(req.user.id);
      return sendSuccess(res, data, 'Owner dashboard fetched successfully.');
    } catch (err) {
      return sendError(res, err.message, err.statusCode || 500);
    }
  },
};

module.exports = OwnerController;