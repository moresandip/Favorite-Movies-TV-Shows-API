const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Create a new entry
const createEntry = async (req, res) => {
  try {
    const { title, type, director, budget, location, duration, year } = req.body;
    const entry = await prisma.entry.create({
      data: {
        title,
        type,
        director,
        budget,
        location,
        duration,
        year,
      },
    });
    res.status(201).json(entry);
  } catch (error) {
    console.error('Error creating entry:', error);
    res.status(500).json({ error: 'Failed to create entry' });
  }
};

// Get all entries with pagination
const getEntries = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [entries, total] = await Promise.all([
      prisma.entry.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.entry.count(),
    ]);

    res.json({
      entries,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching entries:', error);
    res.status(500).json({ error: 'Failed to fetch entries' });
  }
};

// Search entries by title
const searchEntries = async (req, res) => {
  try {
    const { title } = req.query;
    if (!title) {
      return res.status(400).json({ error: 'Title query parameter is required' });
    }

    const entries = await prisma.entry.findMany({
      where: {
        title: {
          contains: title,
          mode: 'insensitive',
        },
      },
    });

    res.json(entries);
  } catch (error) {
    console.error('Error searching entries:', error);
    res.status(500).json({ error: 'Failed to search entries' });
  }
};

// Update an entry
const updateEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const entry = await prisma.entry.update({
      where: { id: parseInt(id) },
      data: updateData,
    });

    res.json(entry);
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Entry not found' });
    }
    console.error('Error updating entry:', error);
    res.status(500).json({ error: 'Failed to update entry' });
  }
};

// Delete an entry
const deleteEntry = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.entry.delete({
      where: { id: parseInt(id) },
    });

    res.status(204).send();
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Entry not found' });
    }
    console.error('Error deleting entry:', error);
    res.status(500).json({ error: 'Failed to delete entry' });
  }
};

module.exports = {
  createEntry,
  getEntries,
  searchEntries,
  updateEntry,
  deleteEntry,
};
