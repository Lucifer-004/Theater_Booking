# Theater Ticket Booking System

A modern, full-stack movie ticket booking application built with React and Spring Boot.

## Features
- **Browse Movies**: View current movies with ratings, duration, and genres.
- **Select Showtimes**: Choose from multiple timings for each movie.
- **Interactive Seat Selection**: Choose seats from a 5x5 grid with real-time status (Available, Booked, Selected).
- **Manage Bookings**: View all your tickets and cancel them if needed.
- **Premium UI**: Dark mode with glassmorphism, smooth animations, and responsive design.

## Tech Stack
- **Frontend**: React, Vite, Lucide Icons, Framer Motion, Axios.
- **Backend**: Java, Spring Boot, Spring Data JPA, H2 Database (In-memory), Lombok.

## How to Run

### 1. Backend (Spring Boot)
1. Navigate to the `theater-booking-backend` directory.
2. Ensure you have Java 17 and Maven installed.
3. Run: `mvn spring-boot:run`
4. The backend will start on `http://localhost:8080`.
5. H2 Console: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:theaterdb`)

### 2. Frontend (React)
1. Navigate to the `theater-booking-frontend` directory.
2. Install dependencies: `npm install`
3. Run: `npm run dev`
4. The frontend will start on `http://localhost:5173`.

## Project Structure
- `/theater-booking-backend`: Spring Boot source code.
- `/theater-booking-frontend`: React source code.
- `/Theatre_Ticket_Booking_System`: Original Java console application (for reference).
