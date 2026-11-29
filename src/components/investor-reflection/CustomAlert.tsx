import React from 'react';

type AlertVariant = 'danger' | 'warning' | 'success';

interface CustomAlertProps {
  variant: AlertVariant;
  title?: string;
  children: React.ReactNode;
}

const CustomAlert = ({ variant = 'danger', title = 'Caution:', children }: CustomAlertProps) => {
  const styles = {
    danger: {
      background: 'rgba(235, 91, 60, 0.10)',
      border: '1px solid rgba(235, 91, 60, 0.50)',
      titleColor: '#EB5B3C'
    },
    warning: {
      background: 'rgba(254, 215, 57, 0.20)',
      border: '1px solid rgba(255, 219, 108, 0.50)',
      titleColor: '#BD9C19'
    },
    success: {
      background: 'rgba(0, 179, 134, 0.10)',
      border: '1px solid rgba(0, 179, 134, 0.50)',
      titleColor: '#00B386'
    }
  };

  const currentStyle = styles[variant];

  return (
    <div 
      className="alert mt-2 p-4"
      style={{
        background: currentStyle.background,
        border: currentStyle.border,
        borderRadius: '16px',
        backdropFilter: 'blur(10px)'
      }}
    >
      <h4 
        className="mb-2" 
        style={{ 
          color: currentStyle.titleColor,
          fontSize: '20px',
          fontWeight: 'bold'
        }}
      >
        {title}
      </h4>
      <p 
        className="mb-0" 
        style={{ 
          color: '#1A1A1A',
          fontSize: '16px',
          lineHeight: '1.5'
        }}
      >
        {children}
      </p>
    </div>
  );
};

export default CustomAlert;