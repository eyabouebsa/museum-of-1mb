import { useRef, useState } from 'react';
import styles from './ArtifactCard.module.css';

export default function ArtifactCard({ artifact }) {
    const cardRef = useRef(null);
    const [rotate, setRotate] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    // Gère le mouvement de la souris pour l'effet 3D (Tilt)
    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Calcule l'angle (max 15 degrés)
        const rotateX = ((y - centerY) / centerY) * -15;
        const rotateY = ((x - centerX) / centerX) * 15;

        setRotate({ x: rotateX, y: rotateY });
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        setRotate({ x: 0, y: 0 });
    };

    return (
        <div
            className={styles.cardWrapper}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            onMouseMove={handleMouseMove}
        >
            <div
                ref={cardRef}
                className={styles.card}
                style={{
                    transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale(${isHovered ? 1.05 : 1})`,
                }}
            >
                {/* Effet de brillance dynamique */}
                <div
                    className={styles.glow}
                    style={{
                        background: `radial-gradient(circle at ${isHovered ? '50%' : '0%'} 0%, rgba(255,255,255,0.1), transparent 60%)`
                    }}
                />

                <div className={styles.header}>
                    <span className={styles.name}>{artifact.name}</span>
                    <span className={styles.size}>{artifact.size}</span>
                </div>

                <p className={styles.desc}>{artifact.desc}</p>

                <div className={styles.details}>
                    <div className={styles.detailRow}>
                        <span className={styles.label}>Problème</span>
                        <span className={styles.value}>{artifact.problem}</span>
                    </div>
                    <div className={styles.detailRow}>
                        <span className={styles.label}>Solution</span>
                        <span className={styles.value + ' ' + styles.solution}>{artifact.solution}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}