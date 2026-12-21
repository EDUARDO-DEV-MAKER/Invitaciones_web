import { pool } from '../db.js';

export const getPaquetes = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM paquetes WHERE activo = 1');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createPaquete = async (req, res) => {
  try {
    const { nombre, descripcion, precio } = req.body;
    const [r] = await pool.query(
      'INSERT INTO paquetes (nombre, descripcion, precio) VALUES (?, ?, ?)',
      [nombre, descripcion, precio]
    );
    res.status(201).json({ id: r.insertId, nombre, descripcion, precio });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
