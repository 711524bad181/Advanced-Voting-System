require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());

// Database Connection
mongoose.connect('mongodb://localhost:27017/smart_voting_app').then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

// Routes
app.get('/', (req, res) => {
    res.send('Smart Voting API is Running');
});

const candidateRoutes = require('./routes/candidates');
const voteRoutes = require('./routes/votes');

// Use Routes (We will create these files next)
app.use('/api/candidates', candidateRoutes);
app.use('/api/votes', voteRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
