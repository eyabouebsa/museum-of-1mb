import Button from '../ui/Button';
import styles from './Certificate.module.css';

export default function Certificate({ visitorName, score, onReset }) {
    const date = new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.certificate}>
                <div className={styles.border}>
                    <span className={styles.badgeIcon}>★</span>
                    <h2 className={styles.title}>GARDIEN DU FUTUR 2046</h2>
                    <p className={styles.subtitle}>Certificat Officiel du Musée du Dernier Mégaoctet</p>

                    <div className={styles.content}>
                        <p className={styles.awardedTo}>Décerné à</p>
                        <p className={styles.name}>{visitorName}</p>
                        <p className={styles.reason}>
                            Pour avoir conçu une expérience numérique fonctionnelle avec un budget de <strong>{score} Ko</strong>,
                            démontrant qu'un web performant et esthétique est possible avec moins de ressources.
                        </p>
                    </div>

                    <div className={styles.footer}>
                        <div className={styles.signature}>
                            <span className={styles.signLine} />
                            <span>Le Conservateur du Musée</span>
                        </div>
                        <div className={styles.dateBox}>
                            <span>Date</span>
                            <strong>{date}</strong>
                        </div>
                    </div>
                </div>
            </div>

            {/* Boutons d'action (cachés à l'impression) */}
            <div className={styles.actions}>
                <Button variant="success" size="lg" onClick={handlePrint}>Imprimer le certificat</Button>
                <Button variant="ghost" size="lg" onClick={onReset}>Recommencer le défi</Button>
            </div>
        </div>
    );
}