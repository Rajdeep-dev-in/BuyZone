

function BaseButton({ children, onClick, className , variant = 'primary', type = "button" , disabled = false }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`btn btn-${variant} ${className}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default BaseButton;