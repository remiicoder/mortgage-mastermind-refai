import { forwardRef } from 'react';
import styles from './Button.module.css';

const Button = forwardRef(function Button(
  { variant = 'primary', block = false, className, href, children, type = 'button', ...rest },
  ref,
) {
  const classNames = [styles.button, styles[variant], block ? styles.block : '', className].filter(Boolean).join(' ');

  if (href) {
    return (
      <a ref={ref} className={classNames} href={href} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button ref={ref} className={classNames} type={type} {...rest}>
      {children}
    </button>
  );
});

export default Button;
