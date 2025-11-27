const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware pour parser le JSON
app.use(express.json());

// Route de base
app.get('/', (req, res) => {
  res.json({
    message: 'Serveur Express fonctionne !',
    status: 'OK'
  });
});

// Route hello
app.get('/hello', (req, res) => {
  res.send('Bonjour !');
});

// Route avec paramètre
app.get('/hello/:name', (req, res) => {
  const name = req.params.name;
  res.json({
    message: `Bonjour ${name} !`
  });
});

// Route POST exemple
app.post('/api/message', (req, res) => {
  const { message } = req.body;
  
  if (!message) {
    return res.status(400).json({ error: 'Le message est requis' });
  }
  
  res.json({
    received: true,
    yourMessage: message,
    timestamp: new Date().toISOString()
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});