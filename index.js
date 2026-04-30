require('dotenv').config();

const express = require('express');
const app = express();

const documentRoutes = require('./routes/documentRoutes');

app.use(express.json());


app.use('/api', documentRoutes);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});