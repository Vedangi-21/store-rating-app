const pool = require('../config/db');

const RatingModel = {
  async findByUserAndStore(userId, storeId) {
    const [rows] = await pool.query(
      'SELECT * FROM ratings WHERE user_id = ? AND store_id = ?',
      [userId, storeId]
    );
    return rows[0] || null;
  },

  async create({ user_id, store_id, rating }) {
    const [result] = await pool.query(
      'INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)',
      [user_id, store_id, rating]
    );
    return result.insertId;
  },

  async update({ user_id, store_id, rating }) {
    await pool.query(
      'UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?',
      [rating, user_id, store_id]
    );
  },

  async getRatersForStore(storeId) {
    const [rows] = await pool.query(
      `SELECT
         u.id,
         u.name,
         u.email,
         u.address,
         r.rating,
         r.created_at,
         r.updated_at
       FROM ratings r
       JOIN users u ON u.id = r.user_id
       WHERE r.store_id = ?
       ORDER BY r.updated_at DESC`,
      [storeId]
    );
    return rows;
  },

  async countAll() {
    const [rows] = await pool.query('SELECT COUNT(*) AS total FROM ratings');
    return rows[0].total;
  },
};

module.exports = RatingModel;