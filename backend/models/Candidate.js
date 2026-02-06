const mongoose = require('mongoose');

const CandidateSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    party: {
        type: String,
        required: true
    },
    imageUrl: {
        type: String, // URL to candidate image
        default: 'https://via.placeholder.com/150'
    },
    manifesto: {
        type: String
    },
    votes: {
        type: Number,
        default: 0
    }
});

module.exports = mongoose.model('Candidate', CandidateSchema);
