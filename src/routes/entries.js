const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { z } = require('zod');
const entriesController = require('../controllers/entries');

const router = express.Router();
const prisma = new PrismaClient();

// Validation schemas
const createEntrySchema = z.object({
  title: z.string().min(1, 'Title is required'),
  type: z.enum(['Movie', 'TVShow'], { errorMap: () => ({ message: 'Type must be Movie or TVShow' }) }),
  director: z.string().min(1, 'Director is required'),
  budget: z.number().positive('Budget must be a positive number'),
  location: z.string().min(1, 'Location is required'),
  duration: z.string().min(1, 'Duration is required'),
  year: z.number().int().min(1900).max(new Date().getFullYear(), 'Year must be valid'),
});

const updateEntrySchema = createEntrySchema.partial();

// Middleware for validation
const validate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    return res.status(400).json({ errors: error.errors });
  }
};

// Routes
router.post('/', validate(createEntrySchema), entriesController.createEntry);
router.get('/', entriesController.getEntries);
router.get('/search', entriesController.searchEntries);
router.put('/:id', validate(updateEntrySchema), entriesController.updateEntry);
router.delete('/:id', entriesController.deleteEntry);

module.exports = router;
