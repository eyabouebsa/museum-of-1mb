import { useEffect, useState } from 'react';
import styles from './Preloader.module.css';

const YEARS = ['2006', '2026', '2046'];

export default function Preloader() {
    const [isVisible, setIsVisible] = useState(true);
    const [isFading, setIsFading] = useState(false);

    useEffect(() => {
        const fadeTimer = setTimeout(() => setIsFading(true), 3500);
        const removeTimer = setTimeout(() => setIsVisible(false), 4000);

        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(removeTimer);
        };
    }, []);

    if (!isVisible) return null;

    return (
        <div
            className={`${styles.preloader} ${isFading ? styles.fadeOut : ''}`}
            role="status"
            aria-label="Chargement : voyage temporel de 2006 à 2046"
        >
            {/* Décor : grille + halo */}
            <div className={styles.grid} aria-hidden="true" />
            <div className={styles.halo} aria-hidden="true" />

            <div className={styles.container}>
                <span className={styles.tag}>// TIME_TRAVEL.INIT</span>

                {/* Compteur d'années qui défile */}
                <div className={styles.yearWindow} aria-hidden="true">
                    <div className={styles.yearReel}>
                        {YEARS.map((y) => (
                            <span key={y} className={styles.year}>{y}</span>
                        ))}
                    </div>
                </div>

                {/* Timeline 2006 → 2026 → 2046 */}
                <div className={styles.timeline} aria-hidden="true">
                    <div className={styles.track}>
                        <div className={styles.fill} />
                    </div>
                    <div className={`${styles.node} ${styles.n1}`}>
                        <i className={styles.dot} />
                        <span className={styles.nodeLabel}>2006</span>
                        <span className={styles.nodeSub}>Passé</span>
                    </div>
                    <div className={`${styles.node} ${styles.n2}`}>
                        <i className={styles.dot} />
                        <span className={styles.nodeLabel}>2026</span>
                        <span className={styles.nodeSub}>Présent</span>
                    </div>
                    <div className={`${styles.node} ${styles.n3}`}>
                        <i className={styles.dot} />
                        <span className={styles.nodeLabel}>2046</span>
                        <span className={styles.nodeSub}>Futur</span>
                    </div>
                </div>

                <div className={styles.textContainer}>
                    <span className={styles.title}>VOYAGE TEMPOREL</span>
                    <span className={styles.subtitle}>2006 → 2026 → 2046</span>
                </div>
            </div>
        </div>
    );
}