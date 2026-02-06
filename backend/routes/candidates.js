const express = require('express');
const router = express.Router();
const Candidate = require('../models/Candidate');

// Get all candidates
router.get('/', async (req, res) => {
    try {
        const candidates = await Candidate.find();
        res.json(candidates);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add a candidate (for admin/seed)
router.post('/', async (req, res) => {
    const candidate = new Candidate({
        name: req.body.name,
        party: req.body.party,
        imageUrl: req.body.imageUrl,
        manifesto: req.body.manifesto
    });

    try {
        const newCandidate = await candidate.save();
        res.status(201).json(newCandidate);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
