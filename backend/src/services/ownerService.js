const StoreModel  = require('../models/store');
const RatingModel = require('../models/rating');

const OwnerService = {
  async getDashboard(ownerId) {
    const stores = await StoreModel.getByOwnerId(ownerId);

    if (!stores.length) {
      return {
        stores:          [],
        totalStores:     0,
        overallAverage:  null,
        totalRatings:    0,
        message: 'No stores have been assigned to your account yet. Please contact the administrator.',
      };
    }

    const storesWithRaters = await Promise.all(
      stores.map(async (store) => {
        const raters = await RatingModel.getRatersForStore(store.id);
        return {
          ...store,
          average_rating: store.average_rating ? parseFloat(store.average_rating) : null,
          rating_count:   parseInt(store.rating_count) || 0,
          raters,
        };
      })
    );

    // compute aggregate stats across all owner's stores
    const totalRatings = storesWithRaters.reduce((sum, s) => sum + s.rating_count, 0);
    const overallAverage =
      totalRatings > 0
        ? storesWithRaters.reduce((sum, s) => sum + (s.average_rating || 0) * s.rating_count, 0) /
          totalRatings
        : null;

    return {
      stores:         storesWithRaters,
      totalStores:    storesWithRaters.length,
      overallAverage: overallAverage ? parseFloat(overallAverage.toFixed(2)) : null,
      totalRatings,
    };
  },
};

module.exports = OwnerService;