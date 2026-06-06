const bcrypt      = require('bcryptjs');
const UserModel   = require('../models/user');
const StoreModel  = require('../models/store');
const RatingModel = require('../models/rating');

const AdminService = {
  async getDashboard() {
    const [totalUsers, totalStores, totalRatings] = await Promise.all([
      UserModel.countAll(),
      StoreModel.countAll(),
      RatingModel.countAll(),
    ]);
    return { totalUsers, totalStores, totalRatings };
  },

  async createUser({ name, email, password, address, role }) {
    const existing = await UserModel.findByEmail(email);
    if (existing) throw { statusCode: 409, message: 'Email is already registered.' };

    const hashed = await bcrypt.hash(password, 10);
    const id     = await UserModel.create({ name, email, password: hashed, address, role });
    return id;
  },

  async getUsers(query) {
    return UserModel.getAll(query);
  },

  async getUserDetail(id) {
    const rows = await UserModel.getDetailWithRating(id);
    if (!rows.length) throw { statusCode: 404, message: 'User not found.' };

    const base = rows[0];
    const user = {
      id:         base.id,
      name:       base.name,
      email:      base.email,
      address:    base.address,
      role:       base.role,
      created_at: base.created_at,
    };

    if (base.role === 'store_owner') {
      user.stores = rows
        .filter((r) => r.store_id)
        .map((r) => ({
          store_id:       r.store_id,
          store_name:     r.store_name,
          average_rating: r.average_rating,
        }));
    }

    return user;
  },

  async createStore({ name, email, address, owner_id }) {
    if (owner_id) {
      const owner = await UserModel.findById(owner_id);
      if (!owner) throw { statusCode: 404, message: 'Owner user not found.' };
      if (owner.role !== 'store_owner')
        throw { statusCode: 400, message: 'Assigned user must have store_owner role.' };
    }

    const existing = await StoreModel.findByEmail(email);
    if (existing) throw { statusCode: 409, message: 'A store with this email already exists.' };

    return StoreModel.create({ name, email, address, owner_id });
  },

  async getStores(query) {
    return StoreModel.getAll(query);
  },
};

module.exports = AdminService;