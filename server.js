
const express = require('express');
const app = express();
const PORT = 3000;

// Sample data
const trucks = [
  { id: 1, name: "Truck A", location: "City 1" },
  { id: 2, name: "Truck B", location: "City 2" },
];

// API route
app.get('/api/trucks', (req, res) => {
  res.json(trucks);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
