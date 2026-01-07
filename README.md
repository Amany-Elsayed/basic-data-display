# Basic Data Display

A full-stack MEAN (MongoDB, Express, Angular, Node.js) application that displays product data from a MongoDB database. This project demonstrates a simple CRUD-ready architecture with a RESTful API backend and a modern Angular frontend.

## Features

- **RESTful API** - Express.js backend with MongoDB integration
- **Modern Frontend** - Angular 20 with standalone components
- **Database Seeding** - Automatic product data seeding on first run
- **CORS Enabled** - Configured for cross-origin requests
- **Responsive Design** - Clean and simple UI for displaying product data

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

### Frontend
- **Angular 20** - Frontend framework
- **TypeScript** - Programming language
- **RxJS** - Reactive programming
- **Angular CLI** - Development tools

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (comes with Node.js)
- **MongoDB** (running locally on `mongodb://127.0.0.1:27017`)

## Installation

1. **Clone the repository**
   ```bash
   git clone <https://github.com/Amany-Elsayed/Basic-Data-Display>
   cd basic-data-display
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

## Running the Application

### Start MongoDB
Make sure MongoDB is running on your local machine:
```bash
# On Windows (if MongoDB is installed as a service, it should start automatically)
# Or start MongoDB manually:
mongod
```

### Start the Backend Server

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Start the server:
   ```bash
   npm start
   ```

   The server will run on `http://localhost:3000`

   **Note:** On first run, the database will be automatically seeded with sample product data (Laptop, Smartphone, Headphones).

### Start the Frontend Client

1. Open a new terminal and navigate to the client directory:
   ```bash
   cd client
   ```

2. Start the Angular development server:
   ```bash
   npm start
   # or
   ng serve
   ```

   The application will be available at `http://localhost:4200`

3. Open your browser and navigate to `http://localhost:4200`

## Project Structure

```
basic-data-display/
├── client/                 # Angular frontend application
│   ├── src/
│   │   ├── app/
│   │   │   ├── component/  # Angular components
│   │   │   └── service/    # Angular services
│   │   └── index.html
│   └── package.json
│
├── server/                 # Express backend application
│   ├── config/            # Database configuration
│   ├── data/              # Seed data
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── server.js          # Server entry point
│   └── package.json
│
└── README.md
```

## API Endpoints

### Get All Products
- **GET** `/api/items`
- **Description:** Retrieves all products from the database
- **Response:** Array of product objects
  ```json
  [
    {
      "_id": "...",
      "name": "Laptop"
    },
    {
      "_id": "...",
      "name": "Smartphone"
    }
  ]
  ```

## Database

- **Database Name:** `basic_data_project`
- **Collection:** `products`
- **Connection String:** `mongodb://127.0.0.1:27017/basic_data_project`

The database is automatically seeded with initial data on first connection:
- Laptop
- Smartphone
- Headphones

## Development

### Backend Development
- Server auto-restarts on file changes (if using nodemon)
- API available at `http://localhost:3000`

### Frontend Development
- Hot-reload enabled - changes reflect immediately
- Development server runs on `http://localhost:4200`

### Building for Production

**Build the Angular app:**
```bash
cd client
ng build
```

The production build will be in the `client/dist/` directory.

## Scripts

### Server Scripts
- `npm start` - Start the Express server

### Client Scripts
- `npm start` or `ng serve` - Start development server
- `ng build` - Build for production
- `ng test` - Run unit tests
- `ng watch` - Build and watch for changes

## Environment Configuration

Currently, the MongoDB connection string is hardcoded in `server/config/connectionDB.js`. For production, consider using environment variables:

```javascript
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/basic_data_project'
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Author

Amany Elsayed

---

**Note:** Make sure MongoDB is running before starting the server, otherwise the application will fail to connect to the database.

