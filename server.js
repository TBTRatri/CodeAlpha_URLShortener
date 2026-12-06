const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const { nanoid } = require('nanoid');
const path = require('path');

const app = express();
const PORT = 3000;
const BASE_URL = `http://localhost:${PORT}`;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// 1. Connect to SQLite database (creates urls.db automatically)
const db = new sqlite3.Database('./urls.db');

// 2. Create table if it doesn't exist yet
db.run(`
  CREATE TABLE IF NOT EXISTS urls (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    short_code TEXT UNIQUE NOT NULL,
    long_url TEXT NOT NULL,
    clicks INTEGER DEFAULT 0
  )
`);

// 3. API endpoint: receive a long URL and return a short URL
app.post('/api/shorten', (req, res) => {
  const { longUrl } = req.body;

  if (!longUrl || (!longUrl.startsWith('http://') && !longUrl.startsWith('https://'))) {
    return res.status(400).json({ error: 'Enter a valid URL starting with http:// or https://' });
  }

  const shortCode = nanoid(6);

  db.run(
    'INSERT INTO urls (short_code, long_url) VALUES (?, ?)',
    [shortCode, longUrl],
    function (err) {
      if (err) {
        return res.status(500).json({ error: 'Could not save URL' });
      }
      res.status(201).json({
        shortCode,
        shortUrl: `${BASE_URL}/${shortCode}`,
        longUrl,
      });
    }
  );
});

// 4. Redirect route: visiting /abc123 sends you to the original long URL
app.get('/:code', (req, res) => {
  const { code } = req.params;

  db.get('SELECT long_url FROM urls WHERE short_code = ?', [code], (err, row) => {
    if (err || !row) {
      return res.status(404).send('Short URL not found');
    }
    db.run('UPDATE urls SET clicks = clicks + 1 WHERE short_code = ?', [code]);
    res.redirect(row.long_url);
  });
});

// 5. Start the server
app.listen(PORT, () => {
  console.log(`Server is running at ${BASE_URL}`);
});