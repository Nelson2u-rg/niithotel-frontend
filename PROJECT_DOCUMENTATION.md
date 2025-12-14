# Hotel Management System - Technical Documentation

## Project Overview

This is a full-stack hotel management system built with React.js for the frontend and PHP with MySQL for the backend. The system allows guests to make room reservations, request housekeeping services, order room service, and book spa sessions. It also includes a comprehensive admin dashboard for managing all operations.

## System Architecture

### Frontend (React.js)
- **Location**: `C:\web\niithotel`
- **Framework**: React.js with Vite
- **Port**: http://localhost:5173
- **Key Technologies**: React Router DOM, React Hooks (useState, useEffect), localStorage

### Backend (PHP)
- **Location**: `C:\wampserver\www\hotel-backend`
- **Server**: WAMP Server (Apache + MySQL + PHP)
- **URL**: http://localhost/hotel-backend
- **Database**: MySQL (hoteln database)

## Backend to Frontend Connection

### 1. API Communication Flow

The React frontend communicates with the PHP backend through RESTful API endpoints. The connection is established using the Fetch API with proper CORS configuration.

**API Base URL**: `http://localhost/hotel-backend/api`

**Connection Process**:
1. React components make HTTP requests to PHP API endpoints
2. PHP API files handle the requests and interact with the MySQL database
3. PHP returns JSON responses
4. React components process the JSON responses and update the UI

### 2. CORS Configuration

Cross-Origin Resource Sharing (CORS) is configured in `api/cors.php` to allow the React frontend (running on port 5173) to communicate with the PHP backend (running on port 80).

**Key CORS Headers**:
- `Access-Control-Allow-Origin: http://localhost:5173` - Allows requests from React app
- `Access-Control-Allow-Credentials: true` - Enables cookie/session support
- `Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS` - Allowed HTTP methods
- `Content-Type: application/json` - Ensures JSON response format

### 3. API Helper Function

The frontend uses a centralized API helper function (`src/config/api.js`) that:
- Automatically adds user authentication (user_id) to requests
- Handles JSON parsing and error detection
- Provides consistent error handling across all API calls
- Manages request headers and credentials

**Example API Call Flow**:
```javascript
// Frontend makes request
const response = await apiCall(API_ENDPOINTS.RESERVATIONS.CREATE, {
  method: 'POST',
  body: JSON.stringify({
    action: 'create',
    room_id: 1,
    check_in: '2025-01-15',
    check_out: '2025-01-17',
    guests: 2
  })
});

// Backend processes and returns JSON
{
  "success": true,
  "message": "Reservation created successfully",
  "data": { ... }
}
```

### 4. Authentication System

The system uses a hybrid authentication approach:

**For React Frontend (Guest Users)**:
- User credentials are stored in `localStorage` after login
- `user_id` is automatically injected into API request bodies
- No PHP sessions required for guest operations

**For PHP Admin Dashboard**:
- Uses PHP sessions (`$_SESSION['admin']`)
- Session-based authentication for admin pages
- Direct database queries for admin operations

**Login Process**:
1. User submits credentials via React form
2. React calls `api/auth.php?action=login` with email and password
3. PHP verifies credentials against database
4. On success, PHP returns user data (without password)
5. React stores user data in localStorage
6. Subsequent API calls include user_id automatically

## Backend Architecture

### 1. Database Connection

The backend uses PDO (PHP Data Objects) for database connectivity. The connection is managed through the `Admin` class in `config.php`.

**Database Configuration**:
- Host: localhost
- Database: hoteln
- User: root
- Password: (empty for local development)
- Charset: utf8mb4

**Connection Process**:
```php
// config.php initializes database connection
$pdo = new PDO(
  "mysql:host=localhost;dbname=hoteln;charset=utf8mb4",
  "root",
  "",
  [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
);
```

### 2. Database Helper Methods

The `Admin` class provides several helper methods for database operations:

