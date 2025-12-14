# Hotel Management System - Setup Guide

This guide will help you set up both the React frontend and PHP backend for the hotel management system.

## Prerequisites

- WAMP Server (or XAMPP/LAMP) installed and running
- Node.js and npm installed
- MySQL/MariaDB running

## Backend Setup (PHP)

### 1. Database Setup

1. Open phpMyAdmin: `http://localhost/phpmyadmin`
2. Create a new database named `hoteln` (or update the name in `config.php`)
3. Import SQL files in order:
   - Navigate to `C:\wampserver\www\hotel-backend\`
   - Import `1-users.sql` first
   - Then import `2-database-schema.sql`

### 2. Verify Backend

- Backend should be accessible at: `http://localhost/hotel-backend/`
- Admin login: `http://localhost/hotel-backend/login.php`
  - Default credentials: `joy@doe.com` / `123456`
- Admin dashboard: `http://localhost/hotel-backend/dashboard.php`

### 3. Test API

You can test the API endpoints using:
- Browser: `http://localhost/hotel-backend/api/rooms.php?action=list`
- Postman or similar tool

## Frontend Setup (React)

### 1. Install Dependencies

```bash
cd C:\web\niithotel
npm install
```

### 2. Configure API URL

The API URL is configured in `src/config/api.js`. By default, it points to:
```
http://localhost/hotel-backend/api
```

If your backend is on a different URL, update the `API_BASE_URL` constant.

### 3. Start Development Server

```bash
npm run dev
```

The React app will start on `http://localhost:5173` (or another port if 5173 is busy).

### 4. CORS Configuration

The PHP backend is configured to accept requests from `http://localhost:5173`. If your React app runs on a different port:

1. Edit `C:\wampserver\www\hotel-backend\api\cors.php`
2. Update the `Access-Control-Allow-Origin` header to match your React port

## Features

### Customer Features (React Frontend)

1. **User Registration & Login**
   - Register new accounts
   - Login to access services

2. **Room Reservations**
   - Browse available rooms
   - Reserve rooms with "Hold Now, Pay Later" option
   - View reservation details
   - Confirm and pay for reservations

3. **Housekeeping Requests**
   - Request room cleaning
   - Request fresh towels or toiletries
   - Set priority levels

4. **Room Service**
   - Order food and beverages
   - Specify delivery time
   - Add special instructions

5. **Spa Bookings**
   - Book spa sessions
   - Choose service types
   - Select date and time

### Admin Features (PHP Dashboard)

1. **Dashboard Overview**
   - View statistics (reservations, revenue, pending requests)
   - Monitor all bookings and orders

2. **Manage Reservations**
   - View all room reservations
   - See reservation status and payment status

3. **Manage Housekeeping**
   - View all housekeeping requests
   - Track request status

4. **Manage Room Service**
   - View all room service orders
   - Track order status

5. **Manage Spa Bookings**
   - View all spa bookings
   - Track booking status

## Troubleshooting

### CORS Errors

If you see CORS errors in the browser console:
1. Check that `api/cors.php` allows your React port
2. Ensure `credentials: 'include'` is set in API calls (already configured)

### Session Issues

The system uses both PHP sessions and user_id from localStorage. If sessions don't work:
- The API will fall back to user_id from the request body
- User data is stored in localStorage after login

### Database Connection Errors

1. Check `config.php` database settings
2. Ensure MySQL service is running in WAMP
3. Verify database name matches

### API Not Responding

1. Check WAMP server is running
2. Verify PHP files are in `C:\wampserver\www\hotel-backend\`
3. Check Apache error logs in WAMP

## File Structure

### Backend (PHP)
```
C:\wampserver\www\hotel-backend\
├── api/
│   ├── cors.php          # CORS configuration
│   ├── auth.php          # Authentication endpoints
│   ├── rooms.php         # Room endpoints
│   ├── reservations.php  # Reservation endpoints
│   ├── housekeeping.php  # Housekeeping endpoints
│   ├── roomservice.php   # Room service endpoints
│   ├── spa.php          # Spa booking endpoints
│   └── admin.php        # Admin dashboard API
├── config.php           # Database configuration
├── login.php           # Admin login page
├── dashboard.php       # Admin dashboard
├── 1-users.sql        # Users table schema
└── 2-database-schema.sql # Full database schema
```

### Frontend (React)
```
C:\web\niithotel\
├── src/
│   ├── config/
│   │   └── api.js       # API configuration
│   ├── components/
│   │   ├── Login/       # Login & Register
│   │   ├── Reservation/ # Room reservation
│   │   ├── Housekeeping/ # Housekeeping requests
│   │   ├── RoomService/  # Room service orders
│   │   └── Spa/         # Spa bookings
│   └── common/
│       └── Navbar.jsx   # Navigation bar
└── package.json
```

## Next Steps

1. Set up the database using the SQL files
2. Test the admin login
3. Start the React development server
4. Register a new user account
5. Test all features (reservations, housekeeping, room service, spa)
6. Check the admin dashboard to see your bookings

## Support

For issues or questions:
- Check the browser console for errors
- Check PHP error logs in WAMP
- Verify database connection and table structure
- Ensure all SQL files are imported correctly

