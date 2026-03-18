const express = require("express");
const app = express();

// Serve static CSS
app.use(express.static("public"));

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// In-memory tickets array
let tickets = [];
let idCounter = 1;

// Home redirects to create ticket
app.get("/", (req, res) => {
  res.redirect("/create");
});

// Create Ticket Page (cinematic)
app.get("/create", (req, res) => {
  res.send(`
  <html>
    <head>
      <link rel="stylesheet" href="/style.css">
      <title>Create Ticket</title>
    </head>
    <body>
      <h2>Create Ticket</h2>
      <form method="POST" action="/create">
        <input name="name" placeholder="Employee Name" required><br>
        <input name="title" placeholder="Issue Title" required><br>
        <textarea name="description" placeholder="Description" required></textarea><br>
        <select name="priority">
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select><br>
        <button type="submit">Submit Ticket</button>
      </form>
      <a href="/tickets">View All Tickets</a>
    </body>
  </html>
  `);
});

// Handle Ticket Submission
app.post("/create", (req, res) => {
  const { name, title, description, priority } = req.body;
  tickets.push({
    id: idCounter++,
    name,
    title,
    description,
    priority,
    status: "Open"
  });
  res.redirect("/tickets");
});

// View All Tickets (Cinematic Cards)
app.get("/tickets", (req, res) => {
  let cards = tickets.map(t => `
    <div class="card ${t.priority.toLowerCase()}">
      <h3>${t.title}</h3>
      <p><strong>Employee:</strong> ${t.name}</p>
      <p><strong>Description:</strong> ${t.description}</p>
      <p><strong>Priority:</strong> <span class="priority">${t.priority}</span></p>
      <p><strong>Status:</strong> <span class="status">${t.status}</span></p>
      <div class="actions">
        <form method="POST" action="/update/${t.id}">
          <button>Update Status</button>
        </form>
        <form method="POST" action="/delete/${t.id}">
          <button>Delete</button>
        </form>
      </div>
    </div>
  `).join("");

  res.send(`
    <html>
    <head>
      <link rel="stylesheet" href="/style.css">
      <title>All Tickets</title>
    </head>
    <body>
      <h2>All Tickets</h2>
      <a href="/create">Create New Ticket</a>
      <div class="card-container">
        ${cards}
      </div>
    </body>
    </html>
  `);
});

// Update Ticket Status
app.post("/update/:id", (req, res) => {
  const ticket = tickets.find(t => t.id == req.params.id);
  if(ticket){
    if(ticket.status === "Open") ticket.status = "In Progress";
    else if(ticket.status === "In Progress") ticket.status = "Closed";
  }
  res.redirect("/tickets");
});

// Delete Ticket
app.post("/delete/:id", (req, res) => {
  tickets = tickets.filter(t => t.id != req.params.id);
  res.redirect("/tickets");
});

// Start Server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});