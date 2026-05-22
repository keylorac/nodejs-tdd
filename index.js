const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Endpoint principal
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Endpoint de ejemplo con lógica de decisión
app.post('/evaluate', (req, res) => {
  const { score } = req.body;
  
  if (typeof score !== 'number') {
    return res.status(400).json({ error: 'Score must be a number' });
  }
  
  const decision = score >= 700 ? 'approved' : 'declined';
  res.json({ decision, score });
});

// Solo arranca si no está en modo test
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

module.exports = app;
