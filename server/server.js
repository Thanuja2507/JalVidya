const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 5000;
const DATA_FILE = path.join(__dirname, 'activity.json');
const LANGUAGES = new Set(['en', 'hi', 'ta', 'te', 'bn', 'mr']);
const TOPICS = new Set(['rooftop', 'rechargepit', 'checkdam', 'percolation', 'surface', 'farm']);
app.use(express.json());
function readActivities() { try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch { return []; } }
app.get('/api/health', (_req, res) => res.json({ status: 'ok', message: 'JalVidya React backend is running' }));
app.post('/api/activity', (req, res) => {
  const { language, topic = null } = req.body || {};
  if (!LANGUAGES.has(language)) return res.status(400).json({ error: 'Unsupported language' });
  if (topic !== null && !TOPICS.has(topic)) return res.status(400).json({ error: 'Unsupported topic' });
  const activities = readActivities();
  const record = { language, topic, createdAt: new Date().toISOString() };
  activities.push(record);
  fs.writeFileSync(DATA_FILE, JSON.stringify(activities, null, 2));
  res.status(201).json({ message: 'Activity saved', activity: record });
});
app.get('/api/activity', (_req, res) => res.json(readActivities().slice(-100).reverse()));
const distPath = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(distPath)) { app.use(express.static(distPath)); app.get('*', (_req, res) => res.sendFile(path.join(distPath, 'index.html'))); }
app.listen(PORT, () => console.log(`JalVidya backend running at http://localhost:${PORT}`));
