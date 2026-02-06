const mongoose = require('mongoose');
const Candidate = require('./models/Candidate');

mongoose.connect('mongodb://localhost:27017/smart_voting_app').then(() => console.log('MongoDB Connected for Seeding'))
    .catch(err => console.log(err));

const seedCandidates = [
    {
        name: "Thalapathy Vijay",
        party: "TVK (Tamizhaga Vettri Kazhagam)",
        imageUrl: "https://ui-avatars.com/api/?name=TVK&background=800000&color=fff&size=150",
        manifesto: "Secular Social Justice ideologies with a focus on education and equality.",
        votes: 0
    },
    {
        name: "M.K. Stalin",
        party: "DMK (Dravida Munnetra Kazhagam)",
        imageUrl: "https://ui-avatars.com/api/?name=DMK&background=FF0000&color=000&size=150",
        manifesto: "Dravidian model of governance, women's rights, and social justice.",
        votes: 0
    },
    {
        name: "Edappadi K. Palaniswami",
        party: "AIADMK",
        imageUrl: "https://ui-avatars.com/api/?name=AIADMK&background=008000&color=fff&size=150",
        manifesto: "Welfare schemes, infrastructure development, and poor people's rights.",
        votes: 0
    },
    {
        name: "Seeman",
        party: "NTK (Naam Tamilar Katchi)",
        imageUrl: "https://ui-avatars.com/api/?name=NTK&background=FFD700&color=000&size=150",
        manifesto: "Protecting natural resources, agriculture, and Tamil nationalism.",
        votes: 0
    }
];

const seedDB = async () => {
    await Candidate.deleteMany({});
    await Candidate.insertMany(seedCandidates);
    console.log("Database Seeded with TN Parties!");
    mongoose.connection.close();
};

seedDB();
