import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { pool } from './db.js';
import paquetesRoutes from './routes/paquetes.routes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/ping', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true, mensaje: 'Conectado a MySQL' });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

app.use('/api', paquetesRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API corriendo en http://localhost:${PORT}`));
