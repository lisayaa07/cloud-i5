import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// CORS (อนุญาต frontend ตอน dev)
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(',').map(s => s.trim()) || '*'
  })
);

// เสิร์ฟรูปแบบ static จาก /images
const imagesDir = path.join(__dirname, '..', 'images');
app.use('/images', express.static(imagesDir, { maxAge: '1d' }));

// สร้าง pool ไป MySQL
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'mysql',
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
  user: process.env.DB_USER || 'gallery_user',
  password: process.env.DB_PASS || 'gallery_pass',
  database: process.env.DB_NAME || 'gallery_db',
  waitForConnections: true,
  connectionLimit: 10,
  namedPlaceholders: true
});

// endpoint: สุขภาพระบบ
app.get('/api/health', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 as ok');
    res.json({ ok: true, db: rows[0]?.ok === 1 });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// endpoint: ดึงรูปทั้งหมด
// response: [{ id, description, img_path, img_url }]
app.get('/api/images', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, description, img_path FROM images ORDER BY id ASC');
    // build absolute URL สำหรับรูป (เสิร์ฟจาก backend /images)
    const base = `${req.protocol}://${req.get('host')}`;
    const data = rows.map(r => ({
      id: r.id,
      description: r.description,
      img_path: r.img_path,          // path ในระบบ
      img_url: `${base}${r.img_path}` // URL ที่ frontend ใช้ <img src=...>
    }));
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// endpoint: ดึงรายละเอียดทีละรูป
app.get('/api/images/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, description, img_path FROM images WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Not found' });
    const base = `${req.protocol}://${req.get('host')}`;
    const r = rows[0];
    res.json({
      id: r.id,
      description: r.description,
      img_path: r.img_path,
      img_url: `${base}${r.img_path}`
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// endpoint: ดึงเฉพาะคำอธิบาย (ให้ตรง requirement "get description")
app.get('/api/images/:id/description', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT description FROM images WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ id: Number(req.params.id), description: rows[0].description });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// (ออปชัน) endpoint: ดึงเฉพาะรูป (redirect ไปยังไฟล์)
app.get('/api/images/:id/image', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT img_path FROM images WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Not found' });
    return res.redirect(rows[0].img_path); // จะไปที่ /images/xxx.jpg
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`API running on port ${port}`);
});
