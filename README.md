# Backend API

Node.js/Express backend with MongoDB, JWT authentication, and RBAC.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
PORT=3000
MONGODB_URI=<your-mongodb-uri>
JWT_SECRET=<your-jwt-secret>
```

3. Run:
```bash
npm start
```

## Docker

```bash
docker build -t backend .
docker run -p 3000:3000 --env-file .env backend
```

## API Endpoints

- `GET /health` - Health check
- `POST /api/auth/*` - Authentication routes
- `/api/users/*` - User management routes (protected)

