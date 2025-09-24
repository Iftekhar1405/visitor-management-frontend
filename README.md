# Visitor Management System - Backend

NestJS + MongoDB backend for the Visitor Management System.

## Features

- **Visitor Management**: Create and retrieve visitor entries
- **Authentication**: JWT-based authentication for admin access
- **Filtering & Pagination**: Advanced filtering and server-side pagination
- **Validation**: Input validation using class-validator
- **Database**: MongoDB with Mongoose ODM

## API Endpoints

### Public Endpoints
- `POST /api/visitors` - Create visitor entry

### Protected Endpoints (Require JWT)
- `GET /api/visitors` - List visitors with filters and pagination
- `GET /api/visitors/:id` - Get visitor details
- `POST /api/auth/login` - Admin login

## Quick Start

### Using Docker (Recommended)

1. Clone and navigate to backend directory:
   ```bash
   cd backend
   ```

2. Copy environment file:
   ```bash
   cp .env.example .env
   ```

3. Start services:
   ```bash
   docker-compose up -d
   ```

4. The backend will be available at `http://localhost:3001`

### Manual Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start MongoDB locally or use MongoDB Atlas

3. Copy and configure environment:
   ```bash
   cp .env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   ```

4. Start development server:
   ```bash
   npm run start:dev
   ```

## Default Admin Credentials

- **Username**: `admin`
- **Password**: `admin123`

## Environment Variables

```env
MONGODB_URI=mongodb://localhost:27017/visitor-management
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=24h
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

## API Usage Examples

### Create Visitor Entry
```bash
curl -X POST http://localhost:3001/api/visitors \
  -H "Content-Type: application/json" \
  -d '{
    "visitorName": "John Doe",
    "phoneNumber": "+91 9876543210",
    "vehicleNumber": "MH01AB1234",
    "purpose": "Meeting with resident",
    "flatNumber": "A-101"
  }'
```

### Admin Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

### Get Visitors (with JWT token)
```bash
curl -X GET "http://localhost:3001/api/visitors?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Database Schema

### Visitor Collection
```javascript
{
  _id: ObjectId,
  visitorName: String (required),
  phoneNumber: String (required),
  vehicleNumber: String (optional),
  purpose: String (required),
  flatNumber: String (required),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

### User Collection
```javascript
{
  _id: ObjectId,
  username: String (required, unique),
  password: String (required, hashed),
  role: String (default: 'admin'),
  createdAt: Date,
  updatedAt: Date
}
```

## Development

### Available Scripts
- `npm run start:dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start:prod` - Start production server
- `npm run test` - Run tests
- `npm run lint` - Run ESLint

### Project Structure
```
src/
├── auth/                 # Authentication module
│   ├── dto/             # Data transfer objects
│   ├── guards/          # Auth guards
│   ├── schemas/         # User schema
│   └── strategies/      # Passport strategies
├── visitors/            # Visitors module
│   ├── dto/             # Data transfer objects
│   └── schemas/         # Visitor schema
└── main.ts              # Application entry point
```

## Production Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. Set production environment variables

3. Start the production server:
   ```bash
   npm run start:prod
   ```

Or use Docker:
```bash
docker-compose up -d
```

## Security Notes

- Change default admin credentials in production
- Use strong JWT secret
- Enable HTTPS in production
- Configure proper CORS origins
- Use environment variables for sensitive data