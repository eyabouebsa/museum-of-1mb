import styles from './HeroPortal.module.css';

const ERAS = [
    { year: '2006', cls: styles.e2006 },
    { year: '2026', cls: styles.e2026 },
    { year: '2046', cls: styles.e2046 },
];

/**
 * @param {number} [active] index de l'époque mise en avant (0, 1 ou 2).
 *                          Sans valeur, les trois fenêtres sont allumées.
 */
export default function HeroPortal({ active }) {
    return (
        <div className={styles.scene} aria-hidden="true">
            <div className={styles.glow} />

            <div className={styles.floater}>
                <div className={styles.stack}>
                    {/* Cercles au sol */}
                    <div className={styles.ground} />
                    <div className={`${styles.ground} ${styles.ground2}`} />

                    {/* Faisceau temporel vertical */}
                    <div className={styles.beam} />

                    {/* Une fenêtre par époque */}
                    {ERAS.map(({ year, cls }, i) => (
                        <div
                            key={year}
                            className={`${styles.layer} ${cls}`}
                            data-active={active === undefined || active === i}
                        >
                            <div className={styles.header}>
                                <span className={styles.dots}><i /><i /><i /></span>
                                <span className={styles.year}>{year}</span>
                            </div>
                            <div className={styles.body}>
                                <b className={styles.block} />
                                <div className={styles.lines}>
                                    <i /><i /><i />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}