- `query($sql, $data)` - Executes prepared SQL statements
- `fetchAll($sql, $data)` - Returns all rows from a query
- `fetch($sql, $data)` - Returns a single row
- `fetchValue($sql, $data)` - Returns a single value (for COUNT, SUM, etc.)
- `rowCount($sql, $data)` - Returns number of affected rows (for UPDATE/DELETE)

These methods use prepared statements to prevent SQL injection attacks.

### 3. API Endpoint Structure

All API endpoints follow a consistent structure:

**File Location**: `api/[feature].php`

**Request Handling**:
1. Start output buffering to prevent unwanted output
2. Include `config.php` and `cors.php`
3. Parse JSON input from request body
4. Determine action from GET parameter or request body
5. Execute appropriate database operation
6. Return JSON response using `sendResponse()` function

**Response Format**:
```json
{
  "success": true/false,
  "message": "Descriptive message",
  "data": { ... }
}
```

### 4. Available API Endpoints

**Authentication** (`api/auth.php`):
- `POST ?action=register` - Register new user
- `POST ?action=login` - Login user
- `POST ?action=logout` - Logout user

**Rooms** (`api/rooms.php`):
- `GET ?action=list` - List available rooms
- `GET ?action=get&id={id}` - Get room details

**Reservations** (`api/reservations.php`):
- `POST ?action=create` - Create reservation
- `GET ?action=list` - List user's reservations
- `GET ?action=get&id={id}` - Get reservation details
- `POST ?action=confirm` - Confirm and pay for reservation
- `POST ?action=cancel` - Cancel reservation

**Housekeeping** (`api/housekeeping.php`):
- `POST ?action=create` - Submit housekeeping request
- `GET ?action=list` - List user's requests
- `GET ?action=get&id={id}` - Get request details

**Room Service** (`api/roomservice.php`):
- `POST ?action=create` - Place room service order
- `GET ?action=list` - List user's orders
- `GET ?action=get&id={id}` - Get order details

**Spa** (`api/spa.php`):
- `POST ?action=create` - Book spa session
- `GET ?action=list` - List user's bookings
- `GET ?action=get&id={id}` - Get booking details
- `POST ?action=cancel` - Cancel booking

**Admin** (`api/admin.php`):
- `GET ?action=dashboard` - Get dashboard statistics
- `GET ?action=reservations` - Get all reservations
- `GET ?action=housekeeping` - Get all housekeeping requests
- `GET ?action=roomservice` - Get all room service orders
- `GET ?action=spa` - Get all spa bookings
- `GET ?action=users` - Get all users
- `POST ?action=update_status` - Update status of any record

## Admin Dashboard Architecture

### 1. Admin Authentication

The admin dashboard uses PHP session-based authentication:

**Login Process**:
1. Admin enters credentials in `login.php`
2. Credentials are verified using `Admin::verify()` method
3. On success, user data is stored in `$_SESSION['admin']`
4. Password is removed from session for security
5. Admin is redirected to `dashboard.php`

**Session Management**:
- Session is started in `config.php` using `session_start()`
- All admin pages include `header.php` which checks for active session
- If no session exists, admin is redirected to login page
- Logout clears the session and redirects to login

### 2. Admin Page Structure

All admin pages follow this structure:

**File Structure**:
```php
<?php
require "header.php";  // Includes session check and sidebar

// Direct database queries using $_ADM helper methods
$data = $_ADM->fetchAll("SELECT ...");

// HTML rendering with PHP
?>

<div class="dashboard-content">
  <!-- Display data directly from database -->
</div>

<?php require "footer.php"; ?>
```

**Key Points**:
- Admin pages use direct database queries, NOT API calls
- Data is fetched using `$_ADM->fetchAll()`, `$_ADM->fetch()`, or `$_ADM->fetchValue()`
- HTML is rendered server-side with PHP
- No JavaScript API calls needed for admin pages

