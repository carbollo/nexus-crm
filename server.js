const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// En Railway, monta un Volume en /data para persistencia. En local usa ./data
const DATA_DIR = process.env.DATA_PATH || path.join(__dirname, 'data');
const STATE_FILE = path.join(DATA_DIR, 'state.json');

app.use(express.json({ limit: '2mb' }));
app.use(express.static(__dirname));

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readState() {
  ensureDataDir();
  try {
    const raw = fs.readFileSync(STATE_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    if (e.code === 'ENOENT') return null;
    console.error('Error reading state:', e.message);
    return null;
  }
}

function writeState(state) {
  ensureDataDir();
  try {
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 0), 'utf8');
    return true;
  } catch (e) {
    console.error('Error writing state:', e.message);
    return false;
  }
}

app.get('/api/state', (req, res) => {
  const state = readState();
  if (state) {
    res.json(state);
  } else {
    res.status(404).json({ error: 'No saved state' });
  }
});

app.post('/api/state', (req, res) => {
  const state = req.body;
  if (!state || typeof state !== 'object') {
    return res.status(400).json({ error: 'Invalid state' });
  }
  if (writeState(state)) {
    res.json({ ok: true });
  } else {
    res.status(500).json({ error: 'Failed to save' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true, dataDir: DATA_DIR });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`NEXUS CRM running on port ${PORT}`);
  console.log(`Data directory: ${DATA_DIR}`);
});
