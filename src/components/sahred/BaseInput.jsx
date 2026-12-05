

function BaseInput({ type, placeholder, value, onChange, className , disabled = false }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`input ${className}`}
      disabled={disabled}
    />
  );
}

export default BaseInput;