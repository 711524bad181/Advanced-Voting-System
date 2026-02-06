import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    return (
        <nav className="navbar container">
            <Link to="/" className="logo">SmartVote</Link>
            <div className="nav-links">
                <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
                    Home
                </Link>
                <Link to="/vote" className={`nav-link ${location.pathname === '/vote' ? 'active' : ''}`}>
                    Vote
                </Link>
                <Link to="/results" className={`nav-link ${location.pathname === '/results' ? 'active' : ''}`}>
                    Results
                </Link>
                <Link to="/voters" className={`nav-link ${location.pathname === '/voters' ? 'active' : ''}`}>
                    Voters List
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
