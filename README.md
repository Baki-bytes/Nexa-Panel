# 👥 NexaPanel

A modern, full-stack web application for managing users with a clean, responsive UI built with Node.js, Express, EJS, and MySQL.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat&logo=mysql&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-A91E50?style=flat&logo=ejs&logoColor=white)

## Features

- ✅ **User Management**: Create, read, update, and delete users
- ✅ **Secure Authentication**: Password verification for sensitive operations
- ✅ **Modern UI**: Clean, responsive design with CSS variables
- ✅ **SQL Injection Protection**: Parameterized queries for security
- ✅ **Environment Configuration**: Secure credential management with `.env`
- ✅ **Production Ready**: Optimized code structure and error handling

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **View Engine**: EJS
- **Styling**: Custom CSS with modern design patterns
- **Security**: dotenv for environment variables, parameterized SQL queries

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## 🚀 Installation

### Step 1: Clone the Repository
```bash
git clone https://github.com/baki-bytes/nexa-panel.git
cd nexa-panel
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Set Up the Database

1. **Create MySQL Database**
   ```sql
   CREATE DATABASE project_app;
   ```

2. **Create User Table**
   - Option 1: Run the `schema.sql` file in your MySQL client
   - Option 2: Execute this SQL:
   ```sql
   CREATE TABLE user (
     id VARCHAR(255) PRIMARY KEY,
     username VARCHAR(255) NOT NULL,
     email VARCHAR(255) NOT NULL,
     password VARCHAR(255) NOT NULL
   );
   ```

### Step 4: Configure Environment Variables

1. **Copy the example environment file**
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` file** with your database credentials:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_NAME=project_app
   DB_PASSWORD=your_password_here
   PORT=8080
   ```

## 🎯 Running the Application

### Start the Server
```bash
npm start
```

### Access the Application
Open your browser and navigate to:
```
http://localhost:8080
```

## 📸 Screenshots

> _Add screenshots of your application here_

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Home page with user count |
| `GET` | `/user` | Display all users |
| `GET` | `/user/new` | Show create user form |
| `POST` | `/user` | Create a new user |
| `GET` | `/user/:id/edit` | Show edit user form |
| `PATCH` | `/user/:id` | Update user username (requires password) |
| `GET` | `/user/:id/delete` | Show delete confirmation |
| `DELETE` | `/user/:id` | Delete user (requires password) |

## 📁 Project Structure

```
/
├── config/
│   └── database.js          # Database connection & query helper
├── routes/
│   ├── homeRoutes.js        # Home page routes
│   └── userRoutes.js        # User CRUD routes
├── views/
│   ├── home.ejs             # Home page
│   ├── showusers.ejs        # User list page
│   ├── newUser.ejs          # Create user form
│   ├── editUser.ejs         # Edit user form
│   ├── deleteuser.ejs       # Delete user confirmation
│   └── error.ejs            # Error page
├── public/
│   └── css/
│       └── style.css        # Global stylesheet
├── index.js                 # Main application file
├── package.json             # Dependencies and scripts
├── schema.sql               # Database schema
├── .env                     # Environment variables (not in git)
├── .env.example             # Environment variables template
├── .gitignore               # Git ignore rules
└── README.md                # Project documentation
```


## 🔒 Security Features

- ✅ **SQL Injection Protection**: All queries use parameterized statements
- ✅ **Environment Variables**: Sensitive data stored in `.env` file (not committed to git)
- ✅ **Password Verification**: Required for edit and delete operations
- ✅ **Input Validation**: Form validation on client and server side
- ✅ **Error Handling**: Comprehensive error handling with user-friendly messages

## 🛠️ Development

### Code Architecture
- **Modular Routes**: Separated into `routes/` folder for better organization
- **Database Config**: Centralized database connection in `config/database.js`
- **Async/Await**: Modern promise-based database queries
- **Error Middleware**: Global error handling with custom error pages

### Code Style
- Consistent indentation and formatting
- Clean separation of concerns
- Modern JavaScript (ES6+) practices
- RESTful API design

### Error Handling
- Try-catch blocks for database operations
- User-friendly error messages
- Proper error logging
- Custom 404 and error pages

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 👤 Author

**Aaditya Goel**
- GitHub: [@baki-bytes](https://github.com/baki-bytes)
- Email: aaditya.goel2004@gmail.com

## ⚠️ Important Notes

- **Never commit your `.env` file** to version control. It contains sensitive database credentials.
- Make sure your MySQL server is running before starting the application.
- The `.env.example` file is a template - copy it to `.env` and fill in your actual credentials.

## 🐛 Troubleshooting

### Database Connection Issues
- Verify MySQL server is running
- Check database credentials in `.env` file
- Ensure database `project_app` exists
- Verify user table is created

### Port Already in Use
- Change `PORT` in `.env` file to a different port (e.g., 3000, 5000)

---

⭐ If you find this project helpful, please consider giving it a star!

