import styles from './Card.module.css';

export default function Card({ interactive = false, padded = true, tone = 'default', className = '', children, ...rest }) {
    const cls = [styles.card, styles[`card--${tone}`], interactive && styles['card--interactive'], padded && styles['card--padded'], className].filter(Boolean).join(' ');
    return <div className={cls} {...rest}>{children}</div>;
}