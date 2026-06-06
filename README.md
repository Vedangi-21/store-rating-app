# StoreRater – Store Rating Web Application

A full-stack web application that enables users to discover stores, submit ratings, and manage store information through role-based dashboards. The system supports three user roles: Administrator, Store Owner, and Normal User.

---

## Overview

StoreRater provides a centralized platform where users can rate stores on a scale of 1–5, administrators can manage users and stores, and store owners can monitor ratings and customer feedback for their assigned stores.

The application is built using React for the frontend, Express.js for the backend, and MySQL as the database.

---

## Technology Stack

### Frontend

* React.js
* Vite
* Material UI (MUI)
* React Router DOM
* Axios
* React Hook Form
* Yup Validation

### Backend

* Node.js
* Express.js
* JWT Authentication
* bcryptjs
* Express Validator
* Helmet
* CORS

### Database

* MySQL
* mysql2

---

## Key Features

### Authentication & Authorization

* JWT-based authentication
* Role-based access control
* Secure password hashing using bcrypt
* Protected frontend routes
* Protected backend APIs

### Administrator Features

* View platform statistics dashboard
* Manage users
* Create users with different roles
* Manage stores
* Assign store owners
* View user details
* Search and sort users and stores

### Normal User Features

* Self-registration
* Login and logout
* Browse available stores
* Search stores by name or address
* View average store ratings
* Submit ratings (1–5)
* Update previously submitted ratings
* Change password

### Store Owner Features

* Personalized dashboard
* View assigned stores
* Monitor average ratings
* Rating distribution analytics
* View customers who rated stores
* Change password

---

## Project Structure

store-rating-app/

├── backend/

│   ├── src/

│   │   ├── config/

│   │   ├── controllers/

│   │   ├── middleware/

│   │   ├── models/

│   │   ├── routes/

│   │   ├── services/

│   │   ├── validators/

│   │   └── server.js

│   ├── package.json

│   └── .env

│

├── frontend/

│   ├── src/

│   │   ├── api/

│   │   ├── components/

│   │   ├── context/

│   │   ├── hooks/

│   │   ├── pages/

│   │   ├── theme/

│   │   ├── utils/

│   │   ├── App.jsx

│   │   └── main.jsx

│   └── package.json

│

└── README.md

---

## Database Design

### Users Table

Stores:

* Administrators
* Normal Users
* Store Owners

### Stores Table

Stores:

* Store information
* Store owner assignment

### Ratings Table

Stores:

* User ratings
* One rating per user per store

Relationships:

* One Store Owner → Many Stores
* One Store → Many Ratings
* One User → Many Ratings

---

## Form Validation Rules

### User Name

* Minimum: 20 characters
* Maximum: 60 characters

### Password

* Minimum: 8 characters
* Maximum: 16 characters
* At least one uppercase letter
* At least one special character

### Address

* Maximum: 400 characters

### Rating

* Integer value between 1 and 5

---

## API Modules

### Authentication

* Login
* Signup
* Change Password

### Admin

* Dashboard Statistics
* User Management
* Store Management

### User

* Store Listing
* Rating Submission
* Rating Update

### Store Owner

* Dashboard Analytics
* Customer Rating Information

---

## Security Features

* JWT Authentication
* Password Hashing (bcrypt)
* Role-Based Authorization
* Input Validation
* Parameterized SQL Queries
* SQL Injection Protection
* CORS Configuration
* Helmet Security Headers
* Global Error Handling

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd store-rating-app
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=store_rating_db

JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

Run backend:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## Default Credentials

### Administrator

Email:

```text
admin@storerater.com
```

Password:

```text
Admin@12345
```

Additional users, store owners, and stores can be created through the administrator dashboard.

---

## Learning Outcomes

This project demonstrates:

* Full-stack web application development
* REST API development
* JWT authentication and authorization
* React state management
* Role-based access control
* Form validation
* MySQL database design
* Secure coding practices
* Material UI integration

---

## Future Enhancements

* Email verification
* Forgot password functionality
* Store image uploads
* Pagination
* Advanced analytics dashboards
* Review comments with ratings
* Export reports
* Responsive mobile optimization

---

## Author

**Vedangi Pagar**

Full Stack Store Rating Application developed as a project to demonstrate modern web development practices using React, Express.js, and MySQL.
