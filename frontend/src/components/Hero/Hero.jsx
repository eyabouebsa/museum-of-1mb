import { useEffect, useState } from 'react';
import Button from '../ui/Button';
import HeroPortal from './HeroPortal';
import styles from './Hero.module.css';

const STEP_MS = 4000;

const ERAS = [
    { year: '2006', tag: 'Simplicité', line: 'Des pages légères, écrites à la main.' },
    { year: '2026', tag: 'Abondance', line: 'Des frameworks partout, des mégaoctets à chaque clic.' },
    { year: '2046', tag: 'Sobriété', line: "Chaque octet compte : la sobriété devient la règle." },
];

function prefersReducedMotion() {
    return typeof window !== 'undefined'
        && typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function Hero({ onEnter }) {
    const [era, setEra] = useState(0);
    const [auto, setAuto] = useState(() => !prefersReducedMotion());

    // Voyage automatique 2006 → 2026 → 2046 → 2006…
    useEffect(() => {
        if (!auto) return undefined;
        const timer = setTimeout(() => setEra((e) => (e + 1) % ERAS.length), STEP_MS);
        return () => clearTimeout(timer);
    }, [auto, era]);

    // Dès que la personne choisit une époque, on arrête l'automatique
    const pick = (index) => {
        setAuto(false);
        setEra(index);
    };

    const current = ERAS[era];

    return (
        <section className={styles.hero} data-era={era}>
            <div className={`container ${styles.content}`}>
                <div className={styles.text}>
                    <span className={styles.badge}>Musée Numérique · 2006 — 2046</span>

                    <h1 className={styles.title}>
                        LE DERNIER<br />
                        <span className="text-gradient-cold">MÉGAOCTET</span>
                    </h1>

                    {/* Phrase de l'époque (se rejoue à chaque changement) */}
                    <p key={era} className={styles.eraLine}>
                        <span className={styles.eraYear}>{current.year}</span>
                        <span className={styles.eraText}>{current.line}</span>
                    </p>

                    <p className={styles.description}>
                        De la simplicité du web de 2006 aux technologies de 2046, découvrez comment notre monde numérique a évolué et pourquoi il est temps de repenser notre manière de développer.
                    </p>

                    <div className={styles.actions}>
                        <Button size="lg" onClick={onEnter}>Entrer dans le musée</Button>
                        <Button size="lg" variant="ghost" as="a" href="#concept">Découvrir le concept</Button>
                    </div>

                    {/* Frise interactive : choisis ton époque */}
                    <div
                        className={`${styles.timeline} ${auto ? styles.auto : ''}`}
                        role="group"
                        aria-label="Choisir une époque"
                    >
                        {ERAS.map((e, i) => {
                            const state = i < era ? 'done' : i === era ? 'active' : 'todo';
                            return (
                                <button
                                    key={e.year}
                                    type="button"
                                    className={`${styles.node} ${styles[`node${e.year}`]}`}
                                    data-state={state}
                                    aria-pressed={i === era}
                                    aria-label={`Époque ${e.year} : ${e.tag}`}
                                    onClick={() => pick(i)}
                                >
                                    <span className={styles.bar} aria-hidden="true">
                                        <span className={styles.fill} />
                                    </span>
                                    <span className={styles.nodeYear}>{e.year}</span>
                                    <span className={styles.nodeTag}>{e.tag}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Pile holographique : l'époque active s'illumine */}
                <div className={styles.portal}>
                    <HeroPortal active={era} />
                </div>
            </div>
        </section>
    );
}