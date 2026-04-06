import express from 'express';
import cors from 'cors';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }));
app.use(express.json());

function loadReport() {
  const path = join(__dirname, 'data', 'accessibility-report.json');
  return JSON.parse(readFileSync(path, 'utf8'));
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/accessibility-report', (_req, res) => {
  try {
    const data = loadReport();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load accessibility report' });
  }
});

app.listen(PORT, () => {
  console.log(`Accessibility API listening on http://localhost:${PORT}`);
});