### 3. Admin Pages

**Dashboard** (`dashboard.php`):
- Displays statistics: total reservations, revenue, pending requests
- Uses `fetchValue()` for COUNT and SUM queries
- Shows quick links to other admin sections

**Reservations** (`reservations.php`):
- Lists all room reservations with user and room details
- Uses JOIN queries to combine data from multiple tables
- Displays reservation status and payment status

**Housekeeping** (`housekeeping.php`):
- Lists all housekeeping requests
- Shows request type, priority, and status
- Displays user information for each request

**Room Service** (`roomservice.php`):
- Lists all room service orders
- Shows order details, total amount, and status
- Displays delivery time and special instructions

**Spa** (`spa.php`):
- Lists all spa bookings
- Shows service type, booking date/time, and status
- Displays total amount and payment status

**Users** (`users.php`):
- Lists all registered users (excluding admin user with ID 1)
- Shows user name and email
- Simple user management interface

### 4. Database Queries in Admin Pages

Admin pages use direct SQL queries with the helper methods:

**Example - Fetching Reservations**:
```php
$reservations = $_ADM->fetchAll("
  SELECT r.*, rm.room_number, rm.room_type, u.user_name, u.user_email 
  FROM `reservations` r 
  JOIN `rooms` rm ON r.room_id = rm.room_id 
  JOIN `users` u ON r.user_id = u.user_id 
  ORDER BY r.created_at DESC
");
```

**Example - Getting Statistics**:
```php
$total_reservations = $_ADM->fetchValue("SELECT COUNT(*) as total FROM `reservations`");
$total_revenue = $_ADM->fetchValue("SELECT SUM(`total_amount`) as total FROM `reservations` WHERE `payment_status`='paid'") ?: 0;
```

## Database Schema

### Core Tables

**users**: Stores user accounts (guests and admin)
- user_id, user_email, user_name, user_password

**rooms**: Stores room information
- room_id, room_number, room_type, description, price_per_night, max_occupancy, status, amenities

**reservations**: Stores room reservations
- reservation_id, user_id, room_id, check_in, check_out, guests, total_amount, reservation_status, payment_status, special_requests, hold_until

**housekeeping_requests**: Stores housekeeping service requests
- request_id, user_id, reservation_id, room_number, request_type, description, priority, status

**room_service_orders**: Stores room service orders
- order_id, user_id, reservation_id, room_number, items, total_amount, delivery_time, special_instructions, status

**spa_bookings**: Stores spa session bookings
- booking_id, user_id, reservation_id, service_type, booking_date, booking_time, duration, guests, total_amount, special_requests, status, payment_status

## Key Features Implementation

### 1. Room Reservation with "Hold Now, Pay Later"

**Process**:
1. User selects room, dates, and number of guests
2. System calculates total amount (price_per_night × nights)
3. Reservation is created with status 'hold'
4. Reservation is held for 24 hours (or until specified hold_until date)
5. User can confirm and pay later to change status to 'confirmed'

**Database**:
- `reservation_status`: 'hold', 'confirmed', 'cancelled'
- `payment_status`: 'pending', 'paid', 'cancelled'
- `hold_until`: DateTime when hold expires

### 2. User Authentication Flow

**Registration**:
1. User submits name, email, password
2. System checks if email already exists
3. Password is hashed using `password_hash()`
4. User record is inserted into database
5. User is redirected to login page

**Login**:
1. User submits email and password
2. System retrieves user by email
3. Password is verified using `password_verify()`
4. On success, user data is returned (password excluded)
5. Frontend stores user data in localStorage

### 3. Room Availability Checking

When listing rooms, the system checks for conflicts:
- Rooms with status 'available' are shown
- Rooms already reserved for the selected date range are excluded
- Query uses NOT IN subquery to filter out conflicting reservations

### 4. Output Buffering

