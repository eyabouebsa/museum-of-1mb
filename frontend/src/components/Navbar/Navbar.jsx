import { useState } from 'react';
import Button from '../ui/Button';
import styles from './Navbar.module.css';

export default function Navbar({ currentRoute, onNavigate }) {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { id: 'home', label: 'Accueil' },
        { id: 'museum', label: 'Le Musée' },
        { id: 'exhibition', label: 'Exposition' },
        { id: 'challenge', label: 'Le Défi' },
    ];

    const handleNav = (id) => {
        onNavigate(id);
        setIsOpen(false);
    };

    return (
        <header className={styles.header}>
            <div className={`container ${styles.nav}`}>
                {/* Logo */}
                <button className={styles.logo} onClick={() => handleNav('home')} aria-label="Accueil">
                    <svg width="24" height="24" viewBox="0 0 64 64" aria-hidden="true">
                        <path d="M14 44 L32 20 L50 44" stroke="var(--color-primary)" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>Le Musée du 1 Mo<span className={styles.logoDot}>.</span></span>
                </button>

                {/* Menu Desktop */}
                <nav className={styles.desktopNav}>
                    {links.map((link) => (
                        <button
                            key={link.id}
                            className={`${styles.link} ${currentRoute === link.id ? styles.linkActive : ''}`}
                            onClick={() => handleNav(link.id)}
                        >
                            {link.label}
                        </button>
                    ))}
                </nav>

                {/* Bouton Desktop */}
                <div className={styles.ctaWrapper}>
                    <Button size="sm" onClick={() => handleNav('challenge')}>Relever le défi</Button>
                </div>

                {/* Bouton Hamburger Mobile */}
                <button
                    className={styles.menuBtn}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    aria-label="Menu"
                >
                    <span className={styles.menuIcon} data-open={isOpen} />
                </button>
            </div>

            {/* Menu Mobile Déroulant */}
            <div className={styles.mobileMenu} data-open={isOpen}>
                <nav className={styles.mobileNav}>
                    {links.map((link) => (
                        <button
                            key={link.id}
                            className={`${styles.mobileLink} ${currentRoute === link.id ? styles.linkActive : ''}`}
                            onClick={() => handleNav(link.id)}
                        >
                            {link.label}
                        </button>
                    ))}
                    <div style={{ marginTop: 'auto', paddingBottom: '2rem' }}>
                        <Button size="lg" fullWidth onClick={() => handleNav('challenge')}>
                            Relever le défi
                        </Button>
                    </div>
                </nav>
            </div>
        </header>
    );
}