import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
    return (
        <div className="hero">
            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                The Future of <br /> <span style={{ color: '#4f46e5' }}>Secure Voting</span>
            </motion.h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 2rem', color: '#94a3b8' }}
            >
                Participate in the democratic process with our blockchain-inspired, secure, and transparent voting platform. Your vote matters.
            </motion.p>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
            >
                <Link to="/vote" className="btn btn-primary">Start Voting Now</Link>
            </motion.div>

            <div className="grid-cols-2" style={{ marginTop: '5rem', width: '100%' }}>
                <div className="card">
                    <h3 style={{ marginBottom: '0.5rem', color: '#4f46e5' }}>Real-Time Results</h3>
                    <p style={{ color: '#94a3b8' }}>View election standings instantly as votes are cast.</p>
                </div>
                <div className="card">
                    <h3 style={{ marginBottom: '0.5rem', color: '#ec4899' }}>Secure & Anonymous</h3>
                    <p style={{ color: '#94a3b8' }}>Your identity is protected while ensuring one person, one vote.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
