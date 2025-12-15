const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware pour servir les fichiers statiques
app.use(express.static(path.join(__dirname)));

// Middleware pour logger les requêtes
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Route pour la racine
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Route pour toutes les pages HTML
app.get('/*.html', (req, res) => {
  const filePath = path.join(__dirname, req.path);
  if (fs.existsSync(filePath)) {
    res.sendFile(filePath);
  } else {
    res.status(404).sendFile(path.join(__dirname, '404.html'));
  }
});

// API simulation pour l'authentification
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'terrabia-agro-platform',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// API simulation pour les utilisateurs
app.get('/api/users', (req, res) => {
  res.json({
    success: true,
    count: 0,
    message: 'API en développement - Données stockées localement'
  });
});

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).send(`
    <!DOCTYPE html>
    <html>
    <head><title>404 - TERRABIA</title></head>
    <body style="font-family: Arial; text-align: center; padding: 50px;">
      <h1>404 - Page non trouvée</h1>
      <p>La page que vous cherchez n'existe pas.</p>
      <a href="/">Retour à l'accueil</a>
    </body>
    </html>
  `);
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║      TERRABIA Agro Platform - Server Running         ║
╠═══════════════════════════════════════════════════════╣
║  • Local:    http://localhost:${PORT}                ║
║  • Network:  http://0.0.0.0:${PORT}                  ║
║  • Environment: ${process.env.NODE_ENV || 'development'} ║
║                                                     ║
║  Press Ctrl+C to stop the server                   ║
╚═══════════════════════════════════════════════════════╝
  `);
});
