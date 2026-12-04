import ArtifactCard from '../ArtifactCard/ArtifactCard';
import RoomBackdrop from './RoomBackdrop';
import VaultRoom from './VaultRoom';
import { artifacts } from '../../data/artifacts';
import styles from './MuseumRoom.module.css';

export default function MuseumRoom({ period, onBack }) {
    if (!period) return null;

    // La salle 2046 a sa propre mise en scène
    if (period.ambient === 'eco') {
        return <VaultRoom period={period} onBack={onBack} />;
    }

    const roomArtifacts = artifacts[period.year] || [];
    const count = roomArtifacts.length;

    return (
        <div className={`${styles.room} ${styles[`room--${period.ambient}`]}`}>
            {/* Photos d'époque qui tournent en fondu (key = repart de zéro à chaque salle) */}
            <RoomBackdrop key={period.year} year={period.year} ambient={period.ambient} />

            <div className={`container section ${styles.inner}`}>
                <button type="button" className={styles.backBtn} onClick={onBack}>
                    <span className={styles.backArrow} aria-hidden="true">←</span>
                    Retour à la carte
                </button>

                <div className={styles.hero}>
                    <span className={styles.eyebrow}>Salle {period.year}</span>
                    <span className={styles.year}>{period.year}</span>
                    <h1 className={`${styles.title} ${period.ambient === 'dystopia' ? 'anim-glitch' : ''}`}>
                        {period.title}
                    </h1>
                    <p className={styles.message}>« {period.message} »</p>
                </div>

                <div className={styles.content}>
                    <div className={styles.sectionHead}>
                        <h2 className={styles.sectionTitle}>Les Objets Numériques</h2>
                        {count > 0 && (
                            <span className={styles.count}>
                                {count} {count > 1 ? 'objets exposés' : 'objet exposé'}
                            </span>
                        )}
                    </div>
                    <p className={styles.sectionDesc}>Survolez les artéfacts pour les examiner.</p>

                    {count > 0 ? (
                        <div className={styles.grid}>
                            {roomArtifacts.map((artifact) => (
                                // gamified-card : effet 3D au survol
                                // reveal-on-scroll : apparition au défilement
                                <div key={artifact.id} className="reveal-on-scroll gamified-card">
                                    <ArtifactCard artifact={artifact} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className={styles.empty}>Aucun artéfact n'est exposé dans cette salle pour le moment.</p>
                    )}
                </div>
            </div>
        </div>
    );
}