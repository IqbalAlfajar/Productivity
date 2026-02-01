import React from 'react';

const Button = ({
    children,
    variant = 'primary',
    className = '',
    icon = false,
    ...props
}) => {
    const baseClass = 'btn';
    const variantClass = variant === 'primary' ? 'btn-primary' :
        variant === 'danger' ? 'btn-danger' :
            variant === 'success' ? 'btn-success' : '';
    const iconClass = icon ? 'btn-icon' : '';

    return (
        <button
            className={`${baseClass} ${variantClass} ${iconClass} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
