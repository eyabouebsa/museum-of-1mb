import styles from './ProgressBar.module.css';

export default function ProgressBar({ value, max, label = 'Progression', showValue = false, tone = 'auto', className = '' }) {
    const safeMax = max > 0 ? max : 1;
    const ratio = Math.max(0, Math.min(1, value / safeMax));
    const percent = Math.round(ratio * 100);

    const resolvedTone = tone !== 'auto' ? tone : ratio >= 1 ? 'danger' : ratio >= 0.8 ? 'warning' : 'success';
    const cls = [styles.wrap, styles[`wrap--${resolvedTone}`], className].filter(Boolean).join(' ');

    return (
        <div className={styles.root}>
            <div className={cls} role="progressbar" aria-valuemin={0} aria-valuemax={safeMax} aria-valuenow={Math.min(value, safeMax)} aria-label={label}>
                <div className={styles.fill} style={{ transform: `scaleX(${ratio})` }} />
            </div>
            {showValue && <span className={styles.value}>{percent} %</span>}
        </div>
    );
}