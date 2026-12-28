# Web Security Lab

## Project Overview
Web Security Lab is an educational project designed to
demonstrate phishing risks and fundamental web security concepts.

It includes a simulated login page, an interactive phishing
awareness quiz, and a Flask backend demonstrating authentication,
session management, input validation, and security headers.

The application is intended for local educational purposes only.
No real credentials are collected or stored.

## Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla JS)

### Backend
- Python 3.11
- Flask
- Werkzeug

### Development & Testing Tools
- Visual Studio Code
- Postman
- Python Virtual Environment (venv)
- Browser Developer Tools

## Features
- Simulated login interface
- Client-side and server-side input validation
- REST API communication using GET and POST requests
- Server status monitoring
- Authentication using a fictional test account
- Password hashing and verification
- Session management and logout
- Access control for protected API endpoints
- HTTP status codes and error handling
- Security headers and Content Security Policy (CSP)
- Session cookie security configuration
- Phishing awareness education
- Interactive quiz with dynamic questions
- Score calculation and progress tracking

## System Architecture

The application follows a client-server architecture.

The frontend communicates with the Flask backend using the JavaScript Fetch API.

GET requests retrieve information, while POST requests submit data for server-side processing.

The backend processes requests and returns JSON responses with appropriate HTTP status codes.

The simulated login interface demonstrates client-side validation only. Backend authentication is tested
separately using Postman and fictional credentials.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/status | Check server availability |
| POST | /api/test | Validate and process test data |
| POST | /api/login | Authenticate test user |
| GET | /api/session | Check authentication status |
| POST | /api/logout | Clear current session |
| GET | /api/profile | Access protected user profile |

### HTTP Status Codes

- 200 OK - Successful request
- 400 Bad Request - Invalid input data
- 401 Unauthorized - Missing or invalid authentication

## Security Measures

### Password Hashing

Passwords are hashed and verified using Werkzeug's security functions:

- generate_password_hash()
- check_password_hash()

The project uses a fictional test account for
educational purposes.

### Session Management

Flask sessions maintain authentication state across HTTP requests.

Protected endpoints verify the session before granting access. Logout clears the current session.

Flask's default session cookies are signed but not encrypted.

### Cookie Security

- HttpOnly: Prevents direct JavaScript access to
  session cookies.
- SameSite=Lax: Reduces the risk of cross-site
  request forgery (CSRF).

The application runs locally over HTTP.
Production deployments require HTTPS, Secure cookies,and additional CSRF protection.

### Security Headers

The application adds security headers to HTTP responses:

- Content-Security-Policy (CSP)
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- Referrer-Policy: no-referrer

These measures reduce the risk of cross-site scripting, clickjacking, MIME-type confusion, and referrer leakage.

### Input Validation

Client-side validation provides immediate user feedback.

Server-side validation independently verifies incoming JSON objects, data types, and required fields.

Invalid requests are rejected with HTTP 400 Bad Request.
Client-side validation is not considered a security boundary.

## Security Testing

API endpoints were manually tested using Postman.

| Test Case | Expected | Actual | Result |
|-----------|----------|--------|--------|
| Profile before login | 401 | 401 | PASS |
| Profile after login | 200 | 200 | PASS |
| Profile after logout | 401 | 401 | PASS |
| Old session after server restart | 401 | 401 | PASS |
| Login with invalid password | 401 | 401 | PASS |
| Profile after failed login | 401 | 401 | PASS |

Security headers and session cookie attributes were also manually inspected.

These tests demonstrate basic security functionality but do not constitute a comprehensive security audit.

## Installation & Setup

### 1. Create a virtual environment

```powershell
python -m venv .venv
```

### 2. Install dependencies

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

### 3. Start the Flask server

```powershell
.\.venv\Scripts\python.exe -m flask --app app run --port 5001
```

### 4. Open the application

- Login interface: http://127.0.0.1:5001/
- Phishing awareness: http://127.0.0.1:5001/awareness

## Disclaimer

This project is intended for local educational purposes only. It uses fictional test credentials and is not designed for production deployment.