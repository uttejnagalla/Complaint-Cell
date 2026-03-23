const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

/* =========================
   🔥 PERSIST DATA (OPTIONAL BUT IMPORTANT)
========================= */
const USERS_FILE = "users.json";
const COMPLAINTS_FILE = "complaints.json";

// Load existing data if available
let users = fs.existsSync(USERS_FILE)
  ? JSON.parse(fs.readFileSync(USERS_FILE))
  : [];

let complaints = fs.existsSync(COMPLAINTS_FILE)
  ? JSON.parse(fs.readFileSync(COMPLAINTS_FILE))
  : [];

// Save helper
const saveData = () => {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  fs.writeFileSync(COMPLAINTS_FILE, JSON.stringify(complaints, null, 2));
};

/* =========================
   FILE UPLOAD
========================= */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

/* =========================
   REGISTER
========================= */
app.post("/register", (req, res) => {
  const { email, password } = req.body;

  console.log("REGISTER REQUEST:", req.body);

  // ❗ Prevent duplicate users
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.json({ success: false, message: "User already exists" });
  }

  const newUser = {
    id: Date.now(),
    email,
    password,
  };

  users.push(newUser);
  saveData(); // 🔥 persist

  console.log("USERS AFTER REGISTER:", users);

  res.json({ success: true });
});

/* =========================
   LOGIN
========================= */
app.post("/login", (req, res) => {
   console.log("🔥 LOGIN API HIT");
  const { email, password } = req.body;

  console.log("LOGIN INPUT:", req.body);
  console.log("CURRENT USERS:", users);

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (user) {
    console.log("LOGIN SUCCESS:", user);
    res.json({ success: true, user });
  } else {
    console.log("LOGIN FAILED");
    res.json({ success: false });
  }
});

/* =========================
   GET COMPLAINTS
========================= */
app.get("/complaints/:userId", (req, res) => {
  const userComplaints = complaints.filter(
    c => c.userId == req.params.userId
  );

  res.json(userComplaints);
});

/* =========================
   ADD COMPLAINT
========================= */
app.post("/complaints", upload.single("file"), (req, res) => {
  const { title, description, category, userId } = req.body;

  const newComplaint = {
    _id: Date.now().toString(),
    title,
    description,
    category,
    userId,
    status: "Pending",
    date: new Date().toLocaleString(),
    file: req.file ? req.file.filename : null,
  };

  complaints.push(newComplaint);
  saveData(); // 🔥 persist

  console.log("NEW COMPLAINT:", newComplaint);

  res.json({ success: true });
});

/* =========================
   SERVE FILES
========================= */
app.use("/uploads", express.static("uploads"));

app.get("/", (req, res) => {
  res.send("Backend working ✅");
});

/* =========================
   START SERVER
========================= */
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});

