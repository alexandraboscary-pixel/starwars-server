const express = require("express");
const app = express();

// 🌟 Mon personnage préféré — change l'ID ici (Luke = 1, Dark Vador = 4, Leia = 5, Yoda = 20...)
const CHARACTER_ID = 4;

// Petit "modèle" de page : enveloppe le contenu dans du HTML complet + les styles
function page(title, body) {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <style>
    body {
      font-family: 'Helvetica Neue', Arial, sans-serif;
      background-color: #0e1117;
      color: #e6e6e6;
      max-width: 700px;
      margin: 0 auto;
      padding: 60px 24px;
      line-height: 1.7;
    }
    h1 {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 2.6rem;
      font-weight: 700;
      letter-spacing: 1px;
      color: #ffe81f;
      text-transform: uppercase;
      border-bottom: 2px solid #ffe81f;
      padding-bottom: 12px;
      margin-bottom: 28px;
    }
    p {
      font-size: 1.05rem;
      color: #c8c8c8;
      margin: 10px 0;
    }
    a {
      color: #ffe81f;
      text-decoration: none;
      font-weight: 600;
    }
    a:hover {
      text-decoration: underline;
    }
  </style>
</head>
<body>
${body}
</body>
</html>`;
}

// 🏠 Page d'accueil : récupère le personnage depuis SWAPI et l'affiche
// (query param ?id= pour en afficher un autre, ex: /?id=20)
app.get("/", async (req, res) => {
  const id = req.query.id || CHARACTER_ID;
  try {
    const response = await fetch(`https://swapi.info/api/people/${id}`);
    const character = await response.json();

    const body = `
      <h1>${character.name}</h1>
      <p>Voici mon personnage préféré de l'univers Star Wars.</p>
      <p>Année de naissance : ${character.birth_year}</p>
      <p>Poids : ${character.mass} kg</p>
      <p>Taille : ${character.height} cm</p>
      <p><a href="/about">→ À propos de ce site</a></p>
    `;
    res.send(page(character.name, body));
  } catch (error) {
    res.status(500).send(
      page("Erreur", `<h1>Oups</h1><p>Impossible de récupérer le personnage.</p>`)
    );
  }
});

// 📄 Page "À propos"
app.get("/about", (req, res) => {
  const body = `
    <h1>À propos</h1>
    <p>Bonjour Sara,</p>
    <p>Ce site a un seul et unique but : afficher mon personnage préféré de l'univers Star Wars.</p>
    <p>Sur la page d'accueil, vous y trouverez son nom, son année de naissance, son poids et sa taille. Toutes ces informations sont récupérées en direct depuis SWAPI, une API publique et gratuite qui recense les données de la saga.</p>
    <p><a href="/">← Retour à l'accueil</a></p>
  `;
  res.send(page("À propos", body));
});

// 🏓 Route qui renvoie du texte brut
app.get("/ping", (req, res) => {
  res.send("pong");
});

// 🔌 Endpoint API JSON (avec query param ?id=)
app.get("/api/character", async (req, res) => {
  const id = req.query.id || CHARACTER_ID;
  try {
    const response = await fetch(`https://swapi.info/api/people/${id}`);
    const character = await response.json();
    res.json(character);
  } catch (error) {
    res.status(500).json({ error: "Impossible de récupérer le personnage." });
  }
});

// Démarrage en local (Vercel n'exécute pas ce bloc)
if (require.main === module) {
  const PORT = 3000;
  app.listen(PORT, () => console.log(`✅ Serveur lancé sur http://localhost:${PORT}`));
}

module.exports = app;

