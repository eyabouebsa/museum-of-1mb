import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <p className={styles.slogan}>
                    <span>Le futur ne sera pas plus lourd.</span>
                    <span>Il sera plus intelligent.</span>
                </p>
            </div>
        </footer>
    );
}