All API endpoints use PHP output buffering to ensure clean JSON responses:
- `ob_start()` - Starts output buffering
- `ob_clean()` - Clears any unwanted output before sending JSON
- `ob_end_flush()` - Sends the JSON response

This prevents PHP warnings, errors, or whitespace from corrupting JSON responses.

## Security Features

1. **Prepared Statements**: All database queries use prepared statements to prevent SQL injection
2. **Password Hashing**: Passwords are hashed using PHP's `password_hash()` with bcrypt algorithm
3. **Input Validation**: All user inputs are validated before database operations
4. **Session Security**: Admin sessions are properly managed and checked on every page
5. **CORS Configuration**: Only allows requests from the React frontend origin
6. **Error Handling**: Errors are caught and returned as JSON without exposing system details

## File Structure

### Backend Structure
```
hotel-backend/
├── api/
│   ├── cors.php          # CORS configuration
│   ├── auth.php          # Authentication endpoints
│   ├── rooms.php         # Room endpoints
│   ├── reservations.php  # Reservation endpoints
│   ├── housekeeping.php   # Housekeeping endpoints
│   ├── roomservice.php   # Room service endpoints
│   ├── spa.php           # Spa booking endpoints
│   └── admin.php         # Admin API endpoints
├── config.php            # Database connection and Admin class
├── header.php            # Admin dashboard header/sidebar
├── footer.php            # Admin dashboard footer
├── login.php             # Admin login page
├── dashboard.php         # Admin dashboard
├── reservations.php      # Admin reservations page
├── housekeeping.php      # Admin housekeeping page
├── roomservice.php       # Admin room service page
├── spa.php              # Admin spa page
├── users.php            # Admin users page
└── hoteln.sql           # Database schema
```

### Frontend Structure
```
src/
├── config/
│   └── api.js           # API configuration and helper function
├── components/
│   ├── Login/           # Login and registration components
│   ├── Reservation/    # Room reservation component
│   ├── Housekeeping/   # Housekeeping request component
│   ├── RoomService/    # Room service order component
│   ├── Spa/            # Spa booking component
│   └── ...
├── common/
│   └── Navbar.jsx      # Navigation component
└── ...
```

## Testing the System

### Frontend Testing
1. Start React dev server: `npm run dev`
2. Navigate to http://localhost:5173
3. Test user registration and login
4. Test room reservation flow
5. Test housekeeping, room service, and spa booking

### Backend Testing
1. Ensure WAMP Server is running
2. Access admin dashboard: http://localhost/hotel-backend/login.php
3. Login with admin credentials (default: joy@doe.com)
4. Navigate through admin pages to verify data display
5. Test API endpoints directly using browser or Postman

### API Testing
Test API endpoints directly:
- GET http://localhost/hotel-backend/api/rooms.php?action=list
- POST http://localhost/hotel-backend/api/auth.php?action=login
  (with JSON body: {"action":"login","email":"...","password":"..."})

## Common Issues and Solutions

### CORS Errors
- Ensure `api/cors.php` allows the correct React origin
- Check that credentials are included in requests

### JSON Parse Errors
- Ensure output buffering is working correctly
- Check for PHP warnings or errors before JSON output
- Verify Content-Type header is set to application/json

### Database Connection Errors
- Verify MySQL service is running in WAMP
- Check database credentials in `config.php`
- Ensure database `hoteln` exists and is imported

### Session Issues
- Ensure `session_start()` is called before any output
- Check that cookies are enabled in browser
- Verify session files directory has write permissions

## Conclusion

This system demonstrates a complete full-stack application with:
- React frontend for user interface
- PHP backend for server-side logic
- MySQL database for data storage
- RESTful API for frontend-backend communication
- Session-based authentication for admin
- Token-based authentication for guests (via localStorage)

The architecture separates concerns properly: frontend handles UI/UX, backend handles business logic and data persistence, and the API layer provides a clean interface between them.

