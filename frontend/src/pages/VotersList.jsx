import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const VotersList = () => {
    const [voters, setVoters] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchVoters = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/votes/history');
                setVoters(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchVoters();
    }, []);

    if (loading) return <div style={{ textAlign: 'center', marginTop: '5rem' }}>Loading Voters...</div>;

    return (
        <div style={{ padding: '3rem 0', maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Voter Participation Log</h2>

            {voters.length === 0 ? (
                <div style={{ textAlign: 'center', color: '#94a3b8' }}>No votes cast yet.</div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {voters.map((vote, index) => (
                        <motion.div
                            key={vote._id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="card"
                            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem' }}
                        >
                            <div>
                                <h4 style={{ color: '#fff', marginBottom: '0.25rem' }}>{vote.voterName}</h4>
                                <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>ID: {vote.voterId}</span>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <span style={{ display: 'block', fontSize: '0.9rem', color: '#4f46e5' }}>
                                    Voted for: <strong>{vote.votedFor?.name || 'Unknown'}</strong>
                                </span>
                                <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                                    {new Date(vote.timestamp).toLocaleString()}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default VotersList;
