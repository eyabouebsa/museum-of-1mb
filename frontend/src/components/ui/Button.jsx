import styles from './Button.module.css';

export default function Button({
    variant = 'primary', size = 'md', as = 'button',
    href, fullWidth = false, disabled = false,
    className = '', children, ...rest
}) {
    const cls = [styles.btn, styles[`btn--${variant}`], styles[`btn--${size}`], fullWidth && styles['btn--full'], className].filter(Boolean).join(' ');

    if (as === 'a') return <a href={href} className={cls} {...rest}>{children}</a>;
    return <button type="button" className={cls} disabled={disabled} {...rest}>{children}</button>;
}