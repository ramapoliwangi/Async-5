const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 5000;

// middleware
app.use(express.json());

// koneksi database
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'buku_db',
  password: '12345',
  port: 5432,
});

// =====================
// GET semua buku
// =====================
app.get('/api/buku', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM buku');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =====================
// GET buku by ID
// =====================
app.get('/api/buku/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const result = await pool.query('SELECT * FROM buku WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Data tidak ditemukan' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =====================
// POST tambah buku
// =====================
app.post('/api/buku', async (req, res) => {
  try {
    const { judul, penulis, tahun_terbit, genre } = req.body;

    const result = await pool.query(
      'INSERT INTO buku (judul, penulis, tahun_terbit, genre) VALUES ($1, $2, $3, $4) RETURNING *',
      [judul, penulis, tahun_terbit, genre]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =====================
// PUT update buku
// =====================
app.put('/api/buku/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const { judul, penulis, tahun_terbit, genre } = req.body;

    const result = await pool.query(
      'UPDATE buku SET judul=$1, penulis=$2, tahun_terbit=$3, genre=$4 WHERE id=$5 RETURNING *',
      [judul, penulis, tahun_terbit, genre, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Data tidak ditemukan' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =====================
// DELETE buku
// =====================
app.delete('/api/buku/:id', async (req, res) => {
  try {
    const id = req.params.id;

    const result = await pool.query(
      'DELETE FROM buku WHERE id=$1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Data tidak ditemukan' });
    }

    res.json({ message: 'Data berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =====================
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});