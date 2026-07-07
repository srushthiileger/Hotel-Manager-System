// backend/server/index.js

// Import required packages
const express = require("express");
const cors = require("cors");
const Database = require("better-sqlite3");

const app = express();
const PORT = 5000;

// Enable CORS and JSON
app.use(cors());
app.use(express.json());

// Connect to SQLite database
const db = new Database("data.db");

// Create Hotel table if it doesn't exist
db.exec(`
CREATE TABLE IF NOT EXISTS Hotel (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    course TEXT NOT NULL,
    registered_at TEXT NOT NULL
)
`);

// ----------------------
// Add a new customer
// ----------------------
app.post("/hotel", (req, res) => {
    const { name, email, phone, course } = req.body;

    if (!name || !email || !course) {
        return res.status(400).json({
            error: "Name, Email and Course are required"
        });
    }

    // Check duplicate email
    const existing = db
        .prepare("SELECT * FROM Hotel WHERE email=?")
        .get(email);

    if (existing) {
        return res.status(409).json({
            error: "Email already exists"
        });
    }

    const result = db.prepare(`
        INSERT INTO Hotel(name,email,phone,course,registered_at)
        VALUES(?,?,?,?,?)
    `).run(
        name,
        email,
        phone || "",
        course,
        new Date().toISOString()
    );

    res.status(201).json({
        message: "Customer added successfully",
        id: result.lastInsertRowid
    });
});

// ----------------------
// Get all customers
// ----------------------
app.get("/hotel", (req, res) => {

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const search = req.query.search || "";

    const offset = (page - 1) * limit;

    const total = db.prepare(`
        SELECT COUNT(*) AS total
        FROM Hotel
        WHERE name LIKE ? OR course LIKE ?
    `).get(`%${search}%`, `%${search}%`).total;

    const data = db.prepare(`
        SELECT *
        FROM Hotel
        WHERE name LIKE ? OR course LIKE ?
        ORDER BY registered_at DESC
        LIMIT ? OFFSET ?
    `).all(
        `%${search}%`,
        `%${search}%`,
        limit,
        offset
    );

    res.json({
        data,
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
    });
});

// ----------------------
// Get customer by ID
// ----------------------
app.get("/hotel/:id", (req, res) => {

    const customer = db
        .prepare("SELECT * FROM Hotel WHERE id=?")
        .get(req.params.id);

    if (!customer) {
        return res.status(404).json({
            error: "Customer not found"
        });
    }

    res.json(customer);
});

// ----------------------
// Update customer
// ----------------------
app.put("/hotel/:id", (req, res) => {

    const customer = db
        .prepare("SELECT * FROM Hotel WHERE id=?")
        .get(req.params.id);

    if (!customer) {
        return res.status(404).json({
            error: "Customer not found"
        });
    }

    const {
        name = customer.name,
        email = customer.email,
        phone = customer.phone,
        course = customer.course
    } = req.body;

    db.prepare(`
        UPDATE Hotel
        SET name=?,email=?,phone=?,course=?
        WHERE id=?
    `).run(name, email, phone, course, req.params.id);

    res.json({
        message: "Customer updated successfully"
    });
});

// ----------------------
// Delete customer
// ----------------------
app.delete("/hotel/:id", (req, res) => {

    db.prepare("DELETE FROM Hotel WHERE id=?")
        .run(req.params.id);

    res.json({
        message: "Customer deleted successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});