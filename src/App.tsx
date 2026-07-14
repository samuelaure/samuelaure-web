import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import BookingModal from './components/BookingModal';
import HomePage from './pages/HomePage';
import ConectarPage from './pages/ConectarPage';
import { Navigate, Link } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import { CONTENT } from './constants/content';
import './styles/index.css';

function App() {
    const [theme, setTheme] = useState<'light' | 'dark'>('light');

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
    }, [theme]);

    return (
        <Router>
            <BookingProvider>
                <div className="app">
                    <header className="main-header">
                        <div className="header-content">
                            <Link to="/" className="logo-link">
                                <h1 className="logo">Samuel Aure</h1>
                            </Link>
                            <div className="header-actions">
                                <Link to="/conectar" className="header-cta">
                                    {CONTENT.contact.button}
                                </Link>
                                <button
                                    className="theme-toggle"
                                    onClick={toggleTheme}
                                    title={theme === 'light' ? 'Dark' : 'Light'}
                                >
                                    {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                                </button>
                            </div>
                        </div>
                    </header>

                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/conectar" element={<ConectarPage />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>

                    <BookingModal />
                </div>

                <style>{`
          .main-header {
            padding: 2rem;
            position: sticky;
            top: 0;
            background: var(--bg-color);
            z-index: 100;
            transition: var(--transition-smooth);
            border-bottom: 1px solid rgba(128, 128, 128, 0.1);
          }

          .header-content {
            max-width: var(--max-width-content);
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .logo {
            font-size: 1.25rem;
            letter-spacing: 0.1em;
            font-weight: 700;
          }

          .header-actions {
            display: flex;
            align-items: center;
            gap: 1.5rem;
          }

          .theme-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            padding: 0;
            background: var(--text-primary);
            color: var(--bg-color);
            border: none;
            cursor: pointer;
            transition: var(--transition-fast);
            border-radius: 4px;
          }

          .theme-toggle:hover {
            transform: scale(1.05);
            opacity: 0.9;
          }

          @media (max-width: 768px) {
            .main-header { padding: 1.5rem; }
          }

          .logo-link {
            text-decoration: none;
            color: inherit;
          }

          .header-cta {
            text-decoration: none;
            color: var(--text-primary);
            font-family: 'Oswald', sans-serif;
            font-weight: 600;
            font-size: 0.85rem;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            padding: 0.6rem 1.2rem;
            border: 1px solid var(--text-primary);
            border-radius: 4px;
            transition: var(--transition-fast);
          }

          .header-cta:hover {
            background: var(--text-primary);
            color: var(--bg-color);
          }
        `}</style>
            </BookingProvider>
        </Router>
    );
}

export default App;
