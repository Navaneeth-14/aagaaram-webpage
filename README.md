# FoodPal Backend Setup

This is the Flask backend for the FoodPal application with MongoDB integration.

## Features

- ✅ User registration and authentication
- ✅ Multiple user types (FoodPal users, Drivers, Volunteers, Admins)
- ✅ Session management
- ✅ MongoDB database integration
- ✅ CORS enabled for frontend integration
- ✅ Secure password hashing

## Quick Start

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Start MongoDB

Make sure MongoDB is installed and running on your system:
- Download from: https://www.mongodb.com/try/download/community
- Start MongoDB service

### 3. Run the Application

```bash
python app.py
```

The server will start on `http://localhost:5000`

### 4. Create Test Users (Optional)

Visit `http://localhost:5000/api/create-test-users` to create test users for all types.

## Test Credentials

After creating test users, you can use these credentials:

- **Driver**: ID=`DRV001`, Password=`driver123`
- **Volunteer**: ID=`VOL001`, Password=`volunteer123`
- **Admin**: ID=`ADM001`, Password=`admin123`

## API Endpoints

### Authentication
- `POST /api/register` - Register new FoodPal user
- `POST /api/login` - Login for all user types
- `POST /api/logout` - Logout user
- `GET /api/check-auth` - Check authentication status

### Dashboard Routes
- `/user-dashboard` - FoodPal user dashboard
- `/driver-dashboard` - Driver dashboard
- `/volunteer-dashboard` - Volunteer dashboard
- `/admin-dashboard` - Admin dashboard

### Utility
- `POST /api/create-test-users` - Create test users for development

## User Types

1. **FoodPal Users**: Regular users who can donate food/money
2. **Drivers**: Staff members who pick up and deliver donations
3. **Volunteers**: Volunteers who help with distribution
4. **Admins**: Administrative users who manage the platform

## Database Structure

The application uses MongoDB with the following collections:
- `users` - FoodPal users
- `drivers` - Driver accounts
- `volunteers` - Volunteer accounts
- `admins` - Admin accounts

## Environment Variables

You can set these environment variables:
- `MONGO_URI` - MongoDB connection string (default: mongodb://localhost:27017/)
- `SECRET_KEY` - Flask secret key for sessions

## Frontend Integration

The backend is designed to work with the existing frontend files:
- Login page: `login/index.html`
- User dashboard: `user page/index.html`
- Driver dashboard: `driver page/index.html`
- Volunteer dashboard: `volenteer page/page .html`
- Admin dashboard: `admin page/index.html`

## Security Features

- Password hashing using Werkzeug
- Session-based authentication
- CORS protection
- Input validation
- Error handling

## Development

To run in development mode:
```bash
export FLASK_ENV=development
python app.py
```

The application will run in debug mode with auto-reload enabled.
