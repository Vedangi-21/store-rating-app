const pool = require('../config/db');

const StoreModel = {
  async create({ name, email, address, owner_id }) {
    const [result] = await pool.query(
      'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
      [name, email, address, owner_id || null]
    );
    return result.insertId;
  },

  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM stores WHERE id = ?', [id]);
    return rows[0] || null;
  },

  async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM stores WHERE email = ?', [email]);
    return rows[0] || null;
  },

  async getAll({ search = '', sortBy = 'name', sortOrder = 'ASC' } = {}) {
    const allowedSort  = ['name', 'email', 'address'];
    const allowedOrder = ['ASC', 'DESC'];
    const col = allowedSort.includes(sortBy)                   ? sortBy                   : 'name';
    const ord = allowedOrder.includes(sortOrder.toUpperCase()) ? sortOrder.toUpperCase()  : 'ASC';

    let query  = `
      SELECT s.id, s.name, s.email, s.address, s.owner_id,
             u.name AS owner_name,
             ROUND(AVG(r.rating), 2) AS average_rating,
             COUNT(r.id)             AS rating_count
      FROM stores s
      LEFT JOIN users   u ON u.id = s.owner_id
      LEFT JOIN ratings r ON r.store_id = s.id
      WHERE 1=1
    `;
    const params = [];

    if (search) {
      query += ' AND (s.name LIKE ? OR s.email LIKE ? OR s.address LIKE ?)';
      const like = `%${search}%`;
      params.push(like, like, like);
    }

    query += ` GROUP BY s.id ORDER BY s.${col} ${ord}`;
    const [rows] = await pool.query(query, params);
    return rows;
  },

  async getAllForUser(userId, { search = '' } = {}) {
  let query = `
    SELECT s.id, s.name, s.email, s.address,
           ROUND(AVG(r.rating), 2)   AS average_rating,
           COUNT(r.id)               AS rating_count,
           MAX(CASE WHEN r.user_id = ? THEN r.rating END) AS user_rating
    FROM stores s
    LEFT JOIN ratings r ON r.store_id = s.id
    WHERE 1=1
  `;
  const params = [userId];

  if (search) {
    query += ' AND (s.name LIKE ? OR s.address LIKE ?)';
    const like = `%${search}%`;
    params.push(like, like);
  }

  query += ' GROUP BY s.id ORDER BY s.name ASC';
  const [rows] = await pool.query(query, params);
  return rows;
},

  async getByOwnerId(ownerId) {
    const [rows] = await pool.query(
      `SELECT s.id, s.name, s.email, s.address,
              ROUND(AVG(r.rating), 2) AS average_rating,
              COUNT(r.id)             AS rating_count
       FROM stores s
       LEFT JOIN ratings r ON r.store_id = s.id
       WHERE s.owner_id = ?
       GROUP BY s.id`,
      [ownerId]
    );
    return rows;
  },

  async countAll() {
    const [rows] = await pool.query('SELECT COUNT(*) AS total FROM stores');
    return rows[0].total;
  },
};

module.exports = StoreModel;