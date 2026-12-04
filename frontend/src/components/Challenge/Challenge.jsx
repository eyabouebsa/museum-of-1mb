import { useMemo, useState } from 'react';
import { useChallenge } from '../../hooks/useChallenge';
import { challengeResources, BUDGET_KB } from '../../data/challengeResources';
import EcoDashboard from '../EcoDashboard/EcoDashboard';
import Certificate from '../Certificate/Certificate';
import Button from '../ui/Button';
import styles from './Challenge.module.css';

const CONFETTI_COLORS = ['#65E5FF', '#A78BFA', '#75E6A5', '#FFC46B'];

export default function Challenge() {
    const {
        selectedIds, visitorName, setVisitorName, isVictory,
        totalWeight, remainingBudget, isOverBudget, hasAllRequired,
        toggleResource, resetChallenge, validateChallenge, stats
    } = useChallenge();

    const [showCertificate, setShowCertificate] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const handleValidate = () => {
        setErrorMsg('');
        if (validateChallenge()) {
            setShowCertificate(true);
        } else {
            if (isOverBudget) setErrorMsg("Budget dépassé. Retirez des ressources.");
            else if (!hasAllRequired) setErrorMsg("Il manque les fondations (HTML, CSS, JS).");
            else if (!visitorName.trim()) setErrorMsg("Veuillez entrer votre nom pour le certificat.");
        }
    };

    // Généré une seule fois par victoire (et non à chaque rendu)
    const confetti = useMemo(() => {
        if (!isVictory) return null;
        return Array.from({ length: 30 }).map((_, i) => (
            <div
                key={i}
                className={styles.confetti}
                style={{
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    backgroundColor: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]
                }}
            />
        ));
    }, [isVictory]);

    return (
        <div className={styles.container}>
            {confetti}
            <div className={`container ${styles.layout}`}>

                <div className={styles.mainArea}>
                    <header className={styles.header}>
                        <span className={styles.eyebrow}>Le Grand Défi</span>
                        <h1 className={styles.title}>
                            Sauvez le futur avec <span className="text-gradient-cold">1 Mo</span>
                        </h1>
                        <p className={styles.subtitle}>
                            Nous sommes en 2046. L'espace de stockage est critique. Sélectionnez les ressources pour construire votre site en restant sous les {BUDGET_KB} Ko.
                        </p>
                    </header>

                    <div className={styles.resourcesGrid}>
                        {challengeResources.map((resource) => {
                            const isSelected = selectedIds.includes(resource.id);
                            const isRequired = resource.required;

                            return (
                                <button
                                    type="button"
                                    key={resource.id}
                                    className={[
                                        styles.card,
                                        isSelected ? styles.selected : '',
                                        isRequired ? styles.required : ''
                                    ].join(' ')}
                                    aria-pressed={isSelected}
                                    aria-disabled={isRequired}
                                    onClick={() => !isRequired && toggleResource(resource.id)}
                                >
                                    <span className={styles.top}>
                                        <span className={styles.category}>{resource.category}</span>
                                        <span className={styles.weight}>{resource.weight} Ko</span>
                                    </span>

                                    <span className={styles.name}>{resource.name}</span>
                                    <span className={styles.desc}>{resource.desc}</span>

                                    <span className={styles.foot}>
                                        {isRequired ? (
                                            <span className={styles.lock}>✓ Inclus · Requis</span>
                                        ) : (
                                            <>
                                                <span className={styles.switchTrack} aria-hidden="true">
                                                    <span className={styles.switchKnob} />
                                                </span>
                                                <span className={styles.state}>
                                                    {isSelected ? 'Ajouté' : 'Ajouter'}
                                                </span>
                                            </>
                                        )}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <aside className={styles.sidebar}>
                    <EcoDashboard
                        stats={stats}
                        totalWeight={totalWeight}
                        remainingBudget={remainingBudget}
                        isOverBudget={isOverBudget}
                    />

                    <div className={styles.actions}>
                        <input
                            type="text"
                            placeholder="Votre nom pour le certificat..."
                            value={visitorName}
                            onChange={(e) => setVisitorName(e.target.value)}
                            className={styles.nameInput}
                            maxLength={30}
                            aria-label="Votre nom pour le certificat"
                        />

                        {errorMsg && <p className={styles.error} role="alert">{errorMsg}</p>}

                        <Button
                            size="lg"
                            fullWidth
                            variant={isVictory ? 'success' : 'primary'}
                            onClick={handleValidate}
                        >
                            {isVictory ? 'Défi Réussi !' : 'Valider mon expérience'}
                        </Button>
                        <Button size="sm" variant="ghost" fullWidth onClick={resetChallenge}>
                            Réinitialiser le défi
                        </Button>
                    </div>
                </aside>
            </div>

            {showCertificate && (
                <Certificate
                    visitorName={visitorName}
                    score={totalWeight}
                    onReset={() => { setShowCertificate(false); resetChallenge(); }}
                />
            )}
        </div>
    );
}