import express from 'express';

const app = express();
const PORT = process.env.PORT ?? 8080;

app.get('/', (req, res) => {
  return res.json({ message: `this is hello from the server` });
}); // ← Mis
// sing closing bracket was here

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`); // ← Use backticks, not single quotes
});


