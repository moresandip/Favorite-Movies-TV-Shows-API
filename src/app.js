const express = require('express');
const { PrismaClient } = require('@prisma/client');
const entriesRouter = require('./routes/entries');

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

// Routes
app.use('/api/entries', entriesRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
