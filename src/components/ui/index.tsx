import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  icon?: React.ReactNode;
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  loading = false,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';
  
  const variants: Record<string, string> = {
    primary: 'bg-primary text-white hover:bg-primary-dark shadow-sm hover:shadow-md',
    secondary: 'bg-surface-tertiary text-text-primary hover:bg-border',
    outline: 'border-2 border-primary text-primary hover:bg-primary-50',
    ghost: 'text-text-secondary hover:bg-surface-tertiary',
    danger: 'bg-danger text-white hover:bg-danger-light',
    success: 'bg-success text-white hover:bg-success-light',
  };

  const sizes: Record<string, string> = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : icon ? (
        icon
      ) : null}
      {children}
    </button>
  );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  icon,
  className = '',
  ...props
}) => (
  <div className="w-full">
    {label && <label className="block text-sm font-medium text-text-primary mb-1.5">{label}</label>}
    <div className="relative">
      {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">{icon}</span>}
      <input
        className={`w-full px-4 py-2.5 bg-white border border-border rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors ${icon ? 'pl-10' : ''} ${error ? 'border-danger' : ''} ${className}`}
        {...props}
      />
    </div>
    {error && <p className="mt-1 text-xs text-danger">{error}</p>}
  </div>
);

interface AvatarProps {
  src?: string;
  initials: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  role?: 'tenant' | 'proprietor' | 'agent';
  verified?: boolean;
  online?: boolean;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  initials,
  size = 'md',
  role,
  verified = false,
  online = false,
  className = '',
}) => {
  const sizes: Record<string, string> = {
    xs: 'w-8 h-8 text-xs',
    sm: 'w-10 h-10 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-lg',
    xl: 'w-24 h-24 text-2xl',
  };

  const roleColors: Record<string, string> = {
    tenant: 'bg-primary-100 text-primary',
    proprietor: 'bg-orange-100 text-orange',
    agent: 'bg-purple-light/10 text-purple',
  };

  const bgColor = role ? roleColors[role] : 'bg-primary-100 text-primary';

  return (
    <div className={`relative inline-flex ${className}`}>
      <div className={`${sizes[size]} rounded-full overflow-hidden flex items-center justify-center font-bold ${bgColor}`}>
        {src ? (
          <img src={src} alt={initials} className="w-full h-full object-cover" />
        ) : (
          initials
        )}
      </div>
      {verified && (
        <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-success rounded-full flex items-center justify-center border-2 border-white">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </span>
      )}
      {online && !verified && (
        <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-success rounded-full border-2 border-white" />
      )}
    </div>
  );
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'tenant' | 'proprietor' | 'agent' | 'success' | 'warning' | 'danger' | 'info' | 'muted';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'info',
  size = 'sm',
  className = '',
}) => {
  const variants: Record<string, string> = {
    primary: 'bg-primary text-white border-primary/20',
    tenant: 'bg-primary-50 text-primary border-primary/20',
    proprietor: 'bg-orange-50 text-orange border-orange/20',
    agent: 'bg-purple-light/10 text-purple border-purple/20',
    success: 'bg-success-50 text-success border-success/20',
    warning: 'bg-amber-light/10 text-amber border-amber/20',
    danger: 'bg-danger-50 text-danger border-danger/20',
    info: 'bg-blue-light/10 text-blue border-blue/20',
    muted: 'bg-surface-tertiary text-text-muted border-border',
  };

  const sizes: Record<string, string> = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  return (
    <span className={`inline-flex items-center font-medium rounded-full border ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'full';
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, size = 'md' }) => {
  if (!isOpen) return null;

  const sizes: Record<string, string> = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    full: 'max-w-full mx-4',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fadeIn" />
      <div
        className={`relative bg-white rounded-2xl w-full ${sizes[size]} max-h-[85vh] overflow-y-auto shadow-2xl animate-scaleIn`}
        onClick={e => e.stopPropagation()}
      >
        {title && (
          <div className="flex items-center justify-between p-5 border-b border-border">
            <h3 className="text-lg font-bold text-text-primary">{title}</h3>
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-surface-tertiary transition-colors cursor-pointer">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            </button>
          </div>
        )}
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
};

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 md:flex md:items-center md:justify-center md:p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fadeIn" />
      <div
        className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl max-h-[80vh] overflow-y-auto shadow-2xl animate-bottomSheet md:relative md:rounded-2xl md:max-w-md md:mx-auto md:animate-scaleIn"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-center pt-3 md:hidden">
          <div className="w-10 h-1 bg-border rounded-full" />
        </div>
        {title && (
          <div className="flex items-center justify-between px-5 pt-4 pb-2">
            <h3 className="text-lg font-bold text-text-primary">{title}</h3>
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-surface-tertiary transition-colors cursor-pointer">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            </button>
          </div>
        )}
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
};

export const Skeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`bg-surface-tertiary rounded-xl animate-pulse-soft ${className}`} />
);

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
    <div className="w-16 h-16 bg-surface-tertiary rounded-full flex items-center justify-center text-text-muted mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-text-primary mb-2">{title}</h3>
    <p className="text-sm text-text-secondary mb-6 max-w-xs">{description}</p>
    {action}
  </div>
);

export const Toast: React.FC<{ message: string; type: string; visible: boolean }> = ({ message, type, visible }) => {
  if (!visible) return null;
  const colors: Record<string, string> = {
    success: 'bg-success text-white',
    info: 'bg-primary text-white',
    warning: 'bg-warning text-white',
    error: 'bg-danger text-white',
  };
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] animate-slideDown">
      <div className={`px-5 py-3 rounded-xl shadow-lg ${colors[type] || colors.success} text-sm font-medium`}>
        {message}
      </div>
    </div>
  );
};
