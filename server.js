
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

// Enable JSON parsing
app.use(express.json());

/**
 * SIMULATED BACKEND API
 */
app.get('/api/park-status', (req, res) => {
  res.json({
    status: 'Operational',
    lastUpdate: new Date().toISOString(),
    weather: {
      temp: 78,
      condition: 'Sunny',
      humidity: '45%'
    },
    crowdLevel: {
      percent: 22,
      label: 'Low',
      color: 'green'
    },
    activeAlerts: 0
  });
});

// Serve static files with specific headers for .tsx and .ts files
// This allows Babel-standalone to fetch the source code correctly.
app.use(express.static(__dirname, {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
      res.setHeader('Content-Type', 'text/plain');
    }
  }
}));

// Fallback: Send index.html for any other route (SPA Support)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log('=============================================');
  console.log(' DISNEY SDEP PLATFORM - NODE.JS SERVER ');
  console.log(` Status: Active on Port ${port} `);
  console.log('=============================================');
});
