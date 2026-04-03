const express = require('express');
const app = express();

// 🔹 Middleware (VERY IMPORTANT)
app.use(express.json());

// Dummy database
let users = [
  { id: 1, name: "Bharath" },
  { id: 2, name: "Rahul" }
];

// 🔹 Root route
app.get('/', (req, res) => {
  res.send("Server is running 🚀");
});

// 🔹 GET all users
app.get('/users', (req, res) => {
  res.json(users);
});

// 🔹 GET single user
app.get('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).send("User not found");
  }

  res.json(user);
});

// 🔹 POST (Add user)
app.post('/users', (req, res) => {
  console.log(req.body); // Debug

  if (!req.body) {
    return res.status(400).send("Body is missing");
  }

  const { id, name } = req.body;

  if (!id || !name) {
    return res.status(400).send("id and name are required");
  }

  const exists = users.find(u => u.id === id);
  if (exists) {
    return res.status(400).send("User already exists");
  }

  users.push({ id, name });

  res.status(201).send("User added successfully");
});

// 🔹 PUT (Update user)
app.put('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name } = req.body;

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).send("User not found");
  }

  if (!name) {
    return res.status(400).send("Name is required");
  }

  user.name = name;

  res.send("User updated");
});

// 🔹 DELETE (Remove user)
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).send("User not found");
  }

  users.splice(index, 1);

  res.send("User deleted");
});

// 🔹 Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});