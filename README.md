# Online Learning Platform

An Online Learning Platform built with Laravel, React, Inertia.js, and MySQL. This platform is designed to provide an easy and interactive environment for students to learn online.

## 🚀 Technologies Used

- **Backend:** Laravel
- **Frontend:** React.js
- **SPA Framework:** Inertia.js
- **Styling:** HTML, CSS, SCSS, Bootstrap
- **Database:** MySQL
- **Build Tool:** Vite
- **Programming Language:** PHP, JavaScript

## ✨ Features

- User Registration and Login
- Student Dashboard
- Course Management
- Browse Available Courses
- Course Details
- Online Learning Interface
- Responsive Design
- Admin Dashboard

## 📁 Project Structure

```text
online-learning-platform/
│
├── app/
├── bootstrap/
├── config/
├── database/
├── public/
├── resources/
│   ├── js/
│   │   ├── Components/
│   │   ├── Layouts/
│   │   └── Pages/
│   ├── scss/
│   │   └── app.scss
│   └── views/
│
├── routes/
├── storage/
├── tests/
├── package.json
├── composer.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation Guide

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Go to Project Directory

```bash
cd online-learning-platform
```

### 3. Install PHP Dependencies

```bash
composer install
```

### 4. Install Node Dependencies

```bash
npm install
```

### 5. Environment Setup

Copy `.env.example` and create `.env`.

```bash
cp .env.example .env
```

Generate application key:

```bash
php artisan key:generate
```

### 6. Database Configuration

Configure your database information in the `.env` file.

```env
DB_DATABASE=online_learning_platform
DB_USERNAME=root
DB_PASSWORD=
```

Create the database in MySQL, then run:

```bash
php artisan migrate
```

### 7. Run the Project

Start Laravel server:

```bash
php artisan serve
```

Start Vite:

```bash
npm run dev
```

Open in browser:

```text
http://127.0.0.1:8000
```

## 👨‍💻 Development Team

Online Learning Platform is developed as an academic project.

## 📌 Project Status

Under Development.

## 📄 License

This project is developed for educational purposes.
