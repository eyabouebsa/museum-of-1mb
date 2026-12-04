import ProgressBar from '../ui/ProgressBar';
import styles from './EcoDashboard.module.css';

export default function EcoDashboard({ stats, totalWeight, remainingBudget, isOverBudget }) {
    return (
        <div className={styles.dashboard}>
            <div className={styles.header}>
                <h3>Tableau de bord Éco-numérique</h3>
                <span className={styles.simulationTag}>Simulation pédagogique</span>
            </div>

            <div className={styles.mainStat}>
                <div className={styles.weightDisplay}>
                    <span className={styles.value}>{totalWeight}</span>
                    <span className={styles.unit}>Ko / 1024 Ko</span>
                </div>
                <ProgressBar
                    value={totalWeight}
                    max={1024}
                    label="Poids total"
                    tone={isOverBudget ? 'danger' : 'auto'}
                />
                <div className={styles.budgetStatus}>
                    {isOverBudget ? (
                        <span className={styles.dangerText}>⚠️ Budget dépassé de {-remainingBudget} Ko</span>
                    ) : (
                        <span className={styles.successText}>✓ {remainingBudget} Ko restants</span>
                    )}
                </div>
            </div>

            <div className={styles.gridStats}>
                <div className={styles.statBox}>
                    <span className={styles.statValue}>{stats.optimizedCount}</span>
                    <span className={styles.statLabel}>Ressources optimisées</span>
                </div>
                <div className={styles.statBox}>
                    <span className={styles.statValue}>{stats.avoidedDeps}</span>
                    <span className={styles.statLabel}>Dépendances évitées</span>
                </div>
            </div>

            <p className={styles.disclaimer}>
                * Poids fictifs configurés pour l'exercice. Ils illustrent les ordres de grandeur du web moderne.
            </p>
        </div>
    );
}