const mongoose = require('mongoose');

const VoteSchema = new mongoose.Schema({
    voterName: {
        type: String,
        required: true
    },
    voterId: {
        type: String,
        required: true,
        unique: true
    },
    votedFor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Candidate',
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Vote', VoteSchema);
