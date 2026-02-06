import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const Results = () => {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/votes/results');
                // Sort by votes
                const sorted = res.data.sort((a, b) => b.votes - a.votes);
                setResults(sorted);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchResults();
        // Poll every 5 seconds
        const interval = setInterval(fetchResults, 5000);
        return () => clearInterval(interval);
    }, []);

    if (loading) return <div style={{ textAlign: 'center', marginTop: '5rem' }}>Loading Results...</div>;

    const maxVotes = Math.max(...results.map(r => r.votes), 1);

    return (
        <div style={{ padding: '3rem 0', maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Live Election Results</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {results.map((candidate, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="card"
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{candidate.name} <span style={{ fontSize: '0.9rem', color: '#ec4899' }}>({candidate.party})</span></span>
                            <span style={{ fontWeight: 'bold', color: '#4f46e5' }}>{candidate.votes} Votes</span>
                        </div>
                        <div style={{ width: '100%', height: '12px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px', overflow: 'hidden' }}>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(candidate.votes / maxVotes) * 100}%` }}
                                transition={{ duration: 1, ease: 'easeOut' }}
                                style={{ height: '100%', background: 'linear-gradient(90deg, #4f46e5, #ec4899)', borderRadius: '6px' }}
                            />
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Results;
