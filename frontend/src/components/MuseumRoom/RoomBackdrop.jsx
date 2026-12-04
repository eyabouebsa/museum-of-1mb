import { useEffect, useMemo, useState } from 'react';
import { ROOM_PHOTOS } from '../../data/roomPhotos';
import styles from './RoomBackdrop.module.css';

const INTERVAL = 7000; // durée d'affichage d'une photo (ms)

/**
 * Fond photo qui tourne en fondu enchaîné, propre à chaque année.
 * Éco-conçu : seules la photo affichée et la suivante sont chargées,
 * pause quand l'onglet est caché, fixe si l'utilisateur préfère moins d'animations.
 * À utiliser avec key={year} pour repartir de zéro à chaque salle.
 */
export default function RoomBackdrop({ year, ambient, height }) {
    const list = ROOM_PHOTOS[year] || [];
    const [broken, setBroken] = useState({});
    const [index, setIndex] = useState(0);
    const [loaded, setLoaded] = useState(2);

    const reduce = useMemo(
        () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        []
    );

    // Les photos introuvables (404) sont ignorées et signalées dans la console
    const photos = useMemo(
        () => list.map((src, i) => ({ src, i })).filter((p) => !broken[p.i]),
        [list, broken]
    );
    const count = photos.length;
    const current = count ? index % count : 0;

    useEffect(() => {
        if (reduce || count < 2) return undefined;
        const id = setInterval(() => {
            if (!document.hidden) setIndex((i) => (i + 1) % count);
        }, INTERVAL);
        return () => clearInterval(id);
    }, [reduce, count]);

    // On monte la photo suivante une étape à l'avance pour que le fondu soit fluide
    useEffect(() => {
        setLoaded((l) => Math.max(l, current + 2));
    }, [current]);

    if (count === 0) return null;

    return (
        <div
            className={styles.backdrop}
            data-ambient={ambient}
            style={height ? { height } : undefined}
            aria-hidden="true"
        >
            {photos.slice(0, Math.min(count, loaded)).map((p, k) => (
                <picture key={p.src} className={`${styles.slide} ${k === current ? styles.active : ''}`}>
                    <img
                        src={p.src}
                        alt=""
                        decoding="async"
                        onError={() => {
                            console.warn('[RoomBackdrop] image introuvable :', p.src);
                            setBroken((b) => ({ ...b, [p.i]: true }));
                        }}
                    />
                </picture>
            ))}
        </div>
    );
}