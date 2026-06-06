const bcrypt    = require('bcryptjs');
const jwt       = require('jsonwebtoken');
const UserModel = require('../models/user');

const AuthService = {
  async signup({ name, email, password, address }) {
    const existing = await UserModel.findByEmail(email);
    if (existing) throw { statusCode: 409, message: 'Email is already registered.' };

    const hashed = await bcrypt.hash(password, 10);
    const id     = await UserModel.create({ name, email, password: hashed, address, role: 'user' });
    return id;
  },

  async login({ email, password }) {
    const user = await UserModel.findByEmail(email);
    if (!user) throw { statusCode: 401, message: 'Invalid email or password.' };

    const match = await bcrypt.compare(password, user.password);
    if (!match)  throw { statusCode: 401, message: 'Invalid email or password.' };

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    return {
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    };
  },

  async changePassword(userId, { currentPassword, newPassword }) {
    const userRow = await UserModel.findById(userId);
    if (!userRow) throw { statusCode: 404, message: 'User not found.' };

    const full  = await UserModel.findByEmail(userRow.email);
    const match = await bcrypt.compare(currentPassword, full.password);
    if (!match) throw { statusCode: 400, message: 'Current password is incorrect.' };

    const hashed = await bcrypt.hash(newPassword, 10);
    await UserModel.updatePassword(userId, hashed);
  },
};

module.exports = AuthService;