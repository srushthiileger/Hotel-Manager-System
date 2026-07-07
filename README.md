# 🏨 Hotel Management REST API

A simple Full Stack **Hotel Management System** built using **React, Express, SQLite, and better-sqlite3**. This project allows a hotel manager to register customers, view customer details, update information, search records, and delete customers using a REST API.

---

# 📂 Project Structure

```
Hotel-Management/
│
├── backend/
│   └── server/
│       ├── index.js
│       ├── package.json
│       └── data.db
│
├── frontend/
│   └── apiDemo/
│       ├── src/
│       │   ├── App.jsx
│       │   ├── App.css
│       │   └── main.jsx
│       └── package.json
│
└── postman/
    ├── Hotel-Manger-API.postman_collection.json
    └── Hotel-Manger.postman_environment.json
```

---

# 🚀 Features

- Customer Registration
- View All Customers
- Search Customers by Name or Gender
- Pagination (5 records per page)
- Update Customer Details
- Delete Customer
- Email Duplicate Validation
- Character Counter for Name
- Loading Indicator
- Last Updated Time
- Avatar with Customer Initials
- Dark Mode Toggle
- SQLite Database
- REST API using Express

---

# 🛠 Technologies Used

## Frontend

- React
- Vite
- CSS3

## Backend

- Node.js
- Express
- CORS
- better-sqlite3
- SQLite

---

# 📦 Installation

## Step 1: Backend

Open a terminal inside the **backend/server** folder.

Install dependencies (only once).

```bash
npm install
```

Start the backend server.

```bash
node index.js
```

Server runs at:

```
http://localhost:5000
```

---

## Step 2: Frontend

Open another terminal inside the **frontend/apiDemo** folder.

Install dependencies.

```bash
npm install
```

Run the React application.

```bash
npm run dev
```

The frontend will usually run at:

```
http://localhost:5173
```

---

# 🗄 Database

Database Name

```
data.db
```

Table Name

```
Hotel
```

Columns

- id
- name
- email
- phone
- Gender
- registered_at

---

# 📡 REST API Endpoints

## Register Customer

```
POST /Hotel
```

Required Fields

- name
- email
- Gender

---

## Get All Customers

```
GET /hotel
```

Supports

- page
- limit
- search

Example

```
GET /hotel?page=1&limit=5
```

---

## Get Single Customer

```
GET /hotel/:id
```

Example

```
GET /hotel/1
```

---

## Update Customer

```
PUT /hotel/:id
```

Example

```
PUT /hotel/1
```

---

## Delete Customer

```
DELETE /hotel/:id
```

Example

```
DELETE /hotel/1
```

---

# 📄 API Response Example

```json
{
  "id": 1,
  "name": "Rahul",
  "email": "rahul@gmail.com",
  "phone": "9876543210",
  "Gender": "Male",
  "registered_at": "2026-07-07T10:20:30.000Z"
}
```

---

# 📬 Postman

The project includes:

- Hotel-Manger-API.postman_collection.json
- Hotel-Manger.postman_environment.json

Import both files into Postman and set:

```
base_url = http://localhost:5000
```

---

# 🌟 Project Features

✔ Add Customer

✔ View Customer List

✔ Search Customer

✔ Pagination

✔ Edit Customer

✔ Delete Customer

✔ Dark Mode

✔ Character Counter

✔ Loading Indicator

✔ Last Updated Time

✔ Avatar Initials

✔ Duplicate Email Validation

✔ SQLite Database

---

# 🎯 Learning Objectives

This project demonstrates:

- REST API Development
- CRUD Operations
- Express.js Routing
- SQLite Database
- React Hooks (useState, useEffect)
- Fetch API
- Pagination
- Search Functionality
- Form Validation
- Dark Mode Implementation
- API Testing using Postman

---

# 👨‍💻 Author

**Hotel Management REST API Project**

Developed using **React + Express + SQLite (better-sqlite3)** for learning Full Stack Web Development.

---

# 📄 License

This project is created for **educational and learning purposes only**.
