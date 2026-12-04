import { useEffect, useRef, useState } from 'react';
import Button from '../ui/Button';
import styles from './HomeSections.module.css';

const CHAPTERS = [
    {
        years: '2006 — 2016',
        text: "Les débuts simples du web, puis l'expansion rapide des smartphones et des bibliothèques JavaScript.",
        cls: styles.c1,
    },
    {
        years: '2016 — 2026',
        text: "L'explosion de l'IA, du cloud et des applications toujours plus complexes et gourmandes en données.",
        cls: styles.c2,
    },
    {
        years: '2036 — 2046',
        text: 'Le point de rupture (scénario fictif) et la renaissance écologique basée sur des technologies sobres.',
        cls: styles.c3,
    },
];

const CHALLENGE_CHIPS = ['1024 Ko maximum', 'Fondations requises', 'Certificat à la clé'];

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
            { threshold: 0.2 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return [ref, shown];
}

export default function HomeSections({ onChallenge }) {
    const [timelineRef, timelineShown] = useReveal();
    const [bannerRef, bannerShown] = useReveal();

    return (
        <>
            {/* ─── L'HISTOIRE ─── */}
            <section id="concept" className={`section ${styles.history}`}>
                <div className="container">
                    <header className={styles.header}>
                        <span className={styles.eyebrow}>L'Histoire</span>
                        <h2 className={styles.title}>
                            Pourquoi ce <span className="text-gradient-cold">musée</span> ?
                        </h2>
                        <p className={styles.subtitle}>
                            Nous sommes en 2046. Les ressources numériques sont devenues critiques. Ce musée retrace notre évolution.
                        </p>
                    </header>

                    <ol
                        ref={timelineRef}
                        className={`${styles.timeline} ${timelineShown ? styles.shown : ''}`}
                    >
                        {CHAPTERS.map((c, i) => (
                            <li
                                key={c.years}
                                className={`${styles.item} ${c.cls}`}
                                style={{ '--i': i }}
                            >
                                <span className={styles.dot} aria-hidden="true" />
                                <article className={styles.card}>
                                    <span className={styles.num} aria-hidden="true">0{i + 1}</span>
                                    <span className={styles.chapter}>Chapitre {i + 1}</span>
                                    <h3 className={styles.years}>{c.years}</h3>
                                    <p className={styles.text}>{c.text}</p>
                                </article>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ─── LE DÉFI FINAL ─── */}
            <section className={`section ${styles.finale}`}>
                <div className="container">
                    <div
                        ref={bannerRef}
                        className={`${styles.banner} ${bannerShown ? styles.shown : ''}`}
                    >
                        <div className={styles.bannerText}>
                            <span className={`${styles.eyebrow} ${styles.eyebrowGreen}`}>Le Défi Final</span>
                            <h2 className={styles.bannerTitle}>
                                Sauvez le futur avec <span className="text-gradient-cold">1 Mo</span>
                            </h2>
                            <p className={styles.bannerDesc}>
                                En 2046, l'espace de stockage est une ressource précieuse. Serez-vous capable de concevoir une expérience numérique fonctionnelle sans dépasser 1 Mo ?
                            </p>

                            <ul className={styles.chips}>
                                {CHALLENGE_CHIPS.map((chip) => (
                                    <li key={chip} className={styles.chip}>{chip}</li>
                                ))}
                            </ul>

                            <Button size="lg" variant="success" onClick={onChallenge}>
                                Tenter le défi maintenant
                            </Button>
                        </div>

                        {/* Jauge : le budget de 1 Mo, aux couleurs des trois époques */}
                        <div className={styles.gaugeWrap} aria-hidden="true">
                            <svg viewBox="0 0 200 200" className={styles.gauge}>
                                <defs>
                                    <linearGradient
                                        id="gaugeGrad"
                                        gradientUnits="userSpaceOnUse"
                                        x1="20" y1="180" x2="180" y2="20"
                                    >
                                        <stop offset="0%" stopColor="#65E5FF" />
                                        <stop offset="50%" stopColor="#A78BFA" />
                                        <stop offset="100%" stopColor="#75E6A5" />
                                    </linearGradient>
                                </defs>

                                <circle className={styles.orbit} cx="100" cy="100" r="94"
                                    fill="none" stroke="rgba(167, 139, 250, 0.35)" strokeWidth="1"
                                    strokeDasharray="2 9" />
                                <circle cx="100" cy="100" r="80" fill="none"
                                    stroke="rgba(255, 255, 255, 0.08)" strokeWidth="10" />
                                <circle className={styles.ring} cx="100" cy="100" r="80" fill="none"
                                    stroke="url(#gaugeGrad)" strokeWidth="10" strokeLinecap="round"
                                    transform="rotate(-90 100 100)" />
                            </svg>

                            <div className={styles.gaugeCenter}>
                                <span className={styles.gaugeValue}>1.0<small> Mo</small></span>
                                <span className={styles.gaugeLabel}>Budget max</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}