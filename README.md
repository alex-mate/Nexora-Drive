# Nexora Drive

Your files. Your space. Your control.

Nexora Drive is a full-stack personal file storage and sharing application built as part of The Odin Project's Node.js curriculum.

It allows users to securely upload, organise, download and share files through a modern, responsive interface.

## Live Demo

[Launch Nexora Drive](https://nexora-drive.onrender.com/)

## Features

- User registration, login and logout
- Password hashing with bcrypt
- Persistent database-backed sessions
- Private cloud file storage
- Folder creation, renaming and deletion
- File uploads inside folders or directly to the workspace
- File details and downloads
- File size validation with a 5 MB limit
- Ownership-based access control
- Expiring folder-sharing links
- Public access to shared folders without authentication
- Temporary signed download URLs
- Responsive dark interface

## Tech Stack

**Frontend**

- HTML5
- CSS3
- EJS

**Backend**

- Node.js
- Express.js
- JavaScript ES Modules
- Passport.js
- Multer
- Express Validator

**Database and Storage**

- PostgreSQL
- Prisma ORM
- Prisma Session Store
- Supabase Storage

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL database
- Supabase project with a private bucket named `files`

### Installation

```bash
git clone https://github.com/alex-mate/Nexora-Drive.git
cd Nexora-Drive
npm ci
```

### Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_URL=your_postgresql_connection_string
SECRET=your_session_secret
SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_supabase_secret_key
PORT=3000
```

Never commit your environment variables or secret keys.

### Database Setup

```bash
npx prisma migrate deploy
npx prisma generate
```

### Run the Application

```bash
npm start
```

Open `http://localhost:3000` in your browser.

## Security

Nexora Drive implements several security measures:

- Hashed passwords
- Session-based authentication
- Server-side input validation
- Protected file and folder routes
- Ownership verification
- Private Supabase storage
- Short-lived signed download URLs
- Expiring public sharing links
- File size restrictions
- Storage cleanup attempts following failed database operations

## Learning Objectives

This project was developed to gain practical experience with:

- Prisma ORM and relational database modelling
- Persistent authentication sessions
- Multipart form data and file uploads
- Cloud storage integration
- Resource ownership and access control
- Token-based file sharing
- MVC architecture
- JavaScript ES Modules

## Acknowledgements

Built as part of [The Odin Project — File Uploader](https://www.theodinproject.com/lessons/nodejs-file-uploader).

## Author

**Alex Mate**

Developed by [Mate Code Studio](https://matecodestudio.com).

## License

ISC
