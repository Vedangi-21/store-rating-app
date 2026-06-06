const pool = require('../config/db');

const UserModel = {
  async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0] || null;
  },

  async findById(id) {
    const [rows] = await pool.query(
      'SELECT id, name, email, address, role, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  },

  async create({ name, email, password, address, role }) {
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, password, address, role]
    );
    return result.insertId;
  },

  async updatePassword(id, hashedPassword) {
    await pool.query('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, id]);
  },

  async getAll({ search = '', role = '', sortBy = 'name', sortOrder = 'ASC' } = {}) {
    const allowedSort  = ['name', 'email', 'address', 'role'];
    const allowedOrder = ['ASC', 'DESC'];
    const col = allowedSort.includes(sortBy)              ? sortBy              : 'name';
    const ord = allowedOrder.includes(sortOrder.toUpperCase()) ? sortOrder.toUpperCase() : 'ASC';

    let query  = `SELECT id, name, email, address, role, created_at FROM users WHERE 1=1`;
    const params = [];

    if (search) {
      query += ' AND (name LIKE ? OR email LIKE ? OR address LIKE ?)';
      const like = `%${search}%`;
      params.push(like, like, like);
    }
    if (role) {
      query += ' AND role = ?';
      params.push(role);
    }

    query += ` ORDER BY ${col} ${ord}`;
    const [rows] = await pool.query(query, params);
    return rows;
  },

  async getDetailWithRating(id) {
    const [rows] = await pool.query(
      `SELECT u.id, u.name, u.email, u.address, u.role, u.created_at,
              s.id   AS store_id,
              s.name AS store_name,
              ROUND(AVG(r.rating), 2) AS average_rating
       FROM users u
       LEFT JOIN stores  s ON s.owner_id = u.id
       LEFT JOIN ratings r ON r.store_id = s.id
       WHERE u.id = ?
       GROUP BY u.id, s.id`,
      [id]
    );
    return rows;
  },

  async countAll() {
    const [rows] = await pool.query('SELECT COUNT(*) AS total FROM users');
    return rows[0].total;
  },
};

module.exports = UserModel;