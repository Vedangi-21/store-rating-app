const StoreModel  = require('../models/store');
const RatingModel = require('../models/rating');

const StoreService = {
  async getStoresForUser(userId, query) {
    return StoreModel.getAllForUser(userId, query);
  },

  async submitRating(userId, { store_id, rating }) {
    const existing = await RatingModel.findByUserAndStore(userId, store_id);
    if (existing)
      throw { statusCode: 409, message: 'You have already rated this store. Use PUT to update.' };
    return RatingModel.create({ user_id: userId, store_id, rating });
  },

  async updateRating(userId, storeId, { rating }) {
    const existing = await RatingModel.findByUserAndStore(userId, storeId);
    if (!existing)
      throw { statusCode: 404, message: 'No existing rating found. Use POST to submit first.' };
    await RatingModel.update({ user_id: userId, store_id: storeId, rating });
  },
};

module.exports = StoreService;