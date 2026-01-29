const express = require('express');
const userRoutes = require('./src/routes/user.routes');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
console.log('cametoappjs')
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});
app.use('/api/users', userRoutes);

module.exports = app;