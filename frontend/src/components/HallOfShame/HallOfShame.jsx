import { useEffect, useRef, useState } from 'react';
import { badPractices } from '../../data/badPractices';
import styles from './HallOfShame.module.css';

/** Passe à true quand l'élément entre dans l'écran (une seule fois). */
function useReveal() {
    const ref = useRef(null);
    const [shown, setShown] = useState(false);

    useEffect(() => {
        const el = ref.current;
        const reduced =
            typeof window !== 'undefined' &&
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (!el || reduced || typeof IntersectionObserver === 'undefined') {
            setShown(true);
            return undefined;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShown(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return [ref, shown];
}

export default function HallOfShame() {
    // Garde en mémoire l'ID de la carte retournée
    const [flippedCard, setFlippedCard] = useState(null);
    const [gridRef, shown] = useReveal();

    const toggleFlip = (id) => {
        setFlippedCard(flippedCard === id ? null : id);
    };

    return (
        <div className={styles.wrapper}>
            <div className="container section">
                <header className={styles.header}>
                    <span className={styles.alert}>
                        <i className={styles.alertDot} aria-hidden="true" />
                        Alerte · Salle serveur · 2036
                    </span>
                    <span className={styles.eyebrow}>Salle 00 — L'Antichambre</span>
                    <h2 className={styles.heading}>
                        Le Hall de la <span className={styles.hot}>Honte</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Ces mauvaises pratiques ont contribué à la crise de 2036. Cliquez sur une carte pour révéler la solution.
                    </p>
                </header>

                <ul ref={gridRef} className={`${styles.grid} ${shown ? styles.shown : ''}`}>
                    {badPractices.map((practice, i) => {
                        const isFlipped = flippedCard === practice.id;

                        return (
                            <li key={practice.id} className={styles.item} style={{ '--i': i }}>
                                <button
                                    type="button"
                                    className={styles.cardWrapper}
                                    onClick={() => toggleFlip(practice.id)}
                                    aria-pressed={isFlipped}
                                >
                                    <span className={`${styles.card} ${isFlipped ? styles.cardFlipped : ''}`}>

                                        {/* FACE AVANT : Le Problème (2036) */}
                                        <span className={styles.faceFront} aria-hidden={isFlipped}>
                                            <span className={styles.topRow}>
                                                <span className={styles.badgeDanger}>Erreur critique</span>
                                                <span className={styles.meta}>
                                                    2036 · #{String(i + 1).padStart(2, '0')}
                                                </span>
                                            </span>

                                            <span className={styles.title}>{practice.title}</span>
                                            <span className={styles.desc}>{practice.problem}</span>

                                            <span className={styles.impact}>
                                                <span className={styles.impactLabel}>⚠ Conséquence</span>
                                                <span className={styles.impactValue}>{practice.consequence}</span>
                                            </span>

                                            <span className={styles.flipHint}>Cliquer pour optimiser ↻</span>
                                        </span>

                                        {/* FACE ARRIÈRE : La Solution (2046) */}
                                        <span className={styles.faceBack} aria-hidden={!isFlipped}>
                                            <span className={styles.topRow}>
                                                <span className={styles.badgeSuccess}>Optimisé</span>
                                                <span className={styles.metaOk}>2046 · #{String(i + 1).padStart(2, '0')}</span>
                                            </span>

                                            <span className={styles.titleSuccess}>{practice.title}</span>

                                            <span className={styles.comparison}>
                                                <span className={styles.before}>
                                                    <span>Avant</span>
                                                    <strong>{practice.before}</strong>
                                                </span>
                                                <span className={styles.arrow} aria-hidden="true">→</span>
                                                <span className={styles.after}>
                                                    <span>Après</span>
                                                    <strong>{practice.after}</strong>
                                                </span>
                                            </span>

                                            <span className={styles.savingBox}>
                                                <span className={styles.savingText}>Économie</span>
                                                <span className={styles.savingValue}>-{practice.saving}</span>
                                            </span>

                                            <span className={styles.flipHintBack}>Retourner ↺</span>
                                        </span>

                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}