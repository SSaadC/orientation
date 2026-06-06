import pool from '../config/db.js';

class User {
  static async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM user WHERE email = ?', [email]);
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await pool.query(
      'SELECT id_user, username, email, role FROM user WHERE id_user = ?',
      [id]
    );
    return rows[0];
  }

  static async create({ name, email, password }) {
    const [result] = await pool.query(
      "INSERT INTO user (username, email, password, role, status) VALUES (?, ?, ?, 'Bachelier', 'Actif')",
      [name, email, password]
    );
    return { id: result.insertId, name, email, role: 'Bachelier' };
  }

  static async findAll() {
    const [rows] = await pool.query(
      'SELECT id_user, username, email, role FROM user ORDER BY id_user DESC'
    );
    return rows;
  }

  static async updateRole(id, role) {
    const [result] = await pool.query(
      'UPDATE user SET role = ? WHERE id_user = ?',
      [role, id]
    );
    return result.affectedRows;
  }

  static async deleteById(id) {
    const [result] = await pool.query('DELETE FROM user WHERE id_user = ?', [id]);
    return result.affectedRows;
  }
}

export default User;
