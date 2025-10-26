# Favorite Movies & TV Shows API

A RESTful API built with Node.js, Express, Prisma, and MySQL for managing a list of favorite movies and TV shows.

## Features

- Add new movie/TV show entries
- List entries with pagination
- Edit existing entries
- Delete entries
- Search entries by title
- Input validation using Zod
- Database seeding with sample data

## Technology Stack

- **Backend**: Node.js with Express
- **Database**: MySQL
- **ORM**: Prisma
- **Validation**: Zod

## Prerequisites

- Node.js (v14 or higher)
- MySQL server running locally or remotely
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd favorite-movies-tv-shows-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up the database:
   - Create a MySQL database named `favorite_movies_tv_shows`
   - Update the `.env` file with your database credentials:
     ```
     DATABASE_URL="mysql://username:password@localhost:3306/favorite_movies_tv_shows"
     ```

4. Run database migrations:
   ```bash
   npm run migrate
   ```

5. Seed the database with sample data:
   ```bash
   npm run seed
   ```

## Running the Application

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

The server will start on port 3000 by default. You can change this by setting the `PORT` environment variable.

## API Endpoints

### Add New Entry
- **POST** `/api/entries`
- **Body** (JSON):
  ```json
  {
    "title": "Movie Title",
    "type": "Movie", // or "TVShow"
    "director": "Director Name",
    "budget": 1000000,
    "location": "USA",
    "duration": "120 minutes",
    "year": 2023
  }
  ```

### List Entries
- **GET** `/api/entries?page=1&limit=10`
- **Query Parameters**:
  - `page` (optional): Page number (default: 1)
  - `limit` (optional): Number of entries per page (default: 10)

### Search Entries
- **GET** `/api/entries/search?title=query`
- **Query Parameters**:
  - `title`: Search term for title

### Edit Entry
- **PUT** `/api/entries/:id`
- **Body** (JSON): Same as POST, but all fields are optional

### Delete Entry
- **DELETE** `/api/entries/:id`

## Database Schema

### Entry Model
- `id`: Auto-incrementing integer (Primary Key)
- `title`: String
- `type`: Enum (Movie, TVShow)
- `director`: String
- `budget`: Float
- `location`: String
- `duration`: String
- `year`: Integer
- `createdAt`: DateTime (auto-generated)
- `updatedAt`: DateTime (auto-updated)

## Sample Seed Data

The database is seeded with the following entries:

### Movies
1. **The Shawshank Redemption**
   - Director: Frank Darabont
   - Budget: $25,000,000
   - Location: USA
   - Duration: 142 minutes
   - Year: 1994

2. **Inception**
   - Director: Christopher Nolan
   - Budget: $160,000,000
   - Location: USA
   - Duration: 148 minutes
   - Year: 2010

### TV Shows
1. **Breaking Bad**
   - Director: Vince Gilligan
   - Budget: $3,000,000 per episode
   - Location: USA
   - Duration: 47-53 minutes per episode
   - Year: 2008

2. **The Office**
   - Director: Greg Daniels
   - Budget: $4,500,000 per episode
   - Location: USA
   - Duration: 22 minutes per episode
   - Year: 2005

## Error Handling

The API returns appropriate HTTP status codes and error messages:

- `200`: Success
- `201`: Created
- `204`: No Content (for DELETE)
- `400`: Bad Request (validation errors)
- `404`: Not Found
- `500`: Internal Server Error

## Validation

All input data is validated using Zod schemas. Required fields and data types are enforced.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests (if any)
5. Submit a pull request

## License

This project is licensed under the ISC License.
