const bcrypt = require('bcryptjs');
const pool = require('../config/db');
const activity = require('../services/activity.service');

exports.list = async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, parseInt(req.query.limit) || 10);
    const offset = (page - 1) * limit;
    const search = `%${(req.query.search || '').trim()}%`;
    const status = req.query.status || null;
    const dateFrom = req.query.dateFrom || null;
    const dateTo = req.query.dateTo || null;

    const where = ['(u.name LIKE ? OR u.email LIKE ?)'];
    const params = [search, search];
    if (status) { where.push('u.status = ?'); params.push(status); }
    if (dateFrom) { where.push('u.created_at >= ?'); params.push(dateFrom + ' 00:00:00'); }
    if (dateTo) { where.push('u.created_at <= ?'); params.push(dateTo + ' 23:59:59'); }
    const whereSql = where.join(' AND ');

    const [rows] = await pool.query(
      `SELECT u.id, u.name, u.email, u.status, u.avatar, u.created_at, u.last_login_at,
               u.role_id, 'admin' AS role
         FROM users u
        WHERE ${whereSql}
        ORDER BY u.id DESC
        LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );
    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM users u WHERE ${whereSql}`, params
    );
    res.json({ data: rows, total, page, limit, pages: Math.ceil(total / limit) });
  } catch (e) { next(e); }
};

exports.get = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT u.id, u.name, u.email, u.status, u.avatar, u.created_at, u.last_login_at,
               u.role_id, 'admin' AS role
         FROM users u
        WHERE u.id = ?`,
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ message: 'User not found' });
    res.json({ data: rows[0] });
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const { name, email, password, role_id, status } = req.body;
    const hash = password ? await bcrypt.hash(password, 10) : await bcrypt.hash('password123', 10);
    const avatar = req.file ? `/uploads/${req.file.filename}` : null;
    const [r] = await pool.query(
      `INSERT INTO users (name, email, password_hash, role_id, status, avatar)
       VALUES (?, ?, ?, 1, 'active', ?)`,
      [name, email, hash, avatar]
    );
    res.status(201).json({ id: r.insertId });
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const id = req.params.id;
    const fields = [];
    const params = [];
    for (const k of ['name', 'email', 'role_id', 'status']) {
      if (req.body[k] !== undefined) { fields.push(`${k} = ?`); params.push(req.body[k]); }
    }
    if (req.body.password) {
      fields.push('password_hash = ?');
      params.push(await bcrypt.hash(req.body.password, 10));
    }
    if (req.file) { fields.push('avatar = ?'); params.push(`/uploads/${req.file.filename}`); }
    if (!fields.length) return res.status(400).json({ message: 'Nothing to update' });
    params.push(id);
    await pool.query(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, params);
    await activity.log(req.user?.id || 1, 'update_user', 'user', id, null, req.ip);
    res.json({ message: 'Updated' });
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const soft = req.query.soft !== 'false';
    if (soft) {
      await pool.query('UPDATE users SET deleted_at = NOW() WHERE id = ?', [req.params.id]);
    } else {
      await pool.query('DELETE FROM users WHERE id = ?', [req.params.id]);
    }
    await activity.log(req.user?.id || 1, soft ? 'soft_delete_user' : 'delete_user', 'user', req.params.id, null, req.ip);
    res.json({ message: 'Deleted' });
  } catch (e) { next(e); }
};

exports.bulkDelete = async (req, res, next) => {
  try {
    const ids = (req.body.ids || []).filter(Number.isFinite);
    if (!ids.length) return res.status(400).json({ message: 'ids required' });
    await pool.query(`UPDATE users SET deleted_at = NOW() WHERE id IN (?)`, [ids]);
    await activity.log(req.user?.id || 1, 'bulk_delete_users', 'user', null, JSON.stringify(ids), req.ip);
    res.json({ message: 'Deleted', count: ids.length });
  } catch (e) { next(e); }
};
