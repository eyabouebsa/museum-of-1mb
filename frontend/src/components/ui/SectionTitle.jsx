import styles from './SectionTitle.module.css';

export default function SectionTitle({ eyebrow, align = 'left', as = '2', title, subtitle, className = '' }) {
    const Heading = `h${as}`;
    const cls = [styles.root, styles[`root--${align}`], className].filter(Boolean).join(' ');
    return (
        <div className={cls}>
            {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
            <Heading className={styles.title}>{title}</Heading>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
    );
}