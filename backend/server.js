require("dotenv").config();

const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
const port = Number(process.env.PORT || 5000);
const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";
const frontendUrls = (process.env.FRONTEND_URLS || "")
  .split(",")
  .map((item) => item.trim())
  .filter(Boolean);

const allowedOrigins = new Set([frontendUrl, ...frontendUrls]);

const corsOptions = {
  origin(origin, callback) {
    if (!origin) {
      return callback(null, true);
    }

    if (allowedOrigins.has(origin)) {
      return callback(null, true);
    }

    return callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST", "DELETE", "OPTIONS"],
};

app.use(cors(corsOptions));
app.use(express.json());

const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

function validatePayload(body) {
  const errors = [];

  if (!body.name || String(body.name).trim().length < 2) {
    errors.push("Name must be at least 2 characters long");
  }

  if (!body.email || !emailRegex.test(String(body.email))) {
    errors.push("Please provide a valid email address");
  }

  if (!body.message || String(body.message).trim().length < 10) {
    errors.push("Message must be at least 10 characters long");
  }

  return errors;
}

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1 AS ok");
    res.status(200).json({ success: true, message: "Backend is running" });
  } catch (error) {
    res.status(500).json({ success: false, error: "Database is unreachable" });
  }
});

app.post("/api/contact", async (req, res) => {
  try {
    const errors = validatePayload(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    const payload = {
      name: String(req.body.name).trim(),
      email: String(req.body.email).trim(),
      phone: req.body.phone ? String(req.body.phone).trim() : "",
      service: req.body.service ? String(req.body.service).trim() : "",
      message: String(req.body.message).trim(),
    };

    const [result] = await pool.execute(
      `INSERT INTO contact_messages (name, email, phone, service, message)
       VALUES (?, ?, ?, ?, ?)`,
      [payload.name, payload.email, payload.phone, payload.service, payload.message]
    );

    return res.status(201).json({
      success: true,
      message: "Thank you for your submission. We will contact you shortly.",
      data: { id: result.insertId },
    });
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to submit form. Please try again later.",
    });
  }
});

app.get("/api/contact", async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, name, email, phone, service, message, is_read, created_at
       FROM contact_messages
       ORDER BY created_at DESC
       LIMIT 100`
    );

    const messages = rows.map((row) => ({
      _id: String(row.id),
      id: String(row.id),
      name: row.name,
      email: row.email,
      phone: row.phone,
      service: row.service,
      message: row.message,
      read: Boolean(row.is_read),
      createdAt: row.created_at,
    }));

    return res.status(200).json({ success: true, data: messages });
  } catch (error) {
    console.error("GET /api/contact error:", error);
    return res.status(500).json({ success: false, error: "Failed to retrieve messages." });
  }
});

app.get("/api/messages/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.execute(
      `SELECT id, name, email, phone, service, message, is_read, created_at
       FROM contact_messages
       WHERE id = ?
       LIMIT 1`,
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ success: false, error: "Message not found" });
    }

    await pool.execute("UPDATE contact_messages SET is_read = 1 WHERE id = ?", [id]);

    const row = rows[0];
    return res.status(200).json({
      success: true,
      data: {
        _id: String(row.id),
        id: String(row.id),
        name: row.name,
        email: row.email,
        phone: row.phone,
        service: row.service,
        message: row.message,
        read: true,
        createdAt: row.created_at,
      },
    });
  } catch (error) {
    console.error("GET /api/messages/:id error:", error);
    return res.status(500).json({ success: false, error: "Failed to retrieve message." });
  }
});

app.delete("/api/messages/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.execute("DELETE FROM contact_messages WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, error: "Message not found" });
    }

    return res.status(200).json({ success: true, message: "Message deleted successfully" });
  } catch (error) {
    console.error("DELETE /api/messages/:id error:", error);
    return res.status(500).json({ success: false, error: "Failed to delete message." });
  }
});

app.listen(port, () => {
  console.log(`Serox backend running on http://localhost:${port}`);
});
