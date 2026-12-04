import styles from './Badge.module.css';

export default function Badge({ tone = 'neutral', size = 'md', dot = false, className = '', children, ...rest }) {
    const cls = [styles.badge, styles[`badge--${tone}`], styles[`badge--${size}`], className].filter(Boolean).join(' ');
    return (
        <span className={cls} {...rest}>
            {dot && <span className={styles.dot} aria-hidden="true" />}
            {children}
        </span>
    );
}