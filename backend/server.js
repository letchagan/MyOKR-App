const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

// Test route
app.get('/', (req, res) => {
  res.send('OKR Backend API is running');
});

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

// Test route
app.get('/', (req, res) => {
  res.send('OKR Backend API is running');
});

// Get all OKRs with key results
app.get('/okrs', async (req, res) => {
  try {
    const okrsResult = await db.query('SELECT * FROM okrs ORDER BY id');
    const okrs = okrsResult.rows;

    for (let okr of okrs) {
      const keyResultsResult = await db.query('SELECT * FROM key_results WHERE okr_id = $1 ORDER BY id', [okr.id]);
      okr.keyResults = keyResultsResult.rows;
    }

    res.json(okrs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch OKRs' });
  }
});

// Get single OKR by id with key results
app.get('/okrs/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const okrResult = await db.query('SELECT * FROM okrs WHERE id = $1', [id]);
    if (okrResult.rows.length === 0) {
      return res.status(404).json({ error: 'OKR not found' });
    }
    const okr = okrResult.rows[0];
    const keyResultsResult = await db.query('SELECT * FROM key_results WHERE okr_id = $1 ORDER BY id', [id]);
    okr.keyResults = keyResultsResult.rows;
    res.json(okr);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch OKR' });
  }
});

// Create new OKR with key results
app.post('/okrs', async (req, res) => {
  const { title, description, progress, status, due_date, owner, keyResults } = req.body;
  try {
    const insertOkrResult = await db.query(
      'INSERT INTO okrs (title, description, progress, status, due_date, owner) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [title, description, progress || 0, status, due_date, owner]
    );
    const newOkr = insertOkrResult.rows[0];

    if (keyResults && Array.isArray(keyResults)) {
      for (let kr of keyResults) {
        await db.query(
          'INSERT INTO key_results (okr_id, title, progress, target, current) VALUES ($1, $2, $3, $4, $5)',
          [newOkr.id, kr.title, kr.progress || 0, kr.target, kr.current]
        );
      }
    }

    // Fetch the full OKR with key results
    const keyResultsResult = await db.query('SELECT * FROM key_results WHERE okr_id = $1 ORDER BY id', [newOkr.id]);
    newOkr.keyResults = keyResultsResult.rows;

    res.status(201).json(newOkr);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create OKR' });
  }
});

// Update OKR and key results
app.put('/okrs/:id', async (req, res) => {
  const { id } = req.params;
  const { title, description, progress, status, due_date, owner, keyResults } = req.body;
  try {
    const updateOkrResult = await db.query(
      'UPDATE okrs SET title=$1, description=$2, progress=$3, status=$4, due_date=$5, owner=$6 WHERE id=$7 RETURNING *',
      [title, description, progress || 0, status, due_date, owner, id]
    );
    if (updateOkrResult.rows.length === 0) {
      return res.status(404).json({ error: 'OKR not found' });
    }
    const updatedOkr = updateOkrResult.rows[0];

    if (keyResults && Array.isArray(keyResults)) {
      // Delete existing key results for this OKR
      await db.query('DELETE FROM key_results WHERE okr_id = $1', [id]);

      // Insert new key results
      for (let kr of keyResults) {
        await db.query(
          'INSERT INTO key_results (okr_id, title, progress, target, current) VALUES ($1, $2, $3, $4, $5)',
          [id, kr.title, kr.progress || 0, kr.target, kr.current]
        );
      }
    }

    // Fetch updated key results
    const keyResultsResult = await db.query('SELECT * FROM key_results WHERE okr_id = $1 ORDER BY id', [id]);
    updatedOkr.keyResults = keyResultsResult.rows;

    res.json(updatedOkr);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update OKR' });
  }
});

// Delete OKR and cascade delete key results
app.delete('/okrs/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const deleteResult = await db.query('DELETE FROM okrs WHERE id = $1 RETURNING *', [id]);
    if (deleteResult.rows.length === 0) {
      return res.status(404).json({ error: 'OKR not found' });
    }
    res.json({ message: 'OKR deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete OKR' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
