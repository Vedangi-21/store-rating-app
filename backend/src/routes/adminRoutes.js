const express          = require('express');
const router           = express.Router();
const AdminController  = require('../controllers/adminController');
const { authenticate, authorize } = require('../middleware/auth');
const validate         = require('../middleware/validate');
const { createUserValidator }  = require('../validators/user.validator');
const { createStoreValidator } = require('../validators/store.validator');

router.use(authenticate, authorize('admin'));

router.get('/dashboard',  AdminController.getDashboard);
router.post('/users',     createUserValidator, validate, AdminController.createUser);
router.get('/users',      AdminController.getUsers);
router.get('/users/:id',  AdminController.getUserDetail);
router.post('/stores',    createStoreValidator, validate, AdminController.createStore);
router.get('/stores',     AdminController.getStores);

module.exports = router;