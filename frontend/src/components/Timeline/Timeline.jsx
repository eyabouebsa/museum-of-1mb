import { periods } from '../../data/timeline';
import styles from './Timeline.module.css';

export default function Timeline({ onSelectPeriod }) {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <span className="text-mono text-gradient-cold">LIGNE TEMPORELLE</span>
                <h2>Voyagez dans l'espace-temps</h2>
                <p className="text-muted">Sélectionnez une strate pour entrer dans la salle.</p>
            </div>

            {/* Scène 3D */}
            <div className={styles.scene}>
                {periods.map((period, index) => (
                    <div
                        key={period.year}
                        className={styles.level}
                        style={{
                            '--accent': period.color,
                            '--depth': index, // Utilisé pour décaler les niveaux
                            '--delay': `${index * 0.1}s`
                        }}
                        onClick={() => onSelectPeriod(period.year)}
                    >
                        <div className={styles.platform}>
                            <div className={styles.yearLabel}>{period.year}</div>
                            <div className={styles.content}>
                                <h3 className={styles.title}>{period.title}</h3>
                                <div className={styles.enterBtn}>Entrer →</div>
                            </div>
                        </div>
                        {/* Ligne de connexion verticale */}
                        {index < periods.length - 1 && <div className={styles.connection} />}
                    </div>
                ))}
            </div>
        </div>
    );
}