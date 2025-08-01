const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // to serve 001.html

// API: Get Registered Count
app.get('/api/registered-count', (req, res) => {
  db.query('SELECT COUNT(*) AS count FROM registrations', (err, results) => {
    if (err) {
      console.error('Error counting registrations:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json({ count: results[0].count });
  });
});

// API: Register Student
app.post('/api/register', (req, res) => {
  const { fullname, email, phone, rollnumber, course, year } = req.body;

  if (!fullname || !email || !phone || !rollnumber || !course || !year) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const sql = 'INSERT INTO registrations (fullname, email, phone, rollnumber, course, year) VALUES (?, ?, ?, ?, ?, ?)';
  const values = [fullname, email, phone, rollnumber, course, year];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Registration error:', err);
      return res.status(500).json({ error: 'Database insert error' });
    }

    db.query('SELECT COUNT(*) AS count FROM registrations', (err, results) => {
      if (err) {
        return res.status(500).json({ error: 'Could not fetch count after insert' });
      }
      res.status(201).json({ registeredCount: results[0].count });
    });
  });
});

// Serve 001.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '001.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
