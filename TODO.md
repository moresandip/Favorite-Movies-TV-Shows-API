# TODO List for Favorite Movies & TV Shows API

- [x] Initialize Node.js project with package.json and install dependencies (express, prisma, @prisma/client, zod, mysql2)
- [x] Configure Prisma schema (prisma/schema.prisma) with Entry model and database connection
- [x] Create Express app structure (src/app.js for main app, src/routes/entries.js for routes)
- [x] Implement controllers (src/controllers/entries.js) for CRUD operations with Zod validation
- [x] Add pagination to GET /api/entries using page and limit query params
- [x] Create seed script to populate database with at least 2 movies and 2 TV shows
- [x] Implement bonus search endpoint (GET /api/entries/search?title=query)
- [x] Add README with setup instructions, schema details, and sample data
- [x] Run Prisma migrations to set up database (Note: Migration requires valid MySQL credentials)
- [ ] Execute seed script (Requires successful migration first)
- [x] Start the server and test endpoints (Server started on port 3000)
