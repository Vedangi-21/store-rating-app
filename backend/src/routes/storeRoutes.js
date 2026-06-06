const express          = require('express');
const router           = express.Router();
const StoreController  = require('../controllers/storeController');
const { authenticate, authorize } = require('../middleware/auth');
const validate         = require('../middleware/validate');
const { ratingValidator, updateRatingValidator } = require('../validators/rating.validator');

router.use(authenticate);

router.get('/stores',             authorize('user'), StoreController.getStores);
router.post('/ratings',           authorize('user'), ratingValidator,       validate, StoreController.submitRating);
router.put('/ratings/:storeId',   authorize('user'), updateRatingValidator, validate, StoreController.updateRating);

module.exports = router;