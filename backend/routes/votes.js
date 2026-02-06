const express = require('express');
const router = express.Router();
const Vote = require('../models/Vote');
const Candidate = require('../models/Candidate');

// Cast a vote
router.post('/', async (req, res) => {
    const { voterName, voterId, candidateId } = req.body;

    // Check if voter already voted
    const existingVote = await Vote.findOne({ voterId });
    if (existingVote) {
        return res.status(400).json({ message: 'You have already voted!' });
    }

    const vote = new Vote({
        voterName,
        voterId,
        votedFor: candidateId
    });

    try {
        const newVote = await vote.save();

        // Update candidate vote count
        await Candidate.findByIdAndUpdate(candidateId, { $inc: { votes: 1 } });

        res.status(201).json(newVote);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Get total votes (for results)
router.get('/results', async (req, res) => {
    try {
        const candidates = await Candidate.find();
        const results = candidates.map(c => ({
            name: c.name,
            party: c.party,
            votes: c.votes
        }));
        res.json(results);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get list of people who voted
router.get('/history', async (req, res) => {
    try {
        const votes = await Vote.find().populate('votedFor', 'name party').sort({ timestamp: -1 });
        res.json(votes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
