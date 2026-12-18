# College Symposium & Event Management Portal

## Project Overview
The College Symposium & Event Management Portal is a web-based application that allows students to explore college events, register for events, and manage their registrations.

## Technologies Used

### Frontend
- React.js
- Vite
- HTML
- CSS
- JavaScript

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Spring Security

### Database
- MySQL

## Features
- User Registration
- User Login and Logout
- View Available Events
- Register for Events
- Prevent Duplicate Registrations
- Event Capacity Validation
- Registration Cancellation
- View My Registrations
- Responsive User Interface

## Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/events` | View all events |
| POST | `/api/users/register` | Register user |
| POST | `/api/users/login` | Login user |
| GET | `/api/users` | View users |
| POST | `/api/registrations` | Register for an event |
| GET | `/api/registrations` | View registrations |
| GET | `/api/registrations/user/{userId}` | View user registrations |
| DELETE | `/api/registrations/user/{userId}/event/{eventId}` | Cancel registration |

## How to Run the Project

### Backend
1. Open the project folder.
2. Configure MySQL database settings in `application.properties`.
3. Start the backend:

```bash
.\mvnw.cmd spring-boot:run
```

Backend URL: `http://localhost:8080`

### Frontend
1. Open the frontend folder.
2. Install dependencies:

```bash
npm install
```

3. Start the frontend:

```bash
npm run dev
```

Frontend URL: `http://localhost:5173`

## Database
Database Name: `symposium_db`

## Project Purpose
Developed as part of the Web Development Internship at Wyntrix Innovation OPC Private Limited.