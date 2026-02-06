import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const Vote = () => {
    const [candidates, setCandidates] = useState([]);
    const [voterName, setVoterName] = useState('');
    const [voterId, setVoterId] = useState('');
    const [isRegistered, setIsRegistered] = useState(false);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        const fetchCandidates = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/candidates');
                setCandidates(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchCandidates();
    }, []);

    const handleRegister = (e) => {
        e.preventDefault();
        if (voterName && voterId) {
            setIsRegistered(true);
        }
    };

    const handleVote = async (candidateId) => {
        try {
            await axios.post('http://localhost:5000/api/votes', {
                voterName,
                voterId,
                candidateId
            });
            setShowSuccess(true);
            // Delay navigation slightly so user can see message or let them click
            setTimeout(() => {
                navigate('/results');
            }, 2000);
        } catch (err) {
            alert(err.response?.data?.message || 'Error occurred');
        }
    };

    if (loading) return <div style={{ textAlign: 'center', marginTop: '5rem' }}>Loading Candidates...</div>;

    if (!isRegistered) {
        return (
            <div style={{ maxWidth: '500px', margin: '5rem auto' }}>
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="card"
                >
                    <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Voter Registration</h2>
                    <form onSubmit={handleRegister}>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Full Name</label>
                            <input
                                type="text"
                                value={voterName}
                                onChange={(e) => setVoterName(e.target.value)}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #334155', background: '#0f172a', color: 'white' }}
                                required
                            />
                        </div>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem' }}>Voter ID / Aadhar</label>
                            <input
                                type="text"
                                value={voterId}
                                onChange={(e) => setVoterId(e.target.value)}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #334155', background: '#0f172a', color: 'white' }}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Proceed to Vote</button>
                    </form>
                </motion.div>
            </div>
        );
    }

    return (
        <div style={{ padding: '3rem 0', position: 'relative' }}>
            {showSuccess && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'rgba(15, 23, 42, 0.9)',
                    backdropFilter: 'blur(5px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="card"
                        style={{ textAlign: 'center', maxWidth: '400px', padding: '3rem' }}
                    >
                        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
                        <h2 style={{ color: '#4f46e5', marginBottom: '1rem' }}>Vote Cast Successfully!</h2>
                        <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>Thank you for participating in the election.</p>
                        <button onClick={() => navigate('/results')} className="btn btn-primary">
                            View Results
                        </button>
                    </motion.div>
                </div>
            )}

            <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Cast Your Vote</h2>
            <div className="grid-cols-2">
                {candidates.map((candidate) => (
                    <motion.div
                        key={candidate._id}
                        whileHover={{ scale: 1.02 }}
                        className="card"
                        style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <img
                                src={candidate.imageUrl}
                                alt={candidate.name}
                                style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover' }}
                            />
                            <div>
                                <h3>{candidate.name}</h3>
                                <p style={{ color: '#ec4899', fontWeight: 'bold' }}>{candidate.party}</p>
                            </div>
                        </div>
                        <p style={{ color: '#94a3b8', flex: 1 }}>{candidate.manifesto}</p>
                        <button
                            onClick={() => handleVote(candidate._id)}
                            className="btn btn-primary"
                            disabled={showSuccess}
                        >
                            Vote for {candidate.name.split(' ')[0]}
                        </button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Vote;
