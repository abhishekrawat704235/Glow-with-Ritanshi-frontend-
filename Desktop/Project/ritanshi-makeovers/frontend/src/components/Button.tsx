import { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'gold' | 'ghost';

interface BaseProps {
  variant?: Variant;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}

const variantClass: Record<Variant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  gold: 'btn-gold',
  ghost: 'inline-flex items-center justify-center gap-2 text-ink underline underline-offset-4 decoration-ink/30 hover:decoration-wine-500 hover:text-wine-500 transition-colors text-sm',
};

interface LinkButtonProps extends BaseProps {
  to: string;
}

export function LinkButton({ to, variant = 'primary', children, icon, className = '' }: LinkButtonProps) {
  return (
    <Link to={to} className={`${variantClass[variant]} ${className}`}>
      {children}
      {icon}
    </Link>
  );
}

interface ActionButtonProps extends BaseProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> {}

export default function Button({ variant = 'primary', children, icon, className = '', ...rest }: ActionButtonProps) {
  return (
    <button className={`${variantClass[variant]} ${className}`} {...rest}>
      {children}
      {icon}
    </button>
  );
}
