

const BaseSelect = ({
  label = "",
  name,
  value,
  onChange,
  options = [],
  placeholder = "Select an option",
  required = false,
  disabled = false,
  error = "",
  className = "",
  selectClassName = "",
  labelKey = "label",
  valueKey = "value",
  id,
  ...rest
}) => {
  const selectId = id || name;


  return (
    <div className={`base-select ${className}`}>
      {label && (
        <label htmlFor={selectId} className="form-label">
          {label}
          {required && <span className="text-danger"> *</span>}
        </label>
      )}

      <select
        id={selectId}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={`input ${selectClassName} ${
          error ? "is-invalid" : ""
        }`}
        {...rest}
      >
        <option value={placeholder} disabled>
          {placeholder}
        </option>

        {options.map((option, index) => (
          <option
            key={index}
            value={option?.slug}
            disabled={option?.disabled}
          >
            {option?.name}
          </option>
        ))}
      </select>

      {error && (
        <div className="invalid-feedback">
          {error}
        </div>
      )}
    </div>
  );
};

export default BaseSelect;
