// services/notes/src/index.js
const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true, service: 'notes' }));

app.get('/api/notes', (req, res) => {
  res.json([{ id: 1, title: 'Hello', content: 'World' }]);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`notes listening ${port}`